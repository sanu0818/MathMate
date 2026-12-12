import type { CourseSource } from './types';

export const collegeCourses: CourseSource[] = [
  {
    id: 'calculus-1',
    title: 'Calculus I',
    level: 'college',
    icon: 'trending-up-outline',
    color: '#DC2626',
    description: 'Limits, derivatives and their applications, and an introduction to integrals.',
    outline: `
# Limits and continuity
## The idea of a limit | A limit is the value a function approaches as x approaches a point.
- Limits of sums, products and quotients follow from the limit laws.
- One-sided limits must agree for the two-sided limit to exist.
## Evaluating limits | Use algebra and special limits.
- Factor and cancel, or multiply by a conjugate, to resolve 0/0.
- Squeeze theorem: trap a function between two that share a limit.
= lim (x→0) sin x / x = 1
## Continuity | A function is continuous at a if it is defined there and has no jumps or holes.
- Conditions: f(a) exists, the limit exists, and they are equal.
- Intermediate value theorem: a continuous function takes every value between f(a) and f(b).

# Derivatives
## Definition of the derivative | The derivative is the instantaneous rate of change: the slope of the tangent line.
- f′(a) is the slope of the tangent line at x = a.
- Differentiable implies continuous (but not the other way round).
= f′(x) = lim (h→0) [f(x + h) − f(x)]/h
## Basic differentiation rules | Differentiate polynomials and common functions quickly.
- Constant multiple and sum rules let you differentiate term by term.
= d/dx xⁿ = nxⁿ⁻¹
= d/dx sin x = cos x,  d/dx cos x = −sin x
= d/dx eˣ = eˣ,  d/dx ln x = 1/x
## Product and quotient rules | Differentiate products and quotients of functions.
= (fg)′ = f′g + fg′
= (f/g)′ = (f′g − fg′)/g²
## The chain rule | Differentiate compositions: outside derivative times inside derivative.
- d/dx sin(3x²) = cos(3x²) · 6x.
= d/dx f(g(x)) = f′(g(x)) · g′(x)
## Implicit differentiation | Differentiate both sides when y is not isolated.
- Treat y as a function of x: d/dx(y²) = 2y · dy/dx.
- Solve the result for dy/dx.

# Applications of derivatives
## Related rates | Connect rates of change of related quantities.
- Write an equation linking the quantities, then differentiate with respect to time t.
- Substitute known values only after differentiating.
## Extreme values | Find maxima and minima.
- Critical points occur where f′(x) = 0 or f′ is undefined.
- First derivative test: a sign change of f′ from + to − marks a local maximum.
- On a closed interval, compare f at the critical points and at the endpoints.
## Concavity and curve sketching | Use the second derivative to describe the shape of a graph.
- f″ > 0: concave up. f″ < 0: concave down.
- Inflection points occur where concavity changes.
- Second derivative test: f′(c) = 0 and f″(c) > 0 gives a local minimum.
## Optimisation | Maximise or minimise a real-world quantity.
- Write the quantity as a function of one variable using the constraint.
- Find the critical points and check the endpoints.
- Answer the question with units.
## Linear approximation and L'Hôpital's rule | Approximate values and evaluate tricky limits.
- L'Hôpital's rule applies to 0/0 or ∞/∞ forms: differentiate the top and bottom separately.
= L(x) = f(a) + f′(a)(x − a)

# Integrals
## Antiderivatives | Reverse differentiation.
- Always add the constant of integration + C.
= ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C   (n ≠ −1)
= ∫(1/x) dx = ln|x| + C
## Riemann sums and the definite integral | Area under a curve as a limit of sums of rectangles.
- Left, right and midpoint sums approximate the area.
- Area below the x-axis counts as negative.
## The Fundamental Theorem of Calculus | Integration and differentiation are inverse processes.
= ∫ₐᵇ f(x) dx = F(b) − F(a),  where F′ = f
= d/dx ∫ₐˣ f(t) dt = f(x)
## u-substitution | Reverse the chain rule.
- Choose u as an inner function whose derivative also appears.
- Change the limits too for definite integrals.

# Applications of integrals
## Area between curves | Integrate the top function minus the bottom function.
- Find where the curves intersect to get the limits a and b.
- If the curves swap places, split the integral at the crossing point.
= A = ∫ₐᵇ [f(x) − g(x)] dx
## Volumes of revolution | Rotate a region about an axis.
- Disk/washer: V = π∫(R² − r²) dx.
- Shell: V = 2π∫(radius)(height) dx.
## Average value of a function | The mean height of a function over an interval.
- Mean value theorem for integrals: a continuous f equals its average value at some c in [a, b].
= f_avg = (1/(b − a)) ∫ₐᵇ f(x) dx
`,
  },
  {
    id: 'calculus-2',
    title: 'Calculus II',
    level: 'college',
    icon: 'water-outline',
    color: '#B91C1C',
    description: 'Integration techniques, applications, infinite series, Taylor series, parametric and polar calculus.',
    outline: `
# Integration techniques
## Integration by parts | Integrate products of functions.
- Choose u using LIATE: Logs, Inverse trig, Algebraic, Trig, Exponential.
= ∫u dv = uv − ∫v du
## Trigonometric integrals and substitution | Integrate powers of trig functions and square-root expressions.
- √(a² − x²): x = a sin θ.  √(a² + x²): x = a tan θ.  √(x² − a²): x = a sec θ.
- Use identities to reduce powers of sin and cos.
## Partial fractions | Split a rational function into simpler fractions.
- Factor the denominator; use one term for each linear factor and Ax + B over each irreducible quadratic.
- Use long division first if the numerator's degree is not smaller.
## Improper integrals | Integrals over infinite intervals or with infinite discontinuities.
- Replace the problem point with a limit.
- ∫₁^∞ 1/xᵖ dx converges if p > 1 and diverges if p ≤ 1.

# Applications of integration
## Arc length and surface area | Measure curves and surfaces of revolution.
= L = ∫ₐᵇ √(1 + (f′(x))²) dx
= S = 2π ∫ₐᵇ f(x) √(1 + (f′(x))²) dx
## Physics and probability applications | Work, centre of mass and probability densities.
- Work = ∫ F(x) dx.
- A probability density function integrates to 1 over its domain.

# Sequences and series
## Sequences | Ordered lists of numbers and their limits.
- A sequence converges if aₙ approaches a finite limit.
- Bounded monotonic sequences converge.
## Infinite series | Add infinitely many terms.
- nth-term test: if aₙ does not approach 0, the series diverges.
- Geometric series converge when |r| < 1, to a/(1 − r).
- p-series Σ 1/nᵖ converges if p > 1.
## Convergence tests | Decide whether a series converges.
- Integral, direct comparison and limit comparison tests.
- Ratio test: L = lim |aₙ₊₁/aₙ|. L < 1 converges; L > 1 diverges; L = 1 is inconclusive.
- Alternating series test: decreasing terms that approach 0 give convergence.
## Power series | Series in powers of (x − a).
- Find the radius of convergence with the ratio test.
- Check each endpoint separately.
## Taylor and Maclaurin series | Represent functions as infinite polynomials.
= f(x) = Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n!
= eˣ = 1 + x + x²/2! + x³/3! + …
= sin x = x − x³/3! + x⁵/5! − …
= 1/(1 − x) = 1 + x + x² + …   (|x| < 1)

# Parametric and polar calculus
## Calculus with parametric curves | Slopes and lengths of parametric curves.
= dy/dx = (dy/dt)/(dx/dt)
= L = ∫ √((dx/dt)² + (dy/dt)²) dt
## Calculus with polar curves | Areas enclosed by polar curves.
- Choose θ-limits that trace the region exactly once.
- Area between two polar curves: ½ ∫ (r_outer² − r_inner²) dθ.
= A = ½ ∫ r² dθ
`,
  },
  {
    id: 'multivariable-calculus',
    title: 'Multivariable Calculus',
    level: 'college',
    icon: 'cube-outline',
    color: '#9333EA',
    description: 'Vectors in space, partial derivatives, multiple integrals and vector calculus.',
    outline: `
# Vectors and space
## Vectors, dot and cross products | Work with vectors in three dimensions.
- The cross product u × v is perpendicular to both u and v.
- |u × v| equals the area of the parallelogram spanned by u and v.
= u · v = |u||v| cos θ
= |u × v| = |u||v| sin θ
## Lines and planes | Describe lines and planes in space.
= r(t) = r₀ + t v   (line)
= a(x − x₀) + b(y − y₀) + c(z − z₀) = 0   (plane with normal ⟨a, b, c⟩)

# Partial derivatives
## Functions of several variables | Differentiate with respect to one variable at a time.
- ∂f/∂x treats y as a constant.
- Level curves f(x, y) = k show the shape of the surface.
- Clairaut: mixed partials are equal when they are continuous.
## Gradient and directional derivatives | The gradient points in the direction of steepest increase.
= ∇f = ⟨f_x, f_y, f_z⟩
= D_u f = ∇f · u   (u a unit vector)
## The multivariable chain rule | Differentiate through intermediate variables.
- Draw a tree diagram with one branch per intermediate variable, then add the products along each path.
= dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)
## Optimisation and Lagrange multipliers | Find extrema with and without constraints.
- Critical points: ∇f = 0. Classify with D = f_xx f_yy − (f_xy)².
- D > 0 and f_xx > 0: local minimum. D > 0 and f_xx < 0: local maximum. D < 0: saddle point.
= ∇f = λ∇g   (constraint g = k)

# Multiple integrals
## Double integrals | Integrate over regions in the plane.
- Fubini's theorem: evaluate as iterated integrals.
- Describe the region carefully to set the limits.
## Polar, cylindrical and spherical coordinates | Change coordinates to simplify integrals.
= dA = r dr dθ
= dV = r dz dr dθ   (cylindrical)
= dV = ρ² sin φ dρ dφ dθ   (spherical)
## Triple integrals and applications | Volumes, mass and centres of mass.
- Volume = ∭ dV; mass = ∭ ρ dV.
- The Jacobian adjusts the area or volume element in a change of variables.

# Vector calculus
## Line integrals and conservative fields | Integrate along curves.
- A field F = ∇f is conservative, and then its line integrals are path-independent.
= ∫_C ∇f · dr = f(end) − f(start)
## Green's theorem | Relates a line integral around a closed curve to a double integral.
- C must be a simple closed curve traversed counterclockwise around the region D.
- It gives an area formula: A = ½ ∮ (x dy − y dx).
= ∮_C (P dx + Q dy) = ∬_D (∂Q/∂x − ∂P/∂y) dA
## Divergence, curl, Stokes' and the divergence theorem | The big theorems of vector calculus.
- Curl measures rotation; divergence measures outward flow.
= ∬_S (curl F) · dS = ∮_C F · dr   (Stokes)
= ∬_S F · dS = ∭_E div F dV   (divergence theorem)
`,
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    level: 'college',
    icon: 'grid-outline',
    color: '#2563EB',
    description: 'Systems of equations, matrices, determinants, vector spaces, eigenvalues and orthogonality.',
    outline: `
# Linear systems
## Row reduction | Solve systems with Gaussian elimination.
- Row operations: swap rows, scale a row, add a multiple of one row to another.
- Reduced row echelon form (RREF) has a leading 1 in each pivot column and zeros above and below.
## Solution sets | Describe all the solutions of a linear system.
- Free variables give infinitely many solutions.
- A row [0 0 … 0 | b] with b ≠ 0 means there is no solution.
- A homogeneous system Ax = 0 always has the trivial solution.

# Matrices
## Matrix operations | Add, scale, multiply and transpose matrices.
- AB is defined when the number of columns of A equals the number of rows of B.
- In general AB ≠ BA.
= (AB)ᵀ = BᵀAᵀ
## Inverse matrices | A⁻¹ undoes A, so AA⁻¹ = I.
- Find A⁻¹ by row-reducing [A | I] to [I | A⁻¹].
= [[a, b], [c, d]]⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]
## Determinants | A number that measures how a matrix scales area or volume.
- det A ≠ 0 exactly when A is invertible.
- Expand by cofactors along any row or column.
= det [[a, b], [c, d]] = ad − bc
= det(AB) = det A · det B

# Vector spaces
## Span and linear independence | Describe what a set of vectors can build.
- Vectors are independent if the only solution of c₁v₁ + … + cₙvₙ = 0 is all cᵢ = 0.
- The span is the set of all linear combinations.
## Subspaces, basis and dimension | Find the size and building blocks of a space.
- A basis is an independent spanning set; dimension is the number of basis vectors.
- The column space and null space are key subspaces of a matrix.
= rank(A) + nullity(A) = number of columns of A
## Linear transformations | Functions that preserve addition and scaling.
- Every linear transformation from ℝⁿ to ℝᵐ is T(x) = Ax.
- The kernel is the set of inputs sent to 0; the range is the set of outputs.

# Eigenvalues and eigenvectors
## Eigenvalues and eigenvectors | Directions that a matrix only stretches.
- Find eigenvalues from the characteristic equation, then eigenvectors from (A − λI)v = 0.
= Av = λv
= det(A − λI) = 0
## Diagonalisation | Write A in terms of its eigenvalues.
- A is diagonalisable if it has n independent eigenvectors.
- Powers become easy: Aᵏ = PDᵏP⁻¹.
= A = PDP⁻¹

# Orthogonality
## Inner products and projections | Measure lengths and angles, and project vectors.
- Length: |v| = √(v · v). Vectors are orthogonal when u · v = 0.
- v − proj_u v is orthogonal to u.
= proj_u v = ((v · u)/(u · u)) u
## Gram–Schmidt and least squares | Build orthogonal bases and best-fit solutions.
- Gram–Schmidt subtracts projections to make vectors orthogonal.
- Least squares solves the normal equations when Ax = b has no exact solution.
= AᵀA x̂ = Aᵀb
`,
  },
  {
    id: 'differential-equations',
    title: 'Differential Equations',
    level: 'college',
    icon: 'swap-horizontal-outline',
    color: '#0D9488',
    description: 'First- and second-order equations, Laplace transforms, systems and numerical methods.',
    outline: `
# First-order equations
## Introduction to differential equations | Equations involving derivatives of an unknown function.
- The order is the highest derivative that appears.
- An initial value problem fixes the constant of integration.
- Slope fields sketch solutions without solving.
## Separable equations | Separate the variables and integrate both sides.
- Include the constant of integration, and check for constant solutions where h(y) = 0.
- Example: dy/dx = xy gives y = Ce^(x²/2).
= dy/dx = g(x)h(y)  →  ∫ dy/h(y) = ∫ g(x) dx
## Linear first-order equations | Solve y′ + P(x)y = Q(x) with an integrating factor.
= μ(x) = e^(∫P(x) dx)
= (μy)′ = μQ
## Exact equations | M dx + N dy = 0 is exact when ∂M/∂y = ∂N/∂x.
- If the equation is not exact, an integrating factor can sometimes make it exact.
- Find a potential function ψ with ψ_x = M and ψ_y = N; the solutions are ψ = C.
## Modelling with first-order equations | Growth, decay, cooling and mixing.
= dP/dt = kP  →  P = P₀eᵏᵗ
= dT/dt = −k(T − Tₐ)   (Newton's law of cooling)

# Second-order linear equations
## Homogeneous equations with constant coefficients | Solve ay″ + by′ + cy = 0 using the characteristic equation ar² + br + c = 0.
- Distinct real roots: y = c₁e^(r₁x) + c₂e^(r₂x).
- Repeated root: y = (c₁ + c₂x)e^(rx).
- Complex roots α ± βi: y = e^(αx)(c₁ cos βx + c₂ sin βx).
## Nonhomogeneous equations | The general solution is y = y_h + y_p.
- Undetermined coefficients: guess y_p with the same form as the forcing term.
- Variation of parameters works for any forcing term.
## Mechanical vibrations | Springs, damping and resonance.
- m x″ + c x′ + k x = F(t).
- Resonance occurs when the forcing frequency matches the natural frequency √(k/m).

# Laplace transforms
## The Laplace transform | Turn derivatives into algebra.
= L{f(t)} = ∫₀^∞ e^(−st) f(t) dt
= L{1} = 1/s,  L{eᵃᵗ} = 1/(s − a),  L{sin bt} = b/(s² + b²)
## Solving initial value problems | Transform, solve for Y(s), then invert.
= L{y′} = sY − y(0)
= L{y″} = s²Y − s y(0) − y′(0)
- Use partial fractions to find the inverse transform.

# Systems and numerical methods
## Systems of linear equations | Solve x′ = Ax with eigenvalues and eigenvectors.
- Each eigenpair (λ, v) gives a solution e^(λt) v.
- The signs of the eigenvalues classify the equilibrium (node, saddle, spiral).
## Euler's method | Approximate solutions step by step.
- Smaller step sizes h give better approximations.
= yₙ₊₁ = yₙ + h · f(xₙ, yₙ)
`,
  },
  {
    id: 'discrete-math',
    title: 'Discrete Mathematics',
    level: 'college',
    icon: 'git-network-outline',
    color: '#475569',
    description: 'Logic, proof, sets, combinatorics, number theory and graph theory.',
    outline: `
# Logic and proof
## Propositional logic | Combine statements with connectives and analyse them with truth tables.
- ¬ (not), ∧ (and), ∨ (or), → (implies), ↔ (if and only if).
- p → q is false only when p is true and q is false.
= ¬(p ∧ q) ≡ ¬p ∨ ¬q,  ¬(p ∨ q) ≡ ¬p ∧ ¬q   (De Morgan)
## Quantifiers | "For all" (∀) and "there exists" (∃).
- ¬∀x P(x) ≡ ∃x ¬P(x).
- ¬∃x P(x) ≡ ∀x ¬P(x).
## Proof techniques | Direct proof, contrapositive and contradiction.
- Direct: assume p and derive q.
- Contrapositive: prove ¬q → ¬p instead.
- Contradiction: assume the statement is false and reach an impossibility.
## Mathematical induction | Prove statements for all integers n ≥ n₀.
- Base case: show the statement holds for n₀.
- Inductive step: assume it holds for k, then prove it for k + 1.

# Sets, functions and relations
## Sets | Collections of objects and the operations on them.
- Union A ∪ B, intersection A ∩ B, difference A − B, complement Aᶜ.
- A set with n elements has 2ⁿ subsets.
= |A ∪ B| = |A| + |B| − |A ∩ B|
## Functions | Injective, surjective and bijective maps.
- Injective (one-to-one): different inputs give different outputs.
- Surjective (onto): every element of the codomain is an output.
- Bijective functions have inverses.
## Relations | Equivalence relations and partial orders.
- Equivalence relations are reflexive, symmetric and transitive; they split a set into classes.
- Partial orders are reflexive, antisymmetric and transitive.

# Combinatorics
## Counting principles | The sum rule, the product rule and the pigeonhole principle.
- Sum rule: if tasks cannot happen together, add the number of ways.
- Product rule: for tasks done in sequence, multiply the number of ways.
- Pigeonhole: if n + 1 objects go into n boxes, some box holds at least two.
## Permutations, combinations and the binomial theorem | Count selections and expand powers.
= C(n, k) = n!/(k!(n − k)!)
= (x + y)ⁿ = Σ C(n, k) xᵏ yⁿ⁻ᵏ
## Inclusion–exclusion and recurrences | Count overlapping sets and define sequences recursively.
- Recurrence relations such as Fibonacci: Fₙ = Fₙ₋₁ + Fₙ₋₂.
- Solve linear recurrences with their characteristic equation.

# Number theory
## Divisibility, primes and the GCD | Factor integers and find greatest common divisors.
- Euclidean algorithm: gcd(a, b) = gcd(b, a mod b).
- Bézout: gcd(a, b) = ax + by for some integers x and y.
- Every integer greater than 1 factors uniquely into primes.
## Modular arithmetic | Arithmetic with remainders.
- a ≡ b (mod n) means n divides a − b.
- Fermat's little theorem: for a prime p not dividing a, aᵖ⁻¹ ≡ 1 (mod p).

# Graph theory
## Graph basics | Vertices joined by edges.
- The degree of a vertex is the number of edges at it.
- Paths, cycles, connectedness, and directed versus undirected graphs.
= Σ deg(v) = 2|E|   (handshake lemma)
## Trees | Connected graphs with no cycles.
- A tree with n vertices has exactly n − 1 edges.
- Spanning trees connect all the vertices of a graph.
## Euler and Hamilton paths | Paths that use every edge or visit every vertex.
- Euler circuit: connected, and every vertex has even degree.
- Euler path: exactly zero or two vertices of odd degree.
- Hamilton paths visit every vertex exactly once; there is no simple test for them.
`,
  },
];
