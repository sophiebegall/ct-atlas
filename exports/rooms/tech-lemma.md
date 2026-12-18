<!-- exported from the atlas: room "tech-lemma" (single room), 2026-12-18 -->

# Technical lemma: derivative of the endpoint map

*`tech-lemma` · Proposition · §1.4 · Lemma 3.1 · Palladino notes (typed)*

> The derivative of "where you end up".

Perturb the control a little: the state moves along the [linearized system](./lin-topic.md) driven by $D_uf\,\Delta u$.

**Precisely.** $f\in C^1$. For bounded $\Delta u$, $\varepsilon\mapsto x(t,u+\varepsilon\Delta u)$ is differentiable and

$$\partial_\varepsilon x(t,u+\varepsilon\Delta u)|_{\varepsilon=0}=\int_0^tM(t,s)D_uf(x(s,u),u(s))\Delta u(s)\,ds,$$

 with $M$ the [fundamental matrix](./fundamental-matrix.md) of $\dot v=D_xf(x(t,u),u)v$.

**Example.** At an equilibrium $(\bar x,0)$: $M(t,s)=e^{(t-s)A}$, and the formula is the [Kalman](./kalman-cor.md) reachable map.

**Came from:** [Linearization theorem](./linearization-thm.md)
