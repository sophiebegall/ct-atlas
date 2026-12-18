<!-- exported from the atlas: room "which-theorem" (single room), 2026-12-18 -->

# Which controllability theorem applies?

*`which-theorem` · Proposition · §1.8 · decision table · Palladino prep notes*

> Given a system: which theorem do you reach for?

Two questions decide it: is there drift, and are the controls bounded?

**Precisely.** Linear autonomous → [[kalman-cor|Kalman]]. Linear time-varying → [[gramian|Gramian]] or $B_k$. Nonlinear at equilibrium → [[lin-topic|linearize]] + Kalman. [[driftless-topic|Driftless]] → [[lie-algebra|Lie algebra]] of $g_i$ ([[chow-local|Chow]]). Drift, $U=\mathbb R^m$ → Lie algebra of $g_i$ only. Drift, bounded $U$, $f$ [[weakly-recurrent|recurrent]] → Lie algebra of $f,g_i$. Not recurrent → only [[krener|Krener]].

**Example.** $\dot x=y^3,\dot y=u$, $|u|\le1$: drift $(y^3,0)$ not recurrent ⇒ Krener only, or construct by hand.

**Came from:** [[q2-topic|Exam moves for Q2]]

**Tunnels:** [[recurrent-drift|Controllability with weakly recurrent drift]] (The decision table ends at the recurrent-drift theorem for Q2.) · [[linearization-thm|Linearization theorem]] (Nonlinear systems at equilibria: linearize first.)
