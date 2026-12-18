<!-- exported from the atlas: room "bounded-conditions" (single room), 2026-12-18 -->

# Optimality conditions with bounds

*`bounded-conditions` · Theorem · §2.6 · §6 Cases 1–2 · Pignotti notes (typed)*

> The sign of H_u tells you which wall.

$H_u>0$ means "more $u$ is better", so you go as high as allowed.

**Precisely.** Maximization, at continuity points $s$ of $u^*$: $a0\Rightarrow u^*=b$, $H_u<0\Rightarrow u^*=a$. **Minimization: signs reversed.**

**Example.** $\max\int_0^2(2x-u^2)$: $u^*=2$ on $[0,2-\ln3]$, $e^{2-t}-1$ after.

**Derivation.** *(not seen on a past paper)*

*Idea.* In the interior you can wiggle $u$ both ways, so $H_u$ must be $0$. At a wall you can only wiggle inwards. If $H_u>0$ somewhere with $u^*0$ forces $u^*=b$, and $H_u<0$ forces $u^*=a$.

1. One-sided first variation: $\int H_u h\le0$ for every inward $h$.

   If $u^*+\varepsilon h$ is admissible for $0<\varepsilon\le\varepsilon_0$, then $J(u^*+\varepsilon h)\le J(u^*)$, so the right derivative at $0$ is $\le0$. With the [costate](./necessary-cond.md) chosen as in the unbounded case, that derivative is $\int_{t_0}^{t_1}(f_u+\lambda g_u)h\,dt=\int H_uh\,dt$. So $\int H_uh\le0$.
   
   [One-sided variations](./one-sided.md)

2. Case $u^*(s)0$ and localise.

   $s$ is a continuity point of $u^*$, and $H_u$ is continuous there. So there is a closed interval $I\ni s$ of positive length on which $H_u>0$ and $u^*$ is continuous with $u^*<b$. Let $M=\max_Iu^*<b$.

3. Push up on $I$: $h=(b-M)\mathbf 1_I$ is an admissible direction.

   $h\ge0$, and on $I$: $u^*+\varepsilon h\le M+\varepsilon(b-M)\le b$ for $0<\varepsilon\le1$. Off $I$ nothing changes. So $u^*+\varepsilon h\in[a,b]$.

4. Contradiction; the lower wall is symmetric.

   $0\ge\int H_uh=(b-M)\int_IH_u>0$. Contradiction, so $u^*(s)a$): $u^*(s)>a\Rightarrow H_u(s)\ge0$.
   
   Read off: interior $\Rightarrow H_u=0$; $u^*=a\Rightarrow H_u\le0$; $u^*=b\Rightarrow H_u\ge0$. For minimisation, all signs flip. $\blacksquare$

**Came from:** [Problems with bounded controls](./bounded-topic.md)

**Doors from here:** [One-sided first-order condition](./one-sided.md) · [Bang-bang control](./bang-bang.md) · [Example: max ∫(2x − u²), 0 ≤ u ≤ 2](./bounded-example.md)

**Tunnels:** [PMP: general statement](./pmp.md) (Same as maximizing H over [a,b].) · [Optimality via the normal cone](./normal-cone-cond.md) (K = [a,b] gives the three cases.) · [Which case am I in?](./which-case.md) (Sign rules for bounded u.)
