// Light / dark theme: the user's choice (System, Light or Dark) is kept on the device.
import { useEffect, useSyncExternalStore } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkColors, lightColors, type Palette } from '@/constants/theme';

export type ThemePreference = 'system' | 'light' | 'dark';

const KEY = 'mathmate.theme.v1';
let preference: ThemePreference = 'system';
let loaded = false;
const listeners = new Set<() => void>();

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => preference;

function setPreferenceState(next: ThemePreference) {
  preference = next;
  listeners.forEach((l) => l());
}

async function loadPreference() {
  if (loaded) return;
  loaded = true;
  try {
    const saved = await AsyncStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') setPreferenceState(saved);
  } catch (e) {
    console.warn('[theme] could not load preference', e);
  }
}

/** React hook: the theme setting chosen in Settings. */
export function useThemePreference() {
  const value = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    loadPreference();
  }, []);
  return value;
}

export async function setThemePreference(next: ThemePreference) {
  setPreferenceState(next);
  try {
    await AsyncStorage.setItem(KEY, next);
  } catch (e) {
    console.warn('[theme] could not save preference', e);
  }
}

/** React hook: the colors for the current theme. */
export function useColors(): Palette {
  const pref = useThemePreference();
  const system = useColorScheme();
  const scheme = pref === 'system' ? (system === 'dark' ? 'dark' : 'light') : pref;
  return scheme === 'dark' ? darkColors : lightColors;
}

/** Creates a hook that returns a StyleSheet built for the current theme (cached per theme). */
export function makeStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(
  build: (colors: Palette) => T & StyleSheet.NamedStyles<any>
) {
  const cache = new Map<Palette, T>();
  return function useThemedStyles(): T {
    const colors = useColors();
    let styles = cache.get(colors);
    if (!styles) {
      styles = StyleSheet.create(build(colors));
      cache.set(colors, styles);
    }
    return styles;
  };
}

/** Switches between light and dark (used by the 🌙 Dark / ☀️ Light button in the top bar). */
export function toggleTheme(isDark: boolean) {
  return setThemePreference(isDark ? 'light' : 'dark');
}
