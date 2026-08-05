import { useState } from "react";
import { useCapsule } from "@/lib/use-capsule";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle2, CircleDashed, XCircle, ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export default function RevealEntry() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  const { entries, revealEntry } = useCapsule();

  const entry = entries.find((e) => e.id === id);
  const [step, setStep] = useState<"sealed" | "read" | "reflect">("sealed");
  const [outcome, setOutcome] = useState<any>(null);
  const [actualRating, setActualRating] = useState(5);

  if (!entry) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <p className="text-muted-foreground">Entry not found.</p>
        <button onClick={() => setLocation("/")} className="mt-4 text-primary underline">
          Go back
        </button>
      </div>
    );
  }

  if (!entry.locked) {
    setLocation("/history");
    return null;
  }

  const isWorry = entry.type === "worry";
  const daysAgo = formatDistanceToNow(new Date(entry.createdAt));

  const handleFinish = () => {
    if (!outcome) return;
    revealEntry(entry.id, outcome, actualRating);
    setLocation("/history");
  };

  return (
    <div className="flex-1 flex flex-col bg-background relative min-h-[100dvh]">
      {/* Back button */}
      <header className="flex items-center px-4 py-4 absolute top-0 w-full z-10">
        <button
          onClick={() => setLocation("/")}
          className="p-2 -ml-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-muted/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
      </header>

      {/* Centered content column */}
      <div className="flex-1 flex flex-col max-w-xl mx-auto w-full px-6 relative">
        <AnimatePresence mode="wait">
          {/* ── Sealed ── */}
          {step === "sealed" && (
            <motion.div
              key="sealed"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center text-center pt-16"
            >
              <div className="w-24 h-24 bg-card shadow-xl rounded-2xl flex items-center justify-center mb-8 border border-border/50">
                <Lock className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-serif text-foreground mb-2">Time to open it</h2>
              <p className="text-muted-foreground mb-12">
                You sealed this {entry.type} {daysAgo} ago.
              </p>
              <button
                onClick={() => setStep("read")}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium shadow-lg shadow-primary/15 hover:shadow-xl transition-all active:scale-95"
              >
                Break the seal
              </button>
            </motion.div>
          )}

          {/* ── Read ── */}
          {step === "read" && (
            <motion.div
              key="read"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col pt-20 pb-8"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-xs uppercase tracking-wider font-medium px-2 py-1 bg-muted rounded-md text-muted-foreground">
                    {entry.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Written {daysAgo} ago
                  </span>
                </div>

                <h2 className="text-3xl font-serif text-foreground mb-8 leading-snug">
                  {entry.text}
                </h2>

                <div className="bg-card border border-border/50 p-5 rounded-2xl">
                  <p className="text-sm text-muted-foreground mb-2">How you felt then:</p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-serif text-primary">{entry.predictedRating}</span>
                    <span className="text-muted-foreground pb-1">
                      /10 {isWorry ? "severity" : "excitement"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep("reflect")}
                className="w-full bg-foreground text-background py-4 rounded-xl font-medium active:scale-95 transition-transform flex items-center justify-center gap-2 mt-8"
              >
                Reflect on what happened <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* ── Reflect ── */}
          {step === "reflect" && (
            <motion.div
              key="reflect"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col pt-20 pb-8 overflow-y-auto"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-serif text-foreground mb-2">Looking back…</h2>
                <p className="text-muted-foreground text-sm">How did things actually turn out?</p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    value: "came_true",
                    Icon: CheckCircle2,
                    label: "It came true",
                    activeColor: "border-rose-400/50 bg-rose-500/10",
                    textColor: "text-rose-300",
                    iconColor: "text-rose-400",
                  },
                  {
                    value: "partially",
                    Icon: CircleDashed,
                    label: "Partially / Sort of",
                    activeColor: "border-amber-400/50 bg-amber-500/10",
                    textColor: "text-amber-300",
                    iconColor: "text-amber-400",
                  },
                  {
                    value: "didnt_happen",
                    Icon: XCircle,
                    label: "It didn't happen",
                    activeColor: "border-emerald-400/50 bg-emerald-500/10",
                    textColor: "text-emerald-300",
                    iconColor: "text-emerald-400",
                  },
                ].map(({ value, Icon, label, activeColor, textColor, iconColor }) => (
                  <button
                    key={value}
                    onClick={() => setOutcome(value)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-colors",
                      outcome === value
                        ? activeColor
                        : "bg-card border-border/50 hover:bg-muted/50",
                    )}
                  >
                    <Icon
                      className={cn("w-5 h-5", outcome === value ? iconColor : "text-muted-foreground")}
                    />
                    <span className={cn("font-medium", outcome === value ? textColor : "text-foreground")}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-8 space-y-4 mb-8">
                <label className="text-sm font-medium text-foreground flex justify-between">
                  <span>How {isWorry ? "bad" : "great"} was it actually?</span>
                  <span className="text-primary font-bold">{actualRating}/10</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={actualRating}
                  onChange={(e) => setActualRating(Number(e.target.value))}
                  className="w-full accent-primary"
                />

                <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl text-sm text-center">
                  <span className="text-primary font-medium">
                    You expected a {entry.predictedRating}, it was a {actualRating}.
                  </span>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {actualRating < entry.predictedRating
                      ? isWorry ? "Not as bad as you feared." : "Not quite as amazing as hoped."
                      : actualRating > entry.predictedRating
                        ? isWorry ? "It was tougher than expected." : "Better than you imagined!"
                        : "Exactly as you predicted."}
                  </p>
                </div>
              </div>

              <button
                onClick={handleFinish}
                disabled={!outcome}
                className="mt-auto w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium shadow-lg shadow-primary/15 disabled:opacity-40 transition-opacity"
              >
                Save Reflection
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
