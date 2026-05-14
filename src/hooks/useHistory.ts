import { useState, useCallback, useEffect } from "react";
import type { HistoryEntry, EnquiryAnalysis } from "../types";

const HISTORY_KEY = "enquiry_triage_history";
const MAX_ENTRIES = 20;

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  const add = useCallback((enquiry: string, result: EnquiryAnalysis) => {
    setEntries((prev) => {
      const newEntry: HistoryEntry = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        enquiry,
        result,
      };
      const updated = [newEntry, ...prev].slice(0, MAX_ENTRIES);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clear = useCallback(() => {
    setEntries([]);
    localStorage.removeItem(HISTORY_KEY);
  }, []);

  const restore = useCallback(
    (id: string): HistoryEntry | null => {
      return entries.find((e) => e.id === id) || null;
    },
    [entries],
  );

  return { entries, add, clear, restore };
}
