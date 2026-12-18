<!-- exported from the atlas: room "kalman-thm" (single room), 2026-12-18 -->

# Kalman theorem: reachable set = span C(A,B)

*`kalman-thm` · Theorem · §1.2 · Thm. 2.3 + proof · Palladino notes (typed)*

> Why is the reachable set exactly a span?

$e^{tA}=\sum t^kA^k/k!$ only produces directions $A^kb_j$, and Cayley–Hamilton says nothing new appears after $A^{n-1}$.

**Precisely.** For every $T>0$, the [reachable set](./reachable-set.md) of $\dot x=Ax+Bu$, $x(0)=0$, $u$ piecewise continuous in $\mathbb R^m$, is the span of the columns of $C(A,B)$.

**Example.** Double integrator: span $=\mathbb R^2$, so every point is reachable in any time.

**Derivation.** *(not seen on a past paper)*

*Idea.* Two inclusions.

**You can't leave the span.** The control only enters through $e^{A(T-s)}B=\sum_k\frac{(T-s)^k}{k!}A^kB$, so every reachable point is a combination of the vectors $A^kb_j$. Cayley–Hamilton says $A^n,A^{n+1},\dots$ are combinations of $I,\dots,A^{n-1}$: nothing new after $A^{n-1}B$.

**You reach all of it.** If a direction $p$ were invisible to every reachable point ($p\perp\mathcal R$), differentiate $p\cdot x(t)=0$ along a constant control: each derivative at $t=0$ spits out $p\cdot A^kb_j=0$. So $p$ is orthogonal to all of $C$ too.

The proof packages both halves at once: two subspaces are equal iff their orthogonal complements are.

1. $\mathcal R_0(T)$ is a subspace, so compare orthogonal complements.

   $u\mapsto x_u(T)=\int_0^Te^{(T-s)A}Bu(s)\,ds$ is linear, so its image $\mathcal R_0(T)$ is a linear subspace of $\mathbb R^n$. In finite dimensions $V=(V^\perp)^\perp$, so it suffices to show
   
   $$p\perp\mathcal R_0(T)\iff p^\top A^kb_j=0\quad\forall\,0\le k\le n-1,\ 1\le j\le m,$$
   
    where the right side says exactly $p\perp\operatorname{Im}C(A,B)$ (its columns are the $A^kb_j$).

2. (⇐) Nothing outside the span is reachable: Cayley–Hamilton.

   Suppose $p^\top A^kb_j=0$ for $k=0,\dots,n-1$ and all $j$. Cayley–Hamilton: $A^n=\sum_{i=0}^{n-1}c_iA^i$, so by induction every $A^k$, $k\ge n$, is a combination of $I,A,\dots,A^{n-1}$. Hence $p^\top A^kb_j=0$ for *all* $k\ge0$, and by the power series of the exponential $p^\top e^{tA}b_j=0$ for all $t$. Therefore for every control $u$
   
   $$p^\top x_u(T)=\int_0^T\sum_{j=1}^mp^\top e^{(T-s)A}b_j\,u_j(s)\,ds=0,$$
   
    i.e. $p\perp\mathcal R_0(T)$. This shows $\mathcal R_0(T)\subseteq\operatorname{Im}C$.

3. (⇒) Everything in the span is reachable: differentiate at $t=0$.

   Suppose $p\perp\mathcal R_0(T)$. Fix $j$ and $t\in[0,T]$. Use $u=0$ on $[0,T-t]$ (the state stays at $0$) and $u\equiv e_j$ on $[T-t,T]$. The system is autonomous, so the endpoint is $x(t)$, where $x'=Ax+b_j$, $x(0)=0$. Hence $p^\top x(t)=0$ for all $t\in[0,T]$. Differentiate repeatedly:
   
   $$0=p^\top x'=p^\top(Ax+b_j),\quad 0=p^\top x''=p^\top A(Ax+b_j),\quad\dots,\quad0=p^\top A^k(Ax+b_j).$$
   
    At $t=0$, $x(0)=0$, so $p^\top A^kb_j=0$ for all $k\ge0$ and all $j$. This shows $\operatorname{Im}C\subseteq\mathcal R_0(T)$.

4. Conclude: equal complements, equal subspaces.

   $\mathcal R_0(T)^\perp=(\operatorname{Im}C(A,B))^\perp$, so $\mathcal R_0(T)=\operatorname{Im}C(A,B)$, for every $T>0$. $\blacksquare$
   
   [Why stop at $A^{n-1}B$?](./kalman-matrix.md)

**Came from:** [Kalman rank condition](./kalman-cor.md)

**Doors from here:** [Kalman (controllability) matrix](./kalman-matrix.md)
