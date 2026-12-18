<!-- exported from the atlas: room "scheme" (single room), 2026-12-18 -->

# Scheme to solve problems

*`scheme` · Proposition · §2.1 · §2.4 Scheme · Pignotti notes (typed)*

> The 5-step recipe for actual problems.

Boundary conditions are split: $x$ fixed at the start, $\lambda$ at the end. Often $\lambda$ decouples and can be solved first, backwards.

**Precisely.** (1) $H_u=0$. (2) Solve for $u^*(x^*,\lambda)$. (3) Substitute into $\lambda'=-H_x$, $x^{*\prime}=H_\lambda$, $\lambda(t_1)=0$, $x^*(t_0)=x_0$. (4) Solve the system. (5) Compute $u^*$.

**Example.** $\min\int_0^2(x+\frac12u^2)$, $x'=x+u$: $\lambda=e^{2-t}-1$, $u^*=1-e^{2-t}$.

**Came from:** [The basic optimal control problem](./nc-topic.md)

**Tunnels:** [Hamiltonian](./hamiltonian.md) (The scheme works with H.) · [Which case am I in?](./which-case.md) (Start from the scheme, adjust end condition and u-rule.)
