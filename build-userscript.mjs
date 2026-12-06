import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const USER = 'cowburrs';
const REPO = 'browser-tweaks';
const url = `https://raw.githubusercontent.com/${USER}/${REPO}/main/dist/tweaks.user.js`;
const dir = 'content-scripts';

const toRegex = (g) =>
  '^' + g.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$';

const files = readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
const matches = new Set();
const grants = new Set();
const bodies = [];

for (const f of files) {
  const fileMatches = [];
  const code = [];
  for (const line of readFileSync(`${dir}/${f}`, 'utf8').split('\n')) {
    const m = line.match(/^\/\/\s*@(match|grant)\s+(.+)$/);
    if (!m) { code.push(line); continue; }
    if (m[1] === 'match') { matches.add(m[2].trim()); fileMatches.push(m[2].trim()); }
    else grants.add(m[2].trim());
  }
  const res = JSON.stringify(fileMatches.map(toRegex));
  bodies.push(`// ---- ${f} ----
(function () {
  if (!${res}.some((r) => new RegExp(r).test(location.href))) return;
${code.join('\n')}
})();`);
}

const d = new Date();
const p = (n) => String(n).padStart(2, '0');
const version = `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}.${p(d.getHours())}${p(d.getMinutes())}`;

const header = [
  '// ==UserScript==',
  '// @name         Tweaks',
  `// @version      ${version}`,
  '// @run-at       document-start',
  `// @updateURL    ${url}`,
  `// @downloadURL  ${url}`,
  ...[...matches].map((m) => `// @match        ${m}`),
  ...(grants.size ? [...grants].map((g) => `// @grant        ${g}`) : ['// @grant        none']),
  '// ==/UserScript==',
].join('\n');

mkdirSync('dist', { recursive: true });
writeFileSync('dist/tweaks.user.js', `${header}\n\n${bodies.join('\n\n')}\n`);
console.log(`built ${files.length} scripts, version ${version}`);
