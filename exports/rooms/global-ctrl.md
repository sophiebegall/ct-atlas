<!-- exported from the atlas: room "global-ctrl" (single room), 2026-12-18 -->

# Global controllability

*`global-ctrl` · Definition · §1.1 · Def. 2.1 · Palladino notes (typed)*

> Can you get from anywhere to anywhere, eventually?

Every target is reachable, at that fixed time.

**Precisely.** The system is **globally controllable at time $T>0$** (from $x_0$) if $\mathcal R_{x_0,T}=\mathbb R^n$.

**Example.** Double integrator $\dot x_1=x_2,\ \dot x_2=u$, $u\in\mathbb R$: globally controllable for every $T$ ([[kalman-cor|Kalman]]).

**Came from:** [[reachable-set|Reachable set]]

**Doors from here:** [[complete-ctrl|Complete controllability]]

**Tunnels:** [[gramian|Gramian criterion]] (G_T invertible ⇔ globally controllable in time T.)
