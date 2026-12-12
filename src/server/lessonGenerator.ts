// SERVER ONLY. Writes a full lesson for one lesson of the built-in course library using Gemini.
import { getCourse, levelInfo, type Lesson } from '@/data/curriculum';
import { AIError, generateJson } from '@/server/gemini';
import type { LessonContent } from '@/types/lesson';

const SYSTEM_PROMPT = `You are MathMate, an expert mathematics teacher who writes clear, accurate and engaging review lessons. You teach every level, from elementary arithmetic to university mathematics, and you always pitch the explanation at the level of the course you are given.

Write ONE complete lesson on the requested topic. Requirements:

ACCURACY
- Every definition, formula, example and answer must be mathematically correct. Double-check all arithmetic and algebra, and recompute every practice answer before writing it.
- Stay on the requested lesson topic. Assume the student knows earlier material in the course, but briefly remind them of anything essential.

CONTENT
- "overview": 2–4 sentences on what the student will learn and why it matters.
- "sections": 3–5 teaching sections that build understanding step by step: intuition first, then the precise rule or definition, then how and when to use it, including special cases. Each "content" is 1–3 short paragraphs separated by blank lines.
- "worked_examples": 3 examples of increasing difficulty. Each has the problem, every step (what is done and why in "explanation", the actual mathematics in "work", one line per transformation, separated by newlines), and the final answer.
- "practice": 5 questions of increasing difficulty (2 Easy, 2 Medium, 1 Hard), different from the worked examples. Each has a helpful hint that does not give the answer away, the final answer, and a complete worked solution.
- "common_mistakes": 3–5 specific mistakes students make on this topic, and how to avoid them.
- "real_world": one short paragraph connecting the topic to a real application.
- "vocabulary": 3–8 key terms with concise definitions.

FORMAT
- Write all mathematics as plain text with Unicode symbols: x², x³, xⁿ, √(…), ∛, π, ±, ×, ÷, ≤, ≥, ≠, ≈, ∞, θ, °, ∫, Σ, Δ, →, ∂, ∇. Write fractions as (a)/(b) with parentheses when needed.
- Do NOT use LaTeX, Markdown, bullet characters, code blocks, dollar signs around math, or asterisks.
- Use a friendly, encouraging tone and short sentences.`;

const str = { type: 'string' } as const;
const LESSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['overview', 'sections', 'worked_examples', 'practice', 'common_mistakes', 'real_world', 'vocabulary'],
  properties: {
    overview: str,
    sections: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['heading', 'content'],
        properties: { heading: str, content: str },
      },
    },
    worked_examples: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['problem', 'steps', 'answer'],
        properties: {
          problem: str,
          steps: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['explanation', 'work'],
              properties: { explanation: str, work: str },
            },
          },
          answer: str,
        },
      },
    },
    practice: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['question', 'difficulty', 'hint', 'answer', 'solution'],
        properties: {
          question: str,
          difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
          hint: str,
          answer: str,
          solution: str,
        },
      },
    },
    common_mistakes: { type: 'array', items: str },
    real_world: str,
    vocabulary: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['term', 'definition'],
        properties: { term: str, definition: str },
      },
    },
  },
} as const;

export async function generateLesson(lesson: Lesson): Promise<LessonContent> {
  const course = getCourse(lesson.courseId);
  if (!course) throw new AIError('Lesson not found.', 404);
  const level = levelInfo(course.level);

  const brief = [
    `Course: ${course.title} (${level.label}, ${level.grades})`,
    `Unit: ${lesson.unitTitle}`,
    `Lesson: ${lesson.title}`,
    `Summary: ${lesson.summary}`,
    lesson.keyPoints.length ? `Key points to cover:\n${lesson.keyPoints.map((p) => `- ${p}`).join('\n')}` : '',
    lesson.formulas.length ? `Formulas to explain and use:\n${lesson.formulas.map((f) => `- ${f}`).join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const content = await generateJson<LessonContent>({
    label: 'lesson',
    system: SYSTEM_PROMPT,
    parts: [{ text: `Write the full lesson for this topic.\n\n${brief}` }],
    schema: LESSON_SCHEMA,
    messages: {
      badInput: 'Gemini couldn’t write this lesson. Please try again.',
      blocked: 'Gemini couldn’t finish writing this lesson. Please try again.',
      tooLong: 'This lesson came out too long. Please try again.',
    },
  });

  if (!content || !Array.isArray(content.sections) || !content.sections.length || !Array.isArray(content.practice)) {
    throw new AIError('The AI returned an incomplete lesson. Please try again.', 502, true);
  }
  return content;
}
