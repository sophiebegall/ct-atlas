// Layered derivations: idea → step claims → details. `exam` = place on the official question list
// (22 Dec 2026, Part 2) or in a paper. "with proof" is written only where the list says so.
(function () {
  const R = String.raw;
  const s = (claim, detail) => ({ claim, detail });
  window.CT_PROOFS = {
    brunovsky: {
      exam: 'Question 11',
      idea: R`<p>\(B,AB,\dots,A^{n-1}B\) is a basis, by Kalman. Tilt it slightly with the coefficients \(a_i\), and in the new basis \(A\) becomes a chain. Cayley–Hamilton closes the chain at the end.</p>`,
      steps: [
        s(R`Define the basis from the back: \(f_n=B\), \(f_{n-k}=Af_{n-k+1}+a_kB\).`, R`<p>So \(f_{n-1}=AB+a_1B\), \(f_{n-2}=A^2B+a_1AB+a_2B\), and so on. Each \(f_{n-k}\) is \(A^kB\) plus earlier terms, so the change of basis is triangular with ones on the diagonal, and the \(f_i\) are a basis too.</p>`),
        s(R`\(Af_{n-k+1}=f_{n-k}-a_kf_n\) for \(k=1,\dots,n-1\).`, R`<p>That is the definition, rearranged, with \(B=f_n\).</p>`),
        s(R`\(Af_1=-a_nf_n\).`, R`<p>\(f_1=(A^{n-1}+a_1A^{n-2}+\dots+a_{n-1})B\), so \(Af_1=(A^n+a_1A^{n-1}+\dots+a_{n-1}A)B=-a_nB\), by Cayley–Hamilton.</p>`),
        s(R`Read off the matrix.`, R`<p>With \(P=(f_1\,|\cdots|\,f_n)\), the columns of \(AP\) are the vectors above, which says \(AP=P\tilde A\). And \(Pe_n=f_n=B\), so \(\tilde B=P^{-1}B=e_n\).</p>`),
      ] },
    'pole-shifting': {
      exam: 'Question 12, with proof (the case done in class)',
      idea: R`<p>Go to Brunovsky form. There the feedback changes exactly the last row, and the last row holds the coefficients of the characteristic polynomial.</p>`,
      steps: [
        s(R`Take \(m=1\) and pass to Brunovsky form.`, R`<p>\(\tilde A=P^{-1}AP\), \(\tilde B=P^{-1}B=e_n\). If \(\tilde K\) works for \((\tilde A,\tilde B)\), then \(K=\tilde KP^{-1}\) works for \((A,B)\): \(A+BK=P(\tilde A+\tilde B\tilde K)P^{-1}\) has the same characteristic polynomial.</p>`),
        s(R`The feedback adds \(\tilde K=(k_1,\dots,k_n)\) to the last row.`, R`<p>\(\tilde B\tilde K=e_n\tilde K\) is zero except for its last row. So the last row of \(\tilde A+\tilde B\tilde K\) is \((k_1-a_n,\ k_2-a_{n-1},\ \dots,\ k_n-a_1)\), and the matrix is again in Brunovsky form.</p>`),
        s(R`Read off the polynomial and choose.`, R`<p>\(p(\lambda)=\lambda^n+(a_1-k_n)\lambda^{n-1}+\dots+(a_n-k_1)\). For the target \(\lambda^n+\gamma_1\lambda^{n-1}+\dots+\gamma_n\) take \(k_n=a_1-\gamma_1,\ \dots,\ k_1=a_n-\gamma_n\).</p>`),
        s(R`Stabilise.`, R`<p>Choose the target \((\lambda+1)^n\). All eigenvalues of \(A+BK\) are \(-1\), so it is Hurwitz.</p><p>For \(m>1\) a lemma gives \(y\in\mathbb R^m\) and \(K'\) such that \((A+BK',By)\) is controllable with one input. Then \(K=K'+yK_1\).</p>`),
      ] },
    'lyap-eq': {
      exam: 'Used in the proof of question 13',
      idea: R`<p>Add up the squared length of the solution over all future time: \(V(x)=\int_0^\infty\|e^{tA}x\|^2dt\). As time passes, there is less future left, so \(V\) goes down, and at rate exactly \(\|x\|^2\).</p>`,
      steps: [
        s(R`\(P=\int_0^\infty e^{tA^T}e^{tA}dt\) exists.`, R`<p>\(A\) and \(A^T\) are Hurwitz, so \(\|e^{tA^T}e^{tA}\|\le Ce^{-\varepsilon t}\) for some \(C,\varepsilon>0\), and the integral converges.</p>`),
        s(R`\(P\) is symmetric and positive definite.`, R`<p>\(x^TPx=\int_0^\infty\|e^{tA}x\|^2dt>0\) for \(x\ne0\), since \(e^{tA}\) is invertible.</p>`),
        s(R`\(A^TP+PA=-I\).`, R`<p>\(A^TP+PA=\int_0^\infty\frac d{dt}\left(e^{tA^T}e^{tA}\right)dt=0-I\).</p>`),
        s(R`Conversely, such a \(P\) forces decay.`, R`<p>\(\dot V=x^T(A^TP+PA)x=-\|x\|^2\lt0\) for \(x\ne0\). So \(V\) is strict and proper, \(0\) is asymptotically stable, and \(A\) is Hurwitz.</p>`),
      ] },
    'local-stab': {
      exam: 'Question 13, with proof · 30 Jan 2026 Q3 (statement)',
      idea: R`<p>Take the \(V\) that works for the linear closed loop. There \(\dot V=-\|x\|^2\). In the real system you get an extra error, but it is of smaller order than \(\|x\|^2\). Close to the origin, \(-\|x\|^2\) wins.</p>`,
      steps: [
        s(R`Get \(K\) from pole shifting, then \(P\) from the Lyapunov equation.`, R`<p>WLOG \((\bar x,\bar u)=(0,0)\). Kalman gives \(K\) with \(A+BK\) Hurwitz. Hence there is \(P=P^T>0\) with \((A+BK)^TP+P(A+BK)=-I\). Set \(V(x)=x^TPx\).</p>`),
        s(R`Expand \(f\) with \(u=Kx\).`, R`<p>\(f\in C^1\) and \(f(0,0)=0\), so \(f(x,Kx)=(A+BK)x+r(x)\) with \(r(x)=o(\|x\|)\).</p>`),
        s(R`Compute \(\dot V\).`, R`<p>\(\dot V=2x^TPf(x,Kx)=x^T\left[(A+BK)^TP+P(A+BK)\right]x+2x^TPr(x)=-\|x\|^2+o(\|x\|^2)\).</p>`),
        s(R`Close to \(0\) the sign is negative.`, R`<p>There is \(\rho>0\) with \(|2x^TPr(x)|\le\frac12\|x\|^2\) for \(\|x\|\le\rho\). There \(\dot V\le-\frac12\|x\|^2\lt0\) for \(x\ne0\). So \(V\) is a strict Lyapunov function near \(0\), and \(0\) is LAS.</p>`),
      ] },
    lyapunov: {
      exam: 'Question 15 (statement only)',
      idea: R`<p>The value of \(V\) on a small sphere around \(\bar x\) is at least some \(m>0\). Start where \(V\lt m\). Since \(V\) never increases, you can never cross the sphere.</p>`,
      steps: [
        s(R`Stability: a fence of height \(m\).`, R`<p>Given a small \(\varepsilon>0\), let \(m=\min_{\|x-\bar x\|=\varepsilon}V>0\). By continuity there is \(\delta\lt\varepsilon\) with \(V\lt m\) on \(\|x-\bar x\|\le\delta\). A solution starting there keeps \(V\lt m\), so it never reaches the sphere.</p>`),
        s(R`Strict: \(V\) must go to \(0\).`, R`<p>\(V(x(t))\) decreases to some \(\ell\ge0\). If \(\ell>0\), the solution stays in a compact set that avoids \(\bar x\), where \(\dot V\le-c\lt0\). Then \(V\to-\infty\), impossible. So \(\ell=0\) and \(x(t)\to\bar x\).</p>`),
        s(R`Proper: the same from everywhere.`, R`<p>If \(V\) is proper, \(\{V\le V(x_0)\}\) is compact for every \(x_0\), so the previous step works for every starting point.</p>`),
      ] },
    jq: {
      exam: 'Question 16, with proof · 12 Jan 2026 Q3 (explain)',
      idea: R`<p>With \(u_i=-L_{g_i}V\) the energy goes down like \(-\sum(L_{g_i}V)^2\). Where it stands still, all the \(L_{g_i}V\) vanish, so the control is off and only \(f\) acts. Keep differentiating along \(f\), and you find that the point must lie in \(S\).</p>`,
      steps: [
        s(R`\(\bar x\) is an equilibrium of the closed loop \(F=f-\sum_iL_{g_i}V\,g_i\).`, R`<p>\(f(\bar x)=0\). And \(V\) has its minimum at \(\bar x\), so \(\nabla V(\bar x)=0\), which gives \(L_{g_i}V(\bar x)=0\).</p>`),
        s(R`\(V\) goes down.`, R`<p>\(L_FV=L_fV-\sum_i(L_{g_i}V)^2\le0\), since \(L_fV\le0\). So \(V\) is a proper Lyapunov function for the closed loop.</p>`),
        s(R`If \(L_FV(x(t))=0\) for all \(t\ge0\), then \(L_fV=0\) and all \(L_{g_i}V=0\) along \(x(t)\).`, R`<p>A sum of terms \(\le0\) is zero only if each term is zero.</p>`),
        s(R`Differentiate in time: all \(L_f^kL_{g_i}V=0\) along \(x(t)\).`, R`<p>Along this solution the feedback is zero, so \(\dot x=f(x)\). Hence \(0=\frac d{dt}L_{g_i}V(x(t))=L_fL_{g_i}V(x(t))\). Repeat for \(k=2,3,\dots\)</p>`),
        s(R`So \(x(t)\in S=\{\bar x\}\), and LaSalle finishes.`, R`<p>The largest invariant subset of \(\{L_FV=0\}\) is \(\{\bar x\}\). Since \(V\) is proper, every trajectory converges to \(\bar x\). Together with stability this is GAS.</p>`),
      ] },
    'vector-conditions': {
      exam: 'Question 9',
      idea: R`<p>Disturb the best control a little, \(u^*+\varepsilon v\). The payoff cannot improve. The disturbance also moves the state, which is annoying to compute. Choose \(p\) so that all those terms cancel, and only \(v\) remains.</p>`,
      steps: [
        s(R`At \(\varepsilon=0^+\) the derivative of \(J\) is \(\le0\) (for a maximum).`, R`<p>For admissible directions \(v\), \(J(u^*+\varepsilon v)\le J(u^*)\) for small \(\varepsilon>0\).</p>`),
        s(R`Add a zero: \(\int_0^T(p\cdot x_\varepsilon)'dt-p(T)\cdot x_\varepsilon(T)+p(0)\cdot x_0=0\).`, R`<p>This is true for every absolutely continuous \(p\), so \(p\) is still free.</p>`),
        s(R`Differentiate. With \(z=\frac{\partial x_\varepsilon}{\partial\varepsilon}\big|_{\varepsilon=0}\):`, R`<p>\[\int_0^T\left[(\nabla_xf+p'+(\nabla_xg)^Tp)\cdot z+(f_u+g_u^Tp)\cdot v\right]dt+(\nabla\varphi(x^*(T))-p(T))\cdot z(T)\le0.\]</p>`),
        s(R`Choose \(p\) to kill \(z\).`, R`<p>\(p'=-\nabla_xf-(\nabla_xg)^Tp\) and \(p(T)=\nabla\varphi(x^*(T))\).</p>`),
        s(R`What is left is the normal cone.`, R`<p>\(\langle f_u+g_u^Tp,\,v\rangle\le0\) for all admissible directions \(v\), which is the same as \(H_u\in N_K(u^*)\).</p>`),
      ] },
    'normal-cone': {
      exam: 'Question 9',
      idea: R`<p>Take \(K=[a,b]\) and ask which \(w\) satisfy \((v-u)w\le0\) for every \(v\in[a,b]\). It only depends on which signs \(v-u\) can have.</p>`,
      steps: [
        s(R`\(a\lt u\lt b\): only \(w=0\).`, R`<p>\(v-u\) can be positive and negative, so \(w\) would need both signs.</p>`),
        s(R`\(u=a\): \(w\le0\).`, R`<p>\(v-a\ge0\) for all \(v\in K\), so \((v-a)w\le0\) means \(w\le0\).</p>`),
        s(R`\(u=b\): \(w\ge0\).`, R`<p>\(v-b\le0\) for all \(v\in K\), so \(w\ge0\).</p>`),
      ] },
    krause: {
      exam: 'Question 11',
      idea: R`<p>Every pull has an opposite pull, so the average stands still. Then differentiate the variance and swap \(i\) and \(j\): the result is minus a sum of squares.</p>`,
      steps: [
        s(R`\(\bar x'=0\).`, R`<p>\(\bar x'=\frac1N\sum_{i,j}\sigma_{ij}(x_j-x_i)\). Swapping \(i\) and \(j\) changes the sign and nothing else, so the sum is \(0\).</p>`),
        s(R`\(V=\frac1N\sum_i\|x_i-\bar x\|^2\).`, R`<p>Expand \(\|x_i-x_j\|^2=\|x_i\|^2+\|x_j\|^2-2\langle x_i,x_j\rangle\) and sum: \(\frac1{2N^2}\sum_{i,j}\|x_i-x_j\|^2=\frac1N\sum_i\|x_i\|^2-\|\bar x\|^2\). The right-hand side gives the same when expanded.</p>`),
        s(R`\(V'=-\frac1N\sum_{i,j}\sigma_{ij}\|x_i-x_j\|^2\).`, R`<p>\(V'=\frac2N\sum_i\langle x_i-\bar x,x_i'\rangle=\frac2N\sum_{i,j}\sigma_{ij}\langle x_i,x_j-x_i\rangle\), because \(\sum_ix_i'=0\) removes \(\bar x\). Average this with its copy after swapping \(i\) and \(j\): \(\sum_{i,j}\sigma_{ij}\langle x_i,x_j-x_i\rangle=-\frac12\sum_{i,j}\sigma_{ij}\|x_i-x_j\|^2\).</p>`),
        s(R`Exponential decay.`, R`<p>With \(\sigma_{ij}\ge\sigma_0>0\) for \(i\ne j\): \(V'\le-\frac{\sigma_0}N\cdot2N^2V=-2\sigma_0NV\), so \(V(t)\le e^{-2\sigma_0Nt}V(0)\).</p>`),
      ] },
    'krause-control': {
      exam: 'Question 11',
      idea: R`<p>Push only the agent furthest from the average, straight towards it. Its distance is at least \(\sqrt V\), so \(V'\le-c\sqrt V\), and such a \(V\) reaches zero in finite time.</p>`,
      steps: [
        s(R`Insert the sparse control into \(V'\).`, R`<p>The first term is \(\le0\), so \(V'\le\frac2N\langle x_p-\bar x,u_p\rangle=-\frac{2M}N\|x_p-\bar x\|\).</p>`),
        s(R`\(\|x_p-\bar x\|\ge\sqrt V\).`, R`<p>The largest of the \(\|x_i-\bar x\|^2\) is at least their mean, and the mean is \(V\).</p>`),
        s(R`Integrate \(V'\le-\frac{2M}N\sqrt V\).`, R`<p>While \(V>0\): \((\sqrt V)'=\frac{V'}{2\sqrt V}\le-\frac MN\), so \(\sqrt{V(t)}\le\sqrt{V(0)}-\frac MNt\). Hence \(V=0\) at the latest at \(t^*=\frac NM\sqrt{V(0)}\).</p>`),
      ] },
    observability: {
      exam: 'Question 12',
      idea: R`<p>Write the solution as a Fourier series. At the end \(x=L\), \(\psi_x\) is again a Fourier series in time with period \(2L\). Parseval over one period gives back every coefficient, and the coefficients are the energy.</p>`,
      steps: [
        s(R`Expand the solution.`, R`<p>\(\psi(t,x)=\sum_{k\ge1}\frac L{k\pi}\left(a_k\cos\frac{k\pi t}L+b_k\sin\frac{k\pi t}L\right)\sin\frac{k\pi x}L\).</p>`),
        s(R`The initial energy is \(\frac L2\sum_k(a_k^2+b_k^2)\).`, R`<p>\(\psi_x(0,x)=\sum a_k\cos\frac{k\pi x}L\) and \(\psi_t(0,x)=\sum b_k\sin\frac{k\pi x}L\). Each cosine and sine has squared \(L^2\) norm \(\frac L2\) on \((0,L)\).</p>`),
        s(R`At the right end: \(\psi_x(t,L)=\sum_k(-1)^k\left(a_k\cos\frac{k\pi t}L+b_k\sin\frac{k\pi t}L\right)\).`, R`<p>Because \(\cos k\pi=(-1)^k\).</p>`),
        s(R`Integrate over one period \(2L\).`, R`<p>By orthogonality \(\int_0^{2L}|\psi_x(t,L)|^2dt=L\sum_k(a_k^2+b_k^2)=2\left(\|\psi(0)\|_{H_0^1}^2+\|\psi_t(0)\|_{L^2}^2\right)\).</p>`),
        s(R`\(T\ge2L\): done, with \(C_T=2\).`, R`<p>The integrand is \(\ge0\), so a longer time only adds.</p>`),
        s(R`\(T\lt2L\): it fails.`, R`<p>Take a nonzero solution that at time \(T/2\) sits in a tiny interval next to the left end \(x=0\). It moves at speed \(1\), so it needs almost time \(L\) to reach the right end, forwards and backwards. During \([0,T]\), \(\psi_x(t,L)=0\), although the energy is not zero.</p>`),
      ] },
  };
})();
