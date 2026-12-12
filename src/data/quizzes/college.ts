import type { QuizSource } from './types';

export const collegeQuizzes: QuizSource[] = [
  {
    courseId: 'calculus-1',
    easy: `
? What is the derivative of x⁵?
* 5x⁴
x x⁴
x 5x⁵
x x⁶/6
> Power rule: d/dx xⁿ = n·xⁿ⁻¹. Bring the 5 down and lower the exponent by 1: 5x⁴. (x⁶/6 is the antiderivative.)

? What is d/dx (sin x)?
* cos x
x −cos x
x −sin x
x tan x
> The derivative of sin x is cos x. (The derivative of cos x is −sin x.)

? What is the limit of 2x + 1 as x → 3?
* 7
x 6
x 3
x It does not exist
> Polynomials are continuous, so you can substitute directly: 2(3) + 1 = 7.

? What is the derivative of a constant, such as 12?
* 0
x 12
x 1
x 12x
> A constant never changes, so its rate of change is 0. Its graph is a horizontal line with slope 0.

? What does f′(a) represent on the graph of y = f(x)?
* The slope of the tangent line at x = a
x The area under the curve up to x = a
x The y-intercept
x The average value of f
> The derivative at a point is the instantaneous rate of change, which is the slope of the line tangent to the curve at that point.
`,
    medium: `
? What is d/dx (x² sin x)?
* 2x sin x + x² cos x
x 2x cos x
x 2x sin x − x² cos x
x x² cos x
> Product rule: (uv)′ = u′v + uv′. With u = x² and v = sin x: 2x · sin x + x² · cos x.

? What is d/dx (3x² + 1)⁴?
* 24x(3x² + 1)³
x 4(3x² + 1)³
x 4(6x)³
x 24x(3x² + 1)⁴
> Chain rule: differentiate the outside, keep the inside, then multiply by the derivative of the inside: 4(3x² + 1)³ × 6x = 24x(3x² + 1)³.

? What is the limit of (sin x)/x as x → 0?
* 1
x 0
x ∞
x It does not exist
> This is a famous limit (provable with the squeeze theorem). For small x in radians, sin x ≈ x, so the ratio approaches 1.

? What is ∫ 3x² dx?
* x³ + C
x 6x + C
x 3x³ + C
x x³
> Reverse the power rule: raise the exponent by 1 and divide by the new exponent: 3 × x³/3 = x³. An indefinite integral always needs the + C.

? Where does f(x) = x³ − 3x have a local maximum?
* x = −1
x x = 1
x x = 0
x x = √3
> f′(x) = 3x² − 3 = 0 gives x = ±1. The second derivative f″(x) = 6x is negative at x = −1 (concave down), so x = −1 is a local maximum. x = 1 is a local minimum.
`,
    hard: `
? Evaluate ∫₀² (3x² + 2x) dx.
* 12
x 8
x 16
x 14
> An antiderivative is x³ + x². Evaluate from 0 to 2: (8 + 4) − (0 + 0) = 12.

? Find the limit of (eˣ − 1 − x)/x² as x → 0.
* 1/2
x 1
x 0
x ∞
> It's 0/0, so use L'Hôpital's rule: (eˣ − 1)/(2x), still 0/0. Apply it again: eˣ/2 → 1/2.

? For the circle x² + y² = 25, what is dy/dx?
* −x/y
x x/y
x −y/x
x 2x + 2y
> Differentiate both sides implicitly: 2x + 2y · dy/dx = 0. Solve: dy/dx = −2x/(2y) = −x/y.

? A square's side grows at 3 cm/s. How fast is its area growing when the side is 10 cm?
* 60 cm²/s
x 30 cm²/s
x 100 cm²/s
x 6 cm²/s
> A = s², so dA/dt = 2s · ds/dt = 2(10)(3) = 60 cm²/s.

? What is d/dx of ∫₁ˣ cos(t²) dt?
* cos(x²)
x sin(x²)
x 2x cos(x²)
x cos(x²) − cos(1)
> The Fundamental Theorem of Calculus (part 1) says that the derivative of ∫ₐˣ f(t) dt is f(x). So the answer is cos(x²). (You'd need the chain rule only if the upper limit were a function of x, such as x².)
`,
  },
  {
    courseId: 'calculus-2',
    easy: `
? What is ∫ (1/x) dx?
* ln|x| + C
x −1/x² + C
x 1/x² + C
x eˣ + C
> The derivative of ln|x| is 1/x, so ∫ (1/x) dx = ln|x| + C. The power rule doesn't work here because it would divide by 0.

? What is ∫ eˣ dx?
* eˣ + C
x xeˣ + C
x eˣ⁺¹/(x + 1) + C
x ln x + C
> eˣ is its own derivative, so it is also its own antiderivative: eˣ + C.

? Does the geometric series Σ (1/2)ⁿ, from n = 0 to ∞, converge?
* Yes, to 2
x Yes, to 1
x No, it diverges
x Yes, to 1/2
> 1 + ½ + ¼ + … is geometric with r = ½. Since |r| < 1, it converges to a/(1 − r) = 1/(1 − ½) = 2.

? Which technique best fits ∫ x eˣ dx?
* Integration by parts
x Partial fractions
x Trigonometric substitution
x No technique is needed
> The integrand is a product of a polynomial and an exponential, which is the classic case for integration by parts with u = x and dv = eˣ dx.

? Does the harmonic series 1 + 1/2 + 1/3 + 1/4 + … converge?
* No, it diverges
x Yes, to 2
x Yes, to ln 2
x Yes, to π²/6
> The terms shrink to 0, but too slowly: the sum grows without limit. (Σ 1/n² converges to π²/6, and the alternating harmonic series converges to ln 2.)
`,
    medium: `
? Evaluate ∫ x eˣ dx.
* xeˣ − eˣ + C
x xeˣ + C
x x²eˣ/2 + C
x eˣ − xeˣ + C
> Integration by parts with u = x and dv = eˣ dx, so du = dx and v = eˣ: ∫ u dv = uv − ∫ v du = xeˣ − ∫ eˣ dx = xeˣ − eˣ + C.

? Evaluate ∫ 2x cos(x²) dx.
* sin(x²) + C
x cos(x²) + C
x −sin(x²) + C
x x² sin(x²) + C
> Substitute u = x², so du = 2x dx. The integral becomes ∫ cos u du = sin u + C = sin(x²) + C.

? What is the Maclaurin series of eˣ?
* 1 + x + x²/2! + x³/3! + …
x 1 − x + x² − x³ + …
x x − x³/3! + x⁵/5! − …
x 1 + x + x² + x³ + …
> Every derivative of eˣ is eˣ, which equals 1 at x = 0, so each coefficient is 1/n!. (The others are the series for 1/(1 + x), sin x and 1/(1 − x).)

? Evaluate the improper integral ∫₁^∞ (1/x²) dx.
* 1
x ∞
x 0
x 2
> Take a limit: ∫₁ᵇ x⁻² dx = [−1/x] from 1 to b = 1 − 1/b. As b → ∞ this approaches 1, so the integral converges to 1.

? What is the radius of convergence of Σ xⁿ/3ⁿ?
* 3
x 1
x 1/3
x ∞
> The series is geometric with ratio x/3. It converges when |x/3| < 1, which means |x| < 3. So R = 3.
`,
    hard: `
? The region under y = √x from x = 0 to x = 4 is rotated about the x-axis. What is the volume?
* 8π
x 16π
x 4π
x 32π/3
> Disc method: V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π × [x²/2] from 0 to 4 = π × 8 = 8π.

? Decompose 1/(x² − 1) into partial fractions.
* (1/2)/(x − 1) − (1/2)/(x + 1)
x 1/(x − 1) + 1/(x + 1)
x 1/(x − 1) − 1/(x + 1)
x (1/2)/(x + 1) − (1/2)/(x − 1)
> Write 1/((x − 1)(x + 1)) = A/(x − 1) + B/(x + 1), so 1 = A(x + 1) + B(x − 1). Setting x = 1 gives A = ½; setting x = −1 gives B = −½.

? Does the alternating harmonic series 1 − 1/2 + 1/3 − 1/4 + … converge?
* Yes, conditionally
x Yes, absolutely
x No, it diverges
x Only if you group the terms
> By the alternating series test, the terms decrease to 0, so it converges (to ln 2). But the series of absolute values, Σ 1/n, diverges, so the convergence is conditional, not absolute.

? What is the arc length of y = (2/3)x^(3/2) from x = 0 to x = 3?
* 14/3
x 3
x 16/3
x 2√3
> y′ = x^(1/2), so 1 + (y′)² = 1 + x. L = ∫₀³ √(1 + x) dx = (2/3)(1 + x)^(3/2) from 0 to 3 = (2/3)(8 − 1) = 14/3.

? What is the degree-2 Taylor polynomial of ln x about x = 1?
* (x − 1) − (x − 1)²/2
x (x − 1) + (x − 1)²/2
x 1 + (x − 1) − (x − 1)²
x x − x²/2
> f(1) = ln 1 = 0, f′(x) = 1/x gives f′(1) = 1, and f″(x) = −1/x² gives f″(1) = −1. So P₂(x) = 0 + 1·(x − 1) + (−1/2!)(x − 1)² = (x − 1) − (x − 1)²/2.
`,
  },
  {
    courseId: 'multivariable-calculus',
    easy: `
? For f(x, y) = x²y, what is ∂f/∂x?
* 2xy
x x²
x 2x
x 2xy + x²
> For a partial derivative with respect to x, treat y as a constant: ∂/∂x (x² · y) = 2x · y = 2xy.

? What is the dot product ⟨1, 2, 3⟩ · ⟨4, 0, −1⟩?
* 1
x 7
x ⟨4, 0, −3⟩
x 3
> Multiply matching components and add: 1 × 4 + 2 × 0 + 3 × (−1) = 4 + 0 − 3 = 1. A dot product is a number, not a vector.

? What is the distance between the points (1, 2, 3) and (4, 6, 3)?
* 5
x 7
x 25
x √7
> d = √((4 − 1)² + (6 − 2)² + (3 − 3)²) = √(9 + 16 + 0) = √25 = 5.

? Two nonzero vectors have a dot product of 0. They are…
* Perpendicular
x Parallel
x Equal
x Opposite
> u · v = |u||v| cos θ. If it's 0 and neither vector is zero, then cos θ = 0, so θ = 90°.

? In which direction does the gradient ∇f point?
* The direction in which f increases fastest
x The direction in which f decreases fastest
x Along a level curve of f
x Toward the origin
> The gradient points "uphill" in the steepest direction, and its length is that steepest rate. −∇f points downhill, and ∇f is perpendicular to level curves.
`,
    medium: `
? What is ⟨1, 0, 0⟩ × ⟨0, 1, 0⟩?
* ⟨0, 0, 1⟩
x ⟨0, 0, −1⟩
x 0
x ⟨1, 1, 0⟩
> This is i × j, which equals k = ⟨0, 0, 1⟩ by the right-hand rule. (j × i would be −k.)

? For f(x, y) = x² + 3xy, what is ∇f at (1, 2)?
* ⟨8, 3⟩
x ⟨2, 3⟩
x ⟨5, 6⟩
x ⟨8, 6⟩
> ∂f/∂x = 2x + 3y = 2 + 6 = 8 and ∂f/∂y = 3x = 3. So ∇f(1, 2) = ⟨8, 3⟩.

? Evaluate ∫₀¹ ∫₀² xy dy dx.
* 1
x 2
x 1/2
x 4
> Inner integral (y from 0 to 2): x · [y²/2] = x · 2 = 2x. Outer integral: ∫₀¹ 2x dx = [x²] from 0 to 1 = 1.

? Where is the critical point of f(x, y) = x² + y² − 4x + 6y?
* (2, −3)
x (−2, 3)
x (4, −6)
x (0, 0)
> Set both partial derivatives to zero: fₓ = 2x − 4 = 0 gives x = 2, and f_y = 2y + 6 = 0 gives y = −3.

? When you change a double integral to polar coordinates, what does dA become?
* r dr dθ
x dr dθ
x r² dr dθ
x r sin θ dr dθ
> The polar area element is r dr dθ. The extra factor r (the Jacobian) accounts for regions getting wider farther from the origin.
`,
    hard: `
? What is the directional derivative of f(x, y) = x²y at (1, 2) in the direction of ⟨3, 4⟩?
* 16/5
x 16
x 4
x 12/5
> ∇f = ⟨2xy, x²⟩ = ⟨4, 1⟩ at (1, 2). The direction must be a unit vector: ⟨3, 4⟩/5 = ⟨3/5, 4/5⟩. So D = 4(3/5) + 1(4/5) = 16/5. Forgetting to normalize gives 16.

? f(x, y) = x² − y² has a critical point at (0, 0). What kind is it?
* A saddle point
x A local minimum
x A local maximum
x It isn't a critical point
> Second derivative test: D = fₓₓ·f_yy − (fₓ_y)² = (2)(−2) − 0 = −4. D < 0 means a saddle point: f increases along the x-axis and decreases along the y-axis.

? What is the maximum of f(x, y) = xy subject to x + y = 10?
* 25
x 50
x 100
x 20
> Lagrange multipliers: ∇f = λ∇g gives ⟨y, x⟩ = λ⟨1, 1⟩, so x = y. With x + y = 10, x = y = 5 and f = 25.

? What is the divergence of F = ⟨x², yz, z⟩?
* 2x + z + 1
x 2x + y + 1
x ⟨2x, z, 1⟩
x 2x + z
> div F = ∂(x²)/∂x + ∂(yz)/∂y + ∂(z)/∂z = 2x + z + 1. Divergence is a scalar, not a vector.

? What is the volume under z = x + y over the square 0 ≤ x ≤ 1, 0 ≤ y ≤ 1?
* 1
x 2
x 1/2
x 1/4
> ∫₀¹ ∫₀¹ (x + y) dy dx. The inner integral gives x + ½. Then ∫₀¹ (x + ½) dx = ½ + ½ = 1.
`,
  },
  {
    courseId: 'linear-algebra',
    easy: `
? What is [[1, 2], [3, 4]] + [[5, 6], [7, 8]]?
* [[6, 8], [10, 12]]
x [[5, 12], [21, 32]]
x [[6, 8], [12, 10]]
x [[4, 4], [4, 4]]
> Matrices of the same size are added entry by entry: 1 + 5 = 6, 2 + 6 = 8, 3 + 7 = 10 and 4 + 8 = 12.

? A 3 × 2 matrix times a 2 × 4 matrix gives a matrix of what size?
* 3 × 4
x 2 × 2
x 4 × 3
x It is undefined
> The inner dimensions (2 and 2) match, so the product exists. The result has the outer dimensions: 3 rows and 4 columns.

? What is the determinant of [[2, 1], [5, 3]]?
* 1
x 11
x −1
x 6
> For [[a, b], [c, d]], det = ad − bc = 2 × 3 − 1 × 5 = 6 − 5 = 1.

? What is the transpose of [[1, 2, 3], [4, 5, 6]]?
* [[1, 4], [2, 5], [3, 6]]
x [[6, 5, 4], [3, 2, 1]]
x [[4, 5, 6], [1, 2, 3]]
x [[1, 2], [3, 4], [5, 6]]
> The transpose turns rows into columns: the first row (1, 2, 3) becomes the first column. A 2 × 3 matrix becomes 3 × 2.

? A square matrix is invertible exactly when its determinant is…
* Not zero
x Zero
x Positive
x Equal to 1
> A matrix is invertible if and only if det ≠ 0. Negative determinants are fine; a zero determinant means the matrix squashes space flat and can't be undone.
`,
    medium: `
? What is [[1, 2], [3, 4]] × [[0, 1], [1, 0]]?
* [[2, 1], [4, 3]]
x [[3, 4], [1, 2]]
x [[0, 2], [3, 0]]
x [[1, 2], [3, 4]]
> Row × column: row 1 gives (1·0 + 2·1, 1·1 + 2·0) = (2, 1), and row 2 gives (3·0 + 4·1, 3·1 + 4·0) = (4, 3). Multiplying on the right by this matrix swaps the columns. ([[3, 4], [1, 2]] would be the product in the other order.)

? What is the inverse of [[2, 1], [1, 1]]?
* [[1, −1], [−1, 2]]
x [[1, 1], [1, 2]]
x [[−1, 1], [1, −2]]
x [[1/2, 1], [1, 1]]
> det = 2 × 1 − 1 × 1 = 1. For a 2 × 2 matrix, swap a and d, negate b and c, then divide by det: [[1, −1], [−1, 2]]. Check: [[2, 1], [1, 1]] × [[1, −1], [−1, 2]] = [[1, 0], [0, 1]]. ✓

? Are the vectors ⟨1, 2⟩ and ⟨2, 4⟩ linearly independent?
* No, one is a multiple of the other
x Yes
x Yes, because both are nonzero
x Only in three dimensions
> ⟨2, 4⟩ = 2⟨1, 2⟩, so the vectors lie on the same line and are linearly dependent.

? What are the eigenvalues of [[3, 0], [0, 5]]?
* 3 and 5
x 0 and 8
x 8 and 15
x 15 only
> The eigenvalues of a diagonal (or triangular) matrix are its diagonal entries: 3 and 5. (Their sum 8 is the trace and their product 15 is the determinant.)

? A 3 × 3 matrix has rank 2. What is the dimension of its null space?
* 1
x 2
x 3
x 0
> Rank–nullity theorem: rank + nullity = number of columns. So nullity = 3 − 2 = 1.
`,
    hard: `
? What are the eigenvalues of [[4, 1], [2, 3]]?
* 2 and 5
x 4 and 3
x 1 and 6
x −2 and −5
> Solve det(A − λI) = 0: (4 − λ)(3 − λ) − 2 = λ² − 7λ + 10 = (λ − 2)(λ − 5) = 0. Check: 2 + 5 = 7 is the trace and 2 × 5 = 10 is the determinant.

? What is the determinant of [[1, 2, 3], [0, 4, 5], [0, 0, 6]]?
* 24
x 21
x 0
x 6
> The matrix is upper triangular, so its determinant is the product of the diagonal entries: 1 × 4 × 6 = 24.

? What is the projection of ⟨3, 4⟩ onto ⟨1, 0⟩?
* ⟨3, 0⟩
x ⟨0, 4⟩
x ⟨3, 4⟩
x 3
> proj = (u · v / v · v) v = (3/1)⟨1, 0⟩ = ⟨3, 0⟩. The projection is a vector; the number 3 is only its length (the scalar component).

? A is a 2 × 2 matrix with det A = 3. What is det(2A)?
* 12
x 6
x 3
x 24
> Multiplying A by 2 scales each of its 2 rows by 2, and each row scaling multiplies the determinant by 2: det(2A) = 2² × 3 = 12.

? Which statement is NOT equivalent to "the n × n matrix A is invertible"?
* A has n different eigenvalues
x det A ≠ 0
x Ax = 0 has only the solution x = 0
x The columns of A span ℝⁿ
> The identity matrix is invertible but has only one eigenvalue, 1. And a matrix can have n different eigenvalues including 0, which makes it not invertible. The other three statements are all part of the Invertible Matrix Theorem.
`,
  },
  {
    courseId: 'differential-equations',
    easy: `
? What is the order of the equation y″ + 3y′ − y = x?
* Second order
x First order
x Third order
x Zeroth order
> The order is the highest derivative that appears. Here it's y″, the second derivative.

? What is the general solution of dy/dx = 2x?
* y = x² + C
x y = 2
x y = x²
x y = 2x² + C
> Integrate both sides: y = ∫ 2x dx = x² + C. Without the + C you only have one particular solution.

? Is y = e^(3x) a solution of y′ = 3y?
* Yes
x No
x Only at x = 0
x Only for x > 0
> Differentiate: y′ = 3e^(3x) = 3y. It works for every x.

? What is the general solution of dy/dt = ky?
* y = Ce^(kt)
x y = kt + C
x y = Ct^k
x y = e^(kt) + C
> Separate: dy/y = k dt. Integrating gives ln|y| = kt + c, so y = Ce^(kt). This models exponential growth (k > 0) and decay (k < 0).

? Which equation is linear?
* y′ + x²y = sin x
x y′ + y² = x
x y′ = sin y
x y · y′ = 1
> A linear equation has y and its derivatives only to the first power, not multiplied together or inside other functions. The x² coefficient is fine because it involves only x.
`,
    medium: `
? Solve dy/dx = xy with y(0) = 2.
* y = 2e^(x²/2)
x y = 2eˣ
x y = e^(x²/2) + 1
x y = 2 + x²/2
> Separate: dy/y = x dx. Integrate: ln|y| = x²/2 + c, so y = Ce^(x²/2). The condition y(0) = 2 gives C = 2.

? What is the integrating factor for y′ + 2y = eˣ?
* e^(2x)
x eˣ
x 2x
x e^(−2x)
> For y′ + P(x)y = Q(x), the integrating factor is μ = e^(∫P dx). Here P = 2, so μ = e^(2x).

? What is the general solution of y″ − 5y′ + 6y = 0?
* y = C₁e^(2x) + C₂e^(3x)
x y = C₁e^(−2x) + C₂e^(−3x)
x y = C₁ cos 2x + C₂ sin 3x
x y = (C₁ + C₂x)e^(2x)
> The characteristic equation r² − 5r + 6 = 0 factors as (r − 2)(r − 3) = 0. Two distinct real roots, 2 and 3, give y = C₁e^(2x) + C₂e^(3x).

? What is the general solution of y″ + 9y = 0?
* y = C₁ cos 3x + C₂ sin 3x
x y = C₁e^(3x) + C₂e^(−3x)
x y = C₁ cos 9x + C₂ sin 9x
x y = C₁e^(3x)
> The characteristic equation r² + 9 = 0 gives r = ±3i. Complex roots 0 ± 3i give oscillation: y = C₁ cos 3x + C₂ sin 3x.

? A population grows at a rate proportional to its size and doubles every 5 years. What is the growth constant k?
* ln 2 / 5
x 2/5
x 5 ln 2
x 1/10
> P = P₀e^(kt). Doubling in 5 years means e^(5k) = 2, so 5k = ln 2 and k = ln 2 / 5 ≈ 0.139 per year.
`,
    hard: `
? What is the general solution of y″ + 4y′ + 4y = 0?
* y = (C₁ + C₂x)e^(−2x)
x y = C₁e^(−2x) + C₂e^(2x)
x y = C₁e^(−2x)
x y = C₁ cos 2x + C₂ sin 2x
> The characteristic equation r² + 4r + 4 = (r + 2)² = 0 has a repeated root r = −2. A repeated root needs a second solution multiplied by x: y = (C₁ + C₂x)e^(−2x).

? Using undetermined coefficients, what is a particular solution of y″ − y = e^(2x)?
* yₚ = (1/3)e^(2x)
x yₚ = xe^(2x)
x yₚ = e^(2x)
x yₚ = (1/3)eˣ
> Guess yₚ = Ae^(2x). Then yₚ″ = 4Ae^(2x), so 4A − A = 3A = 1 and A = 1/3. No extra x is needed because 2 is not a root of r² − 1 = 0.

? What is the Laplace transform of e^(at)?
* 1/(s − a)
x 1/(s + a)
x a/(s² + a²)
x s/(s − a)
> L{e^(at)} = ∫₀^∞ e^(−st)e^(at) dt = ∫₀^∞ e^(−(s − a)t) dt = 1/(s − a), for s > a. (a/(s² + a²) is the transform of sin at.)

? For dy/dt = y(1 − y), what are the equilibrium solutions, and which is stable?
* y = 0 (unstable) and y = 1 (stable)
x y = 0 (stable) and y = 1 (unstable)
x Only y = 1, which is stable
x Both are stable
> Equilibria are where y(1 − y) = 0: y = 0 and y = 1. For 0 < y < 1 the rate is positive, and for y > 1 it is negative, so solutions move toward 1 (stable) and away from 0 (unstable). This is the logistic model.

? A tank holds 100 L of water with 10 kg of salt dissolved in it. Pure water flows in at 5 L/min and the well-mixed solution flows out at 5 L/min. How much salt is in the tank after t minutes?
* 10e^(−t/20) kg
x 10 − t/20 kg
x 10e^(−5t) kg
x 10e^(t/20) kg
> Salt leaves at (concentration) × (outflow rate) = (S/100) × 5 = S/20 kg/min, and none comes in. So dS/dt = −S/20, giving S = 10e^(−t/20).
`,
  },
  {
    courseId: 'discrete-math',
    easy: `
? What is the negation of "All cats are black"?
* Some cats are not black
x No cats are black
x All cats are not black
x Some cats are black
> To negate "for all x, P(x)", you say "there exists an x for which P(x) is false". One non-black cat is enough to make the statement false.

? If A = {1, 2, 3} and B = {2, 3, 4}, what is A ∩ B?
* {2, 3}
x {1, 2, 3, 4}
x {1, 4}
x {1}
> The intersection contains the elements that are in both sets: 2 and 3. ({1, 2, 3, 4} is the union.)

? How many subsets does a set with 4 elements have?
* 16
x 8
x 4
x 24
> Each of the 4 elements is either in a subset or not, so there are 2⁴ = 16 subsets, including the empty set and the set itself.

? When is the statement p → q false?
* When p is true and q is false
x When p is false and q is true
x When both are false
x When both are true
> An implication only fails when it makes a promise and breaks it: the hypothesis is true but the conclusion is false. When p is false, p → q is true.

? What is 17 mod 5?
* 2
x 3
x 12
x 0
> 17 = 3 × 5 + 2, so the remainder when 17 is divided by 5 is 2.
`,
    medium: `
? Which statement is logically equivalent to p → q?
* ¬q → ¬p
x q → p
x ¬p → ¬q
x p ∧ ¬q
> The contrapositive ¬q → ¬p always has the same truth value as p → q. The converse (q → p) and inverse (¬p → ¬q) don't, and p ∧ ¬q is its negation.

? How many different 5-card hands can be dealt from a 52-card deck?
* 2,598,960
x 311,875,200
x 260
x 380,204,032
> The order of cards in a hand doesn't matter, so use combinations: C(52, 5) = (52 × 51 × 50 × 49 × 48) ÷ 5! = 2,598,960. (311,875,200 counts ordered hands.)

? What is gcd(84, 36)?
* 12
x 6
x 4
x 252
> Euclidean algorithm: 84 = 2 × 36 + 12, then 36 = 3 × 12 + 0. The last nonzero remainder, 12, is the gcd. (252 is the lcm.)

? How many edges does the complete graph K₆ have?
* 15
x 30
x 36
x 6
> In a complete graph every pair of vertices is joined by one edge, so K₆ has C(6, 2) = 6 × 5 ÷ 2 = 15 edges.

? A sequence has a₁ = 2 and aₙ = 3aₙ₋₁ for n ≥ 2. What is a₄?
* 54
x 18
x 162
x 24
> Apply the rule step by step: a₁ = 2, a₂ = 6, a₃ = 18, a₄ = 54.
`,
    hard: `
? When proving 1 + 2 + … + n = n(n + 1)/2 by induction, what must the inductive step show?
* If the formula holds for n = k, it holds for n = k + 1
x The formula holds for n = 1
x The formula holds for every even n
x If the formula holds for n = k + 1, it holds for n = k
> Showing the formula for n = 1 is the base case. The inductive step proves that each case implies the next one, so together they cover every positive integer.

? In how many different ways can the letters of MISSISSIPPI be arranged?
* 34,650
x 39,916,800
x 69,300
x 11,550
> There are 11 letters with repeats: 4 I's, 4 S's and 2 P's. The number of arrangements is 11! ÷ (4! × 4! × 2!) = 39,916,800 ÷ 1,152 = 34,650.

? How many integers from 1 to 100 are divisible by 3 or 5?
* 47
x 53
x 33
x 40
> Inclusion–exclusion: 33 multiples of 3 + 20 multiples of 5 − 6 multiples of 15 (counted twice) = 47.

? A connected graph has every vertex of even degree. What is guaranteed?
* It has an Euler circuit
x It has a Hamilton circuit
x It has no cycles
x It has exactly two vertices of odd degree
> Euler's theorem: a connected graph has a circuit that uses every edge exactly once if and only if every vertex has even degree. (Exactly two odd vertices would give an Euler path instead.)

? What is 3¹⁰⁰ mod 4?
* 1
x 3
x 0
x 2
> 3 ≡ −1 (mod 4), so 3¹⁰⁰ ≡ (−1)¹⁰⁰ = 1 (mod 4). Even powers of 3 always leave remainder 1 when divided by 4.
`,
  },
];
