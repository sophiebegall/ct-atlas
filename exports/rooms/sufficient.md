<!-- exported from the atlas: room "sufficient" (single room), 2026-12-18 -->

# Sufficient conditions for optimality

*`sufficient` · Theorem · §2.2 · Thm. 3.4 + proof · Pignotti notes (typed)*

> When are the conditions enough, not only necessary?

[Necessary conditions](./necessary-cond.md) + joint concavity ⇒ the candidate is the global optimum. ([PMP](./pmp.md) only needed concavity in $u$ because $x^*$ was fixed.)

**Precisely.** $f,g\in C^1$ concave in $(x,u)$ (convex for min). If $u^*$, $x^*$ and a piecewise differentiable $\lambda$ satisfy $H_u=0$, $\lambda'=-H_x$, $\lambda(t_1)=0$, $\lambda\ge0$, then $J(u^*)\ge J(u)$ for every admissible $u$.

**Example.** If $g$ is linear in $(x,u)$, the last bracket is $0$ and $\lambda\ge0$ isn't needed (prep notes).

**Derivation.** *(not seen on a past paper)*

*Idea.* Compare $J(u^*)$ with any $J(u)$ directly. Concavity bounds $f^*-f$ from below by its linear part. The costate equations rewrite that linear part in terms of $\lambda$, an integration by parts moves $\lambda'$ onto the state, and what's left is $\lambda\times$(the concavity gap of $g$), which is $\ge0$.

1. Concavity of $f$: lower bound by the linear part.

   For any admissible $(x,u)$:
   
   $$J(u^*)-J(u)=\int_{t_0}^{t_1}(f^*-f)\,dt\ge\int_{t_0}^{t_1}\bigl[f_x^*(x^*-x)+f_u^*(u^*-u)\bigr]dt.$$

2. Substitute the optimality equations.

   $H_u^*=0$ gives $f_u^*=-\lambda g_u^*$; $\lambda'=-H_x^*$ gives $f_x^*=-\lambda'-\lambda g_x^*$. So
   
   $$J(u^*)-J(u)\ge\int_{t_0}^{t_1}\Bigl[-\lambda'(x^*-x)-\lambda\bigl(g_x^*(x^*-x)+g_u^*(u^*-u)\bigr)\Bigr]dt.$$

3. Integrate by parts; the boundary terms vanish.

   $\lambda(t_1)=0$ and $x^*(t_0)=x(t_0)=x_0$:
   
   $$\int_{t_0}^{t_1}-\lambda'(x^*-x)\,dt=-\bigl[\lambda(x^*-x)\bigr]_{t_0}^{t_1}+\int_{t_0}^{t_1}\lambda(x^{*\prime}-x')\,dt=\int_{t_0}^{t_1}\lambda(g^*-g)\,dt.$$

4. What's left is $\lambda\times$(concavity gap of $g$) $\ge0$.

   $$J(u^*)-J(u)\ge\int_{t_0}^{t_1}\lambda\bigl[g^*-g-g_x^*(x^*-x)-g_u^*(u^*-u)\bigr]dt\ge0:$$
   
    the bracket is $\ge0$ by joint concavity of $g$, and $\lambda\ge0$. $\blacksquare$

**Came from:** [Pontryagin maximum principle](./pmp-topic.md)

**Tunnels:** [PMP under concavity (proof)](./pmp-concave.md) (Concave in (x,u) gives global optimality of J.) · [Necessary conditions (scalar case)](./necessary-cond.md) (Same conditions H_u = 0, λ′ = −H_x, λ(t₁) = 0.)
