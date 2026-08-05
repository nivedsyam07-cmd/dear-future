import { useState } from "react";
import { Entry, StreakData } from "./types";

const INDEX_KEY = "time-capsule-insight-index";

interface InsightCandidate {
  id: string;
  text: string;
}

function buildInsightPool(
  entries: Entry[],
  streak: StreakData,
): InsightCandidate[] {
  const revealed = entries.filter((e) => !e.locked);
  const worries = revealed.filter((e) => e.type === "worry");
  const hopes = revealed.filter((e) => e.type === "hope");
  const pool: InsightCandidate[] = [];

  // Accuracy — worries
  if (worries.length > 0) {
    const cameTrue = worries.filter((e) => e.outcome === "came_true").length;
    pool.push({
      id: "worry-accuracy",
      text: `${cameTrue} of your last ${worries.length} worr${
        worries.length === 1 ? "y" : "ies"
      } came true.`,
    });
  }

  // Category pattern
  const categorized = revealed.reduce((acc: Record<string, number>, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {});
  const categoryEntries = Object.entries(categorized);
  if (categoryEntries.length > 0 && revealed.length >= 3) {
    const [topCategory] = categoryEntries.sort((a, b) => b[1] - a[1])[0];
    pool.push({
      id: "top-category",
      text: `You log entries about ${topCategory} more than anything else.`,
    });
  }

  // Severity gap — worries only, needs predicted + actual
  const gapEligible = worries.filter(
    (e) =>
      typeof e.predictedRating === "number" &&
      typeof e.actualRating === "number",
  );
  if (gapEligible.length > 0) {
    const avgGap =
      gapEligible.reduce(
        (acc, e) => acc + (e.predictedRating - (e.actualRating || 0)),
        0,
      ) / gapEligible.length;
    if (Math.abs(avgGap) >= 0.5) {
      pool.push({
        id: "severity-gap",
        text: `On average, things turn out about ${Math.abs(avgGap).toFixed(
          1,
        )} points ${avgGap > 0 ? "less" : "more"} intense than you expected.`,
      });
    }
  }

  // Streak
  if (streak.count >= 2) {
    pool.push({
      id: "streak",
      text: `You've checked back on ${streak.count} revealed entries in a row.`,
    });
  }

  // Hope-specific
  if (hopes.length > 0) {
    const cameTrue = hopes.filter((e) => e.outcome === "came_true").length;
    pool.push({
      id: "hope-accuracy",
      text: `${cameTrue} of your hope${hopes.length === 1 ? "" : "s"} have come true so far.`,
    });
  }

  return pool;
}

const FALLBACK_TEXT =
  "Log your first worry or hope to start seeing your patterns.";

// Picks one insight and advances the pointer exactly once — on the initial
// mount of the component that calls this hook (i.e. a fresh app open), not
// on every re-render. Re-renders triggered by other state changes (adding
// an entry, revealing one, etc.) reuse the same insight for that session.
export function useRotatingInsight(
  entries: Entry[],
  streak: StreakData,
): string {
  const [text] = useState<string>(() => {
    const pool = buildInsightPool(entries, streak);
    if (pool.length === 0) return FALLBACK_TEXT;

    let lastIndex = -1;
    try {
      const saved = localStorage.getItem(INDEX_KEY);
      lastIndex = saved !== null ? Number(saved) : -1;
    } catch {
      lastIndex = -1;
    }

    // Advance to the next eligible insight in the pool (wraps around).
    const nextIndex = (lastIndex + 1) % pool.length;

    try {
      localStorage.setItem(INDEX_KEY, String(nextIndex));
    } catch {
      // ignore storage failures
    }

    return pool[nextIndex].text;
  });

  return text;
}
