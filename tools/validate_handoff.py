"""Read-only handoff integrity checks. Standard library only."""
import argparse
import hashlib
import json
import re
import struct
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

EXCLUDED = {'MANIFEST.json', '05_evidence/package-validation.json'}
EXCLUDED_PREFIXES = ('07_legacy/', 'dist/')


def load(path):
    return json.loads(path.read_text(encoding='utf8'))


def validate(root):
    manifest = load(root / 'MANIFEST.json')
    entries = manifest['files']
    declared = {e['path'] for e in entries}
    assert len(declared) == len(entries), 'Duplicate manifest paths'
    actual = {str(p.relative_to(root)).replace('\\', '/') for p in root.rglob('*') if p.is_file() and not p.relative_to(root).as_posix().startswith(EXCLUDED_PREFIXES)} - EXCLUDED
    assert actual == declared, {'missing': sorted(declared-actual), 'unexpected': sorted(actual-declared)}
    for e in entries:
        rel = Path(e['path'])
        assert not rel.is_absolute() and '..' not in rel.parts
        p = root / rel
        assert not p.is_symlink()
        data = p.read_bytes()
        assert len(data) == e['bytes'], 'Size mismatch: ' + e['path']
        assert hashlib.sha256(data).hexdigest() == e['sha256'], 'Hash mismatch: ' + e['path']
        if p.suffix == '.json':
            load(p)
    product = load(root / 'PRODUCT.json')
    assert product['name'] == {'chinese': '木时', 'english': 'MuTime', 'display': '木时 · MuTime', 'status': 'user_confirmed'}
    assert product['documentation_version'] == manifest['version'] == '0.6.1'
    assert manifest['product_name'] == product['name']
    index = load(root / '02_design/FIGMA-MAP.json')
    assert index['product_name'] == product['name']
    assert index['native_file'] == product['native_figma'] == '02_design/MuTime-macOS-v0.5.fig'
    evidence = load(root / '05_evidence/figma-verification.json')
    screens = index['screens']
    assert len(screens) == index['screen_count'] == evidence['screenCount'] == 56
    assert len({s['key'] for s in screens}) == len({s['id'] for s in screens}) == len(screens)
    assert index['connection_count'] == evidence['connectionCount'] == 247
    ids = {s['id'] for s in screens}
    assert len(index['flows']) == index['flow_count'] == len(evidence['flows']) == 6
    assert all(f['nodeId'] in ids for f in index['flows'])
    keys = {s['key'] for s in screens}
    assert len(index['known_semantic_gaps']) == 5
    assert all(set(gap['keys']).issubset(keys) for gap in index['known_semantic_gaps'])
    assert len(index['sample_tree_parameters']) == 7
    assert all(p['health'] == 100 for p in index['sample_tree_parameters'].values())
    assert index['sample_tree_parameters']['gold']['species'] == 'flower'
    assert evidence['status'] == 'verified' and len(evidence['checks']) == 28 and all(c['ok'] for c in evidence['checks'])
    assert evidence['fileKey'] is None
    assert evidence['presentationCheck']['startButton'].startswith('confirmed')
    assert evidence['presentationCheck']['automaticCompletion'].startswith('not confirmed')
    assert len(index['exports']) == len(evidence['exports']) == 6
    for e in evidence['exports']:
        png = (root / e['png']).read_bytes()
        assert png[:8] == b'\x89PNG\r\n\x1a\n'
        assert struct.unpack('>II', png[16:24]) == (e['width'], e['height'])
        assert hashlib.sha256(png).hexdigest() == e['sha256']
        svg = ET.fromstring((root / e['svg']).read_text())
        assert svg.tag.rsplit('}', 1)[-1] == 'svg'
    with zipfile.ZipFile(root / index['native_file']) as z:
        assert z.testzip() is None
        assert {'canvas.fig', 'meta.json', 'thumbnail.png'}.issubset(z.namelist())
        assert z.read('canvas.fig')[:8] == b'fig-kiwi'
        assert json.loads(z.read('meta.json'))['file_name'] == evidence['fileName']
    acceptance = load(root / '01_product/ACCEPTANCE.json')
    assert acceptance['product_name'] == product['name']
    assert len(acceptance['criteria']) == 20
    assert len({c['id'] for c in acceptance['criteria']}) == 20
    assert all(c['application_status'] == 'not_implemented_or_unverified' for c in acceptance['criteria'])
    assets = load(root / '05_evidence/asset-validation.json')
    assert assets['status'] == 'passed' and assets['case_count'] == assets['unique_case_count'] == 150
    html = (root / '04_examples/growth-demo-v0.4.html').read_text()
    assert not re.search(r'<script\b[^>]*\bsrc\s*=', html, re.I)
    assert all(name in html for name in ['TreeQingye', 'TreeVisitors', 'TreeJourney'])
    required = ['README.md', 'PRODUCT.json', 'CHANGELOG.md', '00_START_HERE.md', 'AGENTS.md', '01_product/PRD-v0.6.1.md', '01_product/DECISIONS-AND-LIMITS.md', '02_design/DESIGN-SPEC.md', '03_assets/README.md', '05_evidence/README.md', '06_archive/USER-REQUIREMENTS.md']
    assert all((root / name).is_file() for name in required)
    active_docs = [root / name for name in required if name.endswith('.md')]
    for doc in active_docs:
        text = doc.read_text()
        assert 'PRD-v0.6.md' not in text, 'Stale PRD reference: ' + doc.name
        assert 'mutime-macos-v0.5.fig' not in text, 'Stale Figma filename: ' + doc.name
    assert '木时 · MuTime' in (root / 'README.md').read_text()
    return {'status': 'passed', 'payload_file_count': len(entries), 'native_screen_count': len(screens), 'native_connection_count': index['connection_count'], 'flow_count': len(index['flows']), 'native_check_count': len(evidence['checks']), 'screen_export_count': len(evidence['exports']), 'asset_case_count': assets['case_count'], 'application_acceptance_count': len(acceptance['criteria']), 'checks': ['exact inventory', 'SHA-256 and sizes', 'JSON parse', 'relative paths', 'Figma ZIP CRC and canvas magic', 'Figma index/evidence consistency', 'PNG sizes and hashes', 'SVG XML', 'restored asset validation', 'offline demo script embedding', 'explicit application unimplemented status', 'preserved incomplete live timer test', 'semantic gap keys and sample coverage', 'active handoff references current PRD and Figma name'], 'scope': 'handoff materials only; not application acceptance', 'product_name': product['name'], 'documentation_version': manifest['version'], 'excluded_directories': list(EXCLUDED_PREFIXES), 'manifest_exclusions': sorted(EXCLUDED)}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--report', type=Path)
    args = parser.parse_args()
    report = validate(args.root.resolve())
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print(json.dumps(report, ensure_ascii=False))


if __name__ == '__main__':
    main()
