<!-- exported from the atlas: room "gramian" (single room), 2026-12-18 -->

# Gramian criterion

*`gramian` · Theorem · §1.3 · Thm. 2.12 + proof · Palladino notes (typed)*

> One matrix that measures how hard the control can push.

$\psi^TG_T\psi=\int\|B^TM^T\psi\|^2$: $G_T$ is singular exactly when some direction $\psi$ is invisible to the control at all times.

**Precisely.** $\dot x=A(t)x+B(t)u$, $u$ unconstrained, is [globally controllable](./global-ctrl.md) in time $T$ for all $x_0$ $\iff$

$$G_T=\int_{t_0}^TM(T,t)B(t)B(t)^TM(T,t)^T\,dt$$

 is invertible.

**Example.** $\dot x=-y+u\cos t,\ \dot y=x+u\sin t$: $G_T$ is singular for every $T$ (exercise in the notes).

**Derivation.** *(not seen on a past paper)*

*Idea.* Guess a control: push along the directions the system actually responds to, $u(t)=B(t)^\top M(T,t)^\top\psi$. Plugging it in, the endpoint is $x^*+G_T\psi$, where $x^*$ is where you'd drift without control. If $G_T$ is invertible, solve for $\psi$ and you hit any target.

Conversely, if $G_T\psi=0$ for some $\psi\neq0$, then $\psi$ is a direction no control can touch: every endpoint lies in one hyperplane.

1. Write the endpoint with the fundamental matrix.

   Variation of constants for $x'=A(t)x+B(t)u$:
   
   $$x_u(T)=x^*+\int_{t_0}^TM(T,t)B(t)u(t)\,dt,\qquad x^*=M(T,t_0)x_0.$$

2. (⇐) The guessed control lands at $x^*+G_T\psi$; choose $\psi$.

   With $\tilde u(t)=B(t)^\top M(T,t)^\top\psi$:
   
   $$x(T)=x^*+\Bigl(\int_{t_0}^TM(T,t)B(t)B(t)^\top M(T,t)^\top dt\Bigr)\psi=x^*+G_T\psi.$$
   
    If $G_T$ is invertible, $\psi=G_T^{-1}(x_1-x^*)$ gives $x(T)=x_1$. Every $x_1$ is reachable from every $x_0$.

3. (⇒, contrapositive) A kernel vector of $G_T$ is invisible to the control.

   If $G_T$ is singular, take $\psi\neq0$ with $G_T\psi=0$. Then
   
   $$0=\psi^\top G_T\psi=\int_{t_0}^T\bigl\|B(t)^\top M(T,t)^\top\psi\bigr\|^2dt,$$
   
    and the integrand is continuous and $\ge0$, so $\psi^\top M(T,t)B(t)=0$ for all $t$.

4. So all endpoints lie in a hyperplane: not controllable.

   For every control $u$: $\psi^\top(x_u(T)-x^*)=\int_{t_0}^T\psi^\top M(T,t)B(t)u(t)\,dt=0$. All endpoints lie in $\{y:\psi\cdot(y-x^*)=0\}$, so e.g. $x^*+\psi$ is never reached. $\blacksquare$

**Came from:** [Linear time-varying systems](./tv-topic.md)

**Doors from here:** [Fundamental matrix solution](./fundamental-matrix.md) · [Time-varying systems with constraints](./tv-constrained.md)

**Tunnels:** [Global controllability](./global-ctrl.md) (G_T invertible ⇔ globally controllable in time T.)
