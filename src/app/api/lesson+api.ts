// POST /api/lesson — runs on the server (Expo Router API route), never in the app.
// Body: { lessonId: string }. Only lessons from the built-in library can be generated,
// so this endpoint can't be used to send arbitrary prompts to Gemini.
import { getLesson } from '@/data/curriculum';
import { AIError } from '@/server/gemini';
import { generateLesson } from '@/server/lessonGenerator';

export async function POST(request: Request) {
  let body: { lessonId?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const lessonId = typeof body.lessonId === 'string' ? body.lessonId : '';
  const lesson = lessonId ? getLesson(lessonId) : undefined;
  if (!lesson) return Response.json({ error: 'Lesson not found.' }, { status: 404 });

  try {
    return Response.json(await generateLesson(lesson));
  } catch (e) {
    if (e instanceof AIError) return Response.json({ error: e.message }, { status: e.status });
    console.error('[lesson] unexpected error:', e);
    return Response.json({ error: 'Something went wrong while writing the lesson. Please try again.' }, { status: 500 });
  }
}
