import { useState } from "react";
import { useCapsule } from "@/lib/use-capsule";
import { EntryType, Category } from "@/lib/types";
import { useLocation } from "wouter";
import { ArrowLeft, Calendar, CloudRain, Sun, ChevronRight, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";

const CATEGORIES: Category[] = ["School", "Social", "Health", "Family", "Future/Career", "Other"];

export default function NewEntry() {
  const [, setLocation] = useLocation();
  const { addEntry } = useCapsule();

  const [step, setStep] = useState(1);
  const [type, setType] = useState<EntryType | null>(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [customCategory, setCustomCategory] = useState("");
  const [rating, setRating] = useState(5);
  const [revealMode, setRevealMode] = useState<"date" | "event">("date");
  const [revealDate, setRevealDate] = useState<string>(format(addDays(new Date(), 7), "yyyy-MM-dd"));
  const [eventLabel, setEventLabel] = useState("");
  const [isSealing, setIsSealing] = useState(false);

  const handleNext = () => setStep((s) => s + 1);
  const handlePrev = () => setStep((s) => s - 1);

  const canProceedStep3 =
    category !== null && (category !== "Other" || customCategory.trim().length > 0);

  const handleSubmit = () => {
    if (!type || !text || !category || !revealDate) return;

    const savedCategory =
      category === "Other" ? customCategory.trim() || "Other" : (category as string);

    addEntry({
      id: crypto.randomUUID(),
      type,
      text,
      category: savedCategory,
      predictedRating: rating,
      revealDate: new Date(revealDate).toISOString(),
      eventLabel: revealMode === "event" ? eventLabel : undefined,
      locked: true,
      createdAt: new Date().toISOString(),
    });

    setIsSealing(true);
    setTimeout(() => setLocation("/"), 1850);
  };

  return (
    <div className="flex-1 flex flex-col bg-background relative min-h-[100dvh]">
      {/* Sealing overlay */}
      <AnimatePresence>
        {isSealing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center text-center px-8"
          >
            <motion.div
              initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
              animate={{ scale: [0.4, 1.15, 1], opacity: 1, rotate: [-10, 5, 0] }}
              transition={{ duration: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-24 h-24 bg-primary/15 border border-primary/25 rounded-full flex items-center justify-center mb-6"
            >
              <Lock className="w-11 h-11 text-primary" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl font-serif text-foreground"
            >
              Sealed away.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm text-muted-foreground mt-2"
            >
              Opens {format(new Date(revealDate), "MMMM d, yyyy")}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky header bar */}
      <header className="relative flex items-center px-4 py-4 border-b border-border/30 sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <button
          onClick={() => (step > 1 ? handlePrev() : setLocation("/"))}
          className="p-2 -ml-2 rounded-full hover:bg-muted/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <span className="absolute left-1/2 -translate-x-1/2 font-medium text-sm text-foreground">
          New Entry
        </span>
        {/* Step dots */}
        <div className="absolute right-4 flex items-center gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={cn(
                "rounded-full transition-all",
                s === step
                  ? "w-4 h-1.5 bg-primary"
                  : s < step
                    ? "w-1.5 h-1.5 bg-primary/40"
                    : "w-1.5 h-1.5 bg-muted",
              )}
            />
          ))}
        </div>
      </header>

      {/* Form content — centered on desktop */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-xl mx-auto px-6 py-8 pb-24 md:pb-12 h-full">
          <AnimatePresence mode="wait">
            {/* Step 1 — Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-serif text-foreground mb-2">What's on your mind?</h2>
                  <p className="text-muted-foreground text-sm">Select the type of your entry.</p>
                </div>

                <div className="grid grid-cols-1 gap-4 mt-8">
                  <button
                    onClick={() => { setType("worry"); handleNext(); }}
                    className={cn(
                      "flex items-center gap-4 p-6 rounded-2xl border text-left transition-all",
                      type === "worry"
                        ? "border-slate-400/50 bg-slate-500/10"
                        : "border-border/50 hover:border-slate-400/30",
                    )}
                  >
                    <div className="w-12 h-12 rounded-full bg-slate-500/15 flex items-center justify-center shrink-0">
                      <CloudRain className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-lg">A Worry</h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        Something I'm anxious or uncertain about.
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => { setType("hope"); handleNext(); }}
                    className={cn(
                      "flex items-center gap-4 p-6 rounded-2xl border text-left transition-all",
                      type === "hope"
                        ? "border-amber-400/50 bg-amber-500/10"
                        : "border-border/50 hover:border-amber-400/30",
                    )}
                  >
                    <div className="w-12 h-12 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0">
                      <Sun className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground text-lg">A Hope</h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        Something I'm looking forward to or wishing for.
                      </p>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2 — Write */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-serif text-foreground mb-2">
                    {type === "worry" ? "What's weighing on you?" : "What are you hoping for?"}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Write it down clearly. Be honest with yourself.
                  </p>
                </div>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={type === "worry" ? "I'm worried that..." : "I really hope that..."}
                  className="w-full h-52 bg-card border border-border/50 rounded-2xl p-4 text-base font-serif resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/40"
                  autoFocus
                />

                <button
                  onClick={handleNext}
                  disabled={!text.trim()}
                  className="w-full bg-foreground text-background py-4 rounded-xl font-medium disabled:opacity-40 transition-opacity flex justify-center items-center gap-2"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 3 — Category + Rating */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-8"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-serif text-foreground mb-2">Details</h2>
                  <p className="text-muted-foreground text-sm">
                    Help your future self understand the context.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        onClick={() => { setCategory(c); if (c !== "Other") setCustomCategory(""); }}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm border transition-colors",
                          category === c
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-card text-foreground border-border/50 hover:bg-muted/50",
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {category === "Other" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <input
                          type="text"
                          value={customCategory}
                          onChange={(e) => setCustomCategory(e.target.value)}
                          placeholder="Describe the category…"
                          autoFocus
                          className="mt-2 w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/40"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-foreground flex justify-between">
                    <span>How {type === "worry" ? "severe" : "exciting"} does this feel?</span>
                    <span className="text-primary font-bold">{rating}/10</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Not very</span>
                    <span>Extremely</span>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  disabled={!canProceedStep3}
                  className="w-full bg-foreground text-background py-4 rounded-xl font-medium disabled:opacity-40 transition-opacity flex justify-center items-center gap-2"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 4 — Reveal date */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-8"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-serif text-foreground mb-2">
                    When should we open this?
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Lock it away until a specific time.
                  </p>
                </div>

                <div className="flex bg-muted/50 p-1 rounded-xl">
                  <button
                    onClick={() => setRevealMode("date")}
                    className={cn(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-colors",
                      revealMode === "date" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground",
                    )}
                  >
                    Specific Date
                  </button>
                  <button
                    onClick={() => setRevealMode("event")}
                    className={cn(
                      "flex-1 py-2 text-sm font-medium rounded-lg transition-colors",
                      revealMode === "event" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground",
                    )}
                  >
                    An Event
                  </button>
                </div>

                <div className="space-y-5">
                  {revealMode === "event" && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">What's the event?</label>
                      <input
                        type="text"
                        value={eventLabel}
                        onChange={(e) => setEventLabel(e.target.value)}
                        placeholder="e.g. Results day, First day of college"
                        className="w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/40"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      {revealMode === "event" ? "Approximate date it happens" : "Date to unlock"}
                    </label>
                    <input
                      type="date"
                      value={revealDate}
                      min={format(addDays(new Date(), 1), "yyyy-MM-dd")}
                      onChange={(e) => setRevealDate(e.target.value)}
                      className="w-full bg-card border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      style={{ colorScheme: "dark" }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!revealDate || (revealMode === "event" && !eventLabel.trim())}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium shadow-lg shadow-primary/15 disabled:opacity-40 transition-opacity flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Seal &amp; Lock
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
