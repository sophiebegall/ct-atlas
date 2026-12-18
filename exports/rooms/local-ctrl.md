<!-- exported from the atlas: room "local-ctrl" (single room), 2026-12-18 -->

# Local controllability

*`local-ctrl` · Definition · §1.1 · Def. 2.9 · Palladino notes (typed)*

> Can you at least move a little in every direction?

You can't reach everything, but you can reach a whole ball around $x_1$: small corrections in every direction are possible.

**Precisely.** The system is **locally controllable from $x_0$ in time $T>0$ at $x_1$** if there is an open neighbourhood $N$ of $x_1$ with $N\subset\mathcal R_{x_0,T}$.

**Example.** $\dot x=Ax+Bu$ with [Kalman](./kalman-cor.md) and $0\in\operatorname{int}U$: locally controllable at $e^{AT}x_0$.

**Came from:** [Reachable set](./reachable-set.md)

**Doors from here:** [Small-time local controllability (STLC)](./stlc.md)

**Tunnels:** [Linear systems with constrained controls](./linear-constrained.md) (Conclusion is local controllability at e^{AT}x₀.)
