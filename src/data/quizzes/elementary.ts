import type { QuizSource } from './types';

export const elementaryQuizzes: QuizSource[] = [
  {
    courseId: 'arithmetic',
    easy: `
? What is 8 + 7?
* 15
x 14
x 16
x 13
> Make a ten: 8 + 2 = 10, and the 5 that is left over gives 10 + 5 = 15.

? What is 52 − 19?
* 33
x 43
x 37
x 31
> Subtract 20 to get 32, then add 1 back because you took away one too many: 33. Check: 33 + 19 = 52.

? What is 6 × 7?
* 42
x 36
x 48
x 49
> 6 × 7 means 6 groups of 7. Counting by 7s: 7, 14, 21, 28, 35, 42.

? What is 36 ÷ 4?
* 9
x 8
x 7
x 6
> Division asks "4 times what is 36?" Since 4 × 9 = 36, the answer is 9.

? In the number 4,582, what is the value of the digit 5?
* 500
x 5
x 50
x 5,000
> The 5 is in the hundreds place, so it is worth 5 × 100 = 500.
`,
    medium: `
? What is 234 + 589?
* 823
x 813
x 723
x 833
> Ones: 4 + 9 = 13 (write 3, carry 1). Tens: 3 + 8 + 1 = 12 (write 2, carry 1). Hundreds: 2 + 5 + 1 = 8. Total: 823.

? What is 503 − 278?
* 225
x 235
x 325
x 275
> Borrow across the zero: 503 − 278 = 225. Check by adding back: 225 + 278 = 503.

? What is 24 × 6?
* 144
x 124
x 134
x 154
> Split 24 into 20 + 4: 20 × 6 = 120 and 4 × 6 = 24, so 120 + 24 = 144.

? Using the order of operations, what is 3 + 4 × 5?
* 23
x 35
x 27
x 60
> Multiply before you add: 4 × 5 = 20, then 3 + 20 = 23. Working left to right instead gives the wrong answer, 35.

? What is 47 ÷ 5?
* 9 remainder 2
x 9 remainder 1
x 8 remainder 7
x 9 remainder 3
> 5 × 9 = 45 is the biggest multiple of 5 that fits in 47, and 47 − 45 = 2 is left over, so the answer is 9 R 2.
`,
    hard: `
? Round 6,748 to the nearest hundred.
* 6,700
x 6,800
x 6,750
x 7,000
> Look at the digit to the right of the hundreds place. The tens digit is 4, which is less than 5, so round down to 6,700.

? What is 2 × (15 − 3) ÷ 4 + 1?
* 7
x 6
x 10
x 4
> Parentheses first: 15 − 3 = 12. Then multiply and divide from left to right: 2 × 12 = 24 and 24 ÷ 4 = 6. Finally, 6 + 1 = 7.

? A school orders 18 boxes of pencils with 24 pencils in each box. How many pencils is that?
* 432
x 412
x 342
x 422
> 18 × 24 = 18 × 20 + 18 × 4 = 360 + 72 = 432 pencils.

? 125 students go on a trip. Each bus holds 30 students. How many buses are needed?
* 5
x 4
x 6
x 3
> 125 ÷ 30 = 4 remainder 5. Four buses carry 120 students, and the 5 students left over still need a bus, so 5 buses are needed.

? Which of these numbers is prime?
* 29
x 27
x 21
x 33
> A prime number has exactly two factors, 1 and itself. 29 is prime, but 27 = 3 × 9, 21 = 3 × 7 and 33 = 3 × 11.
`,
  },
  {
    courseId: 'fractions-decimals',
    easy: `
? Which fraction is equal to 1/2?
* 3/6
x 2/3
x 3/5
x 1/3
> Multiply the top and bottom of 1/2 by 3 to get 3/6. Multiplying both by the same number keeps the value the same.

? What is 2/7 + 3/7?
* 5/7
x 5/14
x 6/7
x 1/7
> The denominators are the same, so add the numerators and keep the denominator: 2 + 3 = 5, giving 5/7. Don't add the denominators.

? How is 0.7 written as a fraction?
* 7/10
x 7/100
x 1/7
x 70/10
> The 7 is in the tenths place, so 0.7 means 7 tenths: 7/10.

? What is 50% of 80?
* 40
x 50
x 30
x 160
> 50% means 50 out of 100, which is one half. Half of 80 is 40.

? Which decimal is the largest?
* 0.6
x 0.59
x 0.506
x 0.06
> Compare place by place after writing each with three decimal places: 0.600, 0.590, 0.506 and 0.060. The tenths digit 6 is the biggest, so 0.6 is largest.
`,
    medium: `
? What is 1/3 + 1/4?
* 7/12
x 2/7
x 1/7
x 2/12
> Use a common denominator of 12: 1/3 = 4/12 and 1/4 = 3/12. Then 4/12 + 3/12 = 7/12.

? What is 3/4 × 2/5?
* 3/10
x 5/9
x 6/9
x 15/8
> Multiply the numerators and the denominators: (3 × 2)/(4 × 5) = 6/20, which simplifies to 3/10.

? Write 2 3/5 as an improper fraction.
* 13/5
x 11/5
x 6/5
x 23/5
> Each whole is 5/5, so 2 wholes are 10/5. Add the 3/5: 10/5 + 3/5 = 13/5.

? What is 3.45 + 2.7?
* 6.15
x 5.52
x 6.52
x 3.72
> Line up the decimal points and fill in a zero: 3.45 + 2.70 = 6.15.

? What is 3/5 written as a percent?
* 60%
x 35%
x 30%
x 53%
> Change to hundredths: 3/5 = 60/100 = 60%.
`,
    hard: `
? What is 2/3 ÷ 4/9?
* 3/2
x 8/27
x 2/3
x 6/9
> To divide by a fraction, multiply by its reciprocal: 2/3 × 9/4 = 18/12, which simplifies to 3/2.

? What is 0.4 × 0.3?
* 0.12
x 1.2
x 0.012
x 0.7
> Multiply as whole numbers: 4 × 3 = 12. The two factors have one decimal place each, so the answer has two: 0.12.

? A $40 shirt is on sale for 25% off. What is the sale price?
* $30
x $10
x $35
x $15
> 25% of $40 is $10 (one quarter of 40). Take it off the price: $40 − $10 = $30.

? What is 3 1/2 − 1 3/4?
* 1 3/4
x 2 1/4
x 1 1/4
x 2 3/4
> Change both to quarters: 3 1/2 = 14/4 and 1 3/4 = 7/4. Then 14/4 − 7/4 = 7/4 = 1 3/4.

? Which list is in order from smallest to largest?
* 0.3, 1/3, 35%
x 1/3, 0.3, 35%
x 35%, 0.3, 1/3
x 0.3, 35%, 1/3
> Write each as a decimal: 0.3 = 0.300, 1/3 ≈ 0.333 and 35% = 0.350. So the order is 0.3, 1/3, 35%.
`,
  },
  {
    courseId: 'measurement-basics',
    easy: `
? How many centimeters are in 1 meter?
* 100
x 10
x 1,000
x 12
> "Centi" means one hundredth, so 1 centimeter is 1/100 of a meter and 1 m = 100 cm.

? What is the perimeter of a rectangle 5 cm long and 3 cm wide?
* 16 cm
x 15 cm
x 8 cm
x 30 cm
> Perimeter is the distance all the way around: 5 + 3 + 5 + 3 = 16 cm.

? What is the area of a rectangle 6 m long and 4 m wide?
* 24 m²
x 20 m²
x 10 m²
x 24 m
> Area = length × width = 6 × 4 = 24 square meters. Area is measured in square units, so 24 m is not correct.

? How many sides does a hexagon have?
* 6
x 5
x 7
x 8
> "Hex" means six. A pentagon has 5 sides and an octagon has 8.

? How many minutes are in 2 hours?
* 120
x 100
x 60
x 200
> Each hour has 60 minutes, so 2 hours = 2 × 60 = 120 minutes.
`,
    medium: `
? How many grams are in 3.5 kilograms?
* 3,500 g
x 350 g
x 35 g
x 35,000 g
> "Kilo" means 1,000, so 1 kg = 1,000 g. Then 3.5 × 1,000 = 3,500 g.

? A square has a perimeter of 36 cm. How long is each side?
* 9 cm
x 6 cm
x 12 cm
x 18 cm
> A square has 4 equal sides, so each side is 36 ÷ 4 = 9 cm.

? What is the area of a triangle with base 10 cm and height 6 cm?
* 30 cm²
x 60 cm²
x 16 cm²
x 32 cm²
> A triangle is half of a rectangle: Area = ½ × base × height = ½ × 10 × 6 = 30 cm².

? An angle that measures 120° is called…
* Obtuse
x Acute
x Right
x Straight
> Acute angles are less than 90°, a right angle is exactly 90°, and a straight angle is 180°. Angles between 90° and 180°, like 120°, are obtuse.

? A movie starts at 2:45 pm and lasts 1 hour 50 minutes. When does it end?
* 4:35 pm
x 4:25 pm
x 3:35 pm
x 4:45 pm
> Add the hour first: 2:45 + 1 hour = 3:45. Then add 50 minutes: 15 minutes gets to 4:00, and 35 more gets to 4:35 pm.
`,
    hard: `
? What is the volume of a box 5 cm long, 4 cm wide and 3 cm tall?
* 60 cm³
x 12 cm³
x 47 cm³
x 60 cm²
> Volume = length × width × height = 5 × 4 × 3 = 60 cubic centimeters. Volume is measured in cubic units.

? An L-shaped room is made of a 6 m × 4 m rectangle joined to a 3 m × 2 m rectangle. What is its total area?
* 30 m²
x 24 m²
x 15 m²
x 36 m²
> Find each part and add them: 6 × 4 = 24 m² and 3 × 2 = 6 m², so the total is 24 + 6 = 30 m².

? Two angles of a triangle are 50° and 60°. What is the third angle?
* 70°
x 80°
x 90°
x 110°
> The three angles of any triangle add up to 180°: 180 − 50 − 60 = 70°.

? A fence goes around a rectangular garden 12 m by 8 m, with a post every 2 m. How many posts are needed?
* 20
x 40
x 24
x 18
> The perimeter is 2 × (12 + 8) = 40 m. Around a closed loop the last gap ends at the first post, so the number of posts equals the number of gaps: 40 ÷ 2 = 20.

? How many milliliters are in 2.25 liters?
* 2,250 mL
x 225 mL
x 22,500 mL
x 2,025 mL
> 1 L = 1,000 mL, so 2.25 L = 2.25 × 1,000 = 2,250 mL.
`,
  },
];
