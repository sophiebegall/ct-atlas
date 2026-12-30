/* The two Part II papers of January 2026. No points are printed on them. */
window.OP_EXAMS = { papers: [
  { id: 'jan12', title: 'Midterm Part II · 12 Jan 2026', file: 'Control_Midterm_26_01_12.pdf', rows: [
    { q: 'Q1', topic: 'optimal', what: 'max ∫₀² (x₂ − ½u²) dt + x₂(2), x₁′ = u, x₂′ = x₁, 0 ≤ u ≤ 1: conditions, u*, x*', method: 'Quadratic cost: solve Hᵤ = 0 and cut off', node: 'clipped', practice: 'jan12-q1', key: 'u* = 1 up to t_s = 3 − √3, then u* = p₁ = t²/2 − 3t + 4' },
    { q: 'Q2', topic: 'steady', what: 'Pendulum x₁′ = x₂, x₂′ = −sin x₁ + u: linearise at (0,0) and (π,0), stabilise, conclude', method: 'Stabilise by linearising', node: 'local-stab', practice: 'jan12-q2', key: 'K = (0,−1) and K = (−2,−1), for example. Local only.' },
    { q: 'Q3', topic: 'energy', what: 'Explain the Jurdjevic–Quinn method', method: 'Jurdjevic–Quinn', node: 'jq', key: 'System, four assumptions on V, u_i = −L_gᵢV, GAS, and the idea V̇ = L_fV − Σ(L_gᵢV)²' } ] },
  { id: 'jan30', title: 'Part 2 exam · 30 Jan 2026', file: 'Control_Part_2_26_01_30.pdf', rows: [
    { q: 'Q1', topic: 'optimal', what: 'min ∫₀⁵ (4u + x₁) dt, x₁′ = u + x₂, x₂′ = −u, 0 ≤ u ≤ 2: conditions, u*, x*', method: 'Bang-bang control', node: 'bang-bang', practice: 'jan30-q1', key: 'u* = 2 on [0,1), then 0' },
    { q: 'Q2', topic: 'energy', what: 'Three states, two controls: check the Jurdjevic–Quinn assumptions, find the feedback, then bound the controls', method: 'How to find V', node: 'find-v', practice: 'jan30-q2', key: 'V = x₁⁴/4 + x₂⁴/4 + x₃²/2, u₁ = −x₁³ + x₂x₃, u₂ = −x₂³ − x₁x₃. Bounded: cut off at ±1.' },
    { q: 'Q3', topic: 'steady', what: 'State the theorem on local stabilisability through linearisation', method: 'Stabilise by linearising', node: 'local-stab', key: 'f ∈ C¹, f(x̄,ū) = 0, Kalman for (A,B) ⇒ u = ū + K(x − x̄) gives LAS' } ] },
],
/* Official list of 22 Dec 2026, Part 2. */
questions: [
  ['11', 'Brunovsky normal form', false, 'brunovsky'], ['12', 'Pole shifting theorem (case done in class)', true, 'pole-shifting'],
  ['13', 'Local stabilisability of nonlinear systems through linearisation', true, 'local-stab'], ['14', 'Necessary condition for stabilisability', false, 'brockett-cond'],
  ['15', 'Lyapunov theorem and LaSalle principle', false, 'lyapunov'], ['16', 'The Jurdjevic–Quinn method', true, 'jq'],
  ['9', 'Optimality conditions: the vectorial case, normal cone', false, 'vector-conditions'], ['10', 'Optimal portfolio', false, 'portfolio'],
  ['11', 'The Krause model and the Krause control model', false, 'krause'], ['12', 'Observability inequality for the conservative wave equation', false, 'observability'],
].map(([no, title, proof, node], i) => ({ no, title, proof, node, prof: i < 6 ? 'Palladino' : 'Pignotti' })) };
