<!-- exported from the atlas: room "which-theorem" (single room), 2026-12-18 -->

# Which controllability theorem applies?

*`which-theorem` · Proposition · §1.8 · decision table · Palladino prep notes*

> Given a system: which theorem do you reach for?

Two questions decide it: is there drift, and are the controls bounded?

**Precisely.** Linear autonomous → [Kalman](./kalman-cor.md). Linear time-varying → [Gramian](./gramian.md) or $B_k$. Nonlinear at equilibrium → [linearize](./lin-topic.md) + Kalman. [Driftless](./driftless-topic.md) → [Lie algebra](./lie-algebra.md) of $g_i$ ([Chow](./chow-local.md)). Drift, $U=\mathbb R^m$ → Lie algebra of $g_i$ only. Drift, bounded $U$, $f$ [recurrent](./weakly-recurrent.md) → Lie algebra of $f,g_i$. Not recurrent → only [Krener](./krener.md).

**Example.** $\dot x=y^3,\dot y=u$, $|u|\le1$: drift $(y^3,0)$ not recurrent ⇒ Krener only, or construct by hand.

**Came from:** [Exam moves for Q2](./q2-topic.md)

**Tunnels:** [Controllability with weakly recurrent drift](./recurrent-drift.md) (The decision table ends at the recurrent-drift theorem for Q2.) · [Linearization theorem](./linearization-thm.md) (Nonlinear systems at equilibria: linearize first.)
