<!-- exported from the atlas: room "pest" (single room), 2026-12-18 -->

# Example: pest population control

*`pest` · Proposition · §2.5 · §5 example · Pignotti notes (typed)*

> A worked example: controlling a pest population.

The payoff makes $\lambda$ depend on the unknown $x^*(1)$: carry a constant $c$, solve for $x^*$, then fix $c$.

**Precisely.** $x'=x-u$, $x(0)=1$, $\min\frac12\int_0^1u^2+x(1)^2$: $H=\frac12u^2+\lambda(x-u)$, $u^*=\lambda=ce^{-t}$, $\lambda(1)=2x^*(1)$ ⇒ $c=2$: $u^*=2e^{-t}$, $x^*=e^{-t}$.

**Example.** Without pesticide $x=e^t$ grows; with $u^*$ it decays.

**Came from:** [Transversality condition with payoff](./transversality.md)
