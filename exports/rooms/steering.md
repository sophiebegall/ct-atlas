<!-- exported from the atlas: room "steering" (single room), 2026-12-18 -->

# Recipe: steering with piecewise-constant controls

*`steering` · Proposition · §1.8 · § Steering problems · Palladino prep notes*

> Actually drive from A to B with explicit controls.

You don't need optimal controls, just any path; glue two or three explicit flows.

**Precisely.** (1) Solve the ODE for each constant control ($u=-1,0,1$): rotation about a centre, translation, exponential. (2) Read off invariants ($|x-c|$ for a rotation). (3) Find an intermediate point where an orbit through $P$ meets one through $Q$. (4) Switching times = angle / angular speed. (5) Check the endpoints and the direction of rotation.

**Example.** 2025 Q2 with $u=0$: rotation about $0$ with speed 1; $u=1$: translation $\dot x_1=1$, $\dot x_2=0$.

**Came from:** [Exam moves for Q2](./q2-topic.md)

**Tunnels:** [Reachable set](./reachable-set.md) (Explicit controls exhibit points of the reachable set.)
