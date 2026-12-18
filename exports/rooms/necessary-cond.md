<!-- exported from the atlas: room "necessary-cond" (single room), 2026-12-18 -->

# Necessary conditions (scalar case)

*`necessary-cond` · Theorem · §2.1 · Thm. 2.5 + derivation §2.3 · Pignotti notes (typed)*

> Wiggle the optimal u a little: J cannot go up. What does that force?

$\lambda$ is chosen to kill the unknown state variation $\partial_\varepsilon x^\varepsilon$; what's left must vanish for every $h$.

**Precisely.** If $(x^*,u^*)$ is optimal: $f_u+\lambda g_u=0$ for all $t$, with $\lambda'=-f_x-\lambda g_x$, $\lambda(t_1)=0$, and $x^{*\prime}=g$, $x^*(t_0)=x_0$.

**Example.** $\min\int_1^2(tu^2+t^2x)$, $x'=-u$: $\lambda=\frac{8-t^3}3$, $u^*=\frac4{3t}-\frac{t^2}6$.

**Derivation.** *(not seen on a past paper)*

*Idea.* If $u^*$ is best, wiggling it to $u^*+\varepsilon h$ cannot help, so $\frac{d}{d\varepsilon}J=0$ at $\varepsilon=0$. The trouble: the wiggle also moves the state, and that change is hard to compute.

The trick: add a clever zero involving a free function $\lambda$ (the costate), then *choose* $\lambda$ so that every term with the state's change cancels. What's left says $\int(f_u+\lambda g_u)h=0$ for every $h$, so $f_u+\lambda g_u=0$.

1. A small wiggle in $u$ gives a small change in $x$ (Gronwall).

   Take a bounded piecewise continuous $h$ ($|h|\le M$), $u_\varepsilon=u^*+\varepsilon h$, $x_\varepsilon=x^{u_\varepsilon}$. From the integral form of the ODE and the mean value theorem on $g\in C^1$:
   
   $$|x_\varepsilon(t)-x^*(t)|\le CM(t_1-t_0)|\varepsilon|+C\int_{t_0}^t|x_\varepsilon-x^*|\,ds.$$
   
    [Gronwall](./variation-lemma.md): $|x_\varepsilon(t)-x^*(t)|\le CM(t_1-t_0)e^{C(t_1-t_0)}|\varepsilon|$. So $x_\varepsilon\to x^*$ uniformly, which justifies differentiating under the integral.
   
   [More on this lemma](./variation-lemma.md)

2. Best $u^*$ ⇒ $\frac{d}{d\varepsilon}J(u_\varepsilon)=0$ at $\varepsilon=0$.

   $u$ is unconstrained, so every $u_\varepsilon$ is admissible and $\varepsilon\mapsto J(u_\varepsilon)$ has a maximum at $\varepsilon=0$.

3. Add a zero built from a free function $\lambda$.

   For any piecewise differentiable $\lambda$: $\int_{t_0}^{t_1}(\lambda x_\varepsilon)'\,dt-\lambda(t_1)x_\varepsilon(t_1)+\lambda(t_0)x_0=0$. Expand $(\lambda x_\varepsilon)'=\lambda'x_\varepsilon+\lambda g$ and add to $J$:
   
   $$J(u_\varepsilon)=\int_{t_0}^{t_1}\bigl[f+\lambda'x_\varepsilon+\lambda g\bigr]dt-\lambda(t_1)x_\varepsilon(t_1)+\lambda(t_0)x_0.$$

4. Differentiate at $\varepsilon=0$.

   $$0=\int_{t_0}^{t_1}\Bigl[(f_x+\lambda'+\lambda g_x)\,\partial_\varepsilon x_\varepsilon\big|_0+(f_u+\lambda g_u)\,h\Bigr]dt-\lambda(t_1)\,\partial_\varepsilon x_\varepsilon(t_1)\big|_0.$$
   
    (The term $\lambda(t_0)x_0$ does not depend on $\varepsilon$.)

5. Choose $\lambda$ to kill the state terms; then choose $h$ cleverly.

   Let $\lambda$ solve $\lambda'=-f_x-\lambda g_x$, $\lambda(t_1)=0$ (a linear ODE, so it has a solution). Both state terms vanish: $\int_{t_0}^{t_1}(f_u+\lambda g_u)h\,dt=0$ for *every* $h$. Take $h=f_u+\lambda g_u$: $\int(f_u+\lambda g_u)^2=0$, so $f_u+\lambda g_u=0$ at continuity points. $\blacksquare$

**Came from:** [The basic optimal control problem](./nc-topic.md)

**Doors from here:** [Variations converge uniformly (Gronwall)](./variation-lemma.md) · [Hamiltonian](./hamiltonian.md)

**Tunnels:** [Optimal control / optimal pair](./optimal-pair.md) (Conditions for an optimal pair.) · [Sufficient conditions for optimality](./sufficient.md) (Same conditions H_u = 0, λ′ = −H_x, λ(t₁) = 0.) · [Transversality condition with payoff](./transversality.md) (Only λ(t₁) changes: φ′ instead of 0.)
