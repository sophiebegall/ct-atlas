// Part II shell: five views, one "back" trail, exam map, about dialog.
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const VIEWS = { hole: '#rabbit-hole-view', practice: '#practice-view', arena: '#battle-arena-view', cards: '#cards-view', map: '#exam-map-view' };
  const TABS = { hole: '#hole-tab', practice: '#practice-tab', arena: '#arena-tab', cards: '#cards-tab', map: '#map-tab' };
  const LABEL = { hole: 'the rabbit hole', practice: 'practice', arena: 'the Method Arena', cards: 'the definitions', map: 'the exam map' };
  let view = 'hole';
  const trail = [], back = $('#study-back');

  function setView(next) {
    view = next;
    Object.entries(VIEWS).forEach(([k, sel]) => { $(sel).hidden = k !== next; });
    Object.entries(TABS).forEach(([k, sel]) => { $(sel).classList.toggle('active', k === next); $(sel).setAttribute('aria-pressed', k === next); });
    if (next === 'hole') window.CT_HOLE.render();
    if (next === 'arena') window.CT_BATTLE_ARENA.render();
    if (next === 'map') renderMap();
  }
  const updateBack = () => { $('#study-return').hidden = !trail.length; if (trail.length) back.textContent = '← Back to ' + LABEL[trail.at(-1).view]; };
  Object.entries(TABS).forEach(([k, sel]) => $(sel).addEventListener('click', () => {
    trail.length = 0; updateBack();
    if (k === 'practice') window.OP_PROBLEMS.reset();
    if (k === 'cards') window.CT2_DECK.reset();
    setView(k); window.scrollTo({ top: 0 });
  }));

  function openStudy(kind, id) {
    if (kind !== 'problem' && !window.CT_HOLE.has(id)) return;
    trail.push({ view, room: window.CT_HOLE.current(), practice: window.OP_PROBLEMS.snapshot(), cards: window.CT2_DECK.snapshot(), scroll: scrollY });
    updateBack();
    if (kind === 'practice-room') { window.OP_PROBLEMS.openRoom(id); setView('practice'); window.scrollTo({ top: 0 }); }
    else if (kind === 'cards-room') { window.CT2_DECK.openRoom(id); setView('cards'); window.scrollTo({ top: 0 }); }
    else if (kind === 'problem') { setView('practice'); window.OP_PROBLEMS.openProblem(id); }
    else { setView('hole'); window.CT_HOLE.open(id, 'side'); }
  }
  back.addEventListener('click', () => {
    const p = trail.pop(); if (!p) return;
    window.OP_PROBLEMS.restore(p.practice); window.CT2_DECK.restore(p.cards);
    setView(p.view);
    if (p.view === 'hole') window.CT_HOLE.open(p.room, 'side');
    updateBack();
    requestAnimationFrame(() => window.scrollTo({ top: p.scroll, behavior: 'instant' }));
  });

  let toastTimer;
  function toast(msg) { const t = $('#toast'); clearTimeout(toastTimer); t.textContent = msg; t.hidden = false; toastTimer = setTimeout(() => { t.hidden = true; }, 4500); }
  window.CT_VIEWS = { toast, openStudy };

  // ---------- Exam map ----------
  const MSTORE = 'ct2-exam-map-v1';
  let marks = {};
  try { marks = JSON.parse(localStorage.getItem(MSTORE) || '{}') || {}; } catch {}
  const TOPIC = { optimal: 'Optimal control', steady: 'Linearising', energy: 'Energy' };
  const markBtns = k => `<span class="em-state">${[['method', 'Method ✓'], ['done', 'Solved ✓']].map(([v, l]) => `<button data-mark="${k}" data-value="${v}" class="${marks[k] === v ? 'on' : ''}" aria-pressed="${marks[k] === v}">${l}</button>`).join('')}</span>`;
  function renderMap() {
    const E = window.OP_EXAMS, keys = E.papers.flatMap(p => p.rows.map(r => p.id + ' ' + r.q));
    $('#exam-map-view').innerHTML = `
      <div class="em-head"><div><span class="eyebrow">TWO PART II PAPERS · ONE QUESTION LIST</span><h1>Exam map.</h1>
        <p>Both papers have the same shape: one optimal control problem, one feedback to find, one theorem to state or method to explain. Neither asks for a proof. Mark “Solved” only when you did it closed-notes.</p></div>
        <div class="em-totals"><div class="em-tot"><strong>${keys.filter(k => marks[k] === 'done').length} / ${keys.length}</strong><span>solved</span></div></div></div>
      <div class="em-wrap">${E.papers.map(p => `<section class="em-paper"><div class="em-paper-head"><h2>${esc(p.title)}</h2><small>${esc(p.file)}</small></div>
        ${p.rows.map(r => `<div class="em-row"><span class="em-q">${esc(r.q)}</span>
          <span class="em-what">${esc(r.what)}<details class="em-key"><summary>Result</summary>${esc(r.key)}</details></span>
          <span class="em-method"><span class="em-chip ${r.topic === 'energy' ? 'wave' : ''}">${TOPIC[r.topic]}</span><button data-room="${esc(r.node)}">${esc(r.method)} →</button>${r.practice ? `<button data-problem="${esc(r.practice)}">Work on it →</button>` : ''}</span>
          ${markBtns(p.id + ' ' + r.q)}</div>`).join('')}</section>`).join('')}
        ${['Palladino', 'Pignotti'].map(prof => `<section class="em-paper"><div class="em-paper-head"><h2>Question list, Part 2 · ${prof}</h2><small>22 Dec 2026</small></div><ul class="em-list">${E.questions.filter(q => q.prof === prof).map(q => `<li><span class="em-q">${q.no}</span><button data-room="${q.node}">${esc(q.title)}</button>${q.proof ? '<span class="em-proof">with proof</span>' : ''}</li>`).join('')}</ul></section>`).join('')}
        <p class="subtle">Marks are saved in this browser only.</p></div>`;
  }
  $('#exam-map-view').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.room) openStudy('hole', b.dataset.room);
    else if (b.dataset.problem) openStudy('problem', b.dataset.problem);
    else if (b.dataset.mark) {
      const k = b.dataset.mark; marks[k] === b.dataset.value ? delete marks[k] : marks[k] = b.dataset.value;
      try { localStorage.setItem(MSTORE, JSON.stringify(marks)); } catch {}
      renderMap();
    }
  });

  // ---------- About ----------
  const dialog = $('#source-dialog');
  $('#about').addEventListener('click', () => {
    $('#source-content').innerHTML = `<article class="source-body"><h2>CT Atlas, Part II</h2>
      <p>Stabilisation (Palladino), and optimal control with several states and models (Pignotti). <a href="../">Part I is here.</a></p>
      <h3>Sources</h3><ul class="source-list"><li>Lecture notes, typed: Palladino sections 4–5, Pignotti from the ℝⁿ framework on</li><li>E. Trélat, Control in Finite and Infinite Dimensions, ch. 3 and section 5.2.4</li><li>Question list of 22 Dec 2026, Part 2</li><li>Homework of 22 Dec 2026 (Pignotti) and the 2025 exercise classes</li><li>The Part II papers of 12 and 30 Jan 2026</li></ul>
      <h3>Worth knowing</h3><p>Explanations and worked answers are AI-written study material, not official solutions. Where the notes have a misprint or a different sign convention, the room or exercise says so. The observability inequality is not in the typed notes; that room follows Trélat.</p><p>Progress is saved in this browser only.</p></article>`;
    dialog.showModal();
  });
  $('#close-dialog').addEventListener('click', () => dialog.close());
  setView('hole');
})();
