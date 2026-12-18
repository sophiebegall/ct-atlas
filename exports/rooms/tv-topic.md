<!-- exported from the atlas: room "tv-topic" (single room), 2026-12-18 -->

# Linear time-varying systems

*`tv-topic` · Topic · §1.3 · §2.4 · Palladino notes (typed)*

> What if A and B change with time?

Same idea as [Kalman](./kalman-cor.md), but $e^{At}$ is replaced by the [fundamental matrix](./fundamental-matrix.md), which usually can't be computed. Hence the $B_k$ test.

**Precisely.** $\dot x=A(t)x+B(t)u$, $A,B$ continuous. Solution $x(T)=M(T,t_0)x_0+\int_{t_0}^TM(T,t)B(t)u(t)\,dt$.

**Example.** $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$, $B(t)=(0,t)^T$.

**Came from:** [Linear systems](./ctrl-linear.md)

**Doors from here:** [Gramian criterion](./gramian.md) · [B_k test (time-varying Kalman)](./bk-test.md)
