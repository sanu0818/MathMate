// SERVER ONLY. Shared Google Gemini client used by the API routes.
// Reads GEMINI_API_KEY from process.env (loaded from .env by the Expo CLI); the key never reaches the app.

/** Main model, plus backups tried in order when a model is overloaded or out of free quota. */
export const DEFAULT_MODEL = 'gemini-3.6-flash';
const DEFAULT_FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview'];

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const ATTEMPT_TIMEOUT_MS = 100_000; // per model
const TOTAL_BUDGET_MS = 170_000; // stop trying backups after this (the app waits up to 200 s)

/** An error whose message is safe to show to the user. */
export class AIError extends Error {
  constructor(
    message: string,
    public status = 500,
    /** True when trying a backup model might succeed. */
    public retryable = false
  ) {
    super(message);
  }
}

export type GeminiPart = { text: string } | { inlineData: { mimeType: string; data: string } };

type Messages = {
  /** Gemini rejected the input (HTTP 400), e.g. an unreadable image */
  badInput: string;
  /** Gemini blocked the request or stopped for safety reasons */
  blocked: string;
  /** The answer hit the output-length limit */
  tooLong: string;
};

type Request = {
  /** Short label for server logs, e.g. "solve" */
  label: string;
  system: string;
  parts: GeminiPart[];
  schema: object;
  messages: Messages;
  maxOutputTokens?: number;
};

type GeminiResponse = {
  error?: { code?: number; status?: string; message?: string };
  promptFeedback?: { blockReason?: string };
  candidates?: {
    finishReason?: string;
    content?: { parts?: { text?: string; thought?: boolean }[] };
  }[];
  modelVersion?: string;
};

/** Sends a request to Gemini and returns the parsed JSON answer, trying backup models if needed. */
export async function generateJson<T>(request: Request): Promise<T> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new AIError('The server is missing its Gemini API key. Add GEMINI_API_KEY to the .env file and restart.', 500);
  }

  const primary = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const fallbacks = process.env.GEMINI_FALLBACK_MODELS
    ? process.env.GEMINI_FALLBACK_MODELS.split(',').map((m) => m.trim()).filter(Boolean)
    : DEFAULT_FALLBACK_MODELS;
  const models = [...new Set([primary, ...fallbacks])];

  const started = Date.now();
  let lastError: AIError | null = null;

  for (const model of models) {
    if (lastError && Date.now() - started > TOTAL_BUDGET_MS - ATTEMPT_TIMEOUT_MS / 2) break;
    try {
      return await callModel<T>(model, apiKey, request);
    } catch (e) {
      const err = e instanceof AIError ? e : new AIError('Something went wrong. Please try again.');
      console.error(`[${request.label}] ${model} failed: ${err.message}`);
      lastError = err;
      if (!err.retryable) break; // e.g. bad key or bad input: a backup model won't help
    }
  }
  throw lastError ?? new AIError('Something went wrong. Please try again.');
}

async function callModel<T>(model: string, apiKey: string, request: Request): Promise<T> {
  const { label, messages } = request;
  const body = {
    systemInstruction: { parts: [{ text: request.system }] },
    contents: [{ role: 'user', parts: request.parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseJsonSchema: request.schema,
      maxOutputTokens: request.maxOutputTokens ?? 32768,
    },
  };

  let res: Response;
  try {
    res = await fetch(`${GEMINI_URL}/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      // Key goes in a header (not the URL) so it never shows up in request logs.
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
    });
  } catch (e) {
    const timedOut = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError');
    throw new AIError(
      timedOut ? 'The AI took too long to respond. Please try again.' : 'Could not reach Google Gemini. Check the server’s internet connection.',
      504,
      true
    );
  }

  const data = (await res.json().catch(() => ({}))) as GeminiResponse;

  if (!res.ok) {
    const status = data.error?.status ?? '';
    const detail = data.error?.message ?? '';
    // Details go to the server log only; the user gets a safe, friendly message.
    console.error(`[${label}] Gemini ${model} error ${res.status} ${status}: ${detail}`);

    if (res.status === 400 && /api key/i.test(detail)) {
      throw new AIError('The server’s Gemini API key was rejected. Check GEMINI_API_KEY in .env.', 502);
    }
    if (res.status === 401 || res.status === 403) {
      throw new AIError('The server’s Gemini API key isn’t allowed to use this model. Check GEMINI_API_KEY in .env.', 502);
    }
    if (res.status === 400) throw new AIError(messages.badInput, 422);
    if (res.status === 404) throw new AIError(`The AI model "${model}" isn’t available.`, 502, true);
    if (res.status === 429) {
      throw new AIError('The free Gemini limit has been reached for now. Please wait a minute and try again.', 503, true);
    }
    if (res.status >= 500) throw new AIError('Gemini is very busy right now. Please try again in a moment.', 503, true);
    throw new AIError('The AI service had a problem. Please try again.', 502, true);
  }

  if (data.promptFeedback?.blockReason) throw new AIError(messages.blocked, 422);

  const candidate = data.candidates?.[0];
  const finish = candidate?.finishReason;
  const text = (candidate?.content?.parts ?? [])
    .filter((p) => !p.thought && typeof p.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();

  if (finish === 'MAX_TOKENS') throw new AIError(messages.tooLong, 502);
  if (finish && finish !== 'STOP') {
    console.error(`[${label}] Gemini ${model} stopped early: ${finish}`);
    throw new AIError(messages.blocked, 422);
  }
  if (!text) throw new AIError('The AI returned an empty answer. Please try again.', 502, true);

  try {
    const parsed = JSON.parse(text) as T;
    console.log(`[${label}] answered by ${data.modelVersion ?? model}`);
    return parsed;
  } catch {
    throw new AIError('The AI returned an answer in an unexpected format. Please try again.', 502, true);
  }
}
