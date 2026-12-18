<!-- exported from the atlas: room "kalman-matrix" (single room), 2026-12-18 -->

# Kalman (controllability) matrix

*`kalman-matrix` · Definition · §1.2 · Thm. 2.3 · Palladino notes (typed)*

> Why B, AB, A²B, … and why stop at Aⁿ⁻¹B?

Columns = every direction the control can push in, after letting the dynamics act up to $n-1$ times.

**Precisely.** $C(A,B)=[\,B,\ AB,\ \dots,\ A^{n-1}B\,]\in\mathbb R^{n\times nm}$.

**Example.** $A=\begin{pmatrix}0&1\\0&0\end{pmatrix},\ B=e_2$: $AB=e_1$, $C=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, rank 2.

**Came from:** [Kalman theorem: reachable set = span C(A,B)](./kalman-thm.md)
