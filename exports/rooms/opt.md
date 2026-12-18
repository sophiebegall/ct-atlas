<!-- exported from the atlas: room "opt" (single room), 2026-12-18 -->

# Optimal control

*`opt` · Topic*

> You can get there. What is the best way?

Now there is a payoff $J(u)=\int_{t_0}^{t_1} f(t,x,u)\,dt$ to maximise, subject to $x'=g(t,x,u)$. The key idea is a [costate](./necessary-cond.md) $\lambda(t)$ that puts a price on the state. Everything gets packed into the [Hamiltonian](./hamiltonian.md) $H=f+\lambda g$: the optimal $u$ maximises $H$, and $\lambda'=-H_x$.

Then: when are these conditions enough, what does $H$ do along the optimum, why tails of optimal paths are optimal, and what changes when the rules change.

**Came from:** [Control theory](./root.md)

**Doors from here:** [The basic optimal control problem](./nc-topic.md) · [Pontryagin maximum principle](./pmp-topic.md) · [The Hamiltonian along optimal pairs](./ham-topic.md) · [Dynamic programming](./dpp-topic.md) · [Changing the rules](./opt-variants.md) · [Exam moves for Q3](./q3-topic.md)
