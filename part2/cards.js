// Definition cards: think, turn, mark. Decks follow the study order.
(() => {
  const root = document.querySelector('#cards-view'), all = window.CT2_CARDS, steps = window.CT2_STEPS;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const STORE = 'ct2-cards-v1';
  let known = {}; try { known = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch {}
  let mode = '1', room = null, deck = [], i = 0, turned = false;
  const modes = [...steps, ['weak', 'Not solid yet'], ['all', 'All']];
  function start(m, r = null) {
    mode = m; room = r; i = 0; turned = false;
    deck = r ? all.filter(c => c.rooms.includes(r)) : m === 'weak' ? all.filter(c => !known[c.id]) : m === 'all' ? [...all] : all.filter(c => c.step === m);
    render();
  }
  function render(focus) {
    const c = deck[i], next = steps[steps.findIndex(([id]) => id === mode) + 1];
    root.innerHTML = `<div class="practice-heading"><h1>Definitions</h1><p>Say it out loud or write it down, then turn the card. ${all.filter(x => known[x.id]).length} of ${all.length} solid.</p></div>
      <div class="practice-filters" role="group" aria-label="Choose a deck">${modes.map(([id, t]) => `<button class="secondary" data-mode="${id}" aria-pressed="${mode === id && !room}">${esc(t)}</button>`).join('')}</div>
      ${room ? `<p class="subtle">Cards for the room “${esc(window.CT_HOLE.title(room))}”</p>` : ''}
      ${!c ? `<article class="sv-flashcard"><h2 tabindex="-1">${deck.length ? 'Deck done ✓' : 'Nothing left here ✓'}</h2><div class="tf-choice">${deck.length ? '<button class="primary" data-again>Once more</button>' : ''}${next && !room ? `<button class="secondary" data-mode="${next[0]}">Next deck: ${esc(next[1])}</button>` : ''}</div></article>`
      : `<article class="sv-flashcard tf-card"><small>${i + 1} / ${deck.length}${known[c.id] ? ' · ✓ solid' : ''}</small><h2 class="tf-statement" tabindex="-1">${c.front}</h2>
        ${!turned ? '<div class="tf-choice"><button class="primary" data-turn>Turn the card</button></div>'
        : `<section class="tf-verdict" tabindex="-1">${c.back}</section><div class="study-chip-list">${c.rooms.map(id => `<button class="study-chip" data-room="${id}">↗ ${esc(window.CT_HOLE.title(id))}</button>`).join('')}</div>
          <div class="tf-choice"><button class="primary" data-know="1">Got it</button><button class="secondary" data-know="0">Not yet</button></div>`}</article>`}`;
    window.OP_MATH(root);
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true });
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.mode) start(d.mode);
    else if ('again' in d) start(mode, room);
    else if ('turn' in d) { turned = true; render('.tf-verdict'); }
    else if (d.know) { d.know === '1' ? known[deck[i].id] = 1 : delete known[deck[i].id]; try { localStorage.setItem(STORE, JSON.stringify(known)); } catch {} i++; turned = false; render('h2'); }
    else if (d.room) window.CT_VIEWS.openStudy('hole', d.room);
  });
  window.CT2_DECK = { openRoom: id => start('all', id), reset: () => { if (room) start('1'); }, snapshot: () => ({ mode, room, deck, i, turned }), restore: s => { ({ mode, room, deck, i, turned } = s); render(); } };
  start('1');
})();
