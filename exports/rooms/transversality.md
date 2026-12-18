<!-- exported from the atlas: room "transversality" (single room), 2026-12-18 -->

# Transversality condition with payoff

*`transversality` · Theorem · §2.5 · §5 derivation + box · Pignotti notes (typed)*

> Add a final payoff: which single condition changes?

$\lambda(t)$ is the marginal value of one more unit of state. At the final time that value is what the payoff pays, $\varphi'$; with no payoff it's $0$.

**Precisely.** Optimality conditions: $H_u=0$, $\lambda'=-H_x$, $\lambda(t_1)=\varphi'(x^*(t_1))$, $x^{*\prime}=g$, $x^*(t_0)=x_0$. In $\mathbb R^n$: $p(T)=\nabla_x\varphi(x^*(T))$.

**Example.** Pest: $\lambda(1)=2x^*(1)$ ⇒ $c=2$, $u^*=2e^{-t}$, $x^*=e^{-t}$.

**Derivation.** *(not seen on a past paper)*

*Idea.* Exactly the basic derivation, but $J$ now has an end term $\varphi(x(t_1))$. Differentiating it leaves one extra boundary term: $[\varphi'(x^*(t_1))-\lambda(t_1)]\cdot$(change of the endpoint). Before, we killed the boundary term with $\lambda(t_1)=0$; now we kill it with $\lambda(t_1)=\varphi'(x^*(t_1))$. Nothing else changes.

1. Same setup, plus the term $\varphi(x_\varepsilon(t_1))$.

   With $u_\varepsilon=u^*+\varepsilon h$ and the same added zero:
   
   $$J(u_\varepsilon)=\int_{t_0}^{t_1}\bigl[f+\lambda'x_\varepsilon+\lambda g\bigr]dt-\lambda(t_1)x_\varepsilon(t_1)+\lambda(t_0)x_0+\varphi(x_\varepsilon(t_1)).$$
   
   [The basic derivation](./necessary-cond.md)

2. Differentiate at $\varepsilon=0$: one extra boundary term.

   Chain rule on $\varphi\in C^1$:
   
   $$0=\int_{t_0}^{t_1}\Bigl[(f_x+\lambda'+\lambda g_x)\,\partial_\varepsilon x_\varepsilon+(f_u+\lambda g_u)h\Bigr]dt+\bigl[\varphi'(x^*(t_1))-\lambda(t_1)\bigr]\partial_\varepsilon x_\varepsilon(t_1).$$

3. Kill it with $\lambda(t_1)=\varphi'(x^*(t_1))$.

   Choose $\lambda'=-(f_x+\lambda g_x)$, $\lambda(t_1)=\varphi'(x^*(t_1))$. Then $\int(f_u+\lambda g_u)h=0$ for all $h$, and $h=f_u+\lambda g_u$ gives $f_u+\lambda g_u=0$ as before. $\blacksquare$
   
   In $\mathbb R^n$ the same computation gives $p(T)=\nabla_x\varphi(x^*(T))$.

**Came from:** [Problems with final payoff](./payoff-topic.md)

**Doors from here:** [Example: pest population control](./pest.md)

**Tunnels:** [Necessary conditions (scalar case)](./necessary-cond.md) (Only λ(t₁) changes: φ′ instead of 0.) · [One-sided first-order condition](./one-sided.md) (Same λ, now with one-sided variations.) · [Adjoint equation in ℝⁿ](./adjoint-rn.md) (Vector version: p(T) = ∇φ.)
