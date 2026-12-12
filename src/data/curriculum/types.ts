// Types for the built-in course library. Pure TypeScript (no React Native imports),
// so the server can read it too.

export type Level = 'elementary' | 'middle' | 'high' | 'college';

/** A course as written in the content files. `outline` uses a tiny text format:
 *   # Unit title
 *   ## Lesson title | One-sentence summary
 *   - Key point
 *   = Formula
 */
export type CourseSource = {
  id: string;
  title: string;
  level: Level;
  /** An Ionicons icon name */
  icon: string;
  color: string;
  description: string;
  outline: string;
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  formulas: string[];
  courseId: string;
  unitIndex: number;
  unitTitle: string;
  lessonIndex: number;
};

export type Unit = { title: string; lessons: Lesson[] };

export type Course = Omit<CourseSource, 'outline'> & {
  units: Unit[];
  lessonCount: number;
};
