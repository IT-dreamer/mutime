"""Rebuild the MuTime handoff manifest, validate it, and package a portable ZIP."""
import hashlib
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXCLUDED_FILES = {'MANIFEST.json', '05_evidence/package-validation.json'}
EXCLUDED_PREFIXES = ('07_legacy/', 'dist/')


def payload(root):
    return sorted(p for p in root.rglob('*') if p.is_file() and p.relative_to(root).as_posix() not in EXCLUDED_FILES and not p.relative_to(root).as_posix().startswith(EXCLUDED_PREFIXES))


def main():
    product = json.loads((ROOT / 'PRODUCT.json').read_text())
    version = product['documentation_version']
    assert product['name']['chinese'] == '木时' and product['name']['english'] == 'MuTime'
    entries = []
    for p in payload(ROOT):
        assert not p.is_symlink()
        rel = p.relative_to(ROOT).as_posix()
        data = p.read_bytes()
        if rel.startswith('06_archive/') or rel.startswith('05_evidence/research'):
            purpose, source = 'historical evidence, not current execution specification', 'source version retained'
        elif p.suffix == '.fig' or rel.startswith('02_design/screens/') or rel == '02_design/overview.png':
            purpose, source = 'unchanged native Figma sample or native visual export', 'v0.5'
        elif rel.startswith(('03_assets/', '04_examples/')):
            purpose, source = 'original growth demonstration or rendering resource', 'v0.4 source'
        else:
            purpose, source = 'MuTime product/design handoff or verification tooling', 'v' + version
        entries.append({'path': rel, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest(), 'purpose': purpose, 'version': source})
    manifest = {'package': 'MuTime-agent-handoff', 'version': version, 'product_name': product['name'], 'generated_at': __import__('datetime').datetime.now().astimezone().isoformat(), 'status': 'named product handoff; application not implemented', 'source_versions': {'figma': 'v0.5', 'growth_demo': 'v0.4', 'consolidation': 'v' + version}, 'read_first': ['README.md', '00_START_HERE.md', 'AGENTS.md', product['product_spec'], '02_design/DESIGN-SPEC.md', '01_product/DECISIONS-AND-LIMITS.md'], 'payload_file_count': len(entries), 'self_hash_exclusions': sorted(EXCLUDED_FILES), 'excluded_directories': list(EXCLUDED_PREFIXES), 'files': entries}
    (ROOT / 'MANIFEST.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
    subprocess.run([sys.executable, str(ROOT / 'tools/validate_handoff.py'), '--report', str(ROOT / '05_evidence/package-validation.json')], check=True)
    files = payload(ROOT) + [ROOT / name for name in sorted(EXCLUDED_FILES)]
    dist = ROOT / 'dist'
    dist.mkdir(exist_ok=True)
    archive = dist / ('MuTime-agent-handoff-v' + version + '.zip')
    prefix = 'MuTime-agent-handoff-v' + version
    with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p in files:
            z.write(p, prefix + '/' + p.relative_to(ROOT).as_posix())
    with tempfile.TemporaryDirectory(prefix='mutime-unpacked-') as temp:
        with zipfile.ZipFile(archive) as z:
            assert z.testzip() is None and len(z.namelist()) == len(files)
            assert all(name.startswith(prefix + '/') and '..' not in Path(name).parts for name in z.namelist())
            z.extractall(temp)
        unpacked = Path(temp) / prefix
        result = subprocess.run([sys.executable, str(unpacked / 'tools/validate_handoff.py')], check=True, text=True, capture_output=True)
        assert json.loads(result.stdout)['status'] == 'passed'
    print(json.dumps({'status': 'passed', 'archive': str(archive), 'archive_bytes': archive.stat().st_size, 'archive_sha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'payload_file_count': len(entries), 'archive_file_count': len(files), 'excluded_directories': list(EXCLUDED_PREFIXES)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
