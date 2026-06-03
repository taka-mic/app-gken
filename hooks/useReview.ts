"use client";
import { useState, useEffect, useCallback } from "react";
import { ReviewItem } from "@/types";

const KEY = "gscan_review";

function load(): ReviewItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

function save(items: ReviewItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function useReview() {
  const [items, setItems] = useState<ReviewItem[]>([]);

  useEffect(() => {
    setItems(load());
  }, []);

  const add = useCallback((question: string, answer: string) => {
    const item: ReviewItem = { id: crypto.randomUUID(), question, answer, savedAt: Date.now() };
    setItems((prev) => {
      const next = [item, ...prev];
      save(next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      save(next);
      return next;
    });
  }, []);

  return { items, add, remove };
}
