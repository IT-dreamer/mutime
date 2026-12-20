const fs = require('fs');
const path = require('path');
const vm = require('vm');
const destination = process.argv[2];
if (!destination) throw new Error('Pass an output NDJSON path outside the package.');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({ console, Math, Date, Number, Uint8Array });
for (const name of ['tree-qingye.js', 'tree-visitors.js', 'tree-journey.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, '03_assets', name), 'utf8'), context, { filename: name });
}
const rounds = [0, 4, 8, 12, 16, 19, 20, 21, 22, 23, 24, 36, 40, 44, 48];
const healths = [0, 25, 50, 75, 100];
const rows = [];
for (const species of ['flower', 'fruit']) {
  for (const completed of rounds) {
    for (const health of healths) {
      const options = { species, rounds: completed, health };
      const meta = context.TreeJourney.info(completed, species);
      const svg = context.TreeJourney.render(options);
      if (typeof svg !== 'string' || !svg.startsWith('<svg') || /NaN|Infinity|undefined/.test(svg)) throw new Error('Invalid SVG ' + JSON.stringify(options));
      if (meta.golden !== (completed >= 48)) throw new Error('Golden mismatch');
      if (meta.blossom !== (completed >= 24)) throw new Error('Flower/fruit mismatch');
      if (meta.budding !== (completed >= 20 && completed < 24)) throw new Error('Bud mismatch');
      const visitors = completed >= 44 ? 3 : completed >= 40 ? 2 : completed >= 36 ? 1 : 0;
      if (meta.visitors !== visitors || !svg.includes('data-tree-visitors="' + visitors + '"')) throw new Error('Visitor mismatch');
      if (completed >= 24 && !svg.includes('data-reward="' + species + '"')) throw new Error('Species reward missing');
      rows.push({ species, rounds: completed, health, meta, svg });
    }
  }
}
fs.writeFileSync(destination, '', 'utf8');
let batches = 0;
for (let i = 0; i < rows.length; i += 50) {
  fs.appendFileSync(destination, rows.slice(i, i + 50).map(r => JSON.stringify(r)).join('\n') + '\n', 'utf8');
  batches++;
}
console.log(JSON.stringify({ cases: rows.length, batches, output: destination }));
