// Learning progress and downloaded lessons, kept on the device with AsyncStorage.
import { useEffect, useSyncExternalStore } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LessonContent } from '@/types/lesson';

const PROGRESS_KEY = 'mathmate.learn.progress.v1';
const LESSON_INDEX_KEY = 'mathmate.lessons.index.v1';
const LESSON_PREFIX = 'mathmate.lesson.v1.';
const MAX_RECENT = 5;

type Progress = {
  /** lessonId → time it was marked reviewed */
  reviewed: Record<string, number>;
  /** most recently opened lesson ids, newest first */
  recent: string[];
};
type State = Progress & { downloaded: string[]; loaded: boolean };

let state: State = { reviewed: {}, recent: [], downloaded: [], loaded: false };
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

export function loadLearn(): Promise<void> {
  if (state.loaded) return Promise.resolve();
  loading ??= (async () => {
    try {
      const [progressRaw, indexRaw] = await Promise.all([
        AsyncStorage.getItem(PROGRESS_KEY),
        AsyncStorage.getItem(LESSON_INDEX_KEY),
      ]);
      const progress = progressRaw ? (JSON.parse(progressRaw) as Partial<Progress>) : {};
      const downloaded = indexRaw ? (JSON.parse(indexRaw) as string[]) : [];
      setState({
        reviewed: progress.reviewed ?? {},
        recent: progress.recent ?? [],
        downloaded: Array.isArray(downloaded) ? downloaded : [],
        loaded: true,
      });
    } catch (e) {
      console.warn('[learn] could not load progress', e);
      setState({ loaded: true });
    }
  })();
  return loading;
}

/** React hook: learning progress, kept up to date. */
export function useLearn() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    loadLearn();
  }, []);
  return snapshot;
}

async function saveProgress() {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify({ reviewed: state.reviewed, recent: state.recent }));
  } catch (e) {
    console.warn('[learn] could not save progress', e);
  }
}

export async function markOpened(lessonId: string) {
  await loadLearn();
  if (state.recent[0] === lessonId) return;
  setState({ recent: [lessonId, ...state.recent.filter((id) => id !== lessonId)].slice(0, MAX_RECENT) });
  await saveProgress();
}

export async function setReviewed(lessonId: string, reviewed: boolean) {
  await loadLearn();
  const next = { ...state.reviewed };
  if (reviewed) next[lessonId] = Date.now();
  else delete next[lessonId];
  setState({ reviewed: next });
  await saveProgress();
}

export async function resetProgress() {
  setState({ reviewed: {}, recent: [] });
  await saveProgress();
}

// ---------- downloaded (AI-written) lessons ----------

export async function getDownloadedLesson(lessonId: string): Promise<LessonContent | null> {
  try {
    const raw = await AsyncStorage.getItem(LESSON_PREFIX + lessonId);
    return raw ? (JSON.parse(raw) as LessonContent) : null;
  } catch {
    return null;
  }
}

async function storeLesson(lessonId: string, content: LessonContent) {
  await loadLearn();
  try {
    await AsyncStorage.setItem(LESSON_PREFIX + lessonId, JSON.stringify(content));
    const downloaded = [lessonId, ...state.downloaded.filter((id) => id !== lessonId)];
    await AsyncStorage.setItem(LESSON_INDEX_KEY, JSON.stringify(downloaded));
    setState({ downloaded });
  } catch (e) {
    // Not fatal: the lesson is still shown, it just won't be kept offline.
    console.warn('[learn] could not store lesson', e);
  }
}

export async function deleteDownloadedLessons() {
  await loadLearn();
  const ids = state.downloaded;
  await AsyncStorage.multiRemove(ids.map((id) => LESSON_PREFIX + id));
  await AsyncStorage.setItem(LESSON_INDEX_KEY, JSON.stringify([]));
  setState({ downloaded: [] });
}

/** Asks the server to write the full lesson with Gemini, then keeps it on the device. */
export async function fetchFullLesson(lessonId: string): Promise<LessonContent> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 200_000);
  let res: Response;
  try {
    res = await fetch('/api/lesson', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId }),
      signal: controller.signal,
    });
  } catch {
    throw new Error(
      controller.signal.aborted
        ? 'Writing the lesson took too long. Please try again.'
        : 'Couldn’t reach the MathMate server. Make sure it’s running and your phone is on the same Wi-Fi.'
    );
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error((data && typeof data.error === 'string' && data.error) || 'Something went wrong while writing the lesson.');
  }
  const content = data as LessonContent;
  await storeLesson(lessonId, content);
  return content;
}
