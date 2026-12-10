// Writes the names of the apps in apps.json into the description of every issue form's "App or game", between the
// lines "# apps:start" and "# apps:end". The field is text, not a list: GitHub fills in a text field from the link
// uhu.dk opens ("Turbo Garage (racer)"), never a dropdown, so the names are there for whoever writes it by hand. Run by .github/workflows/sync.yml when apps.json changes; run it by hand with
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
// What the field says: "Filled in when you come from uhu.dk. Otherwise write its name: Alcymix, Swarm, ...".
const description = `Filled in when you come from uhu.dk. Otherwise write its name: ${apps.map(a => a.name).join(', ')}.`;

const check = process.argv.includes('--check');
const dir = new URL('.github/ISSUE_TEMPLATE/', root);
let stale = [];
for (const file of readdirSync(dir).filter(f => /\.ya?ml$/.test(f) && f !== 'config.yml')) {
  const path = new URL(file, dir), text = readFileSync(path, 'utf8');
  const next = text.replace(/^([ \t]*)# apps:start\n[\s\S]*?^[ \t]*# apps:end$/m, (_, pad) =>
    [`${pad}# apps:start`, `${pad}description: ${JSON.stringify(description)}`, `${pad}# apps:end`].join('\n'));
  if (next === text) continue;
  stale.push(file);
  if (!check) writeFileSync(path, next);
}
if (check && stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run node scripts/sync.mjs`); process.exit(1); }
console.log(stale.length ? `${check ? 'Out of date' : 'Updated'}: ${stale.join(', ')}` : 'The forms are up to date.');
