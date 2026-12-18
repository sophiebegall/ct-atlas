<!-- exported from the atlas: room "ctrl-nonlinear" (single room), 2026-12-18 -->

# Nonlinear systems

*`ctrl-nonlinear` · Topic*

> Curved dynamics, no matrix to test. So what do you check?

Two tools. (1) [[lin-topic|Linearise]] at an equilibrium and check [[kalman-cor|Kalman]]: sufficient, not necessary. (2) [[lie-bracket|Lie brackets]]: alternating pushes along $g_1$ and $g_2$ create motion in the new direction $[g_1,g_2]$. If the brackets span $\mathbb R^n$, you can move in every direction ([[chow-local|Chow–Rashevskii]]). With drift you need more: [[weakly-recurrent|recurrence]], or you only get [[krener|Krener]]'s weaker conclusion.

**Came from:** [[ctrl|Controllability]]

**Doors from here:** [[lin-topic|Linearization]] · [[lie-topic|Lie brackets]] · [[driftless-topic|Driftless systems]] · [[drift-topic|Systems with drift]]
