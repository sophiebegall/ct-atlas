<!-- exported from the atlas: room "adjoint-rn" (single room), 2026-12-18 -->

# Adjoint equation in ℝⁿ

*`adjoint-rn` · Theorem · §2.7 · §7.2 · Pignotti notes (typed)*

> The costate becomes a vector p(t).

The scalar formulas with transposes: $\langle p,\nabla_xg\,w\rangle=\langle(\nabla_xg)^Tp,w\rangle$.

**Precisely.** $p'=-\nabla_xf(t,x^*,u^*)-(\nabla_xg)^Tp$, $p(T)=\nabla_x\varphi(x^*(T))$, and $\int_0^T[\nabla_uf+(\nabla_ug)^Tp]\cdot v\le0$ for all admissible directions $v$.

**Example.** [Bang-bang](./bang-bang.md) example: $p'=(-1,p_1)$, $p(5)=0$ ⇒ $p_1=5-t$, $p_2=-\frac12(5-t)^2$.

**Came from:** [ℝⁿ states and convex control sets](./rn-topic.md)

**Tunnels:** [Transversality condition with payoff](./transversality.md) (Vector version: p(T) = ∇φ.) · [Optimality via the normal cone](./normal-cone-cond.md) (p solves the adjoint equation.)
