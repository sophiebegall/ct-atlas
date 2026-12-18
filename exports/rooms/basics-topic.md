<!-- exported from the atlas: room "basics-topic" (single room), 2026-12-18 -->

# Controllability: basic notions

*`basics-topic` · Topic · §1.1 · §2.1, §2.3 · Palladino notes (typed)*

> What does "you can get there" even mean?

Everything in Palladino's half is a statement about the [reachable set](./reachable-set.md): is it everything, a neighbourhood, or at least something with interior?

**Precisely.** A control system $\dot x=f(t,x,u)$, $x(0)=x_0$, $u\in\mathcal U$ (piecewise continuous, values in $U\subseteq\mathbb R^m$). [Controllability](./ctrl.md) asks which endpoints $x(T)$ the controls can produce.

**Example.** $\dot x=u$ on $\mathbb R$ with $U=\mathbb R$ reaches everything; with $U=[-1,1]$ only $[x_0-T,x_0+T]$.

**Came from:** [Controllability](./ctrl.md)

**Doors from here:** [Reachable set](./reachable-set.md)
