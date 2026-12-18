<!-- exported from the atlas: room "bk-test" (single room), 2026-12-18 -->

# B_k test (time-varying Kalman)

*`bk-test` · Theorem · §1.3 · Thm. 2.14 · Palladino notes (typed)*

> A Kalman test with derivatives instead of powers of A.

$B_k$ plays the role of $A^kB$; the $-\dot B_k$ corrects for $B$ moving in time. Constant $B$ gives back [Kalman](./kalman-cor.md).

**Precisely.** $A,B\in C^\infty$; $B_0=B$, $B_{k+1}=AB_k-\dot B_k$. (1) If at **some** $t\in[0,T]$, $\operatorname{span}\{B_k(t)v:v\in\mathbb R^m,k\in\mathbb N\}=\mathbb R^n$, then [globally controllable](./global-ctrl.md) in time $T$ from any $x_0$. (2) If $A,B$ are analytic: controllable $\iff$ the span is $\mathbb R^n$ for all $t\in[0,T]$.

**Example.** $A=\begin{pmatrix}2&1\\0&2\end{pmatrix},\ B=(0,t)^T$: $B_1=(t,2t-1)^T$; with $B_0$ this spans $\mathbb R^2$ for $t>0$. Controllable.

**Came from:** [Linear time-varying systems](./tv-topic.md)

**Tunnels:** [Kalman rank condition](./kalman-cor.md) (B_k reduces to A^kB for constant matrices.)
