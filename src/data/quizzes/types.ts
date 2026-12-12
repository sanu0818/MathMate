// Types for the built-in quiz bank. Pure TypeScript (no React Native imports).

export type Difficulty = 'easy' | 'medium' | 'hard';

/** A course's quizzes as written in the content files. Each quiz uses a tiny text format:
 *   ? Question
 *   * Correct answer
 *   x Wrong answer (three of them)
 *   > Explanation of the correct answer
 * The answer options are shuffled when a quiz starts, so their order here doesn't matter.
 */
export type QuizSource = {
  courseId: string;
  easy: string;
  medium: string;
  hard: string;
};

export type Question = {
  id: string;
  prompt: string;
  answer: string;
  wrong: string[];
  explanation: string;
  quizId: string;
  courseId: string;
  difficulty: Difficulty;
};

export type Quiz = {
  id: string;
  courseId: string;
  difficulty: Difficulty;
  questions: Question[];
};
