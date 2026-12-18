<!-- exported from the atlas: room "which-case" (single room), 2026-12-18 -->

# Which case am I in?

*`which-case` · Proposition · §2.8 · decision table · Pignotti prep notes*

> Given a problem: which case are you in?

Two switches: payoff or not, bounds or not. Write the sign rule down before plugging in numbers.

**Precisely.** No payoff: $\lambda(t_1)=0$. Payoff: $\lambda(t_1)=\varphi'(x^*(t_1))$. Free $u$: $H_u=0$. Bounds, max: $H_u>0\Rightarrow b$, $<0\Rightarrow a$. Bounds, min: flipped. $H$ linear in $u$: [bang-bang](./bang-bang.md).

**Example.** Min with bounds and $H$ strictly convex in $u$: $u^*=$ interior solution clipped to $[a,b]$.

**Came from:** [Exam moves for Q3](./q3-topic.md)

**Tunnels:** [Scheme to solve problems](./scheme.md) (Start from the scheme, adjust end condition and u-rule.) · [Optimality conditions with bounds](./bounded-conditions.md) (Sign rules for bounded u.) · [Q3 traps](./q3-traps.md) (Checklist for the same problems.)
