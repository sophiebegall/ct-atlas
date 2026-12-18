<!-- exported from the atlas: room "weakly-recurrent" (single room), 2026-12-18 -->

# Weakly recurrent vector field

*`weakly-recurrent` · Definition · §1.7 · Def. 3.15, Rem. 3.16 · Palladino notes (typed)*

> What does "brings you back" mean, precisely?

Points near $x_0$ come back near $x_0$, arbitrarily late. The drift can't carry you away for good.

**Precisely.** $f$ is weakly recurrent if for every $x_0$, every neighbourhood $V$ of $x_0$ and every $t>0$ there are $\bar x_0\in V$ and $t^*>t$ with $\phi^f_{t^*}(\bar x_0)\in V$.

**Example.** Centre $f=(-x_2,x_1)$: all orbits $2\pi$-periodic; take $\bar x_0=x_0$, $t^*=2\pi k>t$.

**Came from:** [Controllability with weakly recurrent drift](./recurrent-drift.md)
