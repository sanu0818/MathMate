import type { CourseSource } from './types';

export const middleCourses: CourseSource[] = [
  {
    id: 'pre-algebra',
    title: 'Pre-Algebra',
    level: 'middle',
    icon: 'code-working-outline',
    color: '#0EA5E9',
    description: 'Integers, exponents, expressions, equations and inequalities — the bridge to algebra.',
    outline: `
# Integers and rational numbers
## Integers and absolute value | Integers are the whole numbers, their negatives and zero.
- Absolute value |x| is the distance from 0: |−7| = 7.
- On a number line, values increase to the right.
- Opposites such as 5 and −5 add to 0.
## Adding and subtracting integers | Use the signs and the absolute values.
- Same signs: add the absolute values and keep the sign.
- Different signs: subtract the absolute values and keep the sign of the larger one.
- Subtracting means adding the opposite.
= a − b = a + (−b)
## Multiplying and dividing integers | The sign of the answer depends on the number of negatives.
- Same signs give a positive result; different signs give a negative result.
- An even number of negative factors gives a positive product.
- (−3)(−4) = 12 and (−12) ÷ 3 = −4.
## Rational numbers | Rational numbers can be written as a fraction of two integers.
- Every terminating or repeating decimal is rational.
- Irrational numbers such as √2 and π have non-repeating, non-terminating decimals.
- Fraction rules work the same way with negative numbers.

# Exponents and roots
## Exponent rules | An exponent shows repeated multiplication.
- 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.
- Any nonzero number to the power 0 equals 1.
- (−3)² = 9, but −3² = −9 because the exponent applies before the negative sign.
= aᵐ × aⁿ = aᵐ⁺ⁿ
= (aᵐ)ⁿ = aᵐⁿ
= a⁻ⁿ = 1/aⁿ
## Square roots and cube roots | A root undoes a power.
- √49 = 7 because 7² = 49; ∛27 = 3 because 3³ = 27.
- Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.
- Estimate: √50 lies between 7 and 8, close to 7.
## Scientific notation | Write very large or very small numbers as a × 10ⁿ.
- 1 ≤ a < 10 and n is an integer.
- 4,500,000 = 4.5 × 10⁶; 0.00032 = 3.2 × 10⁻⁴.
- To multiply, multiply the a-values and add the exponents.

# Algebraic expressions
## Variables and expressions | A variable is a letter that stands for a number.
- 3x + 5 means "3 times x, plus 5".
- Evaluate by substituting: if x = 2, then 3x + 5 = 11.
- "5 less than n" is n − 5; "twice the sum of a and b" is 2(a + b).
## Combining like terms | Add or subtract terms with exactly the same variable part.
- 4x + 7x = 11x.
- 3a² and 3a are not like terms.
- Constants are like terms with each other.
## The distributive property and factoring | Multiply across brackets, or pull out a common factor.
- 3(x + 4) = 3x + 12.
- −2(x − 5) = −2x + 10: distribute the negative sign too.
- Factoring reverses distributing: 6x + 9 = 3(2x + 3).
= a(b + c) = ab + ac

# Equations and inequalities
## One- and two-step equations | Undo operations in reverse order to isolate the variable.
- x + 7 = 12 → x = 5.
- 3x − 4 = 11 → 3x = 15 → x = 5.
- Always check by substituting the answer back.
## Multi-step equations | Simplify each side, then gather variables on one side.
- Distribute and combine like terms first.
- Move variable terms to one side and constants to the other.
- A false statement (3 = 5) means no solution; a true one (0 = 0) means infinitely many.
## Solving inequalities | Solve like an equation, but flip the sign when multiplying or dividing by a negative.
- −2x > 6 → x < −3.
- Graph with an open circle for < or > and a closed circle for ≤ or ≥.
- The solution is a range of values.
`,
  },
  {
    id: 'ratios-proportions',
    title: 'Ratios, Rates & Proportions',
    level: 'middle',
    icon: 'git-compare-outline',
    color: '#14B8A6',
    description: 'Ratios, unit rates, proportional reasoning, scale and real-world percent problems.',
    outline: `
# Ratios
## Understanding ratios | A ratio compares two or more quantities.
- Written 3 : 2, "3 to 2", or 3/2.
- Equivalent ratios come from multiplying or dividing every part by the same number.
- 3 boys : 2 girls means boys make up 3/5 of the group (part-to-whole).
## Sharing in a ratio | Split a total using the total number of parts.
- Add the parts of the ratio.
- Divide the total by that sum to find one part.
- $40 shared in the ratio 3 : 5 → one part = $5 → $15 and $25.

# Rates
## Unit rates | A unit rate compares a quantity to one unit of another.
- 150 km in 3 hours → 50 km per hour.
- $6 for 4 items → $1.50 per item.
- Compare unit rates to find the better deal.
## Speed, distance and time | Speed is distance travelled per unit of time.
- Keep units consistent (km with hours, m with seconds).
- Convert minutes to hours by dividing by 60.
- Average speed = total distance ÷ total time.
= distance = speed × time
= speed = distance ÷ time

# Proportional relationships
## Solving proportions | A proportion states that two ratios are equal.
- Cross-multiply to solve: a/b = c/d gives ad = bc.
- Use proportions for recipes, maps and unit conversions.
= a/b = c/d  ⇔  ad = bc
## Direct and inverse proportion | Some quantities change together in fixed ways.
- Direct: y = kx. Doubling x doubles y; the graph is a line through the origin.
- Inverse: y = k/x. Doubling x halves y.
- k is the constant of proportionality.
## Scale drawings and maps | A scale links drawing size to real size.
- 1 : 50,000 means 1 cm on the map is 50,000 cm (500 m) in real life.
- Areas scale by the square of the scale factor; volumes by the cube.

# Percent applications
## Discounts, tax and tips | Apply percents to everyday prices.
- Sale price = original × (1 − discount rate).
- Price with tax = price × (1 + tax rate).
- Tip = bill × tip rate.
## Simple and compound interest | Interest is money paid for borrowing or earned for saving.
- Simple interest grows by the same amount every period.
- Compound interest also earns interest on previous interest.
- n is the number of compounding periods per year.
= I = Prt
= A = P(1 + r/n)ⁿᵗ
`,
  },
  {
    id: 'geometry-foundations',
    title: 'Geometry Foundations',
    level: 'middle',
    icon: 'triangle-outline',
    color: '#F97316',
    description: 'Angle facts, triangles, the Pythagorean theorem, circles, area, volume and transformations.',
    outline: `
# Angles
## Angle relationships | Use angle facts to find missing angles.
- Angles on a straight line add to 180°; angles around a point add to 360°.
- Vertically opposite angles are equal.
- Complementary angles add to 90°; supplementary angles add to 180°.
## Parallel lines and transversals | A line crossing parallel lines creates equal angle pairs.
- Corresponding angles are equal.
- Alternate interior angles are equal.
- Co-interior (same-side interior) angles add to 180°.
## Angles in polygons | The number of sides determines the angle sum.
- Triangle angles add to 180°; quadrilateral angles add to 360°.
- Each exterior angle of a regular n-sided polygon is 360°/n.
= interior angle sum = (n − 2) × 180°

# Triangles
## Classifying triangles | Name triangles by their sides and their angles.
- Equilateral (3 equal sides), isosceles (2 equal sides), scalene (none equal).
- Acute, right or obtuse, depending on the largest angle.
- Triangle inequality: any two sides together are longer than the third.
## The Pythagorean theorem | In a right triangle, a² + b² = c².
- c is the hypotenuse: the longest side, opposite the right angle.
- Common triples: 3-4-5, 5-12-13, 8-15-17.
- If a² + b² = c² for a triangle's sides, the triangle is right-angled.
= a² + b² = c²

# Circles
## Circumference | The circumference is the distance around a circle.
- The diameter is twice the radius: d = 2r.
- π ≈ 3.14159 is the ratio of circumference to diameter.
= C = 2πr = πd
## Area of a circle | Area depends on the square of the radius.
- Doubling the radius makes the area four times as large.
- A sector with angle θ has area (θ/360°) × πr².
= A = πr²

# Area, surface area and volume
## Area of polygons | Use the right formula, or split the shape into simpler pieces.
- Parallelogram: A = bh. Trapezoid: A = ½(a + b)h.
- Composite shapes: add or subtract the areas of simple parts.
= A(trapezoid) = ½(a + b)h
## Volume of solids | Volume measures the space inside a solid.
- Prisms and cylinders: V = (area of base) × height.
- Cones and pyramids hold ⅓ of the matching prism or cylinder.
= V(cylinder) = πr²h
= V(cone) = ⅓πr²h
= V(sphere) = (4/3)πr³
## Surface area | Add up the areas of every face.
- Rectangular prism: SA = 2(lw + lh + wh).
- Cylinder: SA = 2πr² + 2πrh.
- Drawing a net helps you see every face.

# Transformations
## Translations, reflections and rotations | Rigid motions move a shape without changing its size or shape.
- Translation: slide every point by the same vector (a, b).
- Reflect over the x-axis: (x, y) → (x, −y). Over the y-axis: (x, y) → (−x, y).
- Rotate 90° counterclockwise about the origin: (x, y) → (−y, x).
## Dilations and similarity | A dilation enlarges or shrinks a figure by a scale factor.
- Scale factor k > 1 enlarges; 0 < k < 1 shrinks.
- Similar figures have equal angles and proportional sides.
- Centred at the origin: (x, y) → (kx, ky).
`,
  },
  {
    id: 'data-probability-basics',
    title: 'Data & Probability Basics',
    level: 'middle',
    icon: 'stats-chart-outline',
    color: '#EC4899',
    description: 'Averages, spread, graphs and the basics of chance.',
    outline: `
# Describing data
## Mean, median, mode and range | Summarise a data set with a single number.
- Mean: the sum divided by the count. Median: the middle value when ordered. Mode: the most frequent value.
- Range = maximum − minimum, a simple measure of spread.
- Outliers pull the mean but barely move the median.
= mean = (sum of values)/(number of values)
## Displaying data | Choose a graph that suits the data.
- Bar charts for categories; histograms for grouped numerical data.
- Line graphs show change over time.
- Box plots show the minimum, Q1, median, Q3 and maximum.
## Quartiles and interquartile range | Measure the spread of the middle half of the data.
- Q1 is the median of the lower half; Q3 is the median of the upper half.
- An outlier lies below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.
= IQR = Q3 − Q1

# Probability
## Basic probability | Probability measures how likely an event is, from 0 to 1.
- 0 means impossible, 1 means certain, ½ means equally likely.
- The complement rule: P(not A) = 1 − P(A).
= P(A) = (favourable outcomes)/(total possible outcomes)
## Compound events | Combine two or more events.
- List outcomes with a table or a tree diagram.
- Rolling two dice gives 36 equally likely outcomes.
- For independent events, multiply: P(A and B) = P(A) × P(B).
## Experimental probability | Estimate probability from repeated trials.
- Experimental probability = number of times the event happened ÷ number of trials.
- More trials bring results closer to the theoretical probability.
- Expected count = probability × number of trials.
`,
  },
];
