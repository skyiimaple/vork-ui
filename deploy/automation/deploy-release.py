#!/usr/bin/python3
"""Receive a verified documentation release on stdin; never load configuration from its archive."""
import datetime
import fcntl
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile

ROOTS = {'docs', 'REVISION', 'MANIFEST.json'}
HOST = 'ui.vorkweb.cn'
ASSETS = 'docs/assets/'
MAX_BYTES = 200_000_000
MAX_ENTRIES = 20000


def validate_member(member):
    path = PurePosixPath(member.name)
    if path.is_absolute() or '..' in path.parts or not path.parts or path.parts[0] not in ROOTS:
        raise ValueError('Invalid archive path: ' + member.name)
    # A static site needs only plain files and directories; links and devices are refused.
    if not (member.isfile() or member.isdir()):
        raise ValueError('Unsupported archive entry: ' + member.name)
    member.mode = 0o755 if member.isdir() else 0o644
    member.uid = member.gid = 0
    member.uname = member.gname = 'root'


def validate_destination(root, member):
    if not (root / member.name).resolve().is_relative_to(root.resolve()):
        raise ValueError('Archive escapes release')


def extract(stream, release):
    total = 0
    seen = set()
    with tarfile.open(fileobj=stream, mode='r|gz') as archive:
        for member in archive:
            validate_member(member)
            if member.name in seen:
                raise ValueError('Duplicate archive entry')
            seen.add(member.name)
            total += member.size
            if total > MAX_BYTES or len(seen) > MAX_ENTRIES:
                raise ValueError('Archive too large')
            validate_destination(release, member)
            archive.extract(member, release, set_attrs=True)


def verify_files(root, sha):
    if (root / 'REVISION').read_text().strip() != sha:
        raise ValueError('Commit does not match release')
    manifest = json.loads((root / 'MANIFEST.json').read_text())['files']
    actual = {str(p.relative_to(root)) for p in root.rglob('*') if p.is_file() and p != root / 'MANIFEST.json'}
    if actual != set(manifest):
        raise ValueError('Manifest file list mismatch')
    for name, digest in manifest.items():
        if hashlib.sha256((root / name).read_bytes()).hexdigest() != digest:
            raise ValueError('Checksum mismatch: ' + name)
    for page in ('index.html', '404.html'):
        if not (root / 'docs' / page).is_file():
            raise ValueError('Missing page: ' + page)


def verify_running(release):
    """Nginx must serve this release's home page over HTTPS."""
    served = subprocess.run(
        ['curl', '-fsS', '--max-time', '15', '--resolve', HOST + ':443:127.0.0.1', 'https://' + HOST + '/'],
        capture_output=True,
        check=True,
    ).stdout
    if served != (release / 'docs/index.html').read_bytes():
        raise RuntimeError('Website does not serve the new release')


def keep_previous_assets(previous, release):
    """Pages cached from the previous release still load its hashed assets after the switch."""
    manifest = previous / 'MANIFEST.json'
    if not manifest.is_file():
        return
    for name in json.loads(manifest.read_text())['files']:
        source = previous / name
        target = release / name
        if name.startswith(ASSETS) and source.is_file() and not target.exists():
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, target)


def switch(root, target):
    temporary = root / 'current.next'
    temporary.unlink(missing_ok=True)
    temporary.symlink_to(target)
    temporary.replace(root / 'current')


def publish(root, release, check=verify_running):
    current = root / 'current'
    previous = current.resolve(strict=True) if current.is_symlink() else None
    if previous:
        (release / 'PREVIOUS').write_text(str(previous) + '\n')
        keep_previous_assets(previous, release)
    switch(root, release)
    try:
        check(release)
    except BaseException:
        if previous:
            switch(root, previous)
            print('Deployment failed; previous release restored', file=sys.stderr)
        else:
            current.unlink()
            print('First deployment failed; nothing is published', file=sys.stderr)
        raise


def main():
    if len(sys.argv) != 2 or not re.fullmatch('[a-f0-9]{40}', sys.argv[1]):
        raise ValueError('Expected a full commit SHA')
    sha = sys.argv[1]
    root = Path('/srv/vork-ui')
    with open('/run/lock/vork-ui-deploy.lock', 'w') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        release = Path(tempfile.mkdtemp(prefix=sha[:12] + '-', dir=root / 'releases'))
        try:
            extract(sys.stdin.buffer, release)
            verify_files(release, sha)
            release.chmod(0o755)
            subprocess.run(['nginx', '-t'], check=True)
            publish(root, release)
        except BaseException:
            shutil.rmtree(release, ignore_errors=True)
            raise
        (release / 'DEPLOYED_AT').write_text(datetime.datetime.now(datetime.timezone.utc).isoformat() + '\n')
        print('Deployed ' + sha + ' to ' + str(release))


if __name__ == '__main__':
    main()
