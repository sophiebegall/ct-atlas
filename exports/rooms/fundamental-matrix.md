<!-- exported from the atlas: room "fundamental-matrix" (single room), 2026-12-18 -->

# Fundamental matrix solution

*`fundamental-matrix` · Definition · §1.3 · §2.4, Lemma 2.11 · Palladino notes (typed)*

> How the uncontrolled system carries states forward.

$M(t,s)$ transports a state from time $s$ to time $t$ under the free dynamics.

**Precisely.** $M(t,s)$ with $\partial_tM(t,s)=A(t)M(t,s)$, $M(s,s)=I$. Autonomous: $M(t,s)=e^{A(t-s)}$. In general $M\neq e^{\int_s^tA}$, unless $A(t)$ commutes with $\int_{t_0}^tA$ (Lemma 2.11).

**Example.** $A$ constant $=2I+N$: $M(T,t)=e^{2(T-t)}\begin{pmatrix}1&T-t\\0&1\end{pmatrix}$.

**Came from:** [Gramian criterion](./gramian.md)
