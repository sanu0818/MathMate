// The built-in quiz bank: every course has an Easy, Medium and Hard quiz.
// Pure TypeScript with relative imports, like the curriculum.
import { COURSES, getCourse, type Level } from '../curriculum';
import { collegeQuizzes } from './college';
import { elementaryQuizzes } from './elementary';
import { highQuizzes } from './high';
import { middleQuizzes } from './middle';
import type { Difficulty, Question, Quiz, QuizSource } from './types';

export type { Difficulty, Question, Quiz } from './types';

export const DIFFICULTIES: { id: Difficulty; label: string; name: string; color: string; soft: string; bright: string }[] = [
  { id: 'easy', label: 'Easy', name: 'Warm-up', color: '#059669', soft: '#D1FAE5', bright: '#34D399' },
  { id: 'medium', label: 'Medium', name: 'Practice', color: '#D97706', soft: '#FEF3C7', bright: '#FBBF24' },
  { id: 'hard', label: 'Hard', name: 'Challenge', color: '#DC2626', soft: '#FEE2E2', bright: '#F87171' },
];

export function difficultyInfo(d: Difficulty) {
  return DIFFICULTIES.find((x) => x.id === d)!;
}

function parseQuiz(courseId: string, difficulty: Difficulty, text: string): Quiz {
  const id = `${courseId}--${difficulty}`;
  const questions: Question[] = [];
  let q: Question | null = null;

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const tag = line.slice(0, 2);
    const body = line.slice(2).trim();
    if (tag === '? ') {
      q = { id: `${id}--${questions.length + 1}`, prompt: body, answer: '', wrong: [], explanation: '', quizId: id, courseId, difficulty };
      questions.push(q);
    } else if (!q) {
      throw new Error(`${id}: line before any question: ${line}`);
    } else if (tag === '* ') {
      if (q.answer) throw new Error(`${q.id}: two correct answers`);
      q.answer = body;
    } else if (tag === 'x ') {
      q.wrong.push(body);
    } else if (tag === '> ') {
      q.explanation = q.explanation ? `${q.explanation} ${body}` : body;
    } else {
      throw new Error(`${id}: unrecognised line: ${line}`);
    }
  }

  for (const question of questions) {
    if (!question.answer || question.wrong.length < 2 || !question.explanation) {
      throw new Error(`${question.id}: needs a correct answer, wrong answers and an explanation`);
    }
    const options = [question.answer, ...question.wrong];
    if (new Set(options).size !== options.length) throw new Error(`${question.id}: duplicate options`);
  }
  return { id, courseId, difficulty, questions };
}

const SOURCES: QuizSource[] = [...elementaryQuizzes, ...middleQuizzes, ...highQuizzes, ...collegeQuizzes];

export const QUIZZES: Quiz[] = SOURCES.flatMap((source) => {
  if (!getCourse(source.courseId)) throw new Error(`Quiz for unknown course: ${source.courseId}`);
  return DIFFICULTIES.map((d) => parseQuiz(source.courseId, d.id, source[d.id]));
});

const quizzesById = new Map(QUIZZES.map((q) => [q.id, q]));
export const ALL_QUESTIONS: Question[] = QUIZZES.flatMap((q) => q.questions);
export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;

export function getQuiz(id: string) {
  return quizzesById.get(id);
}

export function getCourseQuizzes(courseId: string) {
  return QUIZZES.filter((q) => q.courseId === courseId);
}

/** Courses that have quizzes, in curriculum order. */
export const QUIZ_COURSES = COURSES.filter((c) => quizzesById.has(`${c.id}--easy`));

export function quizTitle(quiz: Quiz) {
  return `${getCourse(quiz.courseId)?.title ?? 'Quiz'} · ${difficultyInfo(quiz.difficulty).label}`;
}

// ---------- quiz sessions ----------

export type SessionQuestion = {
  question: Question;
  /** The answer options in the order they are shown */
  options: string[];
  correctIndex: number;
};

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffles each question's options (and, optionally, the question order). */
export function buildSession(questions: Question[], shuffleOrder = false): SessionQuestion[] {
  return (shuffleOrder ? shuffle(questions) : questions).map((question) => {
    const options = shuffle([question.answer, ...question.wrong]);
    return { question, options, correctIndex: options.indexOf(question.answer) };
  });
}

export type MixLevel = Level | 'all';
export type MixDifficulty = Difficulty | 'mixed';
export const MIX_SIZE = 10;

/** Random questions for quick practice, spread across as many courses as possible. */
export function pickMixedQuestions(level: MixLevel, difficulty: MixDifficulty, count = MIX_SIZE): Question[] {
  const pool = ALL_QUESTIONS.filter(
    (q) =>
      (level === 'all' || getCourse(q.courseId)?.level === level) &&
      (difficulty === 'mixed' || q.difficulty === difficulty)
  );
  // Deal from each course in turn so one course doesn't dominate.
  const byCourse = new Map<string, Question[]>();
  for (const q of shuffle(pool)) {
    byCourse.set(q.courseId, [...(byCourse.get(q.courseId) ?? []), q]);
  }
  const queues = shuffle([...byCourse.values()]);
  const picked: Question[] = [];
  while (picked.length < count && queues.some((q) => q.length)) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next && picked.length < count) picked.push(next);
    }
  }
  return shuffle(picked);
}

export function mixTitle(level: MixLevel, difficulty: MixDifficulty) {
  const levelLabel =
    level === 'all' ? 'All levels' : { elementary: 'Elementary', middle: 'Middle School', high: 'High School', college: 'College' }[level];
  const diffLabel = difficulty === 'mixed' ? 'Mixed difficulty' : difficultyInfo(difficulty).label;
  return `Quick practice · ${levelLabel} · ${diffLabel}`;
}
