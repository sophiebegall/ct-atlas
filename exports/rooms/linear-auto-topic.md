<!-- exported from the atlas: room "linear-auto-topic" (single room), 2026-12-18 -->

# Linear autonomous systems

*`linear-auto-topic` · Topic · §1.2 · §2.2 · Palladino notes (typed)*

> A and B constant: the cleanest yes/no answer in the course.

The control enters only through $e^{A(t-s)}B$, so only the directions $A^kB$ can ever be produced.

**Precisely.** $\dot x=Ax+Bu$, $x(t)=e^{At}x_0+\int_0^te^{A(t-s)}Bu(s)\,ds$. [Controllability](./ctrl.md) reduces to linear algebra on $A,B$.

**Example.** Spring $m\ddot x+d\dot x+kx=u$: $A=\begin{pmatrix}0&1\\-k/m&-d/m\end{pmatrix}$, $B=(0,1/m)^T$.

**Came from:** [Linear systems](./ctrl-linear.md)

**Doors from here:** [Kalman rank condition](./kalman-cor.md)
