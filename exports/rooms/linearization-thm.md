<!-- exported from the atlas: room "linearization-thm" (single room), 2026-12-18 -->

# Linearization theorem

*`linearization-thm` · Theorem · §1.4 · Thm. 3.3 + proof · Palladino notes (typed)*

> If the linear approximation is controllable, is the real system?

If the derivative of the [endpoint map](./tech-lemma.md) is onto, the inverse function theorem makes the map itself onto a neighbourhood.

**Precisely.** $U$ contains a neighbourhood of $0$. If (i) $f(\bar x,0)=0$ and (ii) $A=D_xf(\bar x,0)$, $B=D_uf(\bar x,0)$ satisfy $\operatorname{rank}[B,AB,\dots,A^{n-1}B]=n$, then $\dot x=f(x,u)$ is small-time [locally controllable](./local-ctrl.md) from $\bar x$ at $\bar x$.

**Example.** Pendulum: $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $B=e_2$, $C=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: [STLC](./stlc.md) at $(0,0)$.

**Derivation.** *(not seen on a past paper)*

*Idea.* Look at the endpoint map "control $\mapsto$ where you are at time $\tau$". At the equilibrium, its derivative *is* the endpoint map of the linearised system. Kalman says that linear map is onto $\mathbb R^n$. A map whose derivative is onto covers a whole neighbourhood (inverse function theorem). So the nonlinear system reaches every point near $\bar x$.

To use the finite-dimensional inverse function theorem, the proof first shrinks the controls to an $n$-parameter family.

1. Pick $n$ controls that the linear system turns into a basis.

   Fix $\tau>0$. [Kalman](./kalman-cor.md) for $y'=Ay+Bv$, $y(0)=0$ gives $\mathcal R_0(\tau)=\mathbb R^n$, so there are [bounded controls](./bounded-topic.md) $v_1,\dots,v_n$ with
   
   $$y_i=\int_0^\tau e^{(\tau-s)A}Bv_i(s)\,ds$$
   
    a basis of $\mathbb R^n$.
   
   [Why Kalman gives this](./kalman-cor.md)

2. Build an $n$-parameter family of controls and its endpoint map $F$.

   For $a\in\mathbb R^n$ let $u_a=\sum_ia_iv_i$ and $F(a)=x(\tau;u_a)$, the endpoint from $x(0)=\bar x$. Since the $v_i$ are bounded and $U$ contains a neighbourhood of $0$, $u_a$ is admissible for $|a|$ small. $F(0)=\bar x$, because $f(\bar x,0)=0$: with $u=0$ you stay put.

3. The derivative of $F$ at $0$ is $[y_1\cdots y_n]$.

   The technical lemma (differentiable dependence on parameters): $z_i=\partial_{a_i}x(\cdot;u_a)|_{a=0}$ solves the variational equation
   
   $$z_i'=D_xf\,z_i+D_uf\,v_i,\qquad z_i(0)=0,$$
   
    along the reference trajectory. Here the reference is $x\equiv\bar x$, $u\equiv0$, so the coefficients are the constants $A$, $B$, and
   
   $$\partial_{a_i}F(0)=z_i(\tau)=\int_0^\tau e^{(\tau-s)A}Bv_i\,ds=y_i.$$
   
   [The derivative of "where you end up"](./tech-lemma.md)

4. Inverse function theorem: $F$ covers a neighbourhood of $\bar x$.

   $DF(0)=[y_1\cdots y_n]$ is invertible, so $F$ maps a neighbourhood of $0$ onto a neighbourhood of $\bar x$. Every point there is $x(\tau;u_a)$ for an admissible $u_a$: $\bar x\in\operatorname{int}\mathcal R_{\bar x}(\tau)$. Since $\tau>0$ was arbitrary, the system is small-time locally controllable at $\bar x$. $\blacksquare$

**Came from:** [Linearization](./lin-topic.md)

**Doors from here:** [Technical lemma: derivative of the endpoint map](./tech-lemma.md) · [Kalman for the linearization is only sufficient](./lin-not-necessary.md)

**Tunnels:** [Kalman rank condition](./kalman-cor.md) (Kalman is checked for the linearized system.) · [Small-time local controllability (STLC)](./stlc.md) (Conclusion: STLC at the equilibrium.) · [Which controllability theorem applies?](./which-theorem.md) (Nonlinear systems at equilibria: linearize first.)
