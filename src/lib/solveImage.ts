// App side: shrink the photo, send it to our own API route (/api/solve), return the AI's solution.
// No API keys here — the Gemini key only exists on the server.
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import type { MathSolution } from '@/types/solution';

const MAX_SIDE = 1600; // plenty for reading text; keeps uploads small and fast

export async function solveImage(photo: { uri: string; width: number; height: number }): Promise<MathSolution> {
  // 1. Resize (if large) and compress to JPEG, returning base64
  const context = ImageManipulator.manipulate(photo.uri);
  if (photo.width > MAX_SIDE || photo.height > MAX_SIDE) {
    context.resize(photo.width >= photo.height ? { width: MAX_SIDE } : { height: MAX_SIDE });
  }
  const rendered = await context.renderAsync();
  const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
  if (!saved.base64) throw new Error('Could not read the photo. Please try another one.');

  // 2. Send to the server. In development, relative URLs go to the Expo dev server.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 200_000);
  let res: Response;
  try {
    res = await fetch('/api/solve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: saved.base64, mimeType: 'image/jpeg' }),
      signal: controller.signal,
    });
  } catch {
    throw new Error(
      controller.signal.aborted
        ? 'Solving took too long. Please try again.'
        : 'Couldn’t reach the MathMate server. Make sure it’s running and your phone is on the same Wi-Fi.'
    );
  } finally {
    clearTimeout(timer);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error((data && typeof data.error === 'string' && data.error) || 'Something went wrong while solving.');
  }
  return data as MathSolution;
}
