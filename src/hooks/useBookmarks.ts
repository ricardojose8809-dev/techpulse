"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Article } from "@/types/article";

const KEY = "techpulse:bookmarks";
const EVENT = "techpulse:bookmarks-changed";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback); // sincroniza entre pestañas
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

const getServerSnapshot = () => "[]";

export function useBookmarks() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const bookmarks = useMemo<Article[]>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }, [raw]);

  const isBookmarked = useCallback(
    (id: number) => bookmarks.some((a) => a.id === id),
    [bookmarks]
  );

  const toggle = useCallback((article: Article) => {
    try {
      const current: Article[] = JSON.parse(getSnapshot());
      const exists = current.some((a) => a.id === article.id);
      const next = exists
        ? current.filter((a) => a.id !== article.id)
        : [article, ...current];
      localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      // localStorage no disponible (modo privado, cuota llena): se ignora
    }
  }, []);

  return { bookmarks, isBookmarked, toggle };
}