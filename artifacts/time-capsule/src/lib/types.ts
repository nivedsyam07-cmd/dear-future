export type EntryType = "worry" | "hope";
export type Category = "School" | "Social" | "Health" | "Family" | "Future/Career" | "Other";
export type Outcome = "came_true" | "didnt_happen" | "partially";

export interface Entry {
  id: string;
  type: EntryType;
  text: string;
  /** Saved as a string so custom "Other" labels are preserved verbatim */
  category: string;
  predictedRating: number; // 1–10
  revealDate: string; // ISO date string
  eventLabel?: string;
  locked: boolean;
  outcome?: Outcome;
  actualRating?: number; // 1–10
  revealedDate?: string; // ISO date
  createdAt: string; // ISO date
}

export interface StreakData {
  count: number;
  lastRevealedDate: string; // ISO date
}
