<!-- exported from the atlas: room "lin-not-necessary" (single room), 2026-12-18 -->

# Kalman for the linearization is only sufficient

*`lin-not-necessary` · Proposition · §1.4 · §3.1 example · Palladino notes (typed)*

> And if the linearization fails, are you stuck?

The [[lin-topic|linearization]] only sees first-order effects. Here the control acts at third order.

**Precisely.** $\dot x=u^3$, $u\in[-1,1]$: [[local-ctrl|locally controllable]] at $x_0$ with $u=0$, yet $B=D_uf(x_0,0)=0$. Failure of the linear test proves nothing.

**Example.** [[brockett|Brockett]]'s integrator: linearization has rank 2 in $\mathbb R^3$, yet the system is controllable ([[lie-bracket|Lie brackets]]).

**Came from:** [[linearization-thm|Linearization theorem]]

**Doors from here:** [[brockett|Brockett's nonholonomic integrator]]
