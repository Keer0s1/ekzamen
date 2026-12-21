'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'favorite-modules';
const listeners = new Set<() => void>();

function readRaw(): string {
  return localStorage.getItem(STORAGE_KEY) ?? '[]';
}

function parse(raw: string): number[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is number => typeof v === 'number') : [];
  } catch {
    return [];
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  // синхронизация между вкладками
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

/** Избранные модули, сохраняются в localStorage и переживают перезагрузку страницы. */
export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => '[]');
  const favorites = useMemo(() => parse(raw), [raw]);

  const toggleFavorite = useCallback((id: number) => {
    const current = parse(readRaw());
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    listeners.forEach((l) => l());
  }, []);

  return { favorites, toggleFavorite };
}
