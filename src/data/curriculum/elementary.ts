import type { CourseSource } from './types';

export const elementaryCourses: CourseSource[] = [
  {
    id: 'arithmetic',
    title: 'Arithmetic Foundations',
    level: 'elementary',
    icon: 'add-circle-outline',
    color: '#10B981',
    description: 'Place value, the four operations, order of operations, factors and multiples.',
    outline: `
# Numbers and place value
## Counting and place value | Each digit's value depends on its position in the number.
- Places from the right: ones, tens, hundreds, thousands, ten thousands, and so on.
- Each place is worth 10 times the place to its right.
- Expanded form writes a number as a sum of place values: 4,507 = 4000 + 500 + 7.
## Comparing and ordering numbers | Compare digits from the largest place value down.
- A whole number with more digits is larger.
- Otherwise compare the first place where the digits differ.
- Use < (less than), > (greater than) and = (equal to).
## Rounding and estimating | Replace a number with a nearby, simpler value.
- Look at the digit just to the right of the rounding place.
- 5 or more: round up. 4 or less: round down.
- 3,468 rounded to the nearest hundred is 3,500.
- Estimate before calculating to check that answers are reasonable.

# Addition and subtraction
## Adding multi-digit numbers | Line up place values and carry when a column reaches 10 or more.
- Add from the ones place, moving left.
- Regroup 10 ones as 1 ten, 10 tens as 1 hundred, and so on.
- Order and grouping don't change a sum (commutative and associative properties).
= a + b = b + a
## Subtracting with regrouping | Borrow from the next place when the top digit is smaller.
- Subtract from the ones place, moving left.
- Borrowing turns 1 ten into 10 ones.
- Check by adding: difference + number subtracted = starting number.
## Addition and subtraction word problems | Decide whether quantities are being combined or compared.
- "Total", "altogether" and "in all" usually mean add.
- "How many more", "difference" and "left over" usually mean subtract.
- Write a number sentence, solve it, then answer in words with units.

# Multiplication
## What multiplication means | Multiplication is repeated addition of equal groups.
- 4 × 3 means 4 groups of 3, or 3 + 3 + 3 + 3.
- Arrays and area models show multiplication as rows × columns.
- Anything times 0 is 0; anything times 1 stays the same.
## Multiplication facts and properties | Use properties to multiply quickly and mentally.
- Commutative: a × b = b × a.
- Distributive: break a factor apart, multiply each part, then add.
- Associative: regroup factors to make easier products.
= a × (b + c) = a × b + a × c
= 7 × 12 = 7 × 10 + 7 × 2 = 84
## Multi-digit multiplication | Multiply by each digit, then add the partial products.
- Multiply by the ones digit, then by the tens digit (shifted one place left).
- Add the partial products for the final answer.
- Estimate first: 48 × 21 ≈ 50 × 20 = 1,000.

# Division
## What division means | Division shares a total into equal groups.
- 12 ÷ 3 asks "how many in each of 3 groups?" or "how many groups of 3?"
- Division undoes multiplication: 3 × 4 = 12, so 12 ÷ 3 = 4.
- Dividing by 0 is undefined.
## Long division | Divide, multiply, subtract, bring down, and repeat.
- Start with the largest place value of the dividend.
- Each remainder must be smaller than the divisor.
- Check: quotient × divisor + remainder = dividend.
= dividend = divisor × quotient + remainder
## Remainders and divisibility rules | Interpret what's left over and test divisibility quickly.
- In word problems, a remainder may mean rounding up (buses needed) or ignoring the extra.
- Divisible by 2: even last digit. By 5: ends in 0 or 5. By 10: ends in 0.
- Divisible by 3 (or 9): the digit sum is divisible by 3 (or 9).

# Order of operations and number properties
## Order of operations | Evaluate expressions in an agreed order: PEMDAS / BODMAS.
- Parentheses (brackets) first, then exponents (powers).
- Then multiplication and division, working left to right.
- Then addition and subtraction, working left to right.
= 8 + 2 × (5 − 1)² = 8 + 2 × 16 = 40
## Factors, multiples and primes | Factors divide a number exactly; multiples come from its times table.
- A prime number has exactly two factors: 1 and itself (2, 3, 5, 7, 11, …).
- GCF: the greatest factor two numbers share. LCM: the smallest multiple they share.
- Every whole number above 1 has a unique prime factorization: 60 = 2² × 3 × 5.
`,
  },
  {
    id: 'fractions-decimals',
    title: 'Fractions, Decimals & Percents',
    level: 'elementary',
    icon: 'pie-chart-outline',
    color: '#8B5CF6',
    description: 'Understand parts of a whole, compute with fractions and decimals, and work with percents.',
    outline: `
# Understanding fractions
## What a fraction means | A fraction names equal parts of a whole.
- Numerator (top): how many parts. Denominator (bottom): how many equal parts make the whole.
- A fraction is also a division: 3/4 = 3 ÷ 4.
- Improper fractions have numerator ≥ denominator; mixed numbers look like 1 ¾.
## Equivalent fractions and simplifying | Multiply or divide the top and bottom by the same number.
- 2/3 = 4/6 = 8/12.
- Simplest form: divide numerator and denominator by their GCF.
- a/b = c/d exactly when a × d = b × c.
= (a × k)/(b × k) = a/b
## Comparing and ordering fractions | Use a common denominator, or compare with benchmarks.
- Same denominator: the larger numerator is larger.
- Same numerator: the smaller denominator is larger.
- Benchmarks 0, ½ and 1 help with quick estimates.

# Operations with fractions
## Adding and subtracting fractions | Use a common denominator, then add or subtract the numerators.
- Find the least common denominator (LCD).
- Rewrite each fraction, combine the numerators, keep the denominator.
- Simplify, and change improper fractions to mixed numbers if asked.
= a/b + c/d = (ad + bc)/(bd)
## Multiplying fractions | Multiply the numerators and multiply the denominators.
- Cancel common factors first to keep numbers small.
- Convert mixed numbers to improper fractions before multiplying.
- "Of" means multiply: ½ of 10 = ½ × 10 = 5.
= (a/b) × (c/d) = (ac)/(bd)
## Dividing fractions | Multiply by the reciprocal of the divisor.
- Keep, change, flip: a/b ÷ c/d = a/b × d/c.
- Dividing by a number less than 1 gives a bigger result.
= (a/b) ÷ (c/d) = (ad)/(bc)

# Decimals
## Decimal place value | Places to the right of the point are tenths, hundredths, thousandths.
- 0.375 = 3 tenths + 7 hundredths + 5 thousandths.
- Fractions over 10, 100, 1000 convert directly: 0.07 = 7/100.
- Compare decimals by lining up the decimal points.
## Operations with decimals | Line up the points to add or subtract; count decimal places to multiply.
- Add and subtract: align decimal points and fill gaps with zeros.
- Multiply as whole numbers, then place the point using the total number of decimal places.
- Divide: shift the point in both numbers until the divisor is a whole number.
## Converting fractions and decimals | Divide to turn a fraction into a decimal; use place value to go back.
- 3/8 = 3 ÷ 8 = 0.375.
- Some fractions repeat: 1/3 = 0.333… and 2/11 = 0.1818…
- 0.45 = 45/100 = 9/20.

# Percents
## Understanding percent | Percent means "out of one hundred".
- 35% = 35/100 = 0.35.
- Decimal to percent: multiply by 100. Percent to decimal: divide by 100.
- 100% is the whole; more than 100% is more than the whole.
## Finding a percent of a number | Multiply the number by the percent written as a decimal.
- 20% of 80 = 0.20 × 80 = 16.
- What percent? part ÷ whole × 100.
- Find the whole: part ÷ percent (as a decimal).
= part = percent × whole
## Percent increase and decrease | Compare the change with the original amount.
- A 25% discount means you pay 75% of the price.
- Successive changes multiply: +10% then −10% leaves 0.99 of the original.
= percent change = (new − original)/original × 100%
`,
  },
  {
    id: 'measurement-basics',
    title: 'Measurement & Basic Geometry',
    level: 'elementary',
    icon: 'resize-outline',
    color: '#F59E0B',
    description: 'Units, time, money, shapes, perimeter, area and volume.',
    outline: `
# Measurement
## Units of length, mass and capacity | Choose sensible units and convert between them.
- Metric: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm; 1 kg = 1000 g; 1 L = 1000 mL.
- Customary: 1 ft = 12 in, 1 yd = 3 ft, 1 mi = 5280 ft; 1 lb = 16 oz; 1 gal = 4 qt.
- To a smaller unit: multiply. To a larger unit: divide.
## Time | Read clocks and calculate elapsed time.
- 1 day = 24 hours, 1 hour = 60 minutes, 1 minute = 60 seconds.
- Count up to the next hour, then add the remaining minutes.
- 24-hour time: 15:30 is 3:30 p.m.
## Money | Add, subtract and compare amounts of money.
- Line up decimal points when adding dollars and cents.
- Make change by counting up from the price to the amount paid.
- Unit price = total cost ÷ number of units; the lower unit price is the better deal.

# Lines, angles and shapes
## Lines and angles | Classify lines and angles.
- Parallel lines never meet; perpendicular lines meet at a right angle.
- Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°.
- Measure angles in degrees with a protractor.
## Two-dimensional shapes | Name polygons by their sides and properties.
- Triangle (3 sides), quadrilateral (4), pentagon (5), hexagon (6), octagon (8).
- Quadrilaterals include squares, rectangles, rhombuses, parallelograms and trapezoids.
- A regular polygon has all sides equal and all angles equal.
## Three-dimensional shapes | Solids have faces, edges and vertices.
- Cubes, rectangular prisms, cylinders, cones, spheres and pyramids.
- A cube has 6 faces, 12 edges and 8 vertices.
- A net is a flat pattern that folds into a solid.

# Perimeter, area and volume
## Perimeter | Perimeter is the total distance around a shape.
- Add the lengths of all the sides.
- Rectangle: P = 2(l + w). Square: P = 4s.
= P = 2l + 2w
## Area of rectangles and triangles | Area counts the square units that cover a shape.
- Rectangle: A = l × w. Square: A = s².
- Triangle: A = ½ × base × height, where height is perpendicular to the base.
- Area uses square units: cm², m², ft².
= A = ½bh
## Volume of rectangular prisms | Volume counts the cubic units that fill a solid.
- V = length × width × height.
- Volume uses cubic units: cm³, m³.
- 1 litre = 1000 cm³.
= V = lwh
`,
  },
];
