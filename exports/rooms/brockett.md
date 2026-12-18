<!-- exported from the atlas: room "brockett" (single room), 2026-12-18 -->

# Brockett's nonholonomic integrator

*`brockett` · Proposition · §1.5 · §3.2 motivating example · Palladino notes (typed)*

> A system that fails the linear test and is still controllable.

The "missing" direction is $[g_1,g_2]=(0,0,2)^T$, which together with $g_1,g_2$ spans $\mathbb R^3$ everywhere.

**Precisely.** $\dot x_1=u_1,\ \dot x_2=u_2,\ \dot x_3=x_1u_2-x_2u_1$: $g_1=(1,0,-x_2)^T$, $g_2=(0,1,x_1)^T$. [Linearization](./lin-topic.md) at $0$ has rank 2 < 3, but oscillating controls reach $x_3$-directions.

**Example.** Start $(0,0,\varepsilon)$, $u=(\sin\omega t,\cos\omega t)$: $x_3(t)=\varepsilon-t/\omega$ hits $0$ at $t=\varepsilon\omega$.

**Came from:** [Kalman for the linearization is only sufficient](./lin-not-necessary.md)

**Tunnels:** [Lie bracket](./lie-bracket.md) (The missing direction is [g₁,g₂].) · [Chow–Rashevskii (local)](./chow-local.md) (Brockett satisfies the Lie algebra rank condition.)
