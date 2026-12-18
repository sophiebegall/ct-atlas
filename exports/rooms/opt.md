<!-- exported from the atlas: room "opt" (single room), 2026-12-18 -->

# Optimal control

*`opt` · Topic*

> You can get there. What is the best way?

Now there is a payoff $J(u)=\int_{t_0}^{t_1} f(t,x,u)\,dt$ to maximise, subject to $x'=g(t,x,u)$. The key idea is a [[necessary-cond|costate]] $\lambda(t)$ that puts a price on the state. Everything gets packed into the [[hamiltonian|Hamiltonian]] $H=f+\lambda g$: the optimal $u$ maximises $H$, and $\lambda'=-H_x$.

Then: when are these conditions enough, what does $H$ do along the optimum, why tails of optimal paths are optimal, and what changes when the rules change.

**Came from:** [[root|Control theory]]

**Doors from here:** [[nc-topic|The basic optimal control problem]] · [[pmp-topic|Pontryagin maximum principle]] · [[ham-topic|The Hamiltonian along optimal pairs]] · [[dpp-topic|Dynamic programming]] · [[opt-variants|Changing the rules]] · [[q3-topic|Exam moves for Q3]]
