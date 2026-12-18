<!-- exported from the atlas: room "tv-constrained" (single room), 2026-12-18 -->

# Time-varying systems with constraints

*`tv-constrained` · Theorem · §1.3 · Thm. 2.18 · Palladino notes (typed)*

> Bounded controls again, now time-varying.

Same pattern as Thm. 2.10: constraints turn "global" into "local around the free trajectory".

**Precisely.** With $0\in\operatorname{int}U$: (1) [locally controllable](./local-ctrl.md) in time $T$ at $M(T,t_0)x_0$ $\iff G_T$ invertible; (2) if $A,B\in C^\infty$ and the $B_k$ span $\mathbb R^n$ at some $t$, locally controllable at $M(T,t_0)x_0$ (converse for analytic data).

**Example.** $B(t)=(0,t)^T$ example with $|u|\le1$: locally controllable around $M(T,0)x_0$.

**Came from:** [Gramian criterion](./gramian.md)
