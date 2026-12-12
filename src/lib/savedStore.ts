// Saved solutions: the photo and the full AI answer, kept on the device.
// - The list (with the solutions) lives in AsyncStorage.
// - Photos are shrunk, then stored as files on iOS/Android, or inline on web (browser storage is small).
import { useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import type { MathSolution } from '@/types/solution';

export type SavedItem = {
  id: string;
  savedAt: number; // ms since epoch
  imageUri: string;
  solution: MathSolution;
};

const STORAGE_KEY = 'mathmate.saved.v1';
const IMAGE_FOLDER = 'saved-images';
const isWeb = Platform.OS === 'web';

type State = { items: SavedItem[]; loaded: boolean };
let state: State = { items: [], loaded: false };
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function setState(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

/** Loads saved items from storage once (later calls reuse the same result). */
export function loadSaved(): Promise<void> {
  if (state.loaded) return Promise.resolve();
  loading ??= (async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as SavedItem[]) : [];
      setState({ items: Array.isArray(parsed) ? parsed : [], loaded: true });
    } catch (e) {
      console.warn('[saved] could not load saved items', e);
      setState({ items: [], loaded: true });
    }
  })();
  return loading;
}

async function persist(items: SavedItem[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/** React hook: the saved items, kept up to date. */
export function useSavedItems() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    loadSaved();
  }, []);
  return snapshot;
}

export function getSavedItem(id: string) {
  return state.items.find((i) => i.id === id);
}

export function isSaved(id: string) {
  return state.items.some((i) => i.id === id);
}

function imageDirectory() {
  return new Directory(Paths.document, IMAGE_FOLDER);
}

/** Shrinks the photo and stores it. Returns a URI that stays valid after the app restarts. */
async function storeImage(id: string, photo: { uri: string; width: number; height: number }) {
  const maxSide = isWeb ? 900 : 1400;
  const context = ImageManipulator.manipulate(photo.uri);
  if (photo.width > maxSide || photo.height > maxSide) {
    context.resize(photo.width >= photo.height ? { width: maxSide } : { height: maxSide });
  }
  const rendered = await context.renderAsync();
  const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: isWeb ? 0.6 : 0.75, base64: true });
  if (!saved.base64) throw new Error('Could not read the photo.');

  if (isWeb) return `data:image/jpeg;base64,${saved.base64}`;

  const dir = imageDirectory();
  if (!dir.exists) dir.create({ intermediates: true });
  const file = new File(dir, `${id}.jpg`);
  if (file.exists) file.delete();
  file.write(saved.base64, { encoding: 'base64' });
  return file.uri;
}

function deleteImage(item: SavedItem) {
  if (isWeb || item.imageUri.startsWith('data:')) return;
  try {
    const file = new File(item.imageUri);
    if (file.exists) file.delete();
  } catch (e) {
    console.warn('[saved] could not delete image', e);
  }
}

/** Saves a solved photo. Does nothing if this solution is already saved. */
export async function saveSolution(entry: {
  id: string;
  solution: MathSolution;
  photo: { uri: string; width: number; height: number };
}): Promise<SavedItem> {
  await loadSaved();
  const existing = getSavedItem(entry.id);
  if (existing) return existing;

  let imageUri: string;
  try {
    imageUri = await storeImage(entry.id, entry.photo);
  } catch (e) {
    console.warn('[saved] image store failed', e);
    throw new Error('Couldn’t save the photo. Please try again.');
  }

  const item: SavedItem = { id: entry.id, savedAt: Date.now(), imageUri, solution: entry.solution };
  const next = [item, ...state.items];
  try {
    await persist(next);
  } catch (e) {
    console.warn('[saved] persist failed', e);
    deleteImage(item);
    throw new Error(
      isWeb
        ? 'Your browser’s storage is full. Delete some saved items and try again.'
        : 'Couldn’t save. Your device may be low on storage.'
    );
  }
  setState({ items: next });
  return item;
}

export async function removeSaved(id: string) {
  await loadSaved();
  const item = getSavedItem(id);
  if (!item) return;
  const next = state.items.filter((i) => i.id !== id);
  await persist(next);
  setState({ items: next });
  deleteImage(item);
}

export async function clearSaved() {
  await loadSaved();
  await persist([]);
  const old = state.items;
  setState({ items: [] });
  if (!isWeb) {
    try {
      const dir = imageDirectory();
      if (dir.exists) dir.delete();
    } catch (e) {
      console.warn('[saved] could not delete image folder', e);
      old.forEach(deleteImage);
    }
  }
}

// ---------- helpers for displaying saved items ----------

export function itemTitle(item: SavedItem) {
  const first = item.solution.problems[0]?.problem_statement ?? 'Saved problem';
  // Drop a leading "1)" / "a." label for a cleaner title
  return first.replace(/^\s*(\(?[0-9a-z]{1,2}[).:]\s+)/i, '');
}

export function itemAnswer(item: SavedItem) {
  return item.solution.problems.map((p) => p.final_answer).join('; ');
}

export function itemTopics(item: SavedItem) {
  return [...new Set(item.solution.problems.map((p) => p.topic.trim()).filter(Boolean))];
}

export function formatDate(ms: number) {
  const d = new Date(ms);
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  if (sameDay) return `Today, ${d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: d.getFullYear() === today.getFullYear() ? undefined : 'numeric' });
}

export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
