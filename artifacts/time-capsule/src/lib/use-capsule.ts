import { useState, useEffect } from "react";
import { Entry, StreakData } from "./types";

const ENTRIES_KEY = "time-capsule-entries";
const STREAK_KEY = "time-capsule-streak";

function readEntries(): Entry[] {
  try {
    const saved = localStorage.getItem(ENTRIES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function readStreak(): StreakData {
  try {
    const saved = localStorage.getItem(STREAK_KEY);
    return saved ? JSON.parse(saved) : { count: 0, lastRevealedDate: "" };
  } catch {
    return { count: 0, lastRevealedDate: "" };
  }
}

export function useCapsule() {
  const [entries, setEntries] = useState<Entry[]>(readEntries);
  const [streak, setStreak] = useState<StreakData>(readStreak);

  // Kept as a safety net for any state changes that don't go through the
  // helpers below, but the helpers no longer rely on this to actually
  // persist — they write to storage synchronously themselves. Relying only
  // on this effect left a gap: if a component set state and then navigated
  // away (unmounting) in the same update, this effect could be skipped
  // entirely and the change would silently never get saved.
  useEffect(() => {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  }, [streak]);

  const addEntry = (entry: Entry) => {
    // Read the latest persisted list rather than trusting this component's
    // possibly-stale in-memory copy — other tabs/pages may have written
    // since this instance last rendered.
    const next = [entry, ...readEntries()];
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(next));
    setEntries(next);
  };

  const revealEntry = (
    id: string,
    outcome: Entry["outcome"],
    actualRating: number,
  ) => {
    const latest = readEntries();
    const next = latest.map((e) => {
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
    });
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(next));
    setEntries(next);

    const currentStreak = readStreak();
    const todayStr = new Date().toISOString().split("T")[0];
    const lastDate = currentStreak.lastRevealedDate
      ? currentStreak.lastRevealedDate.split("T")[0]
      : "";

    if (lastDate !== todayStr) {
      const MS_IN_DAY = 1000 * 60 * 60 * 24;
      const daysDiff = lastDate
        ? Math.floor(
            (new Date(todayStr).getTime() - new Date(lastDate).getTime()) /
              MS_IN_DAY,
          )
        : 0;

      let newCount = currentStreak.count;
      if (daysDiff === 1 || !lastDate) {
        newCount += 1;
      } else if (daysDiff > 1) {
        // missed a day, reset streak
        newCount = 1;
      }
      const nextStreak = {
        count: newCount,
        lastRevealedDate: new Date().toISOString(),
      };
      localStorage.setItem(STREAK_KEY, JSON.stringify(nextStreak));
      setStreak(nextStreak);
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
