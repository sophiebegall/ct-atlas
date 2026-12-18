<!-- exported from the atlas: room "ham-lipschitz" (single room), 2026-12-18 -->

# Lipschitz continuity of the Hamiltonian

*`ham-lipschitz` · Theorem · §2.3 · Thm. 3.7 + proof · Pignotti notes (typed)*

> H along the optimum cannot jump.

For a fixed control value $H$ is Lipschitz in time; [PMP](./pmp.md) squeezes $\tilde H$ between two such functions.

**Precisely.** If $(x^*,u^*)$ is optimal with adjoint $\lambda$, then $\tilde H(t)=H(t,x^*(t),u^*(t),\lambda(t))$ is Lipschitz on $[t_0,t_1]$.

**Example.** Used immediately to prove that $\tilde H$ is constant in the autonomous case.

**Derivation.** *(not seen on a past paper)*

*Idea.* By the PMP, $\tilde H(t)$ is the *maximum* over $u$ of $H(t,x^*(t),u,\lambda(t))$. For each fixed $u$, that is Lipschitz in $t$, with one constant for all $u$ ($x^*$, $\lambda$ are Lipschitz and $H$ has bounded derivatives). A maximum of functions that are all Lipschitz with the same constant is Lipschitz. The proof does this by hand: compare at $s$ and $t$, using the PMP once in each direction.

1. Everything stays in a compact set where $H$'s derivatives are bounded.

   On $[t_0,t_1]$, $x^*$, $\lambda$ and $u^*$ are bounded, so all points $(t,x^*(t),u,\lambda(t))$ with $u$ in the range of $u^*$ lie in a compact box $K$. $H\in C^1$, so $|H_t|,|H_x|,|H_\lambda|\le C$ on $K$. Also $x^{*\prime}=g$ and $\lambda'=-H_x$ are bounded, so $x^*$ and $\lambda$ are Lipschitz.

2. For a fixed control value $\bar u$: Lipschitz in $t$.

   Mean value theorem in each variable (the box is convex):
   
   $$|H(t,x^*(t),\bar u,\lambda(t))-H(s,x^*(s),\bar u,\lambda(s))|\le\tilde C|t-s|,\qquad\tilde C=C(1+\mathrm{Lip}_{x^*}+\mathrm{Lip}_\lambda).$$

3. PMP at $s$, then PMP at $t$.

   $u^*(s)$ maximises $H$ at time $s$, so it beats $u^*(t)$ there:
   
   $$\tilde H(s)\ge H(s,x^*(s),u^*(t),\lambda(s))\ge H(t,x^*(t),u^*(t),\lambda(t))-\tilde C|t-s|=\tilde H(t)-\tilde C|t-s|.$$
   
    Swapping $s$ and $t$: $\tilde H(t)\ge\tilde H(s)-\tilde C|t-s|$. Together $|\tilde H(t)-\tilde H(s)|\le\tilde C|t-s|$. $\blacksquare$

**Came from:** [The Hamiltonian along optimal pairs](./ham-topic.md)

**Doors from here:** [Autonomous case: H constant](./ham-constant.md)

**Tunnels:** [PMP: general statement](./pmp.md) (PMP at two times squeezes H̃.)
