<!-- exported from the atlas: room "hautus" (single room), 2026-12-18 -->

# Equivalent forms of the Kalman condition

*`hautus` · Proposition · §1.2 · Rem. 2.7 · Palladino notes (typed)*

> The same condition in other disguises.

A "hidden mode" is a left eigenvector the control can't see. Controllable means no such mode exists.

**Precisely.** Equivalent: (1) $\operatorname{rank}C(A,B)=n$; (2) $\operatorname{rank}(\lambda I-A,\ B)=n$ for all $\lambda\in\mathbb C$; (3) the same for all $\lambda\in\operatorname{spec}(A)$; (4) $B^Tz\neq0$ for every eigenvector $z$ of $A^T$; (5) $\exists c>0$: $\|(\lambda I-A^T)z\|^2+\|B^Tz\|^2\ge c\|z\|^2$.

**Example.** $A=\operatorname{diag}(1,2)$, $B=e_1$: $z=e_2$ is an eigenvector of $A^T$ with $B^Tz=0$, so not controllable.

**Came from:** [Kalman rank condition](./kalman-cor.md)
