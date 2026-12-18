<!-- exported from the atlas: room "q2-recipe" (single room), 2026-12-18 -->

# Recipe: recurrent drift proof

*`q2-recipe` · Proposition · §1.8 · § Systems with drift recipe · Palladino prep notes*

> The recurrent-drift proof as a checklist.

Each step checks one hypothesis of the theorem, in the order it's stated.

**Precisely.** (1) Write $\dot x=f(x)+\sum u_ig_i(x)$. (2) Smooth, $0\in\operatorname{int}U$. (3) Solve $\dot x=f(x)$: periodic orbits ⇒ [weakly recurrent](./weakly-recurrent.md). (4) [Brackets](./lie-bracket.md) of $f$ and $g_i$ until $n$ fields are independent at every $x$. (5) Conclude with Thm. 3.17.

**Example.** 2025 Q2: $f$ rotation ($2\pi$-periodic), $[f,g]=(0,-1)$, $[f,[f,g]]=(-1,0)$.

**Came from:** [Exam moves for Q2](./q2-topic.md)

**Tunnels:** [Controllability with weakly recurrent drift](./recurrent-drift.md) (Each step checks one hypothesis of Thm. 3.17.)
