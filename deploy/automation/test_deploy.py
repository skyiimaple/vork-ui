import hashlib
import importlib.util
import io
import json
from pathlib import Path
import tarfile
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('release', Path(__file__).with_name('deploy-release.py'))
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)

SHA = 'a' * 40


def write_release(root, files, sha=SHA):
    """Lay out a release the way package-release.sh does."""
    for name, content in files.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)
    (root / 'REVISION').write_text(sha + '\n')
    digests = {
        str(p.relative_to(root)): hashlib.sha256(p.read_bytes()).hexdigest()
        for p in root.rglob('*')
        if p.is_file()
    }
    (root / 'MANIFEST.json').write_text(json.dumps({'files': digests}) + '\n')


def archive_of(root):
    stream = io.BytesIO()
    with tarfile.open(fileobj=stream, mode='w:gz') as archive:
        for name in ('docs', 'REVISION', 'MANIFEST.json'):
            archive.add(root / name, arcname=name)
    stream.seek(0)
    return stream


class DeploymentTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name).resolve()

    def test_rejects_archive_traversal_and_unknown_roots(self):
        for name in ['../docs', '/etc/passwd', 'docs/../../nginx.conf', 'nginx.conf']:
            with self.assertRaises(ValueError):
                release.validate_member(tarfile.TarInfo(name))

    def test_rejects_links_and_devices(self):
        for kind in (tarfile.SYMTYPE, tarfile.LNKTYPE, tarfile.CHRTYPE, tarfile.FIFOTYPE):
            member = tarfile.TarInfo('docs/entry')
            member.type = kind
            member.linkname = 'index.html'
            with self.assertRaises(ValueError):
                release.validate_member(member)

    def test_normalizes_archive_permissions(self):
        directory = tarfile.TarInfo('docs')
        directory.type = tarfile.DIRTYPE
        directory.mode = 0o700
        release.validate_member(directory)
        self.assertEqual(directory.mode, 0o755)
        file = tarfile.TarInfo('docs/index.html')
        file.mode = 0o777
        release.validate_member(file)
        self.assertEqual(file.mode, 0o644)

    def test_packaged_archive_extracts_and_verifies(self):
        source = self.root / 'source'
        write_release(source, {'docs/index.html': b'home', 'docs/404.html': b'missing', 'docs/assets/app.js': b'js'})
        target = self.root / 'target'
        target.mkdir()
        release.extract(archive_of(source), target)
        release.verify_files(target, SHA)
        self.assertEqual((target / 'docs/assets/app.js').read_bytes(), b'js')

    def test_rejects_tampered_extra_and_mismatched_releases(self):
        files = {'docs/index.html': b'home', 'docs/404.html': b'missing'}
        tampered = self.root / 'tampered'
        write_release(tampered, files)
        (tampered / 'docs/index.html').write_bytes(b'changed')
        extra = self.root / 'extra'
        write_release(extra, files)
        (extra / 'docs/unlisted.html').write_bytes(b'unlisted')
        incomplete = self.root / 'incomplete'
        write_release(incomplete, {'docs/index.html': b'home'})
        for root in (tampered, extra, incomplete):
            with self.assertRaises(ValueError):
                release.verify_files(root, SHA)
        with self.assertRaises(ValueError):
            release.verify_files(tampered, 'b' * 40)

    def test_failed_health_check_restores_previous_release(self):
        old = self.root / 'old'
        new = self.root / 'new'
        write_release(old, {'docs/index.html': b'old', 'docs/404.html': b'missing'})
        write_release(new, {'docs/index.html': b'new', 'docs/404.html': b'missing'})
        (self.root / 'current').symlink_to(old)

        def check(_release):
            raise RuntimeError('unhealthy')

        with self.assertRaises(RuntimeError):
            release.publish(self.root, new, check)
        self.assertEqual((self.root / 'current').resolve(), old)

    def test_failed_first_release_publishes_nothing(self):
        new = self.root / 'new'
        write_release(new, {'docs/index.html': b'new', 'docs/404.html': b'missing'})

        def check(_release):
            raise RuntimeError('unhealthy')

        with self.assertRaises(RuntimeError):
            release.publish(self.root, new, check)
        self.assertFalse((self.root / 'current').is_symlink())

    def test_successful_release_switches_and_keeps_one_generation_of_assets(self):
        first = self.root / 'first'
        second = self.root / 'second'
        third = self.root / 'third'
        pages = {'docs/index.html': b'home', 'docs/404.html': b'missing'}
        write_release(first, {**pages, 'docs/assets/one.js': b'1', 'docs/assets/shared.js': b'first'})
        write_release(second, {**pages, 'docs/assets/two.js': b'2', 'docs/assets/shared.js': b'second'})
        write_release(third, {**pages, 'docs/assets/three.js': b'3'})
        checked = []
        for target in (first, second, third):
            release.publish(self.root, target, checked.append)
        self.assertEqual(checked, [first, second, third])
        self.assertEqual((self.root / 'current').resolve(), third)
        self.assertEqual((second / 'PREVIOUS').read_text().strip(), str(first))
        # The new release wins on a name clash, and assets older than one release are dropped.
        self.assertEqual((second / 'docs/assets/shared.js').read_bytes(), b'second')
        self.assertTrue((second / 'docs/assets/one.js').is_file())
        self.assertEqual(
            sorted(p.name for p in (third / 'docs/assets').iterdir()),
            ['shared.js', 'three.js', 'two.js'],
        )


if __name__ == '__main__':
    unittest.main()
