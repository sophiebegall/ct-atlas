<!-- exported from the atlas: room "bang-bang" (single room), 2026-12-18 -->

# Bang-bang control

*`bang-bang` · Proposition · §2.6 · §7.4 Exercise · Pignotti notes (typed)*

> H linear in u: always slam to a bound.

No penalty on $u$ ⇒ no reason to be moderate: full on or full off.

**Precisely.** If $H$ is linear in $u$, $H_u$ doesn't contain $u$: $u^*$ sits at a bound, determined by the sign of the switching function $H_u(t)$, switching where $H_u(t)=0$.

**Example.** $\min\int_0^5(4u+x_1)$, $0\le u\le1$: $H_u=-\frac12(t^2-8t+7)$, $u^*=1$ on $[0,1]$, $0$ on $(1,5]$.

**Came from:** [Optimality conditions with bounds](./bounded-conditions.md)
