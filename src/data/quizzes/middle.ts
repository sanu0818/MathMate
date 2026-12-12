import type { QuizSource } from './types';

export const middleQuizzes: QuizSource[] = [
  {
    courseId: 'pre-algebra',
    easy: `
? What is −5 + 8?
* 3
x −3
x 13
x −13
> Start at −5 on the number line and move 8 steps to the right. You land on 3.

? What is (−4) × (−6)?
* 24
x −24
x −10
x 10
> A negative times a negative is positive, so (−4) × (−6) = +24.

? Solve for x: x + 9 = 15
* x = 6
x x = 24
x x = −6
x x = 9
> Undo the + 9 by subtracting 9 from both sides: x = 15 − 9 = 6. Check: 6 + 9 = 15.

? Evaluate 3a + 2 when a = 4.
* 14
x 36
x 9
x 12
> Replace a with 4: 3 × 4 + 2 = 12 + 2 = 14. Note that 3a means 3 times a, not 34.

? What is 2³?
* 8
x 6
x 9
x 5
> The exponent tells you how many times to multiply the base by itself: 2³ = 2 × 2 × 2 = 8, not 2 × 3.
`,
    medium: `
? Solve for x: 3x − 7 = 11
* x = 6
x x = 4/3
x x = 18
x x = 5
> Add 7 to both sides: 3x = 18. Divide both sides by 3: x = 6. Check: 3(6) − 7 = 11.

? Simplify 4x + 3 − x + 5.
* 3x + 8
x 5x + 8
x 3x + 2
x 11x
> Combine like terms: 4x − x = 3x and 3 + 5 = 8, so the expression is 3x + 8. Terms with x can't be combined with plain numbers.

? Expand 3(2x − 5).
* 6x − 15
x 6x − 5
x 5x − 15
x 6x + 15
> The distributive property multiplies every term inside: 3 × 2x = 6x and 3 × (−5) = −15.

? What is |−12| − |5|?
* 7
x 17
x −17
x −7
> Absolute value is the distance from zero, so |−12| = 12 and |5| = 5. Then 12 − 5 = 7.

? Which value is a solution of x − 4 > 2?
* x = 7
x x = 6
x x = 5
x x = 2
> Add 4 to both sides: x > 6. Of the choices, only 7 is greater than 6. (6 itself doesn't work, because 6 − 4 = 2 is not greater than 2.)
`,
    hard: `
? Solve for x: 5x + 3 = 2x − 9
* x = −4
x x = 4
x x = −2
x x = 12/7
> Subtract 2x from both sides: 3x + 3 = −9. Subtract 3: 3x = −12. Divide by 3: x = −4. Check: 5(−4) + 3 = −17 and 2(−4) − 9 = −17.

? Solve −2x ≥ 10.
* x ≤ −5
x x ≥ −5
x x ≤ 5
x x ≥ 5
> Divide both sides by −2. Dividing an inequality by a negative number flips the sign, so x ≤ −5. Check with x = −6: −2(−6) = 12 ≥ 10. ✓

? Write 0.00045 in scientific notation.
* 4.5 × 10⁻⁴
x 4.5 × 10⁴
x 45 × 10⁻⁵
x 4.5 × 10⁻³
> Move the decimal point 4 places to the right to get 4.5, a number between 1 and 10. Moving right for a small number gives a negative power: 4.5 × 10⁻⁴. (45 × 10⁻⁵ has the same value, but 45 is not between 1 and 10, so it isn't scientific notation.)

? Simplify 2(x + 4) − 3(x − 1).
* −x + 11
x −x + 5
x 5x + 11
x −x + 7
> Distribute both parts: 2x + 8 − 3x + 3. The −3 multiplies −1 to give +3. Combine: 2x − 3x = −x and 8 + 3 = 11.

? A phone plan costs $15 a month plus $0.10 per text. One month's bill was $23. How many texts were sent?
* 80
x 8
x 230
x 38
> Write an equation: 15 + 0.10t = 23. Subtract 15: 0.10t = 8. Divide by 0.10: t = 80 texts.
`,
  },
  {
    courseId: 'ratios-proportions',
    easy: `
? A class has 12 girls and 8 boys. What is the ratio of girls to boys in simplest form?
* 3 : 2
x 2 : 3
x 12 : 20
x 4 : 3
> The ratio is 12 : 8. Divide both parts by their greatest common factor, 4, to get 3 : 2. Order matters: girls come first.

? A car travels 150 km in 3 hours. What is its average speed?
* 50 km/h
x 45 km/h
x 450 km/h
x 53 km/h
> Speed = distance ÷ time = 150 ÷ 3 = 50 km per hour.

? Solve the proportion 2/5 = x/20.
* x = 8
x x = 10
x x = 4
x x = 50
> The denominator went from 5 to 20, which is × 4. Do the same to the numerator: x = 2 × 4 = 8.

? 6 apples cost $3. What is the cost of one apple?
* $0.50
x $2
x $0.30
x $1.50
> Unit price = total cost ÷ number of items = $3 ÷ 6 = $0.50 per apple.

? Which ratio is equivalent to 4 : 7?
* 12 : 21
x 8 : 21
x 7 : 4
x 6 : 9
> Multiply both parts of 4 : 7 by the same number. Using 3 gives 12 : 21.
`,
    medium: `
? Which is the best buy?
* 12 oz for $3.00
x 8 oz for $2.40
x 10 oz for $3.20
x 5 oz for $1.75
> Compare unit prices (price ÷ ounces): $0.25, $0.30, $0.32 and $0.35 per ounce. 12 oz for $3.00 costs the least per ounce.

? A recipe uses 3 cups of flour for 12 cookies. How much flour is needed for 30 cookies?
* 7.5 cups
x 10 cups
x 6 cups
x 9 cups
> Set up a proportion: 3/12 = x/30. Each cookie uses 3 ÷ 12 = 0.25 cups, so 30 cookies need 30 × 0.25 = 7.5 cups.

? On a map, 1 cm represents 25 km. Two towns are 4.2 cm apart on the map. How far apart are they really?
* 105 km
x 100 km
x 29.2 km
x 1,050 km
> Multiply the map distance by the scale: 4.2 × 25 = 105 km.

? What is 15% of 260?
* 39
x 26
x 15
x 52
> 10% of 260 is 26, and 5% is half of that, 13. So 15% is 26 + 13 = 39.

? A price rises from $40 to $50. What is the percent increase?
* 25%
x 20%
x 10%
x 50%
> Percent change = change ÷ original = (50 − 40) ÷ 40 = 10 ÷ 40 = 0.25 = 25%. Always divide by the original amount, not the new one.
`,
    hard: `
? $84 is shared between Ana and Ben in the ratio 3 : 4. How much does Ben get?
* $48
x $36
x $42
x $12
> There are 3 + 4 = 7 equal parts, each worth $84 ÷ 7 = $12. Ben gets 4 parts: 4 × $12 = $48 (and Ana gets $36).

? A jacket costs $80. It is marked up 25%, then the new price is discounted 20%. What is the final price?
* $80
x $84
x $76
x $85
> After the markup: $80 × 1.25 = $100. After the discount: $100 × 0.80 = $80. Percents apply to different amounts, so +25% and −20% don't simply combine to +5%.

? After a 20% discount, a game costs $36. What was the original price?
* $45
x $43.20
x $28.80
x $56
> After 20% off you pay 80% of the original, so 0.8 × original = $36. Original = 36 ÷ 0.8 = $45. Adding 20% of $36 back would give the wrong answer, $43.20.

? y varies directly with x, and y = 18 when x = 4. What is y when x = 10?
* 45
x 24
x 72
x 40
> Direct variation means y = kx. Find k: 18 = 4k, so k = 4.5. Then y = 4.5 × 10 = 45.

? $500 is invested at 4% simple interest per year. How much interest is earned in 3 years?
* $60
x $20
x $560
x $62.43
> Simple interest: I = P × r × t = 500 × 0.04 × 3 = $60. ($560 is the total balance, and $62.43 would be compound interest.)
`,
  },
  {
    courseId: 'geometry-foundations',
    easy: `
? Two angles are complementary. One is 35°. What is the other?
* 55°
x 145°
x 65°
x 45°
> Complementary angles add up to 90°: 90 − 35 = 55°. (Supplementary angles add up to 180°, which would give 145°.)

? What is the area of a circle with radius 3 cm? (Use π ≈ 3.14)
* 28.26 cm²
x 18.84 cm²
x 9.42 cm²
x 113.04 cm²
> A = πr² = 3.14 × 3² = 3.14 × 9 = 28.26 cm². (18.84 cm is the circumference, 2πr.)

? What is the sum of the interior angles of a quadrilateral?
* 360°
x 180°
x 540°
x 270°
> A diagonal splits any quadrilateral into two triangles, and each triangle's angles add to 180°: 2 × 180° = 360°.

? What is the area of a parallelogram with base 8 m and height 5 m?
* 40 m²
x 20 m²
x 26 m²
x 13 m²
> Area = base × height = 8 × 5 = 40 m². Use the perpendicular height, not the slanted side.

? A triangle with all three sides of different lengths is called…
* Scalene
x Isosceles
x Equilateral
x Right
> Scalene means no sides are equal. An isosceles triangle has at least two equal sides, and an equilateral triangle has all three equal.
`,
    medium: `
? What is the circumference of a circle with diameter 10 cm? (Use π ≈ 3.14)
* 31.4 cm
x 78.5 cm
x 15.7 cm
x 314 cm
> C = πd = 3.14 × 10 = 31.4 cm. (78.5 cm² would be the area.)

? What is the area of a trapezoid with parallel sides 6 cm and 10 cm and height 4 cm?
* 32 cm²
x 64 cm²
x 40 cm²
x 20 cm²
> A = ½ × (a + b) × h = ½ × (6 + 10) × 4 = ½ × 16 × 4 = 32 cm².

? A right triangle has legs 6 and 8. How long is the hypotenuse?
* 10
x 14
x 12
x 100
> Pythagorean theorem: c² = a² + b² = 36 + 64 = 100, so c = √100 = 10.

? Two parallel lines are cut by a transversal. One angle is 65°. What is the measure of a same-side interior angle?
* 115°
x 65°
x 25°
x 125°
> Same-side (consecutive) interior angles are supplementary, so they add to 180°: 180 − 65 = 115°.

? What is the volume of a cylinder with radius 2 cm and height 5 cm? (Leave π in the answer)
* 20π cm³
x 10π cm³
x 40π cm³
x 20 cm³
> V = πr²h = π × 2² × 5 = π × 4 × 5 = 20π cm³.
`,
    hard: `
? What is the sum of the interior angles of a hexagon?
* 720°
x 540°
x 900°
x 1,080°
> A polygon with n sides has interior angles adding to (n − 2) × 180°. For a hexagon: (6 − 2) × 180° = 720°.

? What is the surface area of a cube with edges of 4 cm?
* 96 cm²
x 64 cm²
x 48 cm²
x 16 cm²
> A cube has 6 square faces, each 4 × 4 = 16 cm². Total: 6 × 16 = 96 cm². (64 cm³ is the volume.)

? A 13 ft ladder leans against a wall with its foot 5 ft from the wall. How high up the wall does it reach?
* 12 ft
x 8 ft
x 18 ft
x 14 ft
> The ladder is the hypotenuse: 5² + h² = 13². So h² = 169 − 25 = 144 and h = 12 ft.

? What is the volume of a cone with radius 3 cm and height 4 cm? (Leave π in the answer)
* 12π cm³
x 36π cm³
x 4π cm³
x 12 cm³
> V = ⅓πr²h = ⅓ × π × 9 × 4 = 12π cm³. A cone holds one third as much as a cylinder of the same size (36π).

? A triangle is enlarged by a scale factor of 3. By what factor does its area increase?
* 9
x 3
x 6
x 27
> Lengths are multiplied by 3, and area uses two lengths, so area is multiplied by 3² = 9. (Volume would be multiplied by 3³ = 27.)
`,
  },
  {
    courseId: 'data-probability-basics',
    easy: `
? What is the mean of 4, 8, 6, 10, 2?
* 6
x 5
x 8
x 30
> Add the values and divide by how many there are: (4 + 8 + 6 + 10 + 2) ÷ 5 = 30 ÷ 5 = 6.

? What is the median of 3, 9, 1, 7, 5?
* 5
x 9
x 7
x 1
> Put the values in order first: 1, 3, 5, 7, 9. The median is the middle value, 5.

? What is the mode of 2, 4, 4, 5, 7, 7, 7?
* 7
x 4
x 5
x 2
> The mode is the value that appears most often. 7 appears three times, more than any other value.

? A fair die is rolled. What is the probability of rolling a 4?
* 1/6
x 1/4
x 4/6
x 1/2
> There is 1 favorable outcome (the 4) out of 6 equally likely outcomes, so P(4) = 1/6.

? What is the range of 12, 5, 20, 9?
* 15
x 8
x 11
x 20
> Range = largest value − smallest value = 20 − 5 = 15.
`,
    medium: `
? A bag has 3 red, 5 blue and 2 green marbles. What is P(blue)?
* 1/2
x 5/8
x 1/5
x 3/10
> There are 3 + 5 + 2 = 10 marbles and 5 are blue: P(blue) = 5/10 = 1/2.

? A coin is flipped twice. What is the probability of getting two heads?
* 1/4
x 1/2
x 1/3
x 3/4
> The four equally likely outcomes are HH, HT, TH and TT. Only HH works, so P = 1/4. (Or: ½ × ½ = ¼.)

? The mean of four test scores is 85. Three of them are 80, 90 and 82. What is the fourth score?
* 88
x 85
x 84
x 92
> If the mean of 4 scores is 85, their total is 4 × 85 = 340. The three known scores add to 252, so the fourth is 340 − 252 = 88.

? What is the median of 4, 8, 15, 16, 23, 42?
* 15.5
x 15
x 16
x 18
> There is an even number of values, so the median is the mean of the two middle values: (15 + 16) ÷ 2 = 15.5.

? A spinner landed on red 18 times in 60 spins. What is the experimental probability of red?
* 0.3
x 0.18
x 0.6
x 0.42
> Experimental probability = times it happened ÷ total trials = 18 ÷ 60 = 0.3.
`,
    hard: `
? How many different outfits can be made from 4 shirts, 3 pairs of pants and 2 pairs of shoes?
* 24
x 9
x 12
x 14
> By the counting principle, multiply the number of choices for each item: 4 × 3 × 2 = 24 outfits.

? Two dice are rolled. What is the probability that the sum is 7?
* 1/6
x 7/36
x 1/12
x 1/7
> There are 6 × 6 = 36 outcomes. Six of them add to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So P = 6/36 = 1/6.

? The data set 2, 3, 3, 4, 50 has an outlier. Which measure best describes its center?
* Median
x Mean
x Range
x Maximum
> The outlier 50 pulls the mean up to 12.4, which isn't typical of the data. The median, 3, isn't affected by extreme values.

? A card is drawn from a standard 52-card deck. What is P(red or king)?
* 7/13
x 15/26
x 1/2
x 9/13
> There are 26 red cards and 4 kings, but the 2 red kings were counted twice: 26 + 4 − 2 = 28. So P = 28/52 = 7/13.

? Two marbles are drawn without replacement from a bag with 3 red and 2 blue. What is P(both red)?
* 3/10
x 9/25
x 3/5
x 6/25
> First draw: P(red) = 3/5. Now 2 of the 4 marbles left are red: P(red) = 2/4. Multiply: 3/5 × 2/4 = 6/20 = 3/10. (9/25 would be the answer with replacement.)
`,
  },
];
