// Exercises of Part II type. Answers are study solutions, not official ones; all of them were
// recomputed (sympy or by hand). `flag` marks a misprint or a convention.
(() => {
  const R = String.raw;
  const p = (id, topic, exam, source, title, rooms, statement, hint, answer, flag) => ({ id, topic, exam, source, title, rooms, statement, hint, answer, flag });
  window.OP_PRACTICE = [
    // ───────── Energy
    p('jq-first', 'energy', true, 'Palladino notes · Trélat Ex. 20', 'The oscillator with |u| ≤ 1', ['jq', 'saturation', 'lie-derivative', 'lasalle'],
      R`<p>\(\dot x_1=x_2,\ \dot x_2=-x_1+ux_1\) with \(|u|\le1\). Find a feedback that makes the origin globally asymptotically stable.</p>`,
      R`<p>Take \(V=\frac12(x_1^2+x_2^2)\) and compute \(\dot V\). Which sign should \(u\) have?</p>`,
      R`<p>\(f=(x_2,-x_1)\), \(g=(0,x_1)\). \(L_fV=x_1x_2-x_2x_1=0\) and \(L_gV=x_1x_2\), so \(\dot V=u\,x_1x_2\).</p><p><strong>Feedback:</strong> \(u=\operatorname{sat}(-x_1x_2)=\max\{-1,\min\{1,-x_1x_2\}\}\). Then \(\dot V\le0\), with equality only where \(x_1x_2=0\).</p><p><strong>LaSalle:</strong> on \(x_1x_2=0\) we have \(u=0\). If a solution stays in this set and is not the origin, then on some time interval \(x_1\equiv0\) or \(x_2\equiv0\). \(x_1\equiv0\) gives \(\dot x_1=x_2=0\). \(x_2\equiv0\) gives \(\dot x_2=-x_1=0\). Both lead to the origin.</p><p>\(V\) is proper and positive, so \(\boxed{0\text{ is GAS}}\).</p>`),
    p('jan30-q2', 'energy', true, 'Exam 30 Jan 2026 · Q2', 'Three states, two controls', ['jq', 'find-v', 'saturation'],
      R`<p>\[\dot x_1=-x_2^3+u_1,\quad\dot x_2=x_1^3+u_2,\quad\dot x_3=-x_3-x_2u_1+x_1u_2.\]</p><p>a) Check the assumptions of Jurdjevic–Quinn. b) Find a feedback that makes the origin GAS. c) What if \(u_1,u_2\in[-1,1]\)?</p>`,
      R`<p>\(\frac12\|x\|^2\) fails. What do \(\dot x_1=-x_2^3,\ \dot x_2=x_1^3\) conserve?</p>`,
      R`<p>\(f=(-x_2^3,\ x_1^3,\ -x_3)\), \(g_1=(1,0,-x_2)\), \(g_2=(0,1,x_1)\).</p><p><strong>a)</strong> \(f(0)=0\). Take \(V=\frac{x_1^4}4+\frac{x_2^4}4+\frac{x_3^2}2\). It is \(0\) at the origin, positive elsewhere, and proper. \(L_fV=-x_1^3x_2^3+x_2^3x_1^3-x_3^2=-x_3^2\le0\).</p><p>\(L_{g_1}V=x_1^3-x_2x_3\), \(L_{g_2}V=x_2^3+x_1x_3\). The set \(S\): \(L_fV=0\) gives \(x_3=0\); then \(L_{g_1}V=x_1^3=0\) and \(L_{g_2}V=x_2^3=0\). So \(S=\{0\}\), already with \(k=0\).</p><p><strong>b)</strong> \[\boxed{u_1=-x_1^3+x_2x_3,\qquad u_2=-x_2^3-x_1x_3}\]</p><p><strong>c)</strong> Cut off: \(u_i=\operatorname{sat}(-L_{g_i}V)=\max\{-1,\min\{1,-L_{g_i}V\}\}\). Each \(u_iL_{g_i}V\) stays \(\le0\) and vanishes only where \(L_{g_i}V=0\), so the same argument works.</p>`),
    p('trelat-21', 'energy', true, 'Trélat Ex. 21', 'A moving vehicle with bounded controls', ['saturation', 'lasalle', 'jq'],
      R`<p>\(\dot x=-y+v\cos\theta,\ \dot y=x+v\sin\theta,\ \dot\theta=u\), with \(|u|\le1,\ |v|\le1\). Stabilise \((0,0,0)\) globally.</p>`,
      R`<p>\(V=\frac12(x^2+y^2+\theta^2)\). Collect the terms with \(v\) and with \(u\).</p>`,
      R`<p>\(\dot V=x(-y+v\cos\theta)+y(x+v\sin\theta)+\theta u=v(x\cos\theta+y\sin\theta)+\theta u\).</p><p><strong>Feedback:</strong> \(v=-\operatorname{sat}(x\cos\theta+y\sin\theta)\), \(u=-\operatorname{sat}(\theta)\). Then \(\dot V\le0\).</p><p><strong>LaSalle:</strong> \(\dot V\equiv0\) forces \(\theta\equiv0\), so \(u=0\), and \(x\cos\theta+y\sin\theta=x\equiv0\), so \(v=0\). Then \(0=\dot x=-y\). Only the origin remains. \(V\) is proper, so the origin is GAS.</p>`),
    p('prey-ex', 'energy', true, 'Palladino notes · Trélat Ex. 18', 'Predators and prey', ['prey', 'jq'],
      R`<p>\(\dot x=x(1-y+u),\ \dot y=-y(1-x)\) on \(x,y>0\). Show that \(V=x-1-\ln x+y-1-\ln y\) satisfies the assumptions of Jurdjevic–Quinn at \((1,1)\), and give a feedback.</p>`,
      R`<p>\(\nabla V=(1-\frac1x,\ 1-\frac1y)\), \(g=(x,0)\).</p>`,
      R`<p><strong>V:</strong> \(s-1-\ln s\ge0\) with equality only at \(s=1\), and it tends to \(\infty\) as \(s\to0\) and \(s\to\infty\). So \(V\) is positive and proper on \(\Omega\).</p><p>\(L_fV=(x-1)(1-y)-(y-1)(1-x)=(x-1)(1-y)+(1-y)(1-x)=0\).</p><p>\(L_gV=x-1\), \(L_fL_gV=x(1-y)\). Both zero: \(x=1\), then \(y=1\). So \(S=\{(1,1)\}\).</p><p><strong>Feedback:</strong> \(\boxed{u=1-x}\), GAS in \(\Omega\).</p>`),
    p('lasalle-ex', 'energy', false, 'Palladino notes', 'A Lyapunov function that is not strict', ['lasalle', 'lyapunov'],
      R`<p>\(\dot x=y,\ \dot y=-x^2y-x^5\). Show that the origin is GAS, using \(V=\frac{x^6}6+\frac{y^2}2\).</p>`,
      R`<p>Where is \(\dot V=0\)? Can a solution stay there?</p>`,
      R`<p>\(\dot V=x^5y+y(-x^2y-x^5)=-x^2y^2\le0\). \(V\) is positive and proper, but not strict: \(E=\{x=0\}\cup\{y=0\}\).</p><p>Staying in \(x=0\) forces \(y=\dot x=0\). Staying in \(y=0\) forces \(0=\dot y=-x^5\), so \(x=0\). Hence \(M=\{(0,0)\}\), and by LaSalle the origin is GAS.</p>`),
    p('trelat-19', 'energy', false, 'Trélat Ex. 19', 'n species', ['prey', 'find-v'],
      R`<p>\(\dot N_i=N_i\left(b_i+\sum_ja_{ij}N_j\right)\), with \(b+A\bar N=0\), \(\bar N_i>0\), and \(A\) skew-symmetric. Show that \(V=\sum_i\left(N_i-\bar N_i-\bar N_i\ln\frac{N_i}{\bar N_i}\right)\) is conserved. How would you use this with controls \(N_i\alpha_iu_i\) in the first \(n-1\) equations?</p>`,
      R`<p>\(b_i=-(A\bar N)_i\), so \(b_i+(AN)_i=(A(N-\bar N))_i\).</p>`,
      R`<p>\(\frac{\partial V}{\partial N_i}=\frac{N_i-\bar N_i}{N_i}\). So \(\dot V=\sum_i(N_i-\bar N_i)(A(N-\bar N))_i=\langle N-\bar N,A(N-\bar N)\rangle=0\), because \(A\) is skew-symmetric.</p><p>With controls: \(\dot V=\sum_{i\lt n}\alpha_i(N_i-\bar N_i)u_i\). Choose \(u_i=-\alpha_i(N_i-\bar N_i)\) and finish with LaSalle. Trélat needs \(A\) invertible and some \(a_{in}\ne0\) with \(i\lt n\) for this last step, and all \(\alpha_i\ne0\).</p>`),
    // ───────── Linearising
    p('jan12-q2', 'steady', true, 'Exam 12 Jan 2026 · Q2', 'The pendulum, down and up', ['local-stab', 'hurwitz', 'routh', 'pole-shifting'],
      R`<p>\(\dot x_1=x_2,\ \dot x_2=-\sin x_1+u\).</p><p>a) Linearise the uncontrolled system at \((0,0)\) and \((\pi,0)\). b) Check that the linearised systems are stabilisable. c) Find linear feedbacks that stabilise them. d) What follows for the nonlinear system?</p>`,
      R`<p>\(-\cos0=-1\), \(-\cos\pi=+1\). For a \(2\times2\) system you need \(a_1>0\) and \(a_2>0\).</p>`,
      R`<p><strong>a)</strong> \(A_0=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\), \(A_\pi=\begin{pmatrix}0&1\\1&0\end{pmatrix}\), \(B=\begin{pmatrix}0\\1\end{pmatrix}\). At \((\pi,0)\) the variables are \(y=(x_1-\pi,x_2)\).</p><p><strong>b)</strong> In both cases \((B,AB)=\begin{pmatrix}0&1\\1&0\end{pmatrix}\) has rank \(2\). Kalman holds, so pole shifting gives a stabilising \(K\).</p><p><strong>c)</strong> At \(0\): \(p=\lambda^2-k_2\lambda+(1-k_1)\); \(K=(0,-1)\) gives \(\lambda^2+\lambda+1\). At \(\pi\): \(p=\lambda^2-k_2\lambda-(1+k_1)\); \(K=(-2,-1)\) gives \(\lambda^2+\lambda+1\). Both Hurwitz: \(\lambda=-\frac12\pm\frac{\sqrt3}2i\).</p><p><strong>d)</strong> By the local stabilisation theorem, \(u=-x_2\) makes \((0,0)\) and \(u=-2(x_1-\pi)-x_2\) makes \((\pi,0)\) <strong>locally</strong> asymptotically stable for the nonlinear system. The theorem gives nothing global.</p>`),
    p('hw5-1', 'steady', true, '2025 exercise class (20 Nov 2025) · ex. 1', 'A 3×3 feedback with Routh–Hurwitz', ['routh', 'pole-shifting'],
      R`<p>\(\dot x_1=2x_2+u,\ \dot x_2=-x_3,\ \dot x_3=x_3+u\). Find a linear feedback that stabilises the origin.</p>`,
      R`<p>\(K=(a,b,c)\). Compute \(p_{A+BK}\), then use \(a_1>0,\ a_3>0,\ a_1a_2>a_3\).</p>`,
      R`<p>\(A=\begin{pmatrix}0&2&0\\0&0&-1\\0&0&1\end{pmatrix}\), \(B=\begin{pmatrix}1\\0\\1\end{pmatrix}\). \(C(A,B)=\begin{pmatrix}1&0&-2\\0&-1&-1\\1&1&1\end{pmatrix}\) has determinant \(-2\ne0\), so Kalman holds.</p><p>\(p_{A+BK}=\lambda^3-(1+a+c)\lambda^2+(a+b)\lambda+2a\).</p><p>Conditions: \(a+c\lt-1\), \(a>0\), \(-(1+a+c)(a+b)>2a\). For example \(\boxed{K=(3,7,-6)}\): \(p=\lambda^3+2\lambda^2+10\lambda+6\), and \(2\cdot10>6\).</p>`),
    p('rh-notes', 'steady', true, 'Palladino notes', 'The example with the misprint', ['routh', 'pole-shifting'],
      R`<p>\(A=\begin{pmatrix}1&0&0\\0&1&1\\1&0&1\end{pmatrix}\), \(B=\begin{pmatrix}1\\0\\0\end{pmatrix}\). Find \(K=(a,b,c)\) such that \(A+BK\) is Hurwitz.</p>`,
      R`<p>Expand \(\det(\lambda I-A-BK)\) along the first row, and check the constant term twice.</p>`,
      R`<p>\(p=(\lambda-1-a)(\lambda-1)^2-c(\lambda-1)-b=\lambda^3-(a+3)\lambda^2+(3+2a-c)\lambda+(c-b-1-a)\).</p><p>Take \(a=-4,\ c=-7\): \(a_1=1,\ a_2=2,\ a_3=-4-b\). You need \(0\lt-4-b\lt2\), so \(b=-5\) works: \(\boxed{K=(-4,-5,-7)}\), \(p=\lambda^3+\lambda^2+2\lambda+1\).</p>`,
      'The lecture notes have the constant term c − b and choose K = (−4, −8, −7). That K is not Hurwitz: p = λ³ + λ² + 2λ + 4, and 1·2 < 4.'),
    p('maxwell', 'steady', false, 'Palladino notes · Trélat Ex. 14', 'Maxwell–Bloch, away from the origin', ['local-stab', 'routh'],
      R`<p>\(\dot x_1=x_2+u_1,\ \dot x_2=x_1x_3+u_2,\ \dot x_3=-x_1x_2\). Stabilise locally at \(\bar x=(a,0,0)\), \(a\ne0\), with \(K=\begin{pmatrix}k_1&0&0\\0&k_2&0\end{pmatrix}\).</p>`,
      R`<p>\(A+BK\) has a block structure. You can see one eigenvalue at once.</p>`,
      R`<p>\(A+BK=\begin{pmatrix}k_1&1&0\\0&k_2&a\\0&-a&0\end{pmatrix}\). Eigenvalues: \(k_1\) and the roots of \(\lambda^2-k_2\lambda+a^2\). Since \(a^2>0\), it is Hurwitz if and only if \(\boxed{k_1\lt0,\ k_2\lt0}\).</p><p>Do not forget the shift: \(u_1=k_1(x_1-a),\ u_2=k_2x_2\).</p>`),
    p('brockett-ex', 'steady', false, 'Palladino notes', 'Can these be stabilised?', ['brockett-cond', 'feedback'],
      R`<p>Decide with Brockett’s condition, near the origin: a) \(\dot x=u^2\); b) \(\dot x=x^2+u\); c) \(\dot x_1=u_1,\ \dot x_2=u_2,\ \dot x_3=x_1u_2-x_2u_1\).</p>`,
      R`<p>Which small velocities \(y\) can you write as \(f(x,u)\) with small \(x,u\)?</p>`,
      R`<p><strong>a)</strong> \(u^2\ge0\): negative \(y\) are missed. Not stabilisable by a smooth feedback.</p><p><strong>b)</strong> With \(x=0\), \(u=y\) every small \(y\) is reached. The condition holds. That alone proves nothing, but \(u=-x^2-x\) gives \(\dot x=-x\), so it is stabilisable.</p><p><strong>c)</strong> \(y=(0,0,\eta)\) with \(\eta\ne0\) needs \(u_1=u_2=0\), and then \(y_3=0\). Missed for every \(\eta\ne0\). No smooth stabilising feedback, although the system is controllable.</p>`),
    p('lyap-eq-ex', 'steady', false, 'Palladino notes', 'Solve a Lyapunov equation', ['lyap-eq'],
      R`<p>\(A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}\). Find a symmetric \(P\) with \(A^TP+PA=-I\), and the Lyapunov function.</p>`,
      R`<p>Three unknowns, three equations. Start with the entry \((1,1)\).</p>`,
      R`<p>\((1,1)\): \(-2P_{11}=-1\), so \(P_{11}=\frac12\). \((1,2)\): \(P_{11}-2P_{12}=0\), so \(P_{12}=\frac14\). \((2,2)\): \(2P_{12}-2P_{22}=-1\), so \(P_{22}=\frac34\).</p><p>\(V=\frac{x_1^2}2+\frac{x_1x_2}2+\frac{3x_2^2}4\), and \(\dot V=-\|x\|^2\).</p>`),
    // ───────── Optimal control
    p('typed-bb', 'optimal', true, 'Pignotti notes · worked example', 'The first bang-bang problem', ['bang-bang', 'vector-conditions'],
      R`<p>\(\min\int_0^5(4u+x_1)\,dt\), \(x_1'=u-x_2,\ x_2'=u,\ x_1(0)=1,\ x_2(0)=0\), \(0\le u\le1\). Find \((x^*,u^*)\).</p>`,
      R`<p>\(p_1\) first, then \(p_2\). \(H_u=4+p_1+p_2\).</p>`,
      R`<p>\(H=4u+x_1+p_1(u-x_2)+p_2u\). \(p_1'=-1,\ p_2'=p_1,\ p(5)=0\): \(p_1=5-t,\ p_2=-\frac12(5-t)^2\).</p><p>\(H_u=4+p_1+p_2=-\frac12(t-1)(t-7)\): negative on \([0,1)\), positive on \((1,5]\). Minimum, so \(\boxed{u^*=1\text{ on }[0,1),\ 0\text{ on }(1,5]}\).</p><p>\([0,1]\): \(x_2=t,\ x_1=1+t-\frac{t^2}2\). \([1,5]\): \(x_2=1,\ x_1=\frac52-t\).</p>`),
    p('jan30-q1', 'optimal', true, 'Exam 30 Jan 2026 · Q1', 'Bang-bang with the signs changed', ['bang-bang', 'vector-conditions'],
      R`<p>\(\min\int_0^5(4u+x_1)\,dt\), \(x_1'=u+x_2,\ x_2'=-u,\ x_1(0)=0,\ x_2(0)=1\), \(0\le u\le2\). a) Necessary conditions. b) \(u^*\). c) \(x^*\) on \([0,5]\).</p>`,
      R`<p>\(p_2'=-H_{x_2}=-p_1\). Watch the minus in \(H_u=4+p_1-p_2\).</p>`,
      R`<p><strong>a)</strong> \(H=4u+x_1+p_1(u+x_2)-p_2u\). \(p_1'=-1,\ p_2'=-p_1,\ p(5)=0\). Minimum: \(H_u>0\Rightarrow u^*=0\), \(H_u\lt0\Rightarrow u^*=2\).</p><p><strong>b)</strong> \(p_1=5-t,\ p_2=\frac12(5-t)^2\). \(H_u=4+p_1-p_2=-\frac12(t-1)(t-7)\). So \(\boxed{u^*=2\text{ on }[0,1),\ 0\text{ on }(1,5]}\).</p><p><strong>c)</strong> \([0,1]\): \(x_2=1-2t,\ x_1=3t-t^2\). At \(t=1\): \(x_1=2,\ x_2=-1\). \([1,5]\): \(x_2=-1,\ x_1=3-t\).</p>`),
    p('jan12-q1', 'optimal', true, 'Exam 12 Jan 2026 · Q1', 'Quadratic cost and a final payoff', ['clipped', 'vector-conditions'],
      R`<p>\(\max\int_0^2\left(x_2-\frac12u^2\right)dt+x_2(2)\), \(x_1'=u,\ x_2'=x_1,\ x(0)=(0,0)\), \(0\le u\le1\). a) Necessary conditions. b) \(u^*\). c) \(x^*\) up to the switching time \(t_s\), and the equations afterwards.</p>`,
      R`<p>The final payoff gives \(p(2)=(0,1)\). \(H_u=-u+p_1\).</p>`,
      R`<p><strong>a)</strong> \(H=x_2-\frac12u^2+p_1u+p_2x_1\). \(p_1'=-p_2,\ p_2'=-1\), \(p_1(2)=0,\ p_2(2)=1\). \(H_u=p_1-u\). Maximum: \(u^*=\min\{1,\max\{0,p_1\}\}\).</p><p><strong>b)</strong> \(p_2=3-t\), \(p_1=(2-t)+\frac12(2-t)^2=\frac{t^2}2-3t+4\). It decreases from \(4\) to \(0\). \(p_1=1\): \(t^2-6t+6=0\), so \(t_s=3-\sqrt3\approx1.27\) (the other root is \(>2\)). \[\boxed{u^*=1\text{ on }[0,t_s],\qquad u^*=\tfrac{t^2}2-3t+4\text{ on }[t_s,2]}\]</p><p><strong>c)</strong> \([0,t_s]\): \(x_1=t,\ x_2=\frac{t^2}2\). \([t_s,2]\): \(x_1'=\frac{t^2}2-3t+4,\ x_2'=x_1\), with \(x_1(t_s)=3-\sqrt3,\ x_2(t_s)=6-3\sqrt3\).</p>`),
    p('hw1', 'optimal', true, 'Homework 22 Dec 2026 · 1', 'Bang-bang with letters', ['bang-bang', 'vector-conditions', 'normal-cone'],
      R`<p>\(\min\int_0^5(4u+x_1)\,dt\), \(x_1'=u-x_2,\ x_2'=u,\ x(0)=(x_{01},x_{02})\), \(a\le u\le b\) with \(a\lt b\). Conditions, \(u^*\), \(x^*\).</p>`,
      R`<p>Does \(H_u\) contain \(a\), \(b\) or the initial state?</p>`,
      R`<p>\(p\) and \(H_u\) are as in the first bang-bang problem: \(p_1=5-t,\ p_2=-\frac12(5-t)^2,\ H_u=-\frac12(t-1)(t-7)\). So \(\boxed{u^*=b\text{ on }[0,1),\ a\text{ on }(1,5]}\).</p><p>\([0,1]\): \(x_2=x_{02}+bt,\ x_1=x_{01}+(b-x_{02})t-\frac b2t^2\).</p><p>\([1,5]\): \(x_2=x_{02}+b+a(t-1)\), \(x_1=x_{01}-x_{02}+\frac b2+(a-b-x_{02})(t-1)-\frac a2(t-1)^2\).</p>`),
    p('hw2', 'optimal', true, 'Homework 22 Dec 2026 · 2', 'Only a final payoff', ['bang-bang', 'vector-conditions'],
      R`<p>\(\max\,[2x_1(18)+x_2(18)]\), \(x_1'=x_1+x_2,\ x_2'=2x_1-u,\ x(0)=(15,20)\), \(0\le u\le1\).</p>`,
      R`<p>\(p'=-A^Tp\) with \(p(18)=(2,1)\). Is \((2,1)\) special for \(A^T\)?</p>`,
      R`<p>\(H=p_1(x_1+x_2)+p_2(2x_1-u)\). \(p_1'=-p_1-2p_2,\ p_2'=-p_1\), \(p(18)=(2,1)\).</p><p>\(A^T(2,1)^T=(4,2)^T\): an eigenvector with eigenvalue \(2\). So \(p=(2,1)e^{2(18-t)}\).</p><p>\(H_u=-p_2\lt0\) always. Maximum, so \(\boxed{u^*\equiv0}\): no switch.</p><p>\(x'=Ax\), eigenvalues \(2\) with \((1,1)\) and \(-1\) with \((1,-2)\): \[x^*=\tfrac{50}3e^{2t}\begin{pmatrix}1\\1\end{pmatrix}-\tfrac53e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}.\]</p>`),
    p('hw5', 'optimal', true, 'Homework 22 Dec 2026 · 5', 'Bang-bang with an oscillator', ['bang-bang', 'vector-conditions'],
      R`<p>\(\min\int_0^4(-u+x_1)\,dt\), \(x_1'=x_2,\ x_2'=u-x_1,\ x(0)=(0,0)\), \(0\le u\le1\).</p>`,
      R`<p>\(p_2''=-p_1'\). You get an oscillator for \(p\) too.</p>`,
      R`<p>\(H=-u+x_1+p_1x_2+p_2(u-x_1)\). \(p_1'=-1+p_2,\ p_2'=-p_1,\ p(4)=0\). Solution: \(p_2=1-\cos(4-t),\ p_1=\sin(4-t)\).</p><p>\(H_u=-1+p_2=-\cos(4-t)\). It is positive for \(4-t>\frac\pi2\) and negative afterwards. Minimum, with \(t_s=4-\frac\pi2\approx2.43\): \(\boxed{u^*=0\text{ on }[0,t_s),\ 1\text{ on }(t_s,4]}\).</p><p>\([0,t_s]\): \(x\equiv(0,0)\). \([t_s,4]\): \(x_1=1-\cos(t-t_s),\ x_2=\sin(t-t_s)\).</p>`),
    p('portfolio-ex', 'optimal', false, 'Pignotti notes · question 10', 'When to sell, when to wait', ['portfolio'],
      R`<p>\(x_1'=rx_1+\delta x_2+S(u-\alpha|u|),\ x_2'=-u\), \(|u|\le M\), maximise \(x_1(T)+S(T)x_2(T)\). Find \(p\) and \(u^*\).</p>`,
      R`<p>\(H\) has a kink at \(u=0\). Treat \(u>0\) and \(u\lt0\) separately.</p>`,
      R`<p>\(H=(rx_1+\delta x_2+S(u-\alpha|u|))p_1-up_2\). \(p_1'=-rp_1,\ p_2'=-\delta p_1\), \(p(T)=(1,S(T))\). So \(p_1=e^{\int_t^Tr}\) and \(p_2=S(T)+\int_t^T\delta p_1\).</p><p>\(u>0\): the \(u\)-part of \(H\) is \(u\,(S(1-\alpha)p_1-p_2)\). \(u\lt0\): it is \(u\,(S(1+\alpha)p_1-p_2)\).</p><p>Selling at full rate \(M\) is best if \(p_2\lt S(1-\alpha)p_1\). Buying, \(-M\), is best if \(p_2>S(1+\alpha)p_1\). In between both expressions are \(\le0\), so \(u^*=0\).</p>`),
    // ───────── Models
    p('hw3', 'models', true, 'Homework 22 Dec 2026 · 3', 'Pull everyone to the average', ['krause-control', 'krause'],
      R`<p>\(x_i'=\sum_j\sigma_{ij}(x_j-x_i)+u_i\), \(\sigma_{ij}=\sigma_{ji}\ge0\) constant. Prove that \(u_i=-\left(x_i-\frac1N\sum_jx_j\right)\) brings the solution to consensus.</p>`,
      R`<p>Differentiate \(V=\frac1N\sum_i\|x_i-\bar x\|^2\). What is \(\sum_iu_i\)?</p>`,
      R`<p>\(\sum_iu_i=-\sum_i(x_i-\bar x)=0\), and the interaction terms cancel in pairs, so \(\bar x'=0\).</p><p>\(V'=\frac2N\sum_i\langle x_i-\bar x,x_i'\rangle=-\frac1N\sum_{i,j}\sigma_{ij}\|x_i-x_j\|^2-\frac2N\sum_i\|x_i-\bar x\|^2\le-2V\).</p><p>So \(V(t)\le e^{-2t}V(0)\to0\): consensus, exponentially fast. The \(\sigma_{ij}\) may even all be \(0\).</p>`),
    p('hw4', 'models', true, 'Homework 22 Dec 2026 · 4', 'Vaccination near the final time', ['sir', 'clipped'],
      R`<p>\(S'=-rSI+u,\ I'=rSI-\gamma I-u,\ R'=\gamma I\), \(0\le u\le a\), minimise \(I(T)+\frac12\int_0^Tu^2\). a) Conditions. b) \(u^*\) in terms of the adjoint variables. c) \(u^*\) near \(T\) if \(a\lt1\).</p>`,
      R`<p>\(\varphi(S,I,R)=I\), so \(p(T)=(0,1,0)\).</p>`,
      R`<p><strong>a)</strong> \(H=\frac12u^2+p_1(-rSI+u)+p_2(rSI-\gamma I-u)+p_3\gamma I\). \[p_1'=rI(p_1-p_2),\quad p_2'=rS(p_1-p_2)+\gamma(p_2-p_3),\quad p_3'=0,\quad p(T)=(0,1,0).\] So \(p_3\equiv0\).</p><p><strong>b)</strong> \(H_u=u+p_1-p_2\), so \(u^*=\min\{a,\max\{0,p_2-p_1\}\}\).</p><p><strong>c)</strong> \(p_2(T)-p_1(T)=1>a\). The adjoint variables are continuous, so \(p_2-p_1>a\) on some \([T-\varepsilon,T]\), and there \(\boxed{u^*=a}\).</p>`),
    p('obs-ex', 'models', false, 'Question 12', 'Watch the end of the string', ['observability'],
      R`<p>\(\psi_{tt}=\psi_{xx}\) on \((0,L)\), zero at both ends. State and prove the observability inequality at \(x=L\) for \(T\ge2L\).</p>`,
      R`<p>Fourier series in \(x\). Then integrate over exactly one period in \(t\).</p>`,
      R`<p>With \(\psi=\sum\frac L{k\pi}\left(a_k\cos\frac{k\pi t}L+b_k\sin\frac{k\pi t}L\right)\sin\frac{k\pi x}L\): the energy norm is \(\frac L2\sum(a_k^2+b_k^2)\), and \(\int_0^{2L}|\psi_x(t,L)|^2dt=L\sum(a_k^2+b_k^2)\). So for \(T\ge2L\) \[\int_0^T|\psi_x(t,L)|^2dt\ge2\left(\|\psi(0)\|^2_{H_0^1}+\|\psi_t(0)\|^2_{L^2}\right).\] The steps are in the room.</p>`),
  ];
  window.OP_GUIDE = R`<div>
<section><h3>Q1 type: optimal control with two states</h3><ol>
<li><strong>\(H=f+p\cdot g\).</strong> Say whether it is a max or a min.</li>
<li><strong>Prices:</strong> \(p'=-H_x\), \(p(T)=\nabla\varphi(x(T))\). Without a final payoff \(p(T)=0\). Solve backwards.</li>
<li><strong>\(H_u\).</strong> No \(u\) in it: sign rule, bang-bang. With \(u\) in it: solve \(H_u=0\) and cut to \([a,b]\).</li>
<li><strong>State forwards,</strong> piece by piece. Match the values at the switch.</li></ol>
<p><strong>Why:</strong> the prices tell you what a push is worth later, so at each moment you only compare that with what it costs now.</p></section>
<section><h3>Q2 type A: feedback by linearising</h3><ol>
<li>\(A=D_xf,\ B=D_uf\) at the equilibrium.</li><li>Kalman rank.</li>
<li>\(u=Kx\), \(p_{A+BK}\), Routh–Hurwitz.</li>
<li>Back to the real system: \(u=\bar u+K(x-\bar x)\), and say <strong>locally</strong>.</li></ol>
<p><strong>Why:</strong> near the equilibrium the error is smaller than the pull.</p></section>
<section><h3>Q2 type B: Jurdjevic–Quinn</h3><ol>
<li>Write \(f\) and the \(g_i\) separately. Check \(f(\bar x)=0\).</li>
<li>Find \(V\): positive, proper, \(L_fV\le0\).</li>
<li>\(L_{g_i}V\), then \(L_fL_{g_i}V\) if needed, until \(S=\{\bar x\}\).</li>
<li>\(u_i=-L_{g_i}V\). Say <strong>globally</strong>. With bounds: cut it off.</li></ol>
<p><strong>Why:</strong> \(u\) enters \(\dot V\) linearly, so you can choose its sign.</p></section></div>`;
})();
