<!-- exported from the atlas: room "variation-lemma" (single room), 2026-12-18 -->

# Variations converge uniformly (Gronwall)

*`variation-lemma` · Proposition · §2.1 · Def. 2.2, Lemma 2.3, Lemma 2.4 · Pignotti notes (typed)*

> Why a small change in u gives a small change in x.

Small change in control ⇒ small change in state. This lets you swap limit and integral when differentiating $J$.

**Precisely.** $u^\varepsilon=u^*+\varepsilon h$, $|h|\le M$, $x^\varepsilon=x^{u^\varepsilon}$. Then $|x^\varepsilon-x^*|\le\tilde C\varepsilon$: $x^\varepsilon\to x^*$ uniformly. Gronwall: $y\le\alpha+\beta\int_{t_0}^ty$, $\beta\ge0$ ⇒ $y\le\alpha e^{\beta(t-t_0)}$.

**Example.** Mean value theorem: $|x^\varepsilon-x^*|\le CM(t_1-t_0)\varepsilon+C\int|x^\varepsilon-x^*|$, then Gronwall.

**Came from:** [Necessary conditions (scalar case)](./necessary-cond.md)
