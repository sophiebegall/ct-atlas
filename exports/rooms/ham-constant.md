<!-- exported from the atlas: room "ham-constant" (single room), 2026-12-18 -->

# Autonomous case: H constant

*`ham-constant` · Theorem · §2.3 · Rem. 3.8 · Pignotti notes (typed)*

> No t in the problem ⇒ H is conserved. Like energy?

Energy conservation for Hamilton's equations $x'=H_\lambda$, $\lambda'=-H_x$.

**Precisely.** If $f,g$ do not depend explicitly on $t$, then $\tilde H(t)=H(x^*(t),u^*(t),\lambda(t))$ is constant on $[t_0,t_1]$.

**Example.** Check: $\min\int_0^1(x^2+u^2)$, $x'=u$ (prep notes exercise).

**Derivation.** *(not seen on a past paper)*

*Idea.* Along the optimum, the state and the costate push $H$ in exactly opposite directions ($x'=H_\lambda$, $\lambda'=-H_x$, as with energy in mechanics), and the control cannot change $H$ to first order because $u^*$ maximises it. With no explicit $t$, nothing else moves $H$. Lipschitz then upgrades "derivative $0$ almost everywhere" to "constant".

1. $\tilde H$ is Lipschitz, so differentiable almost everywhere.

   From the previous theorem. A Lipschitz function on an interval is absolutely continuous: differentiable a.e. and $\tilde H(t)-\tilde H(t_0)=\int_{t_0}^t\tilde H'$.
   
   [Why $\tilde H$ is Lipschitz](./ham-lipschitz.md)

2. Where it is differentiable, $\tilde H'=0$.

   **Quick version (chain rule)**, where $u^*$ is differentiable:
   
   $$\tilde H'=H_x x^{*\prime}+H_\lambda\lambda'+H_uu^{*\prime}+H_t=H_xH_\lambda-H_\lambda H_x+0+0=0,$$
   
    using $x^{*\prime}=g=H_\lambda$, $\lambda'=-H_x$, $H_u=0$, and $H_t=0$ (autonomous).
   
   **Without differentiating $u^*$**: fix such a $t$ (also a continuity point of $u^*$, so $x^*$, $\lambda$ are differentiable there) and put $\varphi(s)=H(x^*(s),u^*(t),\lambda(s))$. By the [PMP](./pmp.md), $\tilde H(s)\ge\varphi(s)$ with equality at $s=t$, so $\tilde H-\varphi$ has a minimum at $t$ and $\tilde H'(t)=\varphi'(t)=H_xH_\lambda+H_\lambda(-H_x)=0$.

3. Lipschitz + derivative $0$ a.e. ⇒ constant.

   $\tilde H(t)-\tilde H(t_0)=\int_{t_0}^t\tilde H'=0$. $\blacksquare$
   
   Lipschitz is really needed: the Cantor function has derivative $0$ a.e. and is not constant.

**Came from:** [Lipschitz continuity of the Hamiltonian](./ham-lipschitz.md)
