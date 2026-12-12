// POST /api/solve — runs on the server (Expo Router API route), never in the app.
// Body: { image: <base64 JPEG/PNG/WebP>, mimeType: 'image/jpeg' | 'image/png' | 'image/webp' }
import { AIError } from '@/server/gemini';
import { solveMathImage } from '@/server/mathSolver';
import type { SolveRequest } from '@/types/solution';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BASE64_LENGTH = 12_000_000; // ≈ 9 MB image

export async function POST(request: Request) {
  let body: Partial<SolveRequest>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const image = typeof body.image === 'string' ? body.image.replace(/^data:[^,]+,/, '') : '';
  const mimeType = typeof body.mimeType === 'string' ? body.mimeType : 'image/jpeg';

  if (!image) return Response.json({ error: 'No image was sent.' }, { status: 400 });
  if (!ALLOWED_TYPES.includes(mimeType)) {
    return Response.json({ error: 'Please use a JPG, PNG or WebP image.' }, { status: 415 });
  }
  if (image.length > MAX_BASE64_LENGTH) {
    return Response.json({ error: 'That image is too large. Please crop it or use a smaller photo.' }, { status: 413 });
  }

  try {
    const solution = await solveMathImage(image, mimeType);
    return Response.json(solution);
  } catch (e) {
    if (e instanceof AIError) return Response.json({ error: e.message }, { status: e.status });
    console.error('[solve] unexpected error:', e);
    return Response.json({ error: 'Something went wrong while solving. Please try again.' }, { status: 500 });
  }
}
