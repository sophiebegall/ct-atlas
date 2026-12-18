<!-- exported from the atlas: room "hamiltonian" (single room), 2026-12-18 -->

# Hamiltonian

*`hamiltonian` · Definition · §2.1 · §2.4 · Pignotti notes (typed)*

> Pack all the conditions into one function H.

One function packages everything: the state and [costate](./necessary-cond.md) equations are Hamilton's equations.

**Precisely.** $H(t,x,u,\lambda)=f(t,x,u)+\lambda g(t,x,u)$. Conditions: $H_u=0$, $\lambda'=-H_x$, $\lambda(t_1)=0$, $x^{*\prime}=H_\lambda$, $x^*(t_0)=x_0$.

**Example.** $H=u^2+\lambda(x+u)$: $H_u=2u+\lambda\Rightarrow u^*=-\lambda/2$.

**Came from:** [Necessary conditions (scalar case)](./necessary-cond.md)

**Tunnels:** [Scheme to solve problems](./scheme.md) (The scheme works with H.) · [PMP: general statement](./pmp.md) (u* maximizes H pointwise.)
