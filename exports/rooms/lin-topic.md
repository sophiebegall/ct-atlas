<!-- exported from the atlas: room "lin-topic" (single room), 2026-12-18 -->

# Linearization

*`lin-topic` · Topic · §1.4 · §3.1 · Palladino notes (typed)*

> Zoom in until the system looks linear.

Near the equilibrium, the [endpoint map](./tech-lemma.md) behaves like its derivative, which is the linear system's endpoint map.

**Precisely.** For $\dot x=f(x,u)$, linearize at an equilibrium $(\bar x,0)$: $A=D_xf(\bar x,0)$, $B=D_uf(\bar x,0)$.

**Example.** Population model $\dot x=x(1-x)(x-\theta),\ \dot\theta=u$: controllable at $(\bar\theta,\bar\theta)$ for $0<\bar\theta<1$.

**Came from:** [Nonlinear systems](./ctrl-nonlinear.md)

**Doors from here:** [Linearization theorem](./linearization-thm.md)
