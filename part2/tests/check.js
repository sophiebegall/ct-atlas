// node tests/check.js — data links, every formula through KaTeX, then all views in a real browser
// at desktop and phone width. Needs playwright. Screenshots go to $SHOTS if set.
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const dir = path.join(__dirname, '..'), site = path.join(dir, '..'), errors = [], fail = m => errors.push(m);
const ctx = { window: {} }; vm.createContext(ctx);
['data', 'hole-data', 'proof-data', 'battle-data', 'practice-data', 'cards-data', 'exam-data'].forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f + '.js'), 'utf8'), ctx));
const w = ctx.window, katex = require(path.join(dir, '../vendor/katex/katex.min.js'));
const ids = new Set(w.CT_HOLE_DATA.tree.map(t => t.id));
const room = (id, where) => ids.has(id) || fail(`unknown room ${id} in ${where}`);
w.CT_HOLE_DATA.tree.forEach(t => { if (t.parent) room(t.parent, 'tree'); if (!w.RFA_DATA.nodes.some(n => n.id === t.id) && !w.CT_HOLE_DATA.extra[t.id]) fail('no content for ' + t.id); });
w.RFA_DATA.nodes.forEach(n => room(n.id, 'data'));
w.RFA_DATA.edges.forEach(e => { room(e.from, 'edges'); room(e.to, 'edges'); });
Object.values(w.CT_HOLE_DATA.terms).forEach(id => room(id, 'terms'));
Object.keys(w.CT_PROOFS).forEach(id => room(id, 'proofs'));
w.CT_BATTLE.forEach(b => room(b.node, 'arena ' + b.name));
[...w.OP_PRACTICE, ...w.CT2_CARDS].forEach(p => p.rooms.forEach(r => room(r, p.id)));
w.OP_EXAMS.papers.forEach(p => p.rows.forEach(r => { room(r.node, p.id); if (r.practice && !w.OP_PRACTICE.some(x => x.id === r.practice)) fail('no exercise ' + r.practice); }));
w.OP_EXAMS.questions.forEach(q => room(q.node, 'question ' + q.no));
w.CT2_CARDS.forEach(c => w.CT2_STEPS.some(([id]) => id === c.step) || fail('no step for card ' + c.id));
let formulas = 0;
(function walk(v, at) {
  if (typeof v === 'string') {
    const re = at.startsWith('battle') ? /\$([^$]+)\$/g : /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;
    for (const m of v.matchAll(re)) { formulas++; try { katex.renderToString((m[1] ?? m[2]).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), { throwOnError: true, strict: 'ignore' }); } catch (e) { fail(at + ': ' + e.message); } }
    if (!at.startsWith('battle') && /<(?![/a-z])|<[a-z]+[^a-z >0-9]/.test(v.replace(/<\/?[a-z][a-z0-9]*( [^<>]*)?>/g, ''))) for (const m of v.matchAll(/<[a-z](?![a-z0-9]*[ >])/g)) fail(at + ': "<" read as a tag near ' + v.slice(m.index, m.index + 30));
  } else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, at + '.' + k));
})({ data: w.RFA_DATA.nodes, extra: w.CT_HOLE_DATA.extra, proofs: w.CT_PROOFS, practice: w.OP_PRACTICE, guide: w.OP_GUIDE, cards: w.CT2_CARDS }, 'text');
w.CT_BATTLE.forEach((b, i) => Object.values(b).flat().forEach(s => { for (const m of s.matchAll(/\$([^$]+)\$/g)) { formulas++; try { katex.renderToString(m[1], { throwOnError: true }); } catch (e) { fail('battle ' + i + ': ' + e.message); } } }));

(async () => {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, r) => { const f = path.join(site, q.url === '/part2/' ? 'part2/index.html' : decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] || 'text/plain' }); r.end(b); }); }).listen(0);
  const url = 'http://127.0.0.1:' + srv.address().port + '/part2/', browser = await require('playwright').chromium.launch();
  const jobs = [['desktop', 1280, 850], ['phone', 390, 844]].flatMap(v => ['rooms0', 'rooms1', 'practice', 'cards', 'arena'].map(part => [...v, part]));
  await Promise.all(jobs.map(async ([name, width, height, part]) => {
    const page = await browser.newPage({ viewport: { width, height } });
    page.setDefaultTimeout(15000);
    page.on('pageerror', e => fail(name + ' JS: ' + e.message)); page.on('console', m => { if (m.type() === 'error') fail(name + ' console: ' + m.text()); });
    const shot = n => process.env.SHOTS && page.screenshot({ path: `${process.env.SHOTS}/${name}-${n}.png` });
    const look = async where => {
      const r = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, bad: document.querySelectorAll('.katex-error').length, raw: /\\[([]|\\frac|\\ell/.test([...document.querySelectorAll('main,section')].filter(s => !s.hidden).map(s => { const c = s.cloneNode(true); c.querySelectorAll('.katex').forEach(k => k.remove()); return c.textContent; }).join(' ')) }));
      if (r.over > 1) fail(`${name} ${where}: ${r.over}px too wide`); if (r.bad) fail(`${name} ${where}: katex error`); if (r.raw) fail(`${name} ${where}: raw TeX visible`);
    };
    await page.goto(url);
    if (part === 'rooms0') { await look('home'); await shot('home'); }
    if (part.startsWith('rooms')) for (const id of [...ids].filter((_, i) => i % 2 === +part[5])) {
      await page.evaluate(id => { window.CT_HOLE.open(id); document.querySelectorAll('.rh-part').forEach(d => { d.open = true; }); }, id);
      if (w.CT_PROOFS[id]) { await page.click('.rh-proof-btn'); await page.click('.rh-proof-btn'); const all = page.locator(`[data-proof="${w.CT_PROOFS[id].steps.length + 1}"]`).last(); await all.click(); await page.click('[data-openall]'); }
      await look('room ' + id); if (id === 'jq') await shot('room');
    }
    if (part === 'practice') {
    await page.evaluate(() => window.CT_HOLE.open('jq'));
    await page.click('[data-practice-room]'); if (!(await page.isVisible('#practice-view'))) fail(name + ': room → practice');
    await page.click('#study-back'); if (await page.evaluate(() => window.CT_HOLE.current()) !== 'jq') fail(name + ': back lost the room');
    await page.click('#practice-tab'); await shot('practice'); await page.click('[data-filter="all"]');
    if (await page.locator('.practice-problem').count() !== w.OP_PRACTICE.length) fail(name + ': practice count');
    await page.evaluate(() => document.querySelectorAll('#practice-view details').forEach(d => { d.open = true; })); await look('practice'); await page.locator('#problem-jan30-q2').scrollIntoViewIfNeeded(); await shot('practice-open');
    }
    if (part === 'cards') {
    await page.click('#cards-tab'); await page.click('[data-mode="all"]');
    for (const c of w.CT2_CARDS) { await page.click('[data-turn]'); await look('card ' + c.id); if (c.id === 'jq-ass') await shot('cards'); await page.click('[data-know="1"]'); }
    if ((await page.textContent('#cards-view .practice-heading')).indexOf(`${w.CT2_CARDS.length} of ${w.CT2_CARDS.length} solid`) < 0) fail(name + ': cards solid');
    }
    if (part === 'arena') {
    await page.click('#arena-tab');
    for (let i = 0; i < w.CT_BATTLE.length; i++) { await page.click('[data-ba-action="reveal"]'); await page.evaluate(() => { document.querySelector('.ba-solution').open = true; }); await look('arena ' + i); if (!i) await shot('arena'); await page.click('[data-ba-action="next"]'); }
    await page.click('#map-tab'); await look('map'); await shot('map');
    await page.click('#exam-map-view [data-room]'); if (!(await page.isVisible('#rabbit-hole-view'))) fail(name + ': map → room');
    await page.click('#study-back'); await page.click('#exam-map-view [data-problem]'); if (!(await page.isVisible('#problem-jan12-q1 .practice-body'))) fail(name + ': map → exercise');
    }
    await page.close();
  }));
  await browser.close(); srv.close();
  console.log(`${ids.size} rooms · ${Object.keys(w.CT_PROOFS).length} proofs · ${w.OP_PRACTICE.length} exercises · ${w.CT2_CARDS.length} cards · ${w.CT_BATTLE.length} encounters · ${formulas} formulas`);
  console.log(errors.length ? 'FAILED\n' + [...new Set(errors)].join('\n') : 'all checks passed'); process.exit(errors.length ? 1 : 0);
})();
