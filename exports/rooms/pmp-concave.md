<!-- exported from the atlas: room "pmp-concave" (single room), 2026-12-18 -->

# PMP under concavity (proof)

*`pmp-concave` · Theorem · §2.2 · Thm. 3.2 + proof · Pignotti notes (typed)*

> When the proof is short: concavity in u.

Concavity turns "derivative zero" into "global maximum". $\lambda\ge0$ keeps $\lambda g$ concave.

**Precisely.** $f,g\in C^1$ concave in $u$. If $(x^*,u^*)$ is optimal and $\lambda$ satisfies $H_u(t,x^*,u^*,\lambda)=0$, $\lambda\ge0$, then $H(t,x^*,u,\lambda)\le H(t,x^*,u^*,\lambda)$.

**Example.** $H=2x-u^2+\lambda(x+u)$ is concave in $u$: $H_u=0$ gives the maximizer $u=\lambda/2$.

**Derivation.** *(not seen on a past paper)*

*Idea.* A concave function lies below its tangent line. $H=f+\lambda g$ is concave in $u$ ($f$, $g$ concave and $\lambda\ge0$ keeps the sign), and its tangent at $u^*$ is flat because $H_u=0$ there. A concave function with a flat tangent sits at its maximum.

1. Hypotheses.

   $f,g\in C^1$ concave in $u$; $H_u(t,x^*,u^*,\lambda)=0$ from the [necessary conditions](./necessary-cond.md); $\lambda(t)\ge0$ (not needed if $g$ is affine in $u$).
   
   [Where $H_u=0$ comes from](./necessary-cond.md)

2. Tangent-line inequalities for $f$ and $g$.

   A $C^1$ concave function lies below its tangent:
   
   $$f(t,x^*,u^*)-f(t,x^*,u)\ge f_u(t,x^*,u^*)(u^*-u),$$
   
   $$g(t,x^*,u^*)-g(t,x^*,u)\ge g_u(t,x^*,u^*)(u^*-u).$$

3. Multiply the second by $\lambda\ge0$ and add.

   $$H(\dots,u^*)-H(\dots,u)=(f^*-f)+\lambda(g^*-g)\ge(f_u^*+\lambda g_u^*)(u^*-u)=H_u^*(u^*-u)=0.$$
   
    So $H(t,x^*,u,\lambda)\le H(t,x^*,u^*,\lambda)$ for every $u$. $\blacksquare$

**Came from:** [PMP: general statement](./pmp.md)

**Tunnels:** [PMP: minimization version](./pmp-min.md) (Convex version for minimization.) · [Sufficient conditions for optimality](./sufficient.md) (Concave in (x,u) gives global optimality of J.)
