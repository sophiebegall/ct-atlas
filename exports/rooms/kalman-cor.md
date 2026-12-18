<!-- exported from the atlas: room "kalman-cor" (single room), 2026-12-18 -->

# Kalman rank condition

*`kalman-cor` · Theorem · §1.2 · Cor. 2.5, Rem. 2.6 · Palladino notes (typed)*

> One rank check decides controllability. Why does that work?

From $x_0$ the [reachable set](./reachable-set.md) is $e^{AT}x_0+\operatorname{span}C$: a shifted subspace, so it's all of $\mathbb R^n$ exactly when the span is.

**Precisely.** $\dot x=Ax+Bu$, $u\in\mathbb R^m$, is [completely controllable](./complete-ctrl.md) $\iff\operatorname{rank}C(A,B)=n$. The condition depends neither on $T$ nor on $x_0$.

**Example.** HW1: $B=\begin{pmatrix}1&1\\\alpha(\alpha-1)&0\end{pmatrix}$. For $\alpha\in\{0,1\}$ the second row of $C$ vanishes: not controllable.

**Derivation.** *(not seen on a past paper)*

*Idea.* The columns of $C(A,B)$ are all the directions the control can ever push in. From $x_0$, the system drifts on its own to $e^{AT}x_0$, and the control adds *any* vector of $\operatorname{span}C(A,B)$, nothing more and nothing less. So the reachable set is a shifted copy of that span, and a shifted subspace is all of $\mathbb R^n$ exactly when the subspace is: $\operatorname{rank}C=n$.

1. Split the endpoint into "drift" + "what the control adds".

   Variation of constants:
   
   $$x(T)=e^{AT}x_0+\int_0^Te^{A(T-s)}Bu(s)\,ds.$$
   
    The integral is exactly the endpoint of the same control started from $0$. Hence $\mathcal R_{x_0}(T)=e^{AT}x_0+\mathcal R_0(T)$.

2. What the control adds is exactly $\operatorname{span}C(A,B)$, for every $T>0$.

   This is the Kalman theorem: $\mathcal R_0(T)=\operatorname{Im}C(A,B)$. It is the real content of the proof and has its own proof one level down.
   
   [Why is the reachable set exactly the span?](./kalman-thm.md)

3. A shifted subspace is $\mathbb R^n$ iff the subspace is.

   $x_1$ is reachable from $x_0$ in time $T$ $\iff x_1-e^{AT}x_0\in\operatorname{Im}C$.
   
   (⇐) If $\operatorname{rank}C=n$, then $\operatorname{Im}C=\mathbb R^n$ and every $x_1$ is reachable from every $x_0$, in every time $T>0$: complete controllability.
   
   (⇒) If the system is controllable, take $x_0=0$: every $x_1$ lies in $\operatorname{Im}C$, so $\operatorname{Im}C=\mathbb R^n$.
   
   Neither $T$ nor $x_0$ appears in $\operatorname{rank}C=n$, which is why the condition is independent of both. $\blacksquare$

**Came from:** [Linear autonomous systems](./linear-auto-topic.md)

**Doors from here:** [Kalman theorem: reachable set = span C(A,B)](./kalman-thm.md) · [Equivalent forms of the Kalman condition](./hautus.md) · [Linear systems with constrained controls](./linear-constrained.md)

**Tunnels:** [Complete controllability](./complete-ctrl.md) (Kalman rank n ⇔ complete controllability.) · [B_k test (time-varying Kalman)](./bk-test.md) (B_k reduces to A^kB for constant matrices.) · [Linearization theorem](./linearization-thm.md) (Kalman is checked for the linearized system.)
