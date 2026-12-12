// The built-in course library: parses each course's outline into units and lessons.
// Pure TypeScript so it can be used by both the app and the server (relative imports only).
import { collegeCourses } from './college';
import { elementaryCourses } from './elementary';
import { highCourses } from './high';
import { middleCourses } from './middle';
import type { Course, CourseSource, Lesson, Level, Unit } from './types';

export type { Course, Lesson, Level, Unit } from './types';

export const LEVELS: { id: Level; label: string; grades: string; color: string }[] = [
  { id: 'elementary', label: 'Elementary', grades: 'Grades 1–5', color: '#10B981' },
  { id: 'middle', label: 'Middle School', grades: 'Grades 6–8', color: '#0EA5E9' },
  { id: 'high', label: 'High School', grades: 'Grades 9–12', color: '#4F46E5' },
  { id: 'college', label: 'College', grades: 'University', color: '#DC2626' },
];

export function levelInfo(level: Level) {
  return LEVELS.find((l) => l.id === level)!;
}

function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function parseCourse(source: CourseSource): Course {
  const units: Unit[] = [];
  let unit: Unit | null = null;
  let lesson: Lesson | null = null;

  for (const raw of source.outline.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('## ')) {
      if (!unit) throw new Error(`${source.id}: lesson before any unit: ${line}`);
      const [title, ...rest] = line.slice(3).split(' | ');
      lesson = {
        id: `${source.id}--${slug(unit.title)}--${slug(title)}`,
        title: title.trim(),
        summary: rest.join(' | ').trim(),
        keyPoints: [],
        formulas: [],
        courseId: source.id,
        unitIndex: units.length - 1,
        unitTitle: unit.title,
        lessonIndex: unit.lessons.length,
      };
      unit.lessons.push(lesson);
    } else if (line.startsWith('# ')) {
      unit = { title: line.slice(2).trim(), lessons: [] };
      units.push(unit);
      lesson = null;
    } else if (line.startsWith('- ')) {
      if (!lesson) throw new Error(`${source.id}: key point outside a lesson: ${line}`);
      lesson.keyPoints.push(line.slice(2).trim());
    } else if (line.startsWith('= ')) {
      if (!lesson) throw new Error(`${source.id}: formula outside a lesson: ${line}`);
      lesson.formulas.push(line.slice(2).trim());
    } else {
      throw new Error(`${source.id}: unrecognised line: ${line}`);
    }
  }

  const { outline: _outline, ...meta } = source;
  return { ...meta, units, lessonCount: units.reduce((n, u) => n + u.lessons.length, 0) };
}

export const COURSES: Course[] = [...elementaryCourses, ...middleCourses, ...highCourses, ...collegeCourses].map(parseCourse);

const lessonsById = new Map<string, Lesson>();
const courseLessons = new Map<string, Lesson[]>();
for (const course of COURSES) {
  const list = course.units.flatMap((u) => u.lessons);
  courseLessons.set(course.id, list);
  for (const lesson of list) {
    if (lessonsById.has(lesson.id)) throw new Error(`Duplicate lesson id: ${lesson.id}`);
    lessonsById.set(lesson.id, lesson);
  }
}

export const TOTAL_LESSONS = lessonsById.size;

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id);
}

export function getLesson(id: string) {
  return lessonsById.get(id);
}

/** All lessons of a course, in order. */
export function getCourseLessons(courseId: string) {
  return courseLessons.get(courseId) ?? [];
}

/** The lessons before and after this one within its course. */
export function getNeighbours(lesson: Lesson) {
  const list = getCourseLessons(lesson.courseId);
  const i = list.findIndex((l) => l.id === lesson.id);
  return { previous: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
}

/** Searches lesson titles, summaries, key points, formulas, unit and course names. */
export function searchLessons(query: string, limit = 40) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const results: { lesson: Lesson; course: Course; score: number }[] = [];
  for (const course of COURSES) {
    for (const lesson of getCourseLessons(course.id)) {
      const title = lesson.title.toLowerCase();
      const body = [lesson.summary, ...lesson.keyPoints, ...lesson.formulas, lesson.unitTitle, course.title]
        .join(' ')
        .toLowerCase();
      if (!words.every((w) => title.includes(w) || body.includes(w))) continue;
      const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0);
      results.push({ lesson, course, score });
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
