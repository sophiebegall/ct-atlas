<!-- exported from the atlas: room "reachable-set" (single room), 2026-12-18 -->

# Reachable set

*`reachable-set` · Definition · §1.1 · §2.1, Def. 2.9 · Palladino notes (typed)*

> From x₀, in time T: which points can you actually hit?

All endpoints you can hit at exactly time $T$, as the control ranges over everything admissible.

**Precisely.** With solution map $x_{x_0}(u)(t)=x_0+\int_0^t f(s,x(s),u(s))\,ds$, the reachable set at time $T$ is

$$\mathcal R_{x_0,T}=\{x_{x_0}(u)(T):u\in\mathcal U\}.$$

**Example.** $\dot x_1=1,\ \dot x_2=u,\ |u|<1$ from $0$: $\mathcal R_{0,t}=\{t\}\times(-t,t)$, a vertical segment.

**Came from:** [Controllability: basic notions](./basics-topic.md)

**Doors from here:** [Global controllability](./global-ctrl.md) · [Local controllability](./local-ctrl.md)

**Tunnels:** [Recipe: steering with piecewise-constant controls](./steering.md) (Explicit controls exhibit points of the reachable set.)
