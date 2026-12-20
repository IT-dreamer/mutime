"""Execute the recovered JS assets and validate every produced SVG."""
import argparse
import json
import re
import subprocess
import tempfile
from pathlib import Path
from xml.etree import ElementTree as ET


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--report', type=Path)
    parser.add_argument('--workspace', type=Path)
    args = parser.parse_args()
    if args.workspace:
        args.workspace.mkdir(parents=True, exist_ok=True)
    root = Path(__file__).resolve().parents[1]
    with tempfile.TemporaryDirectory(prefix='mutime-assets-', dir=args.workspace) as work:
        renders = Path(work) / 'renders.ndjson'
        proc = subprocess.run(['node', str(root / 'tools/check_assets.js'), str(renders)], check=True, text=True, capture_output=True)
        runtime = json.loads(proc.stdout)
        cases = [json.loads(line) for line in renders.read_text().splitlines() if line]
        assert len(cases) == runtime['cases'] == 150
        unique = {(c['species'], c['rounds'], c['health']) for c in cases}
        assert len(unique) == len(cases)
        all_ids = set()
        summary = []
        for row in cases:
            document = ET.fromstring(row['svg'])
            assert document.tag.rsplit('}', 1)[-1] == 'svg'
            assert document.attrib['viewBox'] == '0 0 600 520'
            ids = [element.attrib['id'] for element in document.iter() if 'id' in element.attrib]
            assert len(ids) == len(set(ids)), 'Duplicate ID within SVG'
            assert not all_ids.intersection(ids), 'Duplicate ID across renders'
            all_ids.update(ids)
            refs = re.findall(r'url\(#([^)]*)\)', row['svg'])
            assert set(refs).issubset(ids), 'Unresolved paint reference'
            assert not re.search(r'<(?:script|image)\b', row['svg'], re.I)
            summary.append({k: row[k] for k in ['species', 'rounds', 'health', 'meta']})
        report = {'status': 'passed', 'source': 'modules recovered from self-contained growth-demo-v0.4.html', 'runtime': 'actual Node VM execution', 'case_count': len(cases), 'batch_count': runtime['batches'], 'unique_case_count': len(unique), 'svg_id_count': len(all_ids), 'checks': ['JS generation', 'SVG XML', 'finite output', 'species reward', 'bud/flower/golden thresholds', 'visitor sequence preserved at all tested health values', 'unique IDs and resolved references', 'no external image or script nodes'], 'limits': ['not a browser bounding-box test', 'not a Mac application or production art test'], 'cases': summary}
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print(json.dumps({k: v for k, v in report.items() if k != 'cases'}, ensure_ascii=False))


if __name__ == '__main__':
    main()
