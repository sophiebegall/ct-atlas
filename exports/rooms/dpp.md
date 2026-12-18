<!-- exported from the atlas: room "dpp" (single room), 2026-12-18 -->

# Dynamic programming principle

*`dpp` · Theorem · §2.4 · Thm. 4.1 + proof · Pignotti notes (typed)*

> Tails of optimal controls are optimal. Why?

The future doesn't care how you got to $x^*(\hat t)$.

**Precisely.** If $(x^*,u^*)$ is optimal for (P) on $[t_0,t_1]$ and $\hat t\in(t_0,t_1)$, its restriction to $[\hat t,t_1]$ is optimal for $\max\int_{\hat t}^{t_1}f$, $x'=g$, $x(\hat t)=x^*(\hat t)$.

**Example.** Lecture example on $[0,2]$ vs $[1,2]$ with $x(1)=\frac12e-1$.

**Derivation.** *(not seen on a past paper)*

*Idea.* If a better tail existed, splice it into the optimal path at time $\hat t$: same beginning, better ending, so the whole thing beats the optimum. Contradiction.

1. Suppose some $\hat u$ beats the tail of $u^*$.

   Suppose $u^*|_{[\hat t,t_1]}$ is not optimal for the tail problem $(\hat P)$: there is an admissible $\hat u:[\hat t,t_1]\to\mathbb R$ with $\hat J(\hat u)>\hat J(u^*|_{[\hat t,t_1]})$.

2. Splice: $u^*$ up to $\hat t$, then $\hat u$.

   $$\hat u_1(t)=\begin{cases}u^*(t),&t\in[t_0,\hat t),\\\hat u(t),&t\in[\hat t,t_1].\end{cases}$$
   
    $\hat u_1$ is piecewise continuous. Its trajectory equals $x^*$ on $[t_0,\hat t]$, so it reaches $x^*(\hat t)$ at time $\hat t$ and then follows $x^{\hat u}$, the tail problem's trajectory.

3. Compare: the heads cancel, the tails don't.

   The integrals over $[t_0,\hat t]$ agree, so
   
   $$J(\hat u_1)-J(u^*)=\hat J(\hat u)-\hat J(u^*|_{[\hat t,t_1]})>0,$$
   
    contradicting optimality of $u^*$. $\blacksquare$

**Came from:** [Dynamic programming](./dpp-topic.md)

**Doors from here:** [DPP: uniqueness version](./dpp-unique.md) · [DPP fails for the head [t₀, t̂]](./dpp-head.md)

**Tunnels:** [Optimal control / optimal pair](./optimal-pair.md) (Restriction of an optimal pair.)
