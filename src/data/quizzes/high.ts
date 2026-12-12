import type { QuizSource } from './types';

export const highQuizzes: QuizSource[] = [
  {
    courseId: 'algebra-1',
    easy: `
? What is the slope of y = 3x − 2?
* 3
x −2
x 2
x −3
> In slope-intercept form y = mx + b, the slope is m. Here m = 3, and −2 is the y-intercept.

? Solve 4x = 28.
* x = 7
x x = 24
x x = 32
x x = 112
> Divide both sides by 4: x = 28 ÷ 4 = 7.

? Simplify x² · x³.
* x⁵
x x⁶
x 2x⁵
x x
> When you multiply powers with the same base, add the exponents: x² · x³ = x²⁺³ = x⁵.

? If f(x) = 2x + 1, what is f(3)?
* 7
x 6
x 5
x 9
> Substitute 3 for x: f(3) = 2(3) + 1 = 7.

? What is the y-intercept of y = −2x + 5?
* 5
x −2
x 2.5
x −5
> In y = mx + b, b is the y-intercept. The line crosses the y-axis at (0, 5). (2.5 is the x-intercept.)
`,
    medium: `
? What is the slope of the line through (1, 2) and (4, 11)?
* 3
x 1/3
x 9
x 13/5
> Slope = rise ÷ run = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.

? Solve the system: x + y = 10 and x − y = 4.
* x = 7, y = 3
x x = 3, y = 7
x x = 6, y = 4
x x = 5, y = 5
> Add the two equations to eliminate y: 2x = 14, so x = 7. Then y = 10 − 7 = 3. Check: 7 − 3 = 4. ✓

? Factor x² + 5x + 6.
* (x + 2)(x + 3)
x (x + 1)(x + 6)
x (x − 2)(x − 3)
x (x + 5)(x + 1)
> Find two numbers that multiply to 6 and add to 5: 2 and 3. So x² + 5x + 6 = (x + 2)(x + 3).

? Expand (x + 4)².
* x² + 8x + 16
x x² + 16
x x² + 4x + 16
x 2x + 8
> (x + 4)² means (x + 4)(x + 4) = x² + 4x + 4x + 16 = x² + 8x + 16. A common mistake is to forget the middle term.

? Which line is parallel to y = 2x + 1?
* y = 2x − 7
x y = −2x + 1
x y = ½x + 1
x y = −½x + 3
> Parallel lines have the same slope. y = 2x − 7 also has slope 2. (y = −½x + 3 is perpendicular.)
`,
    hard: `
? Solve x² − 5x − 14 = 0.
* x = 7 or x = −2
x x = −7 or x = 2
x x = 7 or x = 2
x x = 14 or x = −1
> Factor: find two numbers that multiply to −14 and add to −5, which are −7 and 2. (x − 7)(x + 2) = 0, so x = 7 or x = −2.

? Solve |2x − 3| = 7.
* x = 5 or x = −2
x x = 5 only
x x = 2 or x = −5
x x = −2 only
> The expression inside can be 7 or −7. 2x − 3 = 7 gives x = 5, and 2x − 3 = −7 gives x = −2.

? What is the equation of the line through (2, 5) that is perpendicular to y = ½x + 1?
* y = −2x + 9
x y = 2x + 1
x y = −2x + 5
x y = ½x + 4
> A perpendicular slope is the negative reciprocal of ½, which is −2. Point-slope form: y − 5 = −2(x − 2), so y = −2x + 4 + 5 = −2x + 9.

? Simplify (3x²y)³.
* 27x⁶y³
x 9x⁶y³
x 27x⁵y³
x 3x⁶y³
> Raise every factor to the third power: 3³ = 27, (x²)³ = x⁶ (multiply the exponents) and y³.

? Tickets cost $5 for students and $8 for adults. 100 tickets earned $620. How many student tickets were sold?
* 60
x 40
x 50
x 76
> Let s be student tickets and a be adult tickets: s + a = 100 and 5s + 8a = 620. Substitute a = 100 − s: 5s + 800 − 8s = 620, so −3s = −180 and s = 60.
`,
  },
  {
    courseId: 'geometry',
    easy: `
? Vertical angles are always…
* Equal
x Supplementary
x Complementary
x Right angles
> Vertical angles are the opposite angles formed where two lines cross. They are always equal.

? What is the distance between (0, 0) and (3, 4)?
* 5
x 7
x 25
x 1
> Distance formula: d = √((3 − 0)² + (4 − 0)²) = √(9 + 16) = √25 = 5.

? What is the midpoint of (2, 4) and (8, 10)?
* (5, 7)
x (6, 6)
x (10, 14)
x (3, 3)
> Average the coordinates: ((2 + 8)/2, (4 + 10)/2) = (5, 7).

? Which of these is NOT a valid way to prove two triangles congruent?
* AAA
x SSS
x SAS
x ASA
> Three equal angles (AAA) only show the triangles have the same shape (similar), not the same size. SSS, SAS and ASA all prove congruence.

? Each interior angle of an equilateral triangle measures…
* 60°
x 90°
x 45°
x 180°
> All three angles are equal and they add up to 180°, so each is 180° ÷ 3 = 60°.
`,
    medium: `
? In a 30-60-90 triangle, the shortest side is 5. How long is the hypotenuse?
* 10
x 5√3
x 5√2
x 15
> In a 30-60-90 triangle the sides are in the ratio 1 : √3 : 2. The hypotenuse is twice the shortest side: 2 × 5 = 10. (5√3 is the longer leg.)

? What is the length of the diagonal of a square with side 6?
* 6√2
x 12
x 6√3
x 36
> The diagonal makes two 45-45-90 triangles, whose hypotenuse is leg × √2. Or: d = √(6² + 6²) = √72 = 6√2.

? An inscribed angle intercepts an arc of 80°. What is the measure of the angle?
* 40°
x 80°
x 160°
x 100°
> An inscribed angle is half of its intercepted arc: 80° ÷ 2 = 40°. (A central angle would equal the arc, 80°.)

? What is the area of a circle with circumference 10π?
* 25π
x 100π
x 10π
x 5π
> C = 2πr = 10π, so r = 5. Then A = πr² = π × 25 = 25π.

? Two similar triangles have corresponding sides 4 and 10. The smaller triangle's perimeter is 18. What is the larger triangle's perimeter?
* 45
x 24
x 112.5
x 7.2
> The scale factor is 10 ÷ 4 = 2.5. Perimeters scale by the same factor as sides: 18 × 2.5 = 45. (Areas would scale by 2.5².)
`,
    hard: `
? What is the equation of a circle with center (2, −3) and radius 4?
* (x − 2)² + (y + 3)² = 16
x (x + 2)² + (y − 3)² = 16
x (x − 2)² + (y + 3)² = 4
x (x − 2)² − (y + 3)² = 16
> The standard form is (x − h)² + (y − k)² = r². With h = 2, k = −3 and r = 4: (x − 2)² + (y − (−3))² = 4², which is (x − 2)² + (y + 3)² = 16.

? A sector has radius 6 and a central angle of 60°. What is its area?
* 6π
x 12π
x 36π
x 2π
> A sector is a fraction of the whole circle: (60/360) × π × 6² = (1/6) × 36π = 6π. (2π is the arc length.)

? The point (3, −1) is reflected across the line y = x. Where does it land?
* (−1, 3)
x (−3, 1)
x (3, 1)
x (1, −3)
> Reflecting across y = x swaps the coordinates: (x, y) → (y, x), so (3, −1) → (−1, 3).

? What is the volume of a sphere with radius 3?
* 36π
x 12π
x 108π
x 27π
> V = (4/3)πr³ = (4/3) × π × 27 = 36π.

? Two chords cross inside a circle. One is split into segments 4 and 6, the other into 3 and x. What is x?
* 8
x 4.5
x 2
x 7
> When two chords intersect, the products of their segments are equal: 4 × 6 = 3 × x. So 24 = 3x and x = 8.
`,
  },
  {
    courseId: 'algebra-2',
    easy: `
? What is i²?
* −1
x 1
x i
x −i
> The imaginary unit is defined by i = √−1, so i² = −1.

? What is log₂ 8?
* 3
x 4
x 16
x 2
> log₂ 8 asks "2 to what power gives 8?" Since 2³ = 8, the answer is 3.

? Simplify √50.
* 5√2
x 25√2
x 2√5
x 10√5
> Find the largest perfect-square factor: 50 = 25 × 2. Then √50 = √25 × √2 = 5√2.

? What is 8^(1/3)?
* 2
x 8/3
x 4
x 24
> A power of 1/3 means a cube root: ∛8 = 2, because 2 × 2 × 2 = 8.

? What is the degree of the polynomial 4x³ − 2x⁵ + 7?
* 5
x 3
x 4
x 7
> The degree is the highest power of x, which is 5 (from −2x⁵). The order the terms are written in doesn't matter.
`,
    medium: `
? Solve 2ˣ = 32.
* x = 5
x x = 16
x x = 6
x x = 4
> Write 32 as a power of 2: 32 = 2⁵. Since the bases match, x = 5.

? What is the vertex of y = (x − 3)² + 2?
* (3, 2)
x (−3, 2)
x (3, −2)
x (2, 3)
> Vertex form y = a(x − h)² + k has its vertex at (h, k). Here h = 3 and k = 2. Watch the sign: (x − 3) means h = +3.

? Simplify (2 + 3i)(1 − i).
* 5 + i
x 2 − 3i
x −1 + i
x 5 − i
> Multiply out (FOIL): 2 − 2i + 3i − 3i². Since i² = −1, −3i² = +3. Combine: 2 + 3 + (−2i + 3i) = 5 + i.

? If f(x) = 2x + 3, what is f⁻¹(x)?
* (x − 3)/2
x (x + 3)/2
x 2x − 3
x 1/(2x + 3)
> Write y = 2x + 3, swap x and y to get x = 2y + 3, then solve for y: y = (x − 3)/2. The inverse undoes "double, then add 3" by "subtract 3, then halve".

? What is the discriminant of x² + 4x + 5 = 0, and what does it tell you?
* −4; two complex roots
x 4; two real roots
x 0; one real root
x −4; no roots at all
> b² − 4ac = 4² − 4(1)(5) = 16 − 20 = −4. A negative discriminant means no real roots, but there are two complex (conjugate) roots: x = −2 ± i.
`,
    hard: `
? Solve log₃(x) + log₃(x − 6) = 3.
* x = 9
x x = −3
x x = 9 or x = −3
x x = 27
> Combine the logs: log₃(x(x − 6)) = 3, so x² − 6x = 3³ = 27. Then x² − 6x − 27 = 0 factors to (x − 9)(x + 3) = 0. The log of a negative number is undefined, so x = −3 is rejected and only x = 9 works.

? What is the sum of the geometric series 3 + 6 + 12 + … + 192?
* 381
x 384
x 189
x 765
> First term a = 3 and ratio r = 2. Since 192 = 3 × 2⁶, there are 7 terms. Sₙ = a(rⁿ − 1)/(r − 1) = 3(2⁷ − 1)/1 = 3 × 127 = 381.

? What are the vertical asymptotes of f(x) = (x + 1)/(x² − 4)?
* x = 2 and x = −2
x x = −1
x x = 4 only
x y = 0
> Vertical asymptotes occur where the denominator is zero but the numerator isn't. x² − 4 = (x − 2)(x + 2) is zero at x = ±2. (y = 0 is the horizontal asymptote, and x = −1 is a zero of f.)

? $1,000 is invested at 6% interest compounded continuously. About how much is it worth after 10 years?
* $1,822
x $1,600
x $1,791
x $1,060
> Continuous compounding uses A = Pe^(rt) = 1000 × e^(0.06 × 10) = 1000 × e^0.6 ≈ 1000 × 1.8221 ≈ $1,822. ($1,791 is yearly compounding and $1,600 is simple interest.)

? What is the remainder when x³ − 2x² + 4 is divided by (x − 3)?
* 13
x 4
x 31
x −5
> Remainder theorem: dividing f(x) by (x − a) leaves remainder f(a). f(3) = 27 − 18 + 4 = 13.
`,
  },
  {
    courseId: 'trigonometry',
    easy: `
? In a right triangle, sin θ equals…
* opposite ÷ hypotenuse
x adjacent ÷ hypotenuse
x opposite ÷ adjacent
x hypotenuse ÷ opposite
> Remember SOH-CAH-TOA: Sine = Opposite ÷ Hypotenuse, Cosine = Adjacent ÷ Hypotenuse, Tangent = Opposite ÷ Adjacent.

? What is sin 30°?
* 1/2
x √3/2
x √2/2
x 1
> In a 30-60-90 triangle the side opposite 30° is half the hypotenuse, so sin 30° = 1/2. (√3/2 is sin 60°.)

? Convert 180° to radians.
* π
x 2π
x π/2
x 180π
> A full turn is 360° = 2π radians, so half a turn, 180°, is π radians.

? What is tan 45°?
* 1
x 0
x √3
x 1/2
> In a 45-45-90 triangle the opposite and adjacent sides are equal, so tan 45° = opposite ÷ adjacent = 1.

? What is cos 0°?
* 1
x 0
x −1
x 1/2
> On the unit circle, the angle 0° points to (1, 0). Cosine is the x-coordinate, so cos 0° = 1.
`,
    medium: `
? Convert 5π/6 radians to degrees.
* 150°
x 120°
x 135°
x 300°
> Multiply by 180°/π: (5π/6) × (180°/π) = 5 × 30° = 150°.

? A ramp rises at an angle of 30° and is 12 m long. How high does it rise?
* 6 m
x 6√3 m
x 12√3 m
x 4 m
> The ramp is the hypotenuse and the height is opposite the angle: height = 12 × sin 30° = 12 × ½ = 6 m.

? If sin θ = 3/5 and θ is acute, what is cos θ?
* 4/5
x 3/4
x 5/3
x 2/5
> Use sin²θ + cos²θ = 1: cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5 (positive, because θ is acute). It's a 3-4-5 triangle.

? What is the period of y = sin(2x)?
* π
x 2π
x 4π
x π/2
> For y = sin(bx), the period is 2π ÷ |b| = 2π ÷ 2 = π. The graph repeats twice as fast as sin x.

? In which quadrant is sine positive and cosine negative?
* Quadrant II
x Quadrant I
x Quadrant III
x Quadrant IV
> On the unit circle, sine is the y-coordinate and cosine is the x-coordinate. y > 0 and x < 0 happens in Quadrant II.
`,
    hard: `
? Solve 2 sin x − 1 = 0 for 0 ≤ x < 2π.
* x = π/6 or x = 5π/6
x x = π/6 only
x x = π/3 or x = 2π/3
x x = π/6 or x = 7π/6
> sin x = 1/2. The reference angle is π/6, and sine is positive in Quadrants I and II, so x = π/6 and x = π − π/6 = 5π/6.

? In triangle ABC, a = 8, A = 30° and B = 45°. What is b?
* 8√2
x 4√2
x 16
x 8√3
> Law of sines: a/sin A = b/sin B, so b = a sin B / sin A = 8 × (√2/2) ÷ (1/2) = 8√2.

? A triangle has sides 5 and 7 with an included angle of 60°. How long is the third side?
* √39
x √109
x 12
x 6
> Law of cosines: c² = a² + b² − 2ab cos C = 25 + 49 − 2(5)(7)(½) = 74 − 35 = 39, so c = √39 ≈ 6.24.

? What is the exact value of cos 75°?
* (√6 − √2)/4
x (√6 + √2)/4
x √3/4
x (√3 − 1)/2
> Use the sum formula with 75° = 45° + 30°: cos 45° cos 30° − sin 45° sin 30° = (√2/2)(√3/2) − (√2/2)(½) = (√6 − √2)/4 ≈ 0.259. ((√6 + √2)/4 is cos 15°.)

? sin²x + cos²x − tan x · cot x simplifies to…
* 0
x 1
x 2
x tan²x
> The Pythagorean identity gives sin²x + cos²x = 1, and cot x = 1/tan x, so tan x · cot x = 1. The expression is 1 − 1 = 0.
`,
  },
  {
    courseId: 'precalculus',
    easy: `
? If f(x) = x² and g(x) = x + 1, what is f(g(2))?
* 9
x 5
x 4
x 6
> Work from the inside out: g(2) = 2 + 1 = 3, then f(3) = 3² = 9. (g(f(2)) would be 5.)

? What is the domain of f(x) = √(x − 3)?
* x ≥ 3
x x > 3
x x ≥ 0
x All real numbers
> The number under a square root can't be negative, so x − 3 ≥ 0, which means x ≥ 3. x = 3 is allowed because √0 = 0.

? The graph of y = (x − 2)² is the graph of y = x² shifted…
* right 2
x left 2
x up 2
x down 2
> Replacing x with (x − 2) shifts a graph 2 units to the right. It feels backwards: the vertex moves to where x − 2 = 0, which is x = 2.

? Is f(x) = x³ even, odd or neither?
* Odd
x Even
x Neither
x Both
> f(−x) = (−x)³ = −x³ = −f(x), which is the definition of an odd function. Its graph is symmetric about the origin.

? What is the 10th term of the arithmetic sequence 3, 7, 11, …?
* 39
x 43
x 40
x 35
> The common difference is 4. aₙ = a₁ + (n − 1)d, so a₁₀ = 3 + 9 × 4 = 39.
`,
    medium: `
? What is the horizontal asymptote of f(x) = (3x² + 1)/(x² − 5)?
* y = 3
x y = 0
x y = 1/5
x There is none
> The top and bottom have the same degree (2), so the horizontal asymptote is the ratio of the leading coefficients: y = 3/1 = 3.

? What is the inverse of f(x) = eˣ?
* ln x
x 1/eˣ
x e^(−x)
x log₁₀ x
> The natural logarithm undoes the exponential: ln(eˣ) = x and e^(ln x) = x. Note that 1/eˣ = e^(−x) is a reciprocal, not an inverse.

? Solve x² − x − 6 < 0.
* −2 < x < 3
x x < −2 or x > 3
x −3 < x < 2
x x < 3
> Factor: (x − 3)(x + 2) < 0, so the roots are −2 and 3. The parabola opens upward, so it is below zero between its roots: −2 < x < 3.

? What is the sum of the infinite geometric series 8 + 4 + 2 + 1 + …?
* 16
x 15
x 32
x It has no sum
> The ratio is r = ½, and since |r| < 1 the series converges to S = a/(1 − r) = 8/(1 − ½) = 16.

? Convert the polar point (2, π/3) to rectangular coordinates.
* (1, √3)
x (√3, 1)
x (2, 2√3)
x (−1, √3)
> x = r cos θ = 2 cos(π/3) = 2 × ½ = 1 and y = r sin θ = 2 sin(π/3) = 2 × (√3/2) = √3.
`,
    hard: `
? What is the limit of (x² − 9)/(x − 3) as x approaches 3?
* 6
x 0
x 3
x It does not exist
> Plugging in gives 0/0, so simplify first: (x − 3)(x + 3)/(x − 3) = x + 3 for x ≠ 3. As x approaches 3, this approaches 6.

? What is the magnitude of the vector ⟨−5, 12⟩?
* 13
x 7
x 17
x 169
> |v| = √((−5)² + 12²) = √(25 + 144) = √169 = 13.

? Write 2 + 2i in polar (trigonometric) form.
* 2√2(cos 45° + i sin 45°)
x 2(cos 45° + i sin 45°)
x 4(cos 45° + i sin 45°)
x 2√2(cos 135° + i sin 135°)
> The modulus is r = √(2² + 2²) = √8 = 2√2. The point (2, 2) is in Quadrant I with equal parts, so θ = 45°.

? What is the determinant of the matrix [[3, 2], [1, 4]]?
* 10
x 14
x 5
x 12
> For a 2 × 2 matrix [[a, b], [c, d]], det = ad − bc = 3 × 4 − 2 × 1 = 12 − 2 = 10.

? Where are the foci of the ellipse x²/25 + y²/9 = 1?
* (±4, 0)
x (±5, 0)
x (0, ±4)
x (±3, 0)
> a² = 25 is under x², so the major axis is horizontal. c² = a² − b² = 25 − 9 = 16, so c = 4 and the foci are at (±4, 0). ((±5, 0) are the vertices.)
`,
  },
  {
    courseId: 'statistics',
    easy: `
? Which measure of spread uses only the largest and smallest values?
* Range
x Standard deviation
x Interquartile range
x Variance
> Range = maximum − minimum. That's why a single outlier can change it a lot.

? A survey asks every 10th person who enters a store. What kind of sampling is this?
* Systematic sampling
x Simple random sampling
x Stratified sampling
x Convenience sampling
> Choosing every kth member from a list or line is systematic sampling.

? Events A and B are independent, with P(A) = 0.5 and P(B) = 0.4. What is P(A and B)?
* 0.2
x 0.9
x 0.1
x 0.45
> For independent events, multiply: P(A and B) = 0.5 × 0.4 = 0.2.

? In a normal distribution, about what percent of the data lies within one standard deviation of the mean?
* 68%
x 95%
x 99.7%
x 50%
> The 68–95–99.7 rule: about 68% within 1 standard deviation, 95% within 2 and 99.7% within 3.

? A correlation coefficient of r = −0.9 indicates…
* A strong negative linear relationship
x A weak negative relationship
x A strong positive relationship
x No relationship
> r ranges from −1 to 1. A value close to −1 means a strong linear relationship where one variable goes down as the other goes up.
`,
    medium: `
? A test has mean 70 and standard deviation 8. What is the z-score of a score of 86?
* 2
x 1
x 16
x −2
> z = (value − mean) ÷ standard deviation = (86 − 70) ÷ 8 = 2. The score is 2 standard deviations above the mean.

? In how many ways can 5 students line up in a row?
* 120
x 25
x 60
x 5
> 5 choices for the first spot, 4 for the next, and so on: 5! = 5 × 4 × 3 × 2 × 1 = 120.

? In how many ways can a committee of 3 be chosen from 8 people?
* 56
x 336
x 24
x 512
> Order doesn't matter in a committee, so use combinations: C(8, 3) = (8 × 7 × 6) ÷ (3 × 2 × 1) = 336 ÷ 6 = 56.

? P(A) = 0.6, P(B) = 0.5 and P(A and B) = 0.3. What is P(A or B)?
* 0.8
x 1.1
x 0.3
x 0.9
> Addition rule: P(A or B) = P(A) + P(B) − P(A and B) = 0.6 + 0.5 − 0.3 = 0.8. Subtract the overlap so it isn't counted twice.

? A study finds that ice cream sales and drownings rise together. What is the best conclusion?
* Correlation does not prove causation
x Ice cream causes drowning
x Drowning causes ice cream sales
x The data must be wrong
> A hidden third variable, hot weather, increases both swimming and ice cream sales. A correlation alone can't show that one thing causes another.
`,
    hard: `
? A fair coin is flipped 4 times. What is the probability of exactly 2 heads?
* 3/8
x 1/2
x 1/4
x 1/16
> Binomial probability: C(4, 2) × (½)² × (½)² = 6 × 1/16 = 6/16 = 3/8.

? A game pays $10 with probability 0.2 and nothing otherwise. It costs $3 to play. What is the expected profit per game?
* −$1
x $2
x $7
x −$3
> Expected winnings = 10 × 0.2 + 0 × 0.8 = $2. Subtract the $3 cost: 2 − 3 = −$1. On average you lose $1 per game.

? 2% of people have a disease. A test detects 90% of cases but also gives a positive result for 5% of healthy people. About what is P(disease | positive)?
* About 27%
x About 90%
x About 95%
x About 2%
> Bayes' theorem. P(positive) = 0.02 × 0.90 + 0.98 × 0.05 = 0.018 + 0.049 = 0.067. P(disease | positive) = 0.018 ÷ 0.067 ≈ 0.27. Most positives come from the much larger healthy group.

? A sample of 100 has mean 50 and standard deviation 10. What is the approximate 95% confidence interval for the population mean?
* 48.04 to 51.96
x 40 to 60
x 30 to 70
x 49 to 51
> Standard error = s ÷ √n = 10 ÷ √100 = 1. The margin of error is 1.96 × 1 = 1.96, so the interval is 50 ± 1.96, from 48.04 to 51.96.

? A test gives a p-value of 0.03 with a significance level of 0.05. What should you conclude?
* Reject the null hypothesis
x The null hypothesis is proven true
x The alternative hypothesis has a 97% chance of being true
x The result is not significant
> Since 0.03 < 0.05, the result is statistically significant and you reject H₀. A p-value is not the probability that either hypothesis is true.
`,
  },
];
