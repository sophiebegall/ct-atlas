// The tree: [id, parentId, hook]. ids are rooms in data.js, except the hubs in `extra`.
(function () {
  const R = String.raw;
  const tree = [
    ['root', null, 'Part I was about getting there. How do you stay?'],
    ['steady', 'root', 'What does it take to hold a system at rest?'],
    ['stability', 'steady', 'Nudge it. Does it stay close, and does it come back?'],
    ['feedback', 'steady', 'A plan breaks when the wind blows. A rule does not.'],
    ['linear', 'steady', 'x′ = Ax + Bu: you may choose the eigenvalues yourself.'],
    ['hurwitz', 'linear', 'One sign decides whether everything dies out.'],
    ['routh', 'hurwitz', 'The signs of the roots, without the roots.'],
    ['lyap-eq', 'hurwitz', 'Find the ruler in which every solution shrinks all the time.'],
    ['brunovsky', 'linear', 'Every controllable system is one long chain of derivatives.'],
    ['pole-shifting', 'brunovsky', 'Name your eigenvalues, and there is a feedback for them.'],
    ['decomposition', 'pole-shifting', 'And what if there is a part you cannot reach?'],
    ['local-stab', 'steady', 'Zoom in, solve the linear problem, zoom out. How much survives?'],
    ['brockett-cond', 'steady', 'You can reach every point, and still no rule can hold one.'],

    ['energy', 'root', 'Can you prove stability without solving anything?'],
    ['lyapunov', 'energy', 'A landscape in which the system never walks uphill.'],
    ['lasalle', 'lyapunov', 'The energy stands still for a moment. Is it stuck?'],
    ['lie-derivative', 'energy', 'How fast does V change if I follow the arrows of g?'],
    ['jq', 'energy', 'Add friction exactly where friction is missing.'],
    ['find-v', 'jq', 'Everything depends on a good V. Where do you get one?'],
    ['saturation', 'jq', 'And if the motor has a maximum?'],
    ['prey', 'jq', 'Foxes and rabbits circle forever. Can you calm them down?'],

    ['optimal', 'root', 'Several states, a limited control. What is the best you can do?'],
    ['vector-conditions', 'optimal', 'One price for each state, computed backwards.'],
    ['normal-cone', 'vector-conditions', 'What replaces “derivative = 0” when you stand at a wall?'],
    ['bang-bang', 'optimal', 'Full power or nothing. When do you switch?'],
    ['clipped', 'bang-bang', 'What if power gets expensive?'],
    ['portfolio', 'bang-bang', 'Buy, sell, or wait: why waiting can be optimal.'],

    ['models', 'root', 'Opinions, epidemics, a vibrating string.'],
    ['krause', 'models', 'Everyone listens to everyone. Do they end up agreeing?'],
    ['krause-control', 'krause', 'Is it enough to talk to one person at a time?'],
    ['sir', 'models', 'You cannot solve it. What can you still say about the best strategy?'],
    ['observability', 'models', 'You see only one end of the string. Do you know the whole motion?'],
  ];
  const extra = {
    root: { title: 'Holding on', type: 'topic',
      intuition: R`<p>Part I asked where a system can go and what the best way there is. Part II asks how to <strong>stay</strong>: how to choose a rule \(u(x)\) that brings the system back whenever something disturbs it.</p><p>Four doors:</p><ul><li><strong>Steady:</strong> what stability means, and how to get it by linearising.</li><li><strong>Energy:</strong> Lyapunov, LaSalle and Jurdjevic–Quinn. Stability without solving anything.</li><li><strong>Optimal:</strong> Pignotti’s part, now with several states and a bounded control.</li><li><strong>Models:</strong> opinions, epidemics, and a string.</li></ul>` },
    steady: { title: 'Steady', type: 'topic', section: 'Palladino 4',
      intuition: R`<p>A pencil on its tip is an equilibrium. It just does not last. A hand under it, moving a little all the time, makes it last. The hand is a feedback.</p><p>For linear systems the answer is complete: if you can control it, you can stabilise it. For nonlinear systems you zoom in and use the linear answer, as long as you stay close.</p>` },
    linear: { title: 'Linear systems', type: 'topic', section: 'Palladino 4',
      intuition: R`<p>With \(u=Kx\) the system \(\dot x=Ax+Bu\) becomes \(\dot x=(A+BK)x\). Everything is then a question about the eigenvalues of \(A+BK\). How do you test them, and how freely can you choose them?</p>` },
    energy: { title: 'Energy', type: 'topic', section: 'Palladino 5',
      intuition: R`<p>You rarely can solve a nonlinear system. But you can often find a quantity that only goes down. Then the system has to end up where it can go no further down.</p><p>And if it does not go down by itself, the control can help. That is the whole idea of Jurdjevic–Quinn.</p>` },
    optimal: { title: 'Optimal control with several states', type: 'topic', section: 'Pignotti, Rⁿ',
      intuition: R`<p>Part I had one state and one price \(\lambda\). Now there are \(n\) states and \(n\) prices, and the control is confined to an interval. The best choice is then often at the edge of the interval.</p><p>The exercises all follow one route: Hamiltonian, prices backwards, sign of \(H_u\), state forwards.</p>` },
    models: { title: 'Three models', type: 'topic', section: 'Pignotti',
      intuition: R`<p>Three places where the ideas are put to work. The variance of opinions is a Lyapunov function. The vaccination rate is a cut-off control. And a string shows what controllability becomes when the state is a function.</p>` },
  };
  const terms = {
    'stable': 'stability', 'asymptotically stable': 'stability', 'locally asymptotically stable': 'stability', 'globally asymptotically stable': 'stability', 'LAS': 'stability', 'GAS': 'stability',
    'feedback': 'feedback', 'closed loop': 'feedback', 'Hurwitz': 'hurwitz', 'Routh–Hurwitz': 'routh',
    'Brunovsky form': 'brunovsky', 'pole shifting': 'pole-shifting', 'Lyapunov equation': 'lyap-eq',
    'linearising': 'local-stab', 'linearisation': 'local-stab', 'Lyapunov function': 'lyapunov', 'proper': 'lyapunov', 'LaSalle': 'lasalle', 'positively invariant': 'lasalle',
    'Jurdjevic–Quinn': 'jq', 'conserved quantity': 'find-v', 'Hamiltonian': 'vector-conditions', 'prices': 'vector-conditions',
    'normal cone': 'normal-cone', 'switching function': 'bang-bang', 'bang-bang': 'bang-bang', 'variance': 'krause', 'consensus': 'krause', 'sparse control': 'krause-control',
  };
  window.CT_HOLE_DATA = { tree: tree.map(([id, parent, hook]) => ({ id, parent, hook })), extra, terms };
})();
