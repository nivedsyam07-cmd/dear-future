import { useState } from "react";
import { WORRY_FACTS } from "./worry-facts";

const LAST_FACT_KEY = "time-capsule-last-fact-index";

// Picks a random fact once — on the initial mount of the component that
// calls this hook (i.e. a fresh app open) — not on every re-render, so it
// stays stable while the user is on the page. Guards against showing the
// exact same fact twice in a row.
export function useRandomFact(): string {
  const [fact] = useState<string>(() => {
    if (WORRY_FACTS.length === 0) return "";

    let lastIndex = -1;
    try {
      const saved = localStorage.getItem(LAST_FACT_KEY);
      lastIndex = saved !== null ? Number(saved) : -1;
    } catch {
      lastIndex = -1;
    }

    let nextIndex = Math.floor(Math.random() * WORRY_FACTS.length);
    if (WORRY_FACTS.length > 1) {
      while (nextIndex === lastIndex) {
        nextIndex = Math.floor(Math.random() * WORRY_FACTS.length);
      }
    }

    try {
      localStorage.setItem(LAST_FACT_KEY, String(nextIndex));
    } catch {
      // ignore storage failures
    }

    return WORRY_FACTS[nextIndex];
  });

  return fact;
}
