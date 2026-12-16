#!/usr/bin/env bash
set -euo pipefail
sha=${1:?commit required}
[[ "$sha" =~ ^[a-f0-9]{40}$ ]] || exit 2
output=${2:?output directory required}
[[ ! -e "$output" ]] || { printf '%s\n' "Output directory already exists: $output" >&2; exit 2; }
mkdir -p "$output"
cp -a apps/docs/dist "$output/docs"
printf '%s\n' "$sha" > "$output/REVISION"
python3 - "$output" <<'PY'
import hashlib,json,pathlib,sys
root=pathlib.Path(sys.argv[1]).resolve()
if any(p.is_symlink() for p in root.rglob('*')): raise RuntimeError('Symbolic links are not allowed in a release')
files={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
(root/'MANIFEST.json').write_text(json.dumps({'files':files},sort_keys=True)+'\n')
PY
