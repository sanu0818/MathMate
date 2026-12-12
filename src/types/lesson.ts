// A full lesson written by Gemini for one lesson of the course library.
// Shared by the API route (server) and the app (client); contains no secrets.

export type LessonContent = {
  overview: string;
  sections: { heading: string; content: string }[];
  worked_examples: {
    problem: string;
    steps: { explanation: string; work: string }[];
    answer: string;
  }[];
  practice: {
    question: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    hint: string;
    answer: string;
    solution: string;
  }[];
  common_mistakes: string[];
  real_world: string;
  vocabulary: { term: string; definition: string }[];
};
