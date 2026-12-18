<!-- exported from the atlas: room "root" (single room), 2026-12-18 -->

# Control theory

*`root` · Topic*

> You can push a system around. Where can it go, and what is the best way to get there?

A control system is an ODE with a knob: the state moves according to the dynamics, and you choose the control $u(t)$ from a set $U$. Part I asks two questions about it.

**[Controllability](./ctrl.md)** (Palladino): which states can you reach at all? **[Optimal control](./opt.md)** (Pignotti): among the controls that work, which one is best for a given payoff?

**Precisely.** $x'(t)=f(x(t),u(t))$, $x(0)=x_0$, $u(t)\in U\subseteq\mathbb R^m$. Each admissible control $u$ gives a trajectory $x^u$.

Notation: Palladino writes the dynamics as $f$. Pignotti writes them as $g(t,x,u)$ and uses $f$ for the running payoff.

**Doors from here:** [Controllability](./ctrl.md) · [Optimal control](./opt.md)
