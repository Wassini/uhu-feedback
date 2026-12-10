// Writes the list of apps in apps.json into the "App or game" dropdown of every issue form, between the lines
// "# apps:start" and "# apps:end". Run by .github/workflows/sync.yml when apps.json changes; run it by hand with
// `node scripts/sync.mjs`. With --check it changes nothing and fails if a form is out of date.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const apps = JSON.parse(readFileSync(new URL('apps.json', root), 'utf8'));
const ids = new Set();
for (const a of apps) {
  if (!/^[a-z0-9-]+$/.test(a.id)) throw new Error(`apps.json: "${a.id}" is not a folder name (a-z, 0-9 and -)`);
  if (!a.name || /[()]/.test(a.name)) throw new Error(`apps.json: "${a.id}" needs a name without brackets`);
  if (ids.has(a.id)) throw new Error(`apps.json: "${a.id}" is listed twice`);
  ids.add(a.id);
}
// The option a person picks, "Turbo Garage (racer)": the label is made from the folder in the brackets.
export const option = a => `${a.name} (${a.id})`;

const check = process.argv.includes('--check');
const dir = new URL('.github/ISSUE_TEMPLATE/', root);
let stale = [];
for (const file of readdirSync(dir).filter(f => /\.ya?ml$/.test(f) && f !== 'config.yml')) {
  const path = new URL(file, dir), text = readFileSync(path, 'utf8');
  const next = text.replace(/^([ \t]*)# apps:start\n[\s\S]*?^[ \t]*# apps:end$/m, (_, pad) =>
    [`${pad}# apps:start`, ...apps.map(a => `${pad}- ${JSON.stringify(option(a))}`), `${pad}# apps:end`].join('\n'));
  if (next === text) continue;
  stale.push(file);
  if (!check) writeFileSync(path, next);
}
if (check && stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run node scripts/sync.mjs`); process.exit(1); }
console.log(stale.length ? `${check ? 'Out of date' : 'Updated'}: ${stale.join(', ')}` : 'The forms are up to date.');
