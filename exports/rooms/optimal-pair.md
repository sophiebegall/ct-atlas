<!-- exported from the atlas: room "optimal-pair" (single room), 2026-12-18 -->

# Optimal control / optimal pair

*`optimal-pair` · Definition · §2.1 · §2.1, Def. 2.1 · Pignotti notes (typed)*

> What exactly counts as "best"?

Optimality is global: $u^*$ beats every admissible control, not just nearby ones.

**Precisely.** $u^*$ is optimal if $J(u^*)\ge J(u)$ for all admissible $u$ ($\le$ for min). $x^*=x^{u^*}$ is the optimal trajectory, $(x^*,u^*)$ the optimal pair. Piecewise continuous = continuous except at finitely many points with finite one-sided limits.

**Example.** $\min\int_0^1u^2$, $x'=x+u$: $u^*\equiv0$, $x^*=e^t$.

**Came from:** [The basic optimal control problem](./nc-topic.md)

**Tunnels:** [Necessary conditions (scalar case)](./necessary-cond.md) (Conditions for an optimal pair.) · [Dynamic programming principle](./dpp.md) (Restriction of an optimal pair.)
