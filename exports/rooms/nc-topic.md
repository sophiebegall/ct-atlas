<!-- exported from the atlas: room "nc-topic" (single room), 2026-12-18 -->

# The basic optimal control problem

*`nc-topic` · Topic · §2.1 · §2.1 · Pignotti notes (typed)*

> Maximise ∫f subject to x′ = g. What must the best u satisfy?

Calculus of variations with a constraint $x'=g$; the [[necessary-cond|costate]] $\lambda$ is its Lagrange multiplier.

**Precisely.** $\max_u\int_{t_0}^{t_1}f(t,x,u)\,dt$ s.t. $x'=g(t,x,u)$, $x(t_0)=x_0$, $u$ piecewise continuous, $f,g\in C^1$.

**Example.** Cancer model: $x'=rx-u$, minimize $Ax(t_1)+\int u^2$.

**Came from:** [[opt|Optimal control]]

**Doors from here:** [[optimal-pair|Optimal control / optimal pair]] · [[necessary-cond|Necessary conditions (scalar case)]] · [[scheme|Scheme to solve problems]]
