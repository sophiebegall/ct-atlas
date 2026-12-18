<!-- exported from the atlas: room "ctrl-nonlinear" (single room), 2026-12-18 -->

# Nonlinear systems

*`ctrl-nonlinear` · Topic*

> Curved dynamics, no matrix to test. So what do you check?

Two tools. (1) [Linearise](./lin-topic.md) at an equilibrium and check [Kalman](./kalman-cor.md): sufficient, not necessary. (2) [Lie brackets](./lie-bracket.md): alternating pushes along $g_1$ and $g_2$ create motion in the new direction $[g_1,g_2]$. If the brackets span $\mathbb R^n$, you can move in every direction ([Chow–Rashevskii](./chow-local.md)). With drift you need more: [recurrence](./weakly-recurrent.md), or you only get [Krener](./krener.md)'s weaker conclusion.

**Came from:** [Controllability](./ctrl.md)

**Doors from here:** [Linearization](./lin-topic.md) · [Lie brackets](./lie-topic.md) · [Driftless systems](./driftless-topic.md) · [Systems with drift](./drift-topic.md)
