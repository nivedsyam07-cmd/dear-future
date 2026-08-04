import { useState, useEffect } from "react";
import { Entry, StreakData } from "./types";

const ENTRIES_KEY = "time-capsule-entries";
const STREAK_KEY = "time-capsule-streak";

export function useCapsule() {
  const [entries, setEntries] = useState<Entry[]>(() => {
    try {
      const saved = localStorage.getItem(ENTRIES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [streak, setStreak] = useState<StreakData>(() => {
    try {
      const saved = localStorage.getItem(STREAK_KEY);
      return saved ? JSON.parse(saved) : { count: 0, lastRevealedDate: "" };
    } catch {
      return { count: 0, lastRevealedDate: "" };
    }
  });

  useEffect(() => {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  }, [streak]);

  const addEntry = (entry: Entry) => {
    setEntries((prev) => [entry, ...prev]);
  };

  const revealEntry = (id: string, outcome: Entry["outcome"], actualRating: number) => {
    setEntries((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          return {
            ...e,
            locked: false,
            outcome,
            actualRating,
            revealedDate: new Date().toISOString(),
          };
        }
        return e;
      })
    );

    const todayStr = new Date().toISOString().split("T")[0];
    const lastDate = streak.lastRevealedDate
      ? streak.lastRevealedDate.split("T")[0]
      : "";

    if (lastDate !== todayStr) {
      const MS_IN_DAY = 1000 * 60 * 60 * 24;
      const daysDiff = lastDate
        ? Math.floor(
            (new Date(todayStr).getTime() - new Date(lastDate).getTime()) /
              MS_IN_DAY
          )
        : 0;

      let newCount = streak.count;
      if (daysDiff === 1 || !lastDate) {
        newCount += 1;
      } else if (daysDiff > 1) {
        // missed a day, reset streak
        newCount = 1;
      }
      setStreak({ count: newCount, lastRevealedDate: new Date().toISOString() });
    }
  };

  return {
    entries,
    streak,
    addEntry,
    revealEntry,
    lockedEntries: entries.filter((e) => e.locked),
    revealedEntries: entries.filter((e) => !e.locked),
  };
}
