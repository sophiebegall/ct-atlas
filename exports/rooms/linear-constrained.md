<!-- exported from the atlas: room "linear-constrained" (single room), 2026-12-18 -->

# Linear systems with constrained controls

*`linear-constrained` · Theorem · §1.2 · Thm. 2.10 · Palladino notes (typed)*

> What if u is not allowed to be huge?

$u=0$ gives the free trajectory ending at $e^{AT}x_0$; small controls around $0$ produce a small ball around that point, in every direction because of [Kalman](./kalman-cor.md).

**Precisely.** For $\dot x=Ax+Bu$, $u(t)\in U\subsetneq\mathbb R^m$: if $0\in\operatorname{int}U$ and Kalman holds, then for each $x_0$ and $T>0$ the system is **locally** controllable at $e^{AT}x_0$.

**Example.** $\dot x=u$, $|u|\le1$: from $0$ you reach $[-T,T]$, a neighbourhood of $e^{0}\cdot0=0$, but not all of $\mathbb R$.

**Came from:** [Kalman rank condition](./kalman-cor.md)

**Tunnels:** [Local controllability](./local-ctrl.md) (Conclusion is local controllability at e^{AT}x₀.)
