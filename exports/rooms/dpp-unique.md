<!-- exported from the atlas: room "dpp-unique" (single room), 2026-12-18 -->

# DPP: uniqueness version

*`dpp-unique` · Theorem · §2.4 · Thm. 4.3 + proof · Pignotti notes (typed)*

> Does the tail inherit uniqueness too?

A second optimal tail would glue into a second [optimal control](./opt.md) for (P).

**Precisely.** If $u^*$ is the **unique** optimal control for (P), then $u^*|_{[\hat t,t_1]}$ is the unique optimal control for the tail problem.

**Example.** Same gluing as Thm. 4.1, now with $=0$ instead of $>0$.

**Derivation.** *(not seen on a past paper)*

*Idea.* Same splice. If the tail had a second optimal control, gluing it on gives a second control that is just as good for the whole problem, but $u^*$ was the only one.

1. Suppose another optimal $\hat u\neq u^*|_{[\hat t,t_1]}$ for the tail.

   Then $\hat J(\hat u)=\hat J(u^*|_{[\hat t,t_1]})$ (the tail of $u^*$ is optimal by the [DPP](./dpp.md)).
   
   [Why the tail is optimal](./dpp.md)

2. Splice as before: an equally good control, different from $u^*$.

   $\hat u_1=u^*$ on $[t_0,\hat t)$, $\hat u$ on $[\hat t,t_1]$. As in the DPP, $J(\hat u_1)-J(u^*)=\hat J(\hat u)-\hat J(u^*|)=0$, so $\hat u_1$ is optimal for $(P)$ and $\hat u_1\neq u^*$. This contradicts uniqueness. $\blacksquare$

**Came from:** [Dynamic programming principle](./dpp.md)
