<!-- exported from the atlas: room "krener-not-ctrl" (single room), 2026-12-18 -->

# Krener ≠ controllability

*`krener-not-ctrl` · Proposition · §1.7 · §3.4 reachable-set example · Palladino notes (typed)*

> The reachable set has interior. Still not controllable?

The drift isn't [[weakly-recurrent|recurrent]], so there's no way back. That's exactly the gap between [[krener|Krener]] and Thm. 3.17.

**Precisely.** $\dot x_1=1,\ \dot x_2=u$, $u\in(-1,1)$, from $0$: $f=e_1,g=e_2$ span $\mathbb R^2$, so Krener applies, but $\mathcal R_0(t)=\{t\}\times(-t,t)$: no point with $x_1<0$ is reached. Not [[local-ctrl|locally controllable]] at $0$.

**Example.** HW3: $\dot x=y^3,\ \dot y=u$ satisfies Krener; local controllability there needs an explicit construction.

**Came from:** [[krener|Krener's theorem]]
