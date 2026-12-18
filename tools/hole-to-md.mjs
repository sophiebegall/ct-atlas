#!/usr/bin/env node
// Export rabbit-hole rooms from an atlas to Markdown.
//
//   node tools/hole-to-md.mjs --all exports/rooms   EVERY room, one file each
//   node tools/hole-to-md.mjs --one radial    ONE room, linked to its neighbours
//   node tools/hole-to-md.mjs                 whole tree  -> stdout
//   node tools/hole-to-md.mjs laplace         that branch -> stdout
//
// With --one and --all, every cross-reference becomes a wiki link [[room-id|words]],
// so one file per room is the unit. Change LINK below for another link syntax.
//
// Run it from inside an atlas folder (the one with data.js / hole-data.js).
// Nothing in the atlas is touched; this only reads the data files.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const files = ['data.js', 'hole-data.js', 'proof-data.js'];
const win = {};
const ctx = vm.createContext({ window: win, console });
for (const f of files) {
  if (!existsSync(f)) { console.error(`missing ${f} — run this from an atlas folder`); process.exit(1); }
  vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
}
const atlas = win.RFA_DATA, hd = win.CT_HOLE_DATA, PROOFS = win.CT_PROOFS || {};

// ---------- the tree, same way rabbit-hole.js builds it ----------
const cards = new Map(atlas.nodes.map(n => [n.id, n]));
const H = new Map();
for (const t of hd.tree) {
  const base = cards.get(t.id) || hd.extra[t.id];
  if (!base) { console.error(`unknown node ${t.id}`); continue; }
  H.set(t.id, { ...base, id: t.id, parent: t.parent, hook: t.hook, children: [] });
}
H.forEach(n => { if (n.parent && H.has(n.parent)) H.get(n.parent).children.push(n.id); });

const argv = process.argv.slice(2);
const ALL = argv.includes('--all');
const ONE = ALL || argv.includes('--one');     // --all is --one, once per room
const positional = argv.filter(a => !a.startsWith('--'));
const root = ALL ? 'root' : (positional[0] || 'root');
const outDir = ALL ? (positional[0] || 'exports/rooms') : null;
// How a link to another room is written. Markdown files would be: (id, text) => `[${text}](./${id}.md)`
const LINK = (id, text) => `[[${id}|${text}]]`;
if (!H.has(root)) { console.error(`no room "${root}". rooms: ${[...H.keys()].join(', ')}`); process.exit(1); }

// ---------- html -> markdown ----------
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ', '&mdash;': '—', '&ndash;': '–' };
function md(html) {
  if (!html) return '';
  let s = String(html);
  // LaTeX delimiters -> markdown-friendly dollars (do this before tag stripping)
  // (?<!\\) so the row break \\[1mm] inside a LaTeX cases-block is left alone.
  s = s.replace(/(?<!\\)\\\[/g, '\n\n$$$$').replace(/(?<!\\)\\\]/g, '$$$$\n\n');
  s = s.replace(/\\\(/g, '$').replace(/\\\)/g, '$');
  s = s.replace(/<li>/g, '\n- ').replace(/<\/li>/g, '');
  s = s.replace(/<\/(p|div|ul|ol)>/g, '\n\n').replace(/<(p|div|ul|ol)[^>]*>/g, '');
  s = s.replace(/<br\s*\/?>/g, '\n');
  s = s.replace(/<(strong|b)>/g, '**').replace(/<\/(strong|b)>/g, '**');
  s = s.replace(/<(em|i)>/g, '*').replace(/<\/(em|i)>/g, '*');
  s = s.replace(/<code>/g, '`').replace(/<\/code>/g, '`');
  s = s.replace(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>(.*?)<\/a>/gs, '[$2]($1)');
  s = s.replace(/<a\b[^>]*data-link="([^"]+)"[^>]*>(.*?)<\/a>/gs, (m, id, t) =>
    ONE && H.has(id) ? LINK(id, t.replace(/ ↓$/, '')) : t);   // the atlas's own in-text links
  s = s.replace(/<a\b[^>]*>(.*?)<\/a>/gs, '$1');
  s = s.replace(/ ↓/g, '');
  s = s.replace(/<[^>]+>/g, '');                            // anything left
  s = s.replace(/&[a-z#0-9]+;/gi, m => ENT[m] ?? m);
  return s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

// ---------- emit ----------
let out = [];
const typeLabel = n => n.type === 'topic' ? (n.children.length ? 'Topic' : 'Overview') : n.type[0].toUpperCase() + n.type.slice(1);
const bq = t => t.split('\n').map(l => '> ' + l).join('\n');

// First mention of a known term becomes a link, the way the atlas does it in-page.
// Math spans and existing links are left alone.
const termEntries = Object.entries(hd.terms || {}).filter(([, id]) => H.has(id));
const termRe = termEntries.length ? new RegExp('(?<![\\p{L}\\p{N}-])(' +
  termEntries.map(([t]) => t).sort((a, b) => b.length - a.length)
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') +
  ')(?![\\p{L}\\p{N}-])', 'giu') : null;
const termMap = new Map(termEntries.map(([t, id]) => [t.toLowerCase(), id]));
function linkify(text, used) {
  if (!ONE || !termRe) return text;
  // split off $$…$$, $…$, [[..]] and [..](..) so we never rewrite inside them
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]*?\$|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\))/g);
  return parts.map((chunk, i) => {
    if (i % 2) return chunk;                                  // the captured math / link
    termRe.lastIndex = 0;
    return chunk.replace(termRe, (m) => {
      const id = termMap.get(m.toLowerCase());
      if (!id || used.has(id)) return m;
      used.add(id);
      return LINK(id, m);
    });
  }).join('');
}

function room(id, depth) {
  const n = H.get(id);
  const used = new Set([id]);                                 // don't link a room to itself
  const h = ONE ? '#' : '#'.repeat(Math.min(depth + 1, 6));
  out.push(`${h} ${n.title}`);

  const meta = [`\`${id}\``, typeLabel(n)];
  if (n.section) meta.push(`§${n.section}`);
  if (n.reference) meta.push(n.reference);
  if (n.source) meta.push(n.source);
  out.push('*' + meta.join(' · ') + '*');

  if (n.hook) out.push(bq(md(n.hook)));                     // the door: why you'd open it
  if (n.intuition) out.push(linkify(md(n.intuition), used));
  if (n.precise) out.push('**Precisely.** ' + linkify(md(n.precise), used));
  if (n.example) out.push('**Example.** ' + linkify(md(n.example), used));
  if (n.video) out.push(`**Watch.** [${n.video.title}](${n.video.url}) — ${n.video.by}${n.video.note ? '. ' + md(n.video.note) : ''}`);

  const p = PROOFS[id];
  if (p) {
    out.push('**Derivation.**' + (p.exam ? ` *(asked: ${p.exam})*` : ' *(not seen on a past paper)*'));
    if (p.idea) out.push('*Idea.* ' + md(p.idea));
    p.steps.forEach((s, i) => {
      out.push(`${i + 1}. ${md(s.claim)}`);
      if (s.detail) out.push('   ' + linkify(md(s.detail), used).split('\n').join('\n   '));
    });
  }

  const name = cid => ONE ? LINK(cid, H.get(cid).title) : H.get(cid).title;
  const doors = n.children;
  if (ONE && n.parent && H.has(n.parent)) out.push('**Came from:** ' + name(n.parent));
  if (doors.length) out.push('**Doors from here:** ' + doors.map(name).join(' · '));

  const side = atlas.edges
    .map(e => e.from === id ? { to: e.to, r: e.reason } : e.to === id ? { to: e.from, r: e.reason } : null)
    .filter(e => e && H.has(e.to) && e.to !== n.parent && !doors.includes(e.to));
  if (side.length) out.push('**Tunnels:** ' + side.map(e => `${name(e.to)} (${e.r})`).join(' · '));

  if (!ONE) doors.forEach(c => room(c, depth + 1));
}

const today = new Date().toISOString().slice(0, 10);
const render = id => {
  out = [`<!-- exported from the atlas: room "${id}"${ONE ? ' (single room)' : ''}, ${today} -->`];
  room(id, 0);
  return out.join('\n\n') + '\n';
};

if (ALL) {
  mkdirSync(outDir, { recursive: true });
  const ids = [...H.keys()];
  for (const id of ids) writeFileSync(join(outDir, `${id}.md`), render(id));
  // An index, so the set has a way in.
  const line = id => {
    const n = H.get(id), d = (function depth(x) { let k = 0, m = H.get(x); while (m?.parent) { k++; m = H.get(m.parent); } return k; })(id);
    return `${'  '.repeat(d)}- ${LINK(id, n.title)} — ${n.hook}`;
  };
  const walk = id => [line(id), ...H.get(id).children.flatMap(walk)];
  writeFileSync(join(outDir, 'index.md'),
    `<!-- the rabbit hole, ${ids.length} rooms, ${today} -->\n\n# Rabbit hole\n\n${walk(root).join('\n')}\n`);
  console.error(`${ids.length} rooms + index.md -> ${outDir}/`);
} else {
  process.stdout.write(render(root));
}
