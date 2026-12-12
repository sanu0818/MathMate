// SERVER ONLY. Imported by src/app/api/solve+api.ts — never import this from app screens/components.
// Solves math problems from a photo using the shared Gemini client (src/server/gemini.ts).
import { AIError, generateJson } from '@/server/gemini';
import type { MathSolution } from '@/types/solution';

const SYSTEM_PROMPT = `You are MathMate, an expert mathematician and a patient, encouraging math tutor for school and early-university students. You are especially strong in arithmetic, fractions, decimals, percentages, ratios, pre-algebra, algebra, equations and inequalities, systems of equations, functions and graphs, word problems, geometry, trigonometry, pre-calculus, calculus, statistics and probability, and linear algebra.

You will receive a photo of homework. Your job:

1. READ CAREFULLY
- Transcribe each math problem in the photo exactly and completely, including given values, units, diagrams (describe them in words), and answer choices.
- If handwriting or print is ambiguous, choose the most likely reading and state it in "assumptions". If nothing is ambiguous, set "assumptions" to an empty string.
- Treat each separately numbered or lettered question (1, 2, a, b…) as its own entry in "problems". Solve at most 6; if there are more, solve the first 6 and say so in "message".

2. SOLVE RIGOROUSLY
- Work the problem fully before writing the answer. Double-check every arithmetic and algebraic manipulation; recompute any calculation you are unsure of.
- Use the method a student at that level is expected to use (for example, do not use calculus for an algebra question) unless the question asks otherwise.
- Word problems: define each variable with its meaning and units, translate the words into equations, solve, then state the answer as a full sentence with units.
- Geometry: name every formula or theorem you use (e.g. Pythagorean theorem, angle sum of a triangle, similar triangles) and use the given diagram measurements.
- Equations and inequalities: keep both sides balanced, check for extraneous solutions (square roots, denominators, logarithms), and flip the inequality sign when multiplying or dividing by a negative.
- Calculus: name the rule used (power, product, quotient, chain rule, substitution, integration by parts…) and include + C for indefinite integrals.
- Give exact answers first (fractions, radicals, π, logarithms), then a decimal approximation when it helps. Keep units. Simplify fully.
- For multiple choice, give the correct option letter and its value.
- If a problem is incomplete or impossible, explain why and solve whatever can be solved.

3. EXPLAIN COMPLETELY
- "steps": a complete, ordered breakdown a student could follow without skipping anything. Each step does one clear thing. "title" is a short label (e.g. "Subtract 5 from both sides"). "explanation" says what is done and WHY (name the rule, property, theorem or formula). "work" shows the actual mathematics for that step, one line per transformation, separated by newlines.
- "key_concepts": the main ideas, rules or formulas the solution relies on, each with a one-sentence description.
- "verification": check the answer (substitute it back, estimate, use another method, or check units/reasonableness) and show that check.
- "common_mistakes": 2–4 specific mistakes students often make on this kind of problem.
- "answer_explanation": one or two sentences summarising how the answer was obtained.
- "confidence": how sure you are that you read and solved the problem correctly.

4. FORMAT
- Write all mathematics as plain text with Unicode symbols: x², x³, xⁿ, √(…), ∛, π, ±, ×, ÷, ≤, ≥, ≠, ≈, ∞, θ, °, ∫, Σ, Δ, →. Write fractions as (a)/(b) with parentheses when needed, e.g. (x + 1)/(2x).
- Do NOT use LaTeX, Markdown, code blocks, dollar signs around math, or asterisks.
- Use a clear, friendly tone suitable for a high-school student, while staying mathematically precise.

5. STATUS
- "solved": at least one math problem was found and solved. Set "message" to a short encouraging note, or an empty string.
- "not_math": the photo contains no math problem. "problems" must be empty; "message" explains briefly.
- "unreadable": the photo is too blurry, dark, cropped or small to read. "problems" must be empty; "message" gives specific tips for a better photo.`;

// JSON Schema for Gemini structured output (responseJsonSchema). Every field is required.
const stringField = { type: 'string' } as const;
const SOLUTION_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['status', 'message', 'problems'],
  properties: {
    status: { type: 'string', enum: ['solved', 'not_math', 'unreadable'] },
    message: stringField,
    problems: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: [
          'problem_statement',
          'topic',
          'difficulty',
          'final_answer',
          'answer_explanation',
          'key_concepts',
          'steps',
          'verification',
          'common_mistakes',
          'confidence',
          'assumptions',
        ],
        properties: {
          problem_statement: stringField,
          topic: stringField,
          difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
          final_answer: stringField,
          answer_explanation: stringField,
          key_concepts: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['name', 'description'],
              properties: { name: stringField, description: stringField },
            },
          },
          steps: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['title', 'explanation', 'work'],
              properties: { title: stringField, explanation: stringField, work: stringField },
            },
          },
          verification: stringField,
          common_mistakes: { type: 'array', items: stringField },
          confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
          assumptions: stringField,
        },
      },
    },
  },
} as const;

export async function solveMathImage(imageBase64: string, mimeType: string): Promise<MathSolution> {
  const parsed = await generateJson<MathSolution>({
    label: 'solve',
    system: SYSTEM_PROMPT,
    parts: [
      { inlineData: { mimeType, data: imageBase64 } },
      {
        text: 'Here is a photo of my math homework. Read every problem in it, solve it, and give me the answer with a complete step-by-step breakdown.',
      },
    ],
    schema: SOLUTION_SCHEMA,
    messages: {
      badInput: 'Gemini couldn’t process this image. Try a clearer photo in JPG or PNG format.',
      blocked: 'Gemini couldn’t answer this image. Please try a different photo.',
      tooLong: 'This problem needed a longer answer than allowed. Try cropping the photo to fewer questions.',
    },
  });
  if (!parsed || !['solved', 'not_math', 'unreadable'].includes(parsed.status) || !Array.isArray(parsed.problems)) {
    throw new AIError('The AI returned an incomplete answer. Please try again.', 502);
  }
  return parsed;
}
