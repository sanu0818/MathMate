import type { CourseSource } from './types';

export const highCourses: CourseSource[] = [
  {
    id: 'algebra-1',
    title: 'Algebra 1',
    level: 'high',
    icon: 'git-commit-outline',
    color: '#4F46E5',
    description: 'Linear equations, graphs, systems, polynomials, factoring, quadratics and functions.',
    outline: `
# Linear equations and inequalities
## Solving linear equations | Isolate the variable using inverse operations.
- Do the same thing to both sides to keep the equation balanced.
- Clear fractions by multiplying every term by the least common denominator.
- Check the solution by substituting it into the original equation.
## Literal equations and formulas | Rearrange a formula to solve for a chosen variable.
- Treat the other letters as if they were numbers.
- A = lw → w = A/l.
- F = (9/5)C + 32 → C = (5/9)(F − 32).
## Compound and absolute value inequalities | Combine inequalities with "and" or "or".
- "And" (−2 < x < 5): both must be true. "Or": at least one must be true.
- |x| < a → −a < x < a.  |x| > a → x < −a or x > a.
- |x − 3| = 5 → x − 3 = 5 or x − 3 = −5 → x = 8 or x = −2.

# Linear functions and graphs
## Slope | Slope measures the steepness of a line: rise over run.
- Positive slope rises to the right; negative slope falls; zero is horizontal; vertical is undefined.
- Parallel lines have equal slopes.
- Perpendicular slopes multiply to −1.
= m = (y₂ − y₁)/(x₂ − x₁)
## Forms of linear equations | Write the same line in the form that suits the task.
- In slope-intercept form, m is the slope and b is the y-intercept.
- Find the x-intercept by setting y = 0.
= y = mx + b
= y − y₁ = m(x − x₁)
= Ax + By = C
## Graphing linear inequalities | Shade the half-plane of points that satisfy the inequality.
- Use a dashed line for < or >, a solid line for ≤ or ≥.
- Test a point such as (0, 0) to decide which side to shade.
- The solution of a system of inequalities is the overlapping shaded region.

# Systems of equations
## Solving systems by graphing | The solution is where the lines intersect.
- One intersection: one solution.
- Parallel lines: no solution. The same line: infinitely many solutions.
## The substitution method | Solve one equation for a variable and substitute it into the other.
- Choose the variable that is easiest to isolate.
- Solve for the remaining variable, then substitute back.
- Write the solution as an ordered pair (x, y).
## The elimination method | Add or subtract equations to eliminate one variable.
- Multiply equations so that one variable has opposite coefficients.
- Add the equations, solve, then substitute back.
- Useful for word problems about mixtures, tickets and prices.

# Polynomials and factoring
## Polynomial operations | Add, subtract and multiply polynomials.
- Combine like terms when adding and subtracting.
- Multiply every term in one polynomial by every term in the other.
= (a + b)² = a² + 2ab + b²
= (a + b)(a − b) = a² − b²
## Factoring polynomials | Rewrite a polynomial as a product of factors.
- Always take out the greatest common factor first.
- x² + bx + c: find two numbers that multiply to c and add to b.
- ax² + bx + c: use the ac method (split the middle term) or grouping.
- Recognise special forms: a² − b² = (a + b)(a − b).
## Exponent rules | Simplify expressions with powers.
- Zero exponent: a⁰ = 1 (a ≠ 0).
= aᵐ/aⁿ = aᵐ⁻ⁿ
= (ab)ⁿ = aⁿbⁿ
= a⁻ⁿ = 1/aⁿ

# Quadratic equations and functions
## Solving quadratics by factoring | Use the zero product property.
- Move everything to one side so the equation equals 0.
- If ab = 0, then a = 0 or b = 0.
- x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or x = 3.
## Completing the square and the quadratic formula | Solve any quadratic ax² + bx + c = 0.
- The discriminant b² − 4ac tells you how many real solutions there are.
- Positive: two real solutions. Zero: one. Negative: no real solutions.
= x = (−b ± √(b² − 4ac))/(2a)
## Graphing parabolas | The graph of a quadratic is a U-shaped parabola.
- It opens up if a > 0 and down if a < 0.
- The vertex is at x = −b/(2a); the axis of symmetry passes through it.
= y = a(x − h)² + k   (vertex (h, k))

# Functions
## What is a function? | A function gives exactly one output for each input.
- f(x) notation: f(3) means the output when x = 3.
- Domain: allowed inputs. Range: resulting outputs.
- Vertical line test: a graph is a function if no vertical line crosses it twice.
## Exponential growth and decay | Exponential functions multiply by the same factor each step.
- b > 1 means growth; 0 < b < 1 means decay.
- With a percent rate r: growth b = 1 + r, decay b = 1 − r.
= y = a · bˣ
## Radicals | Simplify square roots and radical expressions.
- √(ab) = √a · √b, so √50 = √25 · √2 = 5√2.
- Only like radicals can be added: 2√3 + 5√3 = 7√3.
- Rationalise the denominator: 1/√2 = √2/2.
`,
  },
  {
    id: 'geometry',
    title: 'Geometry',
    level: 'high',
    icon: 'shapes-outline',
    color: '#F59E0B',
    description: 'Proofs, congruence, similarity, right triangles, circles and coordinate geometry.',
    outline: `
# Reasoning and proof
## Logic and conditional statements | Build and analyse if–then statements.
- Conditional: if p, then q. Converse: if q, then p.
- Inverse: if not p, then not q. Contrapositive: if not q, then not p.
- A statement and its contrapositive are always both true or both false.
## Writing geometric proofs | Justify each statement with a definition, postulate or theorem.
- Two-column proofs pair statements with reasons.
- Common reasons: given, definition of midpoint, vertical angles are congruent, properties of equality.
- Start from what is given and work towards what must be proved.

# Congruent triangles
## Triangle congruence criteria | Two triangles are congruent if they match by SSS, SAS, ASA, AAS or HL.
- HL works only for right triangles.
- SSA and AAA do not prove congruence.
- Corresponding parts of congruent triangles are congruent (CPCTC).
## Isosceles and equilateral triangles | Equal sides sit opposite equal angles.
- Base angles of an isosceles triangle are equal.
- Every angle of an equilateral triangle is 60°.
- The bisector of the vertex angle of an isosceles triangle is perpendicular to the base.

# Similarity
## Similar triangles | Similar triangles have the same shape: equal angles and proportional sides.
- Prove similarity with AA, SAS~ or SSS~.
- The ratio of corresponding sides is the scale factor k.
- Areas scale by k²; volumes of similar solids scale by k³.
## Proportions in triangles | A line parallel to one side divides the other sides proportionally.
- Triangle proportionality (side-splitter) theorem.
- A midsegment is parallel to the third side and half as long.
- Use similar triangles to measure heights indirectly.

# Right triangles and trigonometry
## Special right triangles | Two triangles have side ratios worth memorising.
- 45°-45°-90°: sides x, x, x√2.
- 30°-60°-90°: sides x, x√3, 2x (shortest side opposite 30°).
## Trigonometric ratios | Relate angles to side lengths in right triangles: SOH CAH TOA.
- Use the inverse functions (sin⁻¹, cos⁻¹, tan⁻¹) to find angles.
- Angles of elevation and depression are measured from the horizontal.
= sin θ = opposite/hypotenuse
= cos θ = adjacent/hypotenuse
= tan θ = opposite/adjacent

# Circles
## Arcs and angles | Relate angles to the arcs they cut off.
- A central angle equals its intercepted arc.
- An inscribed angle is half its intercepted arc.
- An angle inscribed in a semicircle is a right angle.
## Chords, tangents and secants | Use theorems about lines that meet a circle.
- A tangent is perpendicular to the radius at the point of contact.
- Two tangents from the same external point are equal in length.
- Intersecting chords: the products of their segments are equal (ab = cd).
## Equation of a circle | A circle is the set of points a fixed distance r from a centre (h, k).
- Complete the square to find the centre and radius from expanded form.
= (x − h)² + (y − k)² = r²

# Coordinate geometry
## Distance and midpoint | Measure and bisect segments on the coordinate plane.
= d = √((x₂ − x₁)² + (y₂ − y₁)²)
= M = ((x₁ + x₂)/2, (y₁ + y₂)/2)
## Coordinate proofs | Use slopes and distances to prove properties of figures.
- Equal slopes show parallel sides; slopes multiplying to −1 show perpendicular sides.
- Equal distances show congruent sides.
- Classify quadrilaterals by checking sides, slopes and diagonals.

# Area and volume
## Regular polygons, arcs and sectors | Use the apothem, arc length and sector area.
- The apothem is the distance from the centre to the midpoint of a side.
= A(regular polygon) = ½ × apothem × perimeter
= arc length = (θ/360°) × 2πr
## Volume and surface area of solids | Find the size of pyramids, cones and spheres.
- Pyramid and cone: V = ⅓ × (base area) × height.
- Cavalieri's principle: equal heights and equal cross-sections give equal volumes.
= SA(sphere) = 4πr²
= V(sphere) = (4/3)πr³
`,
  },
  {
    id: 'algebra-2',
    title: 'Algebra 2',
    level: 'high',
    icon: 'analytics-outline',
    color: '#7C3AED',
    description: 'Functions, complex numbers, polynomials, rational functions, logarithms and sequences.',
    outline: `
# Functions and transformations
## Function operations and composition | Combine functions and feed one into another.
- (f + g)(x) = f(x) + g(x), and similarly for −, × and ÷.
- The domain of f∘g only includes x where g(x) is in the domain of f.
= (f ∘ g)(x) = f(g(x))
## Inverse functions | An inverse undoes a function.
- To find f⁻¹: swap x and y, then solve for y.
- A function has an inverse function if it passes the horizontal line test.
- The graph of f⁻¹ is the reflection of f in the line y = x.
= f(f⁻¹(x)) = x
## Transformations of graphs | Shift, stretch and reflect a parent graph.
- h shifts right, k shifts up.
- |a| > 1 stretches vertically; a < 0 reflects in the x-axis.
- b compresses or stretches horizontally by a factor of 1/|b|.
= y = a · f(b(x − h)) + k

# Quadratics and complex numbers
## Complex numbers | Extend the real numbers with i, where i² = −1.
- Complex numbers have the form a + bi.
- Add by combining real and imaginary parts; multiply like binomials, using i² = −1.
- The conjugate of a + bi is a − bi; (a + bi)(a − bi) = a² + b².
## Quadratics with complex solutions | A negative discriminant gives a pair of complex solutions.
- √(−16) = 4i.
- Complex solutions come in conjugate pairs: p + qi and p − qi.
## Quadratic models | Use quadratics to model real situations.
- Projectile height: h(t) = −16t² + v₀t + h₀ (feet) or −4.9t² + v₀t + h₀ (metres).
- The vertex gives the maximum or minimum value.

# Polynomial functions
## Degree and end behaviour | The leading term controls how the graph behaves at the edges.
- Even degree: both ends point the same way. Odd degree: opposite ways.
- A positive leading coefficient makes the right end rise.
- A degree-n polynomial has at most n − 1 turning points.
## Polynomial division | Divide polynomials using long or synthetic division.
- Remainder theorem: dividing f(x) by (x − a) leaves remainder f(a).
- Factor theorem: (x − a) is a factor exactly when f(a) = 0.
## Finding zeros of polynomials | Locate every root of a polynomial.
- Rational root theorem: possible rational roots are ±(factors of the constant)/(factors of the leading coefficient).
- A root of even multiplicity touches the x-axis; odd multiplicity crosses it.
- A degree-n polynomial has exactly n complex roots, counting multiplicity.

# Rational and radical functions
## Rational expressions | Simplify, multiply and divide algebraic fractions.
- Factor completely, then cancel common factors.
- Note excluded values (where a denominator is 0).
- Add and subtract with a common denominator.
## Rational functions and asymptotes | Graph functions that are ratios of polynomials.
- Vertical asymptotes occur where the denominator is 0 (after cancelling); cancelled factors give holes.
- Horizontal asymptote: compare degrees. Bottom higher → y = 0. Equal → ratio of leading coefficients.
- Check rational equations for extraneous solutions.
## Radicals and rational exponents | Connect roots with fractional powers.
- Solve radical equations by isolating the radical, then raising both sides to a power.
- Always check for extraneous solutions.
= a^(m/n) = ⁿ√(aᵐ)

# Exponential and logarithmic functions
## Exponential functions and e | Model growth and decay.
- e ≈ 2.71828 appears in continuous growth.
- Half-life and doubling-time problems use exponential models.
= A = P(1 + r/n)ⁿᵗ
= A = Peʳᵗ
## Logarithms | A logarithm is an exponent.
- log₁₀ x is written log x; logₑ x is written ln x.
- log_b 1 = 0 and log_b b = 1.
= log_b(x) = y  ⇔  bʸ = x
## Properties of logarithms | Expand, condense and change bases.
= log_b(MN) = log_b M + log_b N
= log_b(M/N) = log_b M − log_b N
= log_b(Mᵖ) = p · log_b M
= log_b x = (ln x)/(ln b)
## Solving exponential and logarithmic equations | Use logarithms to bring down exponents.
- Take the log of both sides: 3ˣ = 20 → x = ln 20 / ln 3.
- Rewrite logarithmic equations in exponential form.
- Logarithms only accept positive inputs, so check every solution.

# Sequences and series
## Arithmetic sequences and series | Add the same common difference d each time.
= aₙ = a₁ + (n − 1)d
= Sₙ = n(a₁ + aₙ)/2
## Geometric sequences and series | Multiply by the same common ratio r each time.
- An infinite geometric series converges only when |r| < 1.
= aₙ = a₁ · rⁿ⁻¹
= Sₙ = a₁(1 − rⁿ)/(1 − r)
= S∞ = a₁/(1 − r)
## Sigma notation | Write long sums compactly.
- Σ from k = 1 to n of aₖ means a₁ + a₂ + … + aₙ.
- Σ k (k = 1 to n) = n(n + 1)/2.
`,
  },
  {
    id: 'trigonometry',
    title: 'Trigonometry',
    level: 'high',
    icon: 'pulse-outline',
    color: '#DB2777',
    description: 'Right-triangle trig, radians, the unit circle, graphs, identities and solving triangles.',
    outline: `
# Right-triangle trigonometry
## Sine, cosine and tangent | Ratios of sides in a right triangle: SOH CAH TOA.
- Label the sides relative to the angle: opposite, adjacent, hypotenuse.
- tan θ = sin θ / cos θ.
= sin θ = opp/hyp,  cos θ = adj/hyp,  tan θ = opp/adj
## Solving right triangles | Find all missing sides and angles.
- Use inverse trig functions to find angles.
- The two acute angles add to 90°.
- Elevation and depression problems use right triangles.

# Angles and the unit circle
## Radians and arc length | Measure angles by arc length on a circle of radius 1.
- To convert degrees to radians, multiply by π/180.
- 90° = π/2, 180° = π, 360° = 2π.
= π radians = 180°
= s = rθ   (θ in radians)
## The unit circle | Every angle θ gives a point (cos θ, sin θ) on the unit circle.
- Key values: sin 30° = ½, sin 45° = √2/2, sin 60° = √3/2.
- Use reference angles to find values in other quadrants.
- Signs by quadrant: All, Sine, Tangent, Cosine positive (ASTC).
## Reciprocal trigonometric functions | Cosecant, secant and cotangent.
- Each is undefined where the original function equals 0 (csc θ is undefined at θ = 0).
- They often simplify identities: sec θ · cos θ = 1.
= csc θ = 1/sin θ,  sec θ = 1/cos θ,  cot θ = 1/tan θ

# Graphs of trigonometric functions
## Sine and cosine graphs | Periodic waves with amplitude, period and shifts.
- Amplitude |A|; period 2π/|B|; phase shift C; vertical shift D.
- sin x starts at 0; cos x starts at its maximum.
= y = A sin(B(x − C)) + D
## Tangent and other graphs | Graphs with vertical asymptotes.
- tan x has period π and asymptotes at x = π/2 + kπ.
- sec, csc and cot have asymptotes where their reciprocals equal 0.
## Inverse trigonometric functions | Restricted ranges make the inverses functions.
- arcsin x has range [−π/2, π/2]; arccos x has range [0, π]; arctan x has range (−π/2, π/2).
- sin(arcsin x) = x for −1 ≤ x ≤ 1.

# Trigonometric identities
## Fundamental identities | Identities that are true for every angle.
= sin²θ + cos²θ = 1
= 1 + tan²θ = sec²θ
= 1 + cot²θ = csc²θ
## Sum, difference and double-angle formulas | Expand trig functions of combined angles.
= sin(A ± B) = sin A cos B ± cos A sin B
= cos(A ± B) = cos A cos B ∓ sin A sin B
= sin 2θ = 2 sin θ cos θ
= cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ = 2cos²θ − 1
## Proving identities | Transform one side until it matches the other.
- Work on the more complicated side.
- Rewrite everything in sines and cosines.
- Factor, combine fractions, and use the Pythagorean identities.

# Solving triangles and equations
## Law of sines | Relates sides to the sines of their opposite angles in any triangle.
- Use with AAS, ASA, or SSA (the ambiguous case may give 0, 1 or 2 triangles).
= a/sin A = b/sin B = c/sin C
## Law of cosines and triangle area | Use for SAS and SSS triangles.
= c² = a² + b² − 2ab cos C
= Area = ½ab sin C
## Trigonometric equations | Find every angle that satisfies an equation.
- Isolate the trig function, then use the unit circle or inverse functions.
- Add multiples of the period for the general solution, e.g. θ = π/6 + 2πk.
- Factor equations that are quadratic in sin or cos.
`,
  },
  {
    id: 'precalculus',
    title: 'Precalculus',
    level: 'high',
    icon: 'infinite-outline',
    color: '#0891B2',
    description: 'Function analysis, polar and parametric forms, vectors, conic sections and limits.',
    outline: `
# Functions in depth
## Domain, range and piecewise functions | Describe exactly where functions are defined and what they output.
- Restrictions: no division by 0, no even roots of negatives, no logarithms of non-positive numbers.
- Piecewise functions use different rules on different intervals.
- Interval notation: [a, b) includes a but not b.
## Symmetry: even and odd functions | Test algebraically for symmetry.
- Even: f(−x) = f(x); symmetric about the y-axis (e.g. x², cos x).
- Odd: f(−x) = −f(x); symmetric about the origin (e.g. x³, sin x).
## Graphing rational functions | Combine intercepts, asymptotes and holes into a full sketch.
- A slant asymptote occurs when the numerator's degree is one more than the denominator's.
- Use polynomial division to find the slant asymptote.
- Test the sign of the function between key x-values.

# Polar coordinates and complex numbers
## Polar coordinates | Locate points by distance r and angle θ.
= x = r cos θ,  y = r sin θ
= r² = x² + y²,  tan θ = y/x
## Complex numbers in polar form | Write a + bi as r(cos θ + i sin θ).
- r = |z| = √(a² + b²) is the modulus; θ is the argument.
- Multiply by multiplying moduli and adding arguments.
= zⁿ = rⁿ(cos nθ + i sin nθ)   (De Moivre's theorem)

# Vectors
## Vector basics | Vectors have magnitude and direction.
- Component form ⟨a, b⟩; magnitude |v| = √(a² + b²).
- A unit vector has magnitude 1: v/|v|.
- Add vectors component by component.
## The dot product | Multiply vectors to measure how aligned they are.
- Vectors are orthogonal (perpendicular) when their dot product is 0.
= u · v = u₁v₁ + u₂v₂ = |u||v| cos θ

# Conic sections
## Parabolas | Points equidistant from a focus and a directrix.
- p is the distance from the vertex to the focus.
= (x − h)² = 4p(y − k)
## Ellipses | Points whose distances to two foci add to a constant.
- a is the semi-major axis; foci lie c units from the centre.
= (x − h)²/a² + (y − k)²/b² = 1,  c² = a² − b²
## Hyperbolas | Points whose distances to two foci differ by a constant.
- Asymptotes: y = ±(b/a)x for a hyperbola centred at the origin opening left and right.
= x²/a² − y²/b² = 1,  c² = a² + b²

# Parametric equations
## Parametric curves | Describe x and y separately in terms of a parameter t.
- Eliminate t to find the rectangular equation.
- Parametric equations model motion: position at time t.
- x = cos t, y = sin t traces the unit circle.

# Introduction to limits
## Understanding limits | A limit describes the value a function approaches.
- The left- and right-hand limits must agree for the limit to exist.
- A limit can exist even where the function is undefined.
## Evaluating limits | Use substitution, algebra and end behaviour.
- Try direct substitution first.
- If you get 0/0, factor, cancel or rationalise, then substitute.
- Limits at infinity of rational functions follow the horizontal-asymptote rules.
`,
  },
  {
    id: 'statistics',
    title: 'Statistics & Probability',
    level: 'high',
    icon: 'bar-chart-outline',
    color: '#E11D48',
    description: 'Data analysis, the normal distribution, counting, probability rules, regression and inference.',
    outline: `
# Describing data
## Measures of centre and spread | Summarise data with averages and variability.
- Standard deviation measures typical distance from the mean.
- Variance is the square of the standard deviation.
- Use the median and IQR for skewed data; the mean and SD for symmetric data.
= σ = √(Σ(x − μ)²/N)
## Shapes of distributions and z-scores | Describe shape and compare values across data sets.
- Skewed right: long tail to the right, mean > median.
- A z-score counts standard deviations from the mean.
= z = (x − μ)/σ

# The normal distribution
## The normal curve | A symmetric, bell-shaped distribution.
- Empirical rule: about 68%, 95% and 99.7% of values lie within 1, 2 and 3 SDs of the mean.
- The total area under the curve is 1.
## Normal probabilities | Use z-scores to find areas and percentiles.
- Convert x to z, then use a z-table or calculator.
- P(X > x) = 1 − P(X < x).

# Counting and probability
## Counting, permutations and combinations | Count outcomes systematically.
- Fundamental counting principle: multiply the number of choices at each stage.
- Permutations count arrangements where order matters; combinations ignore order.
= nPr = n!/(n − r)!
= nCr = n!/(r!(n − r)!)
## Probability rules | Combine probabilities correctly.
- Mutually exclusive events cannot happen together.
- Independent events: P(A and B) = P(A) · P(B).
= P(A or B) = P(A) + P(B) − P(A and B)
= P(A | B) = P(A and B)/P(B)
## Binomial probability | Count successes in n independent trials.
- Each trial has two outcomes with constant success probability p.
- Mean np; standard deviation √(np(1 − p)).
= P(X = k) = C(n, k) pᵏ(1 − p)ⁿ⁻ᵏ

# Relationships in data
## Scatter plots and correlation | Describe how two variables move together.
- The correlation r ranges from −1 to 1.
- r near ±1 is a strong linear relationship; near 0 is weak.
- Correlation does not imply causation.
## Linear regression | Fit the least-squares line to data.
- The slope b is the predicted change in y for each 1-unit increase in x.
- Residual = actual − predicted.
- Avoid extrapolating far beyond the data.
= ŷ = a + bx

# Statistical inference
## Sampling and study design | Collect data that represent the population.
- Random sampling reduces bias.
- Experiments with random assignment can show cause and effect; observational studies cannot.
## Confidence intervals | Estimate a population value with a margin of error.
- Larger samples give narrower intervals.
- A 95% confidence level means 95% of intervals made this way capture the true value.
= p̂ ± z* √(p̂(1 − p̂)/n)
## Hypothesis testing | Decide whether data give convincing evidence against a claim.
- H₀ is the null hypothesis (no effect); Hₐ is the alternative.
- p-value: the probability of results at least this extreme if H₀ is true.
- If p < α (often 0.05), reject H₀.
`,
  },
];
