import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartHandshake,
  ArrowRight,
  RotateCcw,
  Phone,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  WORRY_CATEGORIES,
  GENERAL_TIPS,
  containsCrisisLanguage,
  detectCategory,
} from "@/lib/checkin-data";

type Duration = "hours" | "days" | "week" | "longer";
type Frequency = "rarely" | "sometimes" | "often" | "constantly";

const DURATION_OPTIONS: { value: Duration; label: string }[] = [
  { value: "hours", label: "A few hours" },
  { value: "days", label: "A few days" },
  { value: "week", label: "About a week" },
  { value: "longer", label: "Longer than that" },
];

const FREQUENCY_OPTIONS: { value: Frequency; label: string }[] = [
  { value: "rarely", label: "Rarely" },
  { value: "sometimes", label: "Sometimes" },
  { value: "often", label: "Often" },
  { value: "constantly", label: "Almost constantly" },
];

export default function CheckIn() {
  const [duration, setDuration] = useState<Duration | null>(null);
  const [frequency, setFrequency] = useState<Frequency | null>(null);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = duration && frequency && text.trim().length > 0;
  const isCrisis = submitted && containsCrisisLanguage(text);
  const category = submitted && !isCrisis ? detectCategory(text) : null;
  const tips = category ? category.tips : GENERAL_TIPS;

  const reset = () => {
    setDuration(null);
    setFrequency(null);
    setText("");
    setSubmitted(false);
  };

  return (
    <div className="flex-1 flex flex-col pt-10 px-5 md:px-10 lg:px-16 md:pt-12 pb-4 max-w-2xl mx-auto w-full">
      <header className="mb-7 text-center">
        <h1 className="text-[26px] md:text-3xl font-serif font-medium tracking-tight text-foreground leading-tight">
          Check In
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
          A quick way to name what's bothering you and get a few concrete
          ideas — not a diagnosis, just a starting point.
        </p>
      </header>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-card border border-border/40 rounded-2xl px-5 py-5 shadow-sm space-y-6"
          >
            <div>
              <p className="text-sm font-medium text-foreground mb-2.5">
                How long has this been on your mind?
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setDuration(opt.value)}
                    className={cn(
                      "text-[13px] font-medium rounded-xl px-3 py-2.5 border transition-colors text-left",
                      duration === opt.value
                        ? "bg-primary/12 border-primary/40 text-primary"
                        : "bg-muted/30 border-border/30 text-muted-foreground hover:bg-muted/50",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2.5">
                How often do you find yourself thinking about it?
              </p>
              <div className="grid grid-cols-2 gap-2">
                {FREQUENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFrequency(opt.value)}
                    className={cn(
                      "text-[13px] font-medium rounded-xl px-3 py-2.5 border transition-colors text-left",
                      frequency === opt.value
                        ? "bg-primary/12 border-primary/40 text-primary"
                        : "bg-muted/30 border-border/30 text-muted-foreground hover:bg-muted/50",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2.5">
                What's on your mind? (a sentence or two is enough)
              </p>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                placeholder="e.g. I have a huge test on Friday and I keep imagining failing it..."
                className="w-full rounded-xl border border-border/40 bg-background/60 px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
            </div>

            <button
              onClick={() => setSubmitted(true)}
              disabled={!canSubmit}
              className={cn(
                "w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-opacity",
                canSubmit
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-muted text-muted-foreground/50 cursor-not-allowed",
              )}
            >
              See what might help
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : isCrisis ? (
          <motion.div
            key="crisis"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-destructive/30 rounded-2xl px-5 py-6 shadow-sm text-center"
          >
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <HeartHandshake className="w-5 h-5 text-destructive" />
            </div>
            <h2 className="text-base font-medium text-foreground mb-2">
              This sounds serious, and you deserve real support right now
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              What you're describing is more than this app can help with —
              please reach out to one of these right now, or talk to a
              trusted adult.
            </p>
            <div className="space-y-2.5 text-left">
              <a
                href="tel:988"
                className="flex items-center gap-3 bg-muted/40 rounded-xl px-4 py-3 hover:bg-muted/60 transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Call or text 988
                  </p>
                  <p className="text-xs text-muted-foreground">
                    988 Suicide & Crisis Lifeline — free, 24/7
                  </p>
                </div>
              </a>
              <a
                href="sms:741741"
                className="flex items-center gap-3 bg-muted/40 rounded-xl px-4 py-3 hover:bg-muted/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Text HOME to 741741
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Crisis Text Line — free, 24/7
                  </p>
                </div>
              </a>
            </div>
            <button
              onClick={reset}
              className="mt-6 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Go back
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {category && (
              <div className="bg-primary/8 border border-primary/20 rounded-2xl px-4 py-3 text-[13px] text-muted-foreground">
                This sounds like it falls under{" "}
                <span className="font-medium text-primary">
                  {category.label}
                </span>{" "}
                — here are a few ideas that tend to help with that.
              </div>
            )}

            {tips.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-card border border-border/40 rounded-2xl px-4 py-3.5 shadow-sm"
              >
                <h3 className="text-sm font-medium text-foreground mb-1">
                  {tip.title}
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}

            <button
              onClick={reset}
              className="w-full flex items-center justify-center gap-1.5 mt-2 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Check in about something else
            </button>

            <p className="text-[11px] text-muted-foreground/50 text-center leading-relaxed pt-2">
              This is general guidance, not medical or mental health advice.
              If this feeling persists, talking to a school counselor or a
              trusted adult is a good next step.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
