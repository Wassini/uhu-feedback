// Which app an issue is about, from the form's "App or game" (a text field). Used by .github/workflows/label-app.yml.
// From uhu.dk the field comes filled in as "Turbo Garage (racer)", the name and the folder: the folder in the brackets
// decides. A person who opens the form on GitHub writes it themselves, so the name or the folder alone does too, in
// any case, with or without "The" and what follows a colon ("turbo garage", "art maze", "racer", "The site itself").
// Returns the folder (the app's id in apps.json), or null when nothing matches.
const plain = s => s.toLowerCase().replace(/^\s*the\s+/, '').replace(/[^a-z0-9]+/g, '');

function findApp(apps, answer) {
  const text = String(answer || '').trim();
  if (!text) return null;
  const inBrackets = (text.match(/\(([^()]+)\)\s*$/) || [])[1];
  if (inBrackets) {
    const a = apps.find(a => a.id === inBrackets.trim().toLowerCase());
    if (a) return a.id;
  }
  const want = plain(text);
  const a = apps.find(a => [a.id, a.name, a.name.split(':')[0], `${a.name} (${a.id})`].some(s => plain(s) === want));
  return a ? a.id : null;
}

// The answer to "App or game" in an issue's text: the line under its heading.
function answerIn(body) {
  const m = String(body || '').match(/^### App or game\s*\n+\s*(.+?)\s*$/m);
  return m && m[1] !== '_No response_' ? m[1] : null;
}

module.exports = { findApp, answerIn };
