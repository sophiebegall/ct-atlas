// Practice: recipe box + exercises, filterable by exam type or by room.
(() => {
  const root = document.querySelector('#practice-view'), data = window.OP_PRACTICE;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NAMES = { optimal: 'OPTIMAL CONTROL', steady: 'LINEARISING', energy: 'ENERGY', models: 'MODELS' };
  const FILTERS = [['energy', 'Q2 · Jurdjevic–Quinn'], ['steady', 'Q2 · Linearising'], ['optimal', 'Q1 · Optimal control'], ['models', 'Krause & SIR'], ['more', 'More exercises'], ['all', 'All']];
  const STORE = 'ct2-practice-v1';
  let done = {}; try { done = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch {}
  let filter = 'energy', room = null;

  const shown = () => data.filter(p => room ? p.rooms.includes(room) : filter === 'all' || (filter === 'more' ? !p.exam : p.exam && p.topic === filter));
  function render() {
    const list = shown();
    root.innerHTML = `<div class="practice-heading"><h1>Practice</h1><p>${data.length} exercises: both 2026 papers, the December homework, and examples from the notes and Trélat. Try it on paper first; the hint comes before the answer. ${Object.keys(done).length} done alone.</p></div>
      <details class="wave-guide"><summary><span class="eyebrow">THE THREE RECIPES</span><h2>What to do for each question type</h2></summary><div class="practice-body">${window.OP_GUIDE}</div></details>
      <div class="practice-filters" role="group" aria-label="Filter exercises">${FILTERS.map(([id, t]) => `<button class="secondary" data-filter="${id}" aria-pressed="${filter === id && !room}">${t}</button>`).join('')}</div>
      <p class="subtle">${list.length} exercise${list.length === 1 ? '' : 's'}${room ? ' for the room “' + esc(window.CT_HOLE.title(room)) + '”' : ''}</p>
      <div class="practice-list">${list.map(p => `<details class="practice-problem" id="problem-${p.id}"><summary><span class="eyebrow">${NAMES[p.topic]}${done[p.id] ? ' · ✓ DONE' : ''}</span><h2>${esc(p.title)}</h2><span class="subtle">${esc(p.source)}</span></summary><div class="practice-body">
        <section class="practice-statement">${p.statement}</section>${p.flag ? `<p class="subtle">⚠︎ ${esc(p.flag)}</p>` : ''}
        <details class="practice-hint"><summary>Hint</summary>${p.hint}</details><details class="practice-solution"><summary>Worked answer</summary>${p.answer}</details>
        <p><button class="secondary" data-done="${p.id}" aria-pressed="${!!done[p.id]}">${done[p.id] ? '✓ Solved alone' : 'Mark: solved alone'}</button></p>
        <div class="study-chip-list">${p.rooms.map(id => `<button class="study-chip" data-room="${id}">↗ ${esc(window.CT_HOLE.title(id))}</button>`).join('')}</div>
      </div></details>`).join('')}</div>`;
    window.OP_MATH(root);
  }
  const snapshot = () => ({ filter, room, open: [...root.querySelectorAll('details')].map(d => d.open) });
  const restore = s => { ({ filter, room } = s); render(); [...root.querySelectorAll('details')].forEach((d, i) => { d.open = !!s.open[i]; }); };
  root.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]'), d = e.target.closest('[data-done]'), r = e.target.closest('[data-room]');
    if (f) { filter = f.dataset.filter; room = null; render(); root.querySelector(`[data-filter="${filter}"]`).focus(); }
    else if (d) {
      const id = d.dataset.done; done[id] ? delete done[id] : done[id] = 1;
      try { localStorage.setItem(STORE, JSON.stringify(done)); } catch {}
      restore(snapshot()); root.querySelector(`[data-done="${id}"]`).focus({ preventScroll: true });
    } else if (r) window.CT_VIEWS.openStudy('hole', r.dataset.room);
  });
  window.OP_PROBLEMS = { snapshot, restore, openProblem: id => { room = null; filter = 'all'; render(); const d = root.querySelector('#problem-' + id); d.open = true; requestAnimationFrame(() => d.scrollIntoView({ block: 'start' })); }, openRoom: id => { room = id; render(); }, reset: () => { room = null; render(); } };
  render();
})();
