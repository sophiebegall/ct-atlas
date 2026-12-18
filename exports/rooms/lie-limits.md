<!-- exported from the atlas: room "lie-limits" (single room), 2026-12-18 -->

# Limit characterizations of the Lie bracket

*`lie-limits` · Theorem · §1.5 · §3.2 Facts 1–2 + proof · Palladino notes (typed)*

> Why does the wiggle move you by ε² and not ε?

Do $f$, $g$, then undo $f$, undo $g$: you miss the starting point by $\varepsilon^2[f,g]$. That gap is a new direction you can steer in.

**Precisely.** With $\phi^f_t$ the flow of $f$:

$$[f,g](\bar x)=\lim_{\varepsilon\to0^+}\frac{\phi^g_\varepsilon(\phi^f_\varepsilon(\bar x))-\phi^f_\varepsilon(\phi^g_\varepsilon(\bar x))}{\varepsilon^2}=\lim_{\varepsilon\to0^+}\frac{\phi^g_{-\varepsilon}\phi^f_{-\varepsilon}\phi^g_\varepsilon\phi^f_\varepsilon(\bar x)-\bar x}{\varepsilon^2}.$$

**Example.** Constant fields commute: $\phi^g\phi^f=\phi^f\phi^g$ and $[f,g]=0$.

**Derivation.** *(not seen on a past paper)*

*Idea.* Flow along $f$ for time $\varepsilon$, then along $g$; compare with the other order. To first order both land at $\bar x+\varepsilon(f+g)$: order doesn't matter. The difference appears at order $\varepsilon^2$: running $g$ *after* $f$, you evaluate $g$ at a point $f$ has already moved, which adds $\varepsilon^2Dg\,f$. The other order adds $\varepsilon^2Df\,g$. The gap divided by $\varepsilon^2$ is $Dg\,f-Df\,g=[f,g]$.

1. Taylor-expand one flow to second order.

   $\frac{d}{dt}\phi^f_t=f(\phi^f_t)$ and $\frac{d^2}{dt^2}\phi^f_t=Df(\phi^f_t)f(\phi^f_t)$, so
   
   $$\phi^f_\varepsilon(\bar x)=\bar x+\varepsilon f+\tfrac{\varepsilon^2}2Df\,f+O(\varepsilon^3)$$
   
    (everything evaluated at $\bar x$).

2. Compose: $g$ after $f$ picks up $\varepsilon^2Dg\,f$.

   Let $y=\phi^f_\varepsilon(\bar x)$. Then $\phi^g_\varepsilon(y)=y+\varepsilon g(y)+\tfrac{\varepsilon^2}2Dg\,g(y)+O(\varepsilon^3)$, with $g(y)=g+\varepsilon Dg\,f+O(\varepsilon^2)$ and $Dg\,g(y)=Dg\,g+O(\varepsilon)$. Collecting:
   
   $$\phi^g_\varepsilon\phi^f_\varepsilon(\bar x)=\bar x+\varepsilon(f+g)+\tfrac{\varepsilon^2}2(Df\,f+Dg\,g)+\varepsilon^2Dg\,f+O(\varepsilon^3).$$

3. Swap the order, subtract, divide by $\varepsilon^2$: first formula.

   Exchanging $f$ and $g$, the only change is $\varepsilon^2Df\,g$ in place of $\varepsilon^2Dg\,f$. Subtracting,
   
   $$\frac{\phi^g_\varepsilon\phi^f_\varepsilon(\bar x)-\phi^f_\varepsilon\phi^g_\varepsilon(\bar x)}{\varepsilon^2}=Dg\,f-Df\,g+O(\varepsilon)\to[f,g](\bar x).$$

4. The loop formula: undo the reverse order.

   Let $Q=\phi^f_\varepsilon\circ\phi^g_\varepsilon$. Then $\phi^g_{-\varepsilon}\phi^f_{-\varepsilon}=Q^{-1}$, and by the previous step
   
   $$\phi^g_\varepsilon\phi^f_\varepsilon(\bar x)=Q(\bar x)+\delta,\qquad\delta=\varepsilon^2[f,g](\bar x)+O(\varepsilon^3).$$
   
    $Q$ is $\varepsilon$-close to the identity with $DQ=I+O(\varepsilon)$, so $Q^{-1}(Q(\bar x)+\delta)=\bar x+(I+O(\varepsilon))\delta+O(|\delta|^2)=\bar x+\varepsilon^2[f,g](\bar x)+O(\varepsilon^3)$. Subtract $\bar x$, divide by $\varepsilon^2$. $\blacksquare$
   
   This last step is a short way to get the loop version; the notes may expand all four flows instead. Same result.

**Came from:** [Lie bracket](./lie-bracket.md)
