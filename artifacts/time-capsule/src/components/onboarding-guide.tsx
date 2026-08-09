import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PenLine,
  Lock,
  BellRing,
  Smartphone,
  Sparkles,
  PartyPopper,
  ChevronLeft,
  ChevronRight,
  X,
  HelpCircle,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DISMISSED_KEY = "dear-future-guide-dismissed";

interface Step {
  icon: typeof PenLine;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: PenLine,
    title: "Write it down",
    description:
      "Log a worry or a hope. Give it a category and rate how intense it feels right now.",
  },
  {
    icon: Lock,
    title: "Seal it",
    description:
      "Pick a date to check back — or tie it to an event, like a game or results day. It stays sealed until then.",
  },
  {
    icon: BellRing,
    title: "Set a reminder",
    description:
      "This site won't notify you. Add a quick reminder in your phone's Calendar or Reminders app for that date, so you don't forget to come back.",
  },
  {
    icon: Smartphone,
    title: "Come back the same way",
    description:
      "Your entries are private and stored only on this device and browser. Opening the site elsewhere won't show them — so return here, on the same phone or computer.",
  },
  {
    icon: Sparkles,
    title: "See what happened",
    description:
      "When the date arrives, open the entry and record the real outcome. Over time, Insights shows how your predictions compared to reality.",
  },
];

const TOTAL_PANELS = STEPS.length + 1; // + the "all done" panel

export function OnboardingGuide() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DISMISSED_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const hide = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // ignore storage failures
    }
  };

  const reopen = () => {
    setDirection(1);
    setStep(0);
    setDismissed(false);
    try {
      localStorage.setItem(DISMISSED_KEY, "false");
    } catch {
      // ignore storage failures
    }
  };

  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(TOTAL_PANELS - 1, s + 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const redo = () => {
    setDirection(-1);
    setStep(0);
  };

  if (dismissed) {
    return (
      <button
        onClick={reopen}
        className="mt-8 flex items-center gap-1.5 text-[12px] text-muted-foreground/70 hover:text-foreground transition-colors mx-auto"
      >
        <HelpCircle className="w-3.5 h-3.5" />
        How this works
      </button>
    );
  }

  const isDonePanel = step === STEPS.length;
  const current = !isDonePanel ? STEPS[step] : null;
  const Icon = current?.icon ?? PartyPopper;

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  return (
    <div
      className={cn(
        "mt-8 relative overflow-hidden rounded-[28px] px-5 py-4",
        "bg-white/35 backdrop-blur-xl border border-white/50",
        "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.15)]",
      )}
    >
      {/* subtle glass sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />

      <button
        onClick={hide}
        aria-label="Hide guide"
        className="absolute top-3 right-3 text-muted-foreground/50 hover:text-muted-foreground transition-colors z-10"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="relative min-h-[92px]">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-3 pr-6"
          >
            <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              {!isDonePanel ? (
                <>
                  <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-0.5">
                    Step {step + 1} of {STEPS.length}
                  </p>
                  <h3 className="text-sm font-medium text-foreground leading-snug">
                    {current!.title}
                  </h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mt-1">
                    {current!.description}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wide mb-0.5">
                    All set
                  </p>
                  <h3 className="text-sm font-medium text-foreground leading-snug">
                    You're all done
                  </h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mt-1">
                    That's how it works. Go log your first worry or hope —
                    you can revisit these steps anytime.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative flex items-center justify-between mt-4 pt-3 border-t border-white/40">
        <div className="flex items-center gap-1.5">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === step
                  ? "w-4 bg-primary"
                  : isDonePanel
                    ? "w-1.5 bg-primary/50"
                    : "w-1.5 bg-border",
              )}
            />
          ))}
          <div
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              isDonePanel ? "w-4 bg-primary" : "w-1.5 bg-border",
            )}
          />
        </div>

        <div className="flex items-center gap-2">
          {!isDonePanel && step > 0 && (
            <button
              onClick={goBack}
              className="flex items-center gap-1 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Back
            </button>
          )}
          {isDonePanel ? (
            <button
              onClick={redo}
              className="flex items-center gap-1.5 text-[13px] font-medium text-primary-foreground bg-primary rounded-full px-3.5 py-1.5 hover:opacity-90 transition-opacity"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Redo
            </button>
          ) : (
            <button
              onClick={goNext}
              className="flex items-center gap-1 text-[13px] font-medium text-primary-foreground bg-primary rounded-full px-3.5 py-1.5 hover:opacity-90 transition-opacity"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}