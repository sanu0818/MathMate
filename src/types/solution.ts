// Shape of the AI's answer. Shared by the API route (server) and the app (client).
// Contains no secrets, so it is safe to import from both sides.

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Confidence = 'high' | 'medium' | 'low';

export type SolutionStep = {
  title: string;
  explanation: string;
  work: string;
};

export type SolvedProblem = {
  problem_statement: string;
  topic: string;
  difficulty: Difficulty;
  final_answer: string;
  answer_explanation: string;
  key_concepts: { name: string; description: string }[];
  steps: SolutionStep[];
  verification: string;
  common_mistakes: string[];
  confidence: Confidence;
  assumptions: string;
};

export type MathSolution = {
  status: 'solved' | 'not_math' | 'unreadable';
  message: string;
  problems: SolvedProblem[];
};

export type SolveRequest = { image: string; mimeType: string };
export type SolveErrorResponse = { error: string };
