// Curated keyword sets per category — small and specific rather than a huge
// flat word list, so matching stays accurate instead of overly broad.

export interface CopingTip {
  title: string;
  description: string;
}

export interface WorryCategoryInfo {
  id: string;
  label: string;
  keywords: string[];
  tips: CopingTip[];
}

export const WORRY_CATEGORIES: WorryCategoryInfo[] = [
  {
    id: "school",
    label: "School",
    keywords: [
      "test", "exam", "grade", "gpa", "class", "homework", "teacher",
      "school", "college", "application", "deadline", "project", "quiz",
      "presentation", "study", "fail", "failing",
    ],
    tips: [
      {
        title: "Break it into pieces",
        description:
          "Write down the very next small step instead of the whole task. A single next action is much less overwhelming than the entire thing.",
      },
      {
        title: "Set a worry window",
        description:
          "Give yourself 10 minutes to actively worry about it on purpose, then set it aside until tomorrow's window. This keeps it from running in the background all day.",
      },
      {
        title: "Talk to someone who'd know",
        description:
          "A teacher, tutor, or counselor can usually tell you in two minutes whether a worry is realistic or not — that clarity is hard to get on your own.",
      },
    ],
  },
  {
    id: "social",
    label: "Social",
    keywords: [
      "friend", "friends", "group chat", "party", "text back", "left on read",
      "awkward", "embarrassed", "rejected", "left out", "excluded",
      "relationship", "breakup", "argument", "fight", "drama",
    ],
    tips: [
      {
        title: "Separate fact from story",
        description:
          "Write down exactly what happened, then separately write what you're assuming it means. Often the assumption is doing most of the damage, not the actual event.",
      },
      {
        title: "The 5-year test",
        description:
          "Ask if this will matter in 5 years, 5 months, or even 5 weeks. It doesn't erase the feeling, but it helps size it correctly.",
      },
      {
        title: "One honest conversation",
        description:
          "A lot of social worry lives in the gap of not knowing. If it's safe to, a short direct conversation usually resolves more than hours of guessing.",
      },
    ],
  },
  {
    id: "health",
    label: "Health",
    keywords: [
      "sick", "pain", "hurts", "symptom", "doctor", "hospital", "diagnosis",
      "tired", "exhausted", "sleep", "insomnia", "appetite", "heart racing",
      "chest", "headache", "body",
    ],
    tips: [
      {
        title: "Get it checked, then let it rest",
        description:
          "If something is genuinely concerning, the most useful action is talking to a doctor or trusted adult — not researching symptoms further on your own.",
      },
      {
        title: "Notice the physical loop",
        description:
          "Anxiety about health often makes physical symptoms feel worse, which fuels more anxiety. Slow, deep breathing can interrupt that loop even if it doesn't fix the root cause.",
      },
      {
        title: "Protect your sleep first",
        description:
          "Poor sleep amplifies nearly every other worry. If one thing is worth prioritizing this week, it's a consistent bedtime.",
      },
    ],
  },
  {
    id: "family",
    label: "Family",
    keywords: [
      "parents", "mom", "dad", "family", "sibling", "brother", "sister",
      "home", "argument", "yelling", "divorce", "money", "financial",
    ],
    tips: [
      {
        title: "Pick your moment",
        description:
          "Hard family conversations tend to go better when both people are calm, not mid-conflict. Waiting a few hours before addressing something is usually not avoidance — it's strategy.",
      },
      {
        title: "Find one trusted adult",
        description:
          "If home feels hard right now, having even one other adult you trust (teacher, coach, relative, counselor) makes a real difference.",
      },
      {
        title: "Separate their mood from your worth",
        description:
          "Someone else's stress or anger is real, but it's usually not actually a measure of you — that distinction is easy to lose in the moment.",
      },
    ],
  },
  {
    id: "future",
    label: "Future / Career",
    keywords: [
      "future", "career", "job", "major", "college", "money", "success",
      "failure", "plan", "uncertain", "what if", "purpose", "direction",
    ],
    tips: [
      {
        title: "Zoom in, not out",
        description:
          "Most future-worry comes from thinking about the whole rest of your life at once. What's the actual next decision in front of you? Start there.",
      },
      {
        title: "Nobody has it figured out this early",
        description:
          "Almost everyone your age who looks certain is guessing too. Uncertainty at this stage is the norm, not a personal failure.",
      },
      {
        title: "Write the worst case, then the likely case",
        description:
          "Worst-case thinking rarely reflects what actually happens. Writing both side by side usually makes the gap obvious.",
      },
    ],
  },
];

export const GENERAL_TIPS: CopingTip[] = [
  {
    title: "Try the 5-4-3-2-1 technique",
    description:
      "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. It's a simple way to pull your mind out of a spiral and back into the present.",
  },
  {
    title: "Write it down, then seal it",
    description:
      "This is exactly what the rest of this app is for — log it as a worry, rate it, and set a date to check back. Getting it out of your head and onto a page is often the first real relief.",
  },
  {
    title: "Move your body",
    description:
      "Even a short walk changes how anxiety feels physically. It won't solve the underlying worry, but it reliably takes the edge off in the moment.",
  },
];

// A short, separate list of phrases that should short-circuit the normal
// flow entirely and show crisis resources instead of coping tips. Kept
// deliberately narrow and pattern-level rather than exhaustive.
const CRISIS_PATTERNS: RegExp[] = [
  /\bkill myself\b/i,
  /\bsuicide\b/i,
  /\bwant to die\b/i,
  /\bend it all\b/i,
  /\bno reason to live\b/i,
  /\bhurt myself\b/i,
  /\bself[\s-]?harm\b/i,
  /\bcan'?t go on\b/i,
];

export function containsCrisisLanguage(text: string): boolean {
  return CRISIS_PATTERNS.some((pattern) => pattern.test(text));
}

export function detectCategory(text: string): WorryCategoryInfo | null {
  const lower = text.toLowerCase();
  let best: { category: WorryCategoryInfo; matches: number } | null = null;

  for (const category of WORRY_CATEGORIES) {
    const matches = category.keywords.filter((kw) =>
      lower.includes(kw.toLowerCase()),
    ).length;
    if (matches > 0 && (!best || matches > best.matches)) {
      best = { category, matches };
    }
  }

  return best?.category ?? null;
}
