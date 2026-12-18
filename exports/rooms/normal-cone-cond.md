<!-- exported from the atlas: room "normal-cone-cond" (single room), 2026-12-18 -->

# Optimality via the normal cone

*`normal-cone-cond` · Theorem · §2.7 · Prop. 7.5, Cor. 7.6 · Pignotti notes (typed)*

> One geometric condition that covers all the cases.

The gradient of the objective may only point where you're not allowed to go.

**Precisely.** $f_u(t,x^*,u^*)+g_u^T(t,x^*,u^*)p\in N_K(u^*)$, with $p'=-f_x-g_x^Tp$, $p(T)=\varphi_x(x^*(T))$. $K=L^2$ (free): $N_K=\{0\}$ ⇒ $f_u+g_u^Tp=0$. $K=\{a\le u\le b\}$: $0\Rightarrow u^*=b$.

**Example.** SIR: $H_u=2u+p_1-p_2$ ⇒ $u^*=$ clip of $\frac{p_2-p_1}2$ to $[0,a]$.

**Derivation.** *(not seen on a past paper)*

*Idea.* The first-order condition says: moving from $u^*$ towards any admissible $v$ cannot increase $J$, i.e. the gradient makes an angle $\ge90°$ with every direction $v-u^*$ that stays in $K$. That is literally the definition of "the gradient lies in the normal cone of $K$ at $u^*$". The normal cone just packages "you can't go uphill without leaving $K$".

1. $K$ convex ⇒ every $v-u^*$ is an admissible direction.

   For $v\in K$ and $\varepsilon\in[0,1]$: $u^*+\varepsilon(v-u^*)=(1-\varepsilon)u^*+\varepsilon v\in K$.

2. First variation in direction $v-u^*$, with the adjoint vector $p$.

   As in the scalar case, choose $p'=-f_x-g_x^\top p$, $p(T)=\varphi_x(x^*(T))$ to kill every term with the state's change. The right derivative is
   
   $$\frac{d}{d\varepsilon}J\bigl(u^*+\varepsilon(v-u^*)\bigr)\Big|_{0^+}=\bigl\langle f_u+g_u^\top p,\ v-u^*\bigr\rangle_{L^2}.$$
   
    Optimality makes it $\le0$ for every $v\in K$.
   
   [The adjoint vector](./adjoint-rn.md)

3. That inequality is the definition of the normal cone.

   $N_K(u^*)=\{w:\langle w,v-u^*\rangle\le0\ \forall v\in K\}$. So $f_u+g_u^\top p\in N_K(u^*)$. $\blacksquare$
   
   Special cases: $K=L^2$ (free): $N_K=\{0\}$, so $f_u+g_u^\top p=0$. $K=\{a\le u\le b\}$: pointwise, $0\Rightarrow u^*=b$.
   
   [What the normal cone looks like](./normal-cone.md)

**Came from:** [ℝⁿ states and convex control sets](./rn-topic.md)

**Doors from here:** [Normal cone](./normal-cone.md)

**Tunnels:** [Optimality conditions with bounds](./bounded-conditions.md) (K = [a,b] gives the three cases.) · [Adjoint equation in ℝⁿ](./adjoint-rn.md) (p solves the adjoint equation.)
