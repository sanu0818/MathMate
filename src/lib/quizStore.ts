// Quiz results, kept on the device with AsyncStorage.
import { useEffect, useSyncExternalStore } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'mathmate.quiz.v1';
const MAX_HISTORY = 50;

export type QuizBest = { best: number; total: number; attempts: number; lastAt: number };
export type QuizAttempt = { quizId: string; title: string; score: number; total: number; at: number };
export type QuizTotals = { taken: number; answered: number; correct: number; perfect: number };
const NO_TOTALS: QuizTotals = { taken: 0, answered: 0, correct: 0, perfect: 0 };

type Data = {
  /** Built-in quiz id → best result */
  results: Record<string, QuizBest>;
  /** Recent finished quizzes (including quick practice), newest first */
  history: QuizAttempt[];
  /** Running totals over every quiz ever finished */
  totals: QuizTotals;
};
type State = Data & { loaded: boolean };

let state: State = { results: {}, history: [], totals: NO_TOTALS, loaded: false };
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function setState(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => state;

function loadQuizzes(): Promise<void> {
  if (state.loaded) return Promise.resolve();
  loading ??= (async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      const data = raw ? (JSON.parse(raw) as Partial<Data>) : {};
      setState({
        results: data.results ?? {},
        history: Array.isArray(data.history) ? data.history : [],
        totals: { ...NO_TOTALS, ...data.totals },
        loaded: true,
      });
    } catch (e) {
      console.warn('[quiz] could not load results', e);
      setState({ loaded: true });
    }
  })();
  return loading;
}

async function persist() {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify({ results: state.results, history: state.history, totals: state.totals }));
  } catch (e) {
    console.warn('[quiz] could not save results', e);
  }
}

/** React hook: quiz results, kept up to date. */
export function useQuizResults() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    loadQuizzes();
  }, []);
  return snapshot;
}

/**
 * Records a finished quiz. `builtInId` is set for the course quizzes (so their best score is kept);
 * quick-practice quizzes only go into the history.
 */
export async function recordAttempt(attempt: Omit<QuizAttempt, 'at'>, builtInId?: string) {
  await loadQuizzes();
  const at = Date.now();
  const results = { ...state.results };
  if (builtInId) {
    const prev = results[builtInId];
    results[builtInId] = {
      best: Math.max(prev?.best ?? 0, attempt.score),
      total: attempt.total,
      attempts: (prev?.attempts ?? 0) + 1,
      lastAt: at,
    };
  }
  const t = state.totals;
  const totals = {
    taken: t.taken + 1,
    answered: t.answered + attempt.total,
    correct: t.correct + attempt.score,
    perfect: t.perfect + (attempt.score === attempt.total ? 1 : 0),
  };
  setState({ results, totals, history: [{ ...attempt, at }, ...state.history].slice(0, MAX_HISTORY) });
  await persist();
}

export async function resetQuizResults() {
  setState({ results: {}, history: [], totals: NO_TOTALS });
  await persist();
}

/** Percentage of all answered questions that were correct. */
export function accuracy(totals: QuizTotals) {
  return totals.answered ? Math.round((totals.correct / totals.answered) * 100) : 0;
}
