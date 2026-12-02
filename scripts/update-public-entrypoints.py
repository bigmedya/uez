"""Refresh generated archive entry HTML only; preserve media and historic subpages."""
from pathlib import Path
import shutil
import time
home = Path.home()
state = home / '.uez-auto'
deploy = state / 'deploy.sh'
marker = '# Refresh generated archive entrypoints (UEZ 2027)'
snippet = '''# Refresh generated archive entrypoints (UEZ 2027)
if [ -d dist/spa/arsiv ]; then
  while IFS= read -r entry; do
    target="$doc/$entry"
    mkdir -p "$(dirname "$target")" "$rel/backup/static/$(dirname "$entry")"
    if [ -f "$target" ]; then cp -p "$target" "$rel/backup/static/$entry"; fi
    install -m 644 "dist/spa/$entry" "$target"
  done < <(cd dist/spa && find arsiv -name index.html -type f)
fi
'''
source = deploy.read_text()
anchor = '"$pm" stop "$oldapp" >/dev/null 9>&-'
assert anchor in source
if marker not in source:
    shutil.copy2(deploy, state / ('deploy.before-routes-' + str(int(time.time())) + '.sh'))
    deploy.write_text(source.replace(anchor, snippet + anchor, 1))
# The just-completed release already published root and regular pages.
# Bring its generated archive entrypoints up to date, with private rollback copies.
build = Path((state / 'build-path').read_text().strip()).resolve()
assert build.is_relative_to((state / 'releases').resolve())
doc = home / 'httpdocs/dist/spa'
backup = state / ('archive-entry-backup-' + str(int(time.time())))
for entry in (build / 'arsiv').rglob('index.html'):
    relative = entry.relative_to(build)
    dest = doc / relative
    assert dest.resolve().is_relative_to(doc.resolve())
    saved = backup / relative
    saved.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists(): shutil.copy2(dest, saved)
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(entry, dest)
    dest.chmod(0o644)
    print('UPDATED', relative)
print('Deployment route sync installed; settings, uploads and database untouched.')
