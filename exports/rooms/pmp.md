<!-- exported from the atlas: room "pmp" (single room), 2026-12-18 -->

# PMP: general statement

*`pmp` · Theorem · §2.2 · Thm. 3.1 · Pignotti notes (typed)*

> The optimal u maximises H at every single instant.

At each instant, the [optimal control](./opt.md) is the best possible choice for the "current price" $\lambda$ of the state.

**Precisely.** $f,g\in C^1$. If $(x^*,u^*)$ is optimal, there is a piecewise differentiable $\lambda$ ($\lambda'=-H_x$, $\lambda(t_1)=0$) with

$$H(t,x^*(t),u(t),\lambda(t))\le H(t,x^*(t),u^*(t),\lambda(t))$$

 for all admissible $u$: $u^*(t)$ maximizes $H(t,x^*(t),\cdot,\lambda(t))$. For min, $u^*$ minimizes $H$.

**Example.** Portfolio: $H$ piecewise linear in $u$ ⇒ $u^*\in\{M,-M,0\}$ depending on $p_2$ vs $S(1\pm\alpha)p_1$.

**Came from:** [Pontryagin maximum principle](./pmp-topic.md)

**Doors from here:** [PMP under concavity (proof)](./pmp-concave.md) · [PMP: minimization version](./pmp-min.md)

**Tunnels:** [Hamiltonian](./hamiltonian.md) (u* maximizes H pointwise.) · [Lipschitz continuity of the Hamiltonian](./ham-lipschitz.md) (PMP at two times squeezes H̃.) · [Optimality conditions with bounds](./bounded-conditions.md) (Same as maximizing H over [a,b].)
