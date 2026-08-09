import { useCapsule } from "@/lib/use-capsule";
import { OnboardingGuide } from "@/components/onboarding-guide";
import { useRotatingInsight } from "@/lib/use-rotating-insight";
import { useRandomFact } from "@/lib/use-random-fact";
import { isBefore, startOfDay, differenceInDays, format } from "date-fns";
import { Link } from "wouter";
import {
  Lock,
  Mail,
  Unlock,
  CloudRain,
  Sun,
  Sparkles,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Home() {
  const { entries, lockedEntries, streak } = useCapsule();
  const insightText = useRotatingInsight(entries, streak);
  const factText = useRandomFact();
  const today = startOfDay(new Date());

  const readyToOpen = lockedEntries.filter(
    (e) =>
      isBefore(new Date(e.revealDate), today) ||
      new Date(e.revealDate).getTime() === today.getTime(),
  );
  const stillLocked = lockedEntries.filter(
    (e) =>
      !isBefore(new Date(e.revealDate), today) &&
      new Date(e.revealDate).getTime() !== today.getTime(),
  );

  const trulyEmpty = entries.length === 0;

  return (
    <div className="flex-1 flex flex-col pt-10 px-5 md:px-10 lg:px-16 md:pt-12 pb-4 max-w-5xl mx-auto w-full">
      {/* ── Header ── */}
      <header className="mb-7 text-center md:text-left px-2 md:px-0">
        <h1 className="text-[26px] md:text-3xl font-serif font-medium tracking-tight text-foreground leading-tight">
          Dear Future
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
          A quiet place to store what you fear and what you hope for.
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 bg-muted/40 border border-border/30 rounded-full px-3 py-1 text-[11px] text-muted-foreground/70">
          <ShieldCheck className="w-3 h-3" />
          <span>Stored only on this device — nobody else can see it</span>
        </div>
      </header>

      {/* ── Info cards — side by side on desktop ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        <div className="flex items-start gap-3 bg-card border border-border/40 rounded-2xl px-4 py-3.5 shadow-sm">
          <div className="w-7 h-7 rounded-full bg-muted/60 flex items-center justify-center shrink-0 mt-0.5">
            <BookOpen className="w-3.5 h-3.5 text-muted-foreground/70" />
          </div>
          <p className="text-[13px] text-muted-foreground/90 leading-relaxed pt-0.5">
            {factText}
          </p>
        </div>

        {entries.length > 0 ? (
          <div className="flex items-start gap-3 bg-primary/8 border border-primary/20 rounded-2xl px-4 py-3.5">
            <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-3.5 h-3.5 text-primary/80" />
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed pt-0.5">
              {insightText}
            </p>
          </div>
        ) : (
          /* Placeholder to keep grid symmetrical when no insight */
          <div className="hidden md:block" />
        )}
      </div>

      {/* ── States ── */}
      {trulyEmpty ? (
        <EmptyState />
      ) : lockedEntries.length === 0 ? (
        <AllOpenedState />
      ) : (
        <div className="space-y-8">
          {readyToOpen.length > 0 && (
            <section className="space-y-3">
              <SectionLabel
                dot
                pulse
                color="text-primary"
                label="Ready to open"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {readyToOpen.map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <EntryCard entry={entry} isReady />
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {stillLocked.length > 0 && (
            <section className="space-y-3">
              <SectionLabel
                color="text-muted-foreground/60"
                label="Sealed for later"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {stillLocked.map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <EntryCard entry={entry} isReady={false} />
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <OnboardingGuide />
    </div>
  );
}

function SectionLabel({
  label,
  color,
  dot,
  pulse,
}: {
  label: string;
  color: string;
  dot?: boolean;
  pulse?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2 px-0.5", color)}>
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full bg-current",
            pulse && "animate-pulse",
          )}
        />
      )}
      <span className="text-xs font-semibold uppercase tracking-widest">
        {label}
      </span>
      <div className="flex-1 h-px bg-current opacity-15 ml-1" />
    </div>
  );
}

function EntryCard({ entry, isReady }: { entry: any; isReady: boolean }) {
  const daysUntil = differenceInDays(
    new Date(entry.revealDate),
    startOfDay(new Date()),
  );
  const isWorry = entry.type === "worry";
  const Icon = isWorry ? CloudRain : Sun;

  const card = (
    <motion.div
      whileTap={isReady ? { scale: 0.975 } : {}}
      className={cn(
        "relative overflow-hidden rounded-2xl border transition-all duration-300 h-full",
        isReady
          ? "bg-card border-primary/25 shadow-[0_0_28px_-6px_hsl(162_30%_52%_/_0.18)] cursor-pointer hover:shadow-[0_0_32px_-4px_hsl(162_30%_52%_/_0.25)] hover:border-primary/40"
          : "bg-card/50 border-border/30 cursor-default",
      )}
    >
      {/* Left colour accent strip */}
      <div
        className={cn(
          "absolute left-0 inset-y-0 w-[3px] rounded-l-2xl",
          isReady
            ? "bg-primary/60"
            : isWorry
              ? "bg-slate-400/25"
              : "bg-amber-400/25",
        )}
      />

      <div className="pl-5 pr-4 py-4">
        {/* Top row */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center",
                isWorry
                  ? "bg-slate-500/15 text-slate-400"
                  : "bg-amber-500/15 text-amber-400",
              )}
            >
              <Icon className="w-3.5 h-3.5" />
            </div>
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-wider",
                isReady ? "text-muted-foreground" : "text-muted-foreground/50",
              )}
            >
              {entry.category}
            </span>
          </div>

          <div
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
              isReady
                ? "bg-primary/12 text-primary"
                : "bg-muted/50 text-muted-foreground/50",
            )}
          >
            {isReady ? (
              <>
                <Unlock className="w-3 h-3" />
                Open now
              </>
            ) : (
              <>
                <Lock className="w-3 h-3" />
                {daysUntil === 1 ? "1 day" : `${daysUntil} days`}
              </>
            )}
          </div>
        </div>

        {/* Content */}
        {entry.eventLabel ? (
          <p
            className={cn(
              "font-serif text-[15px] leading-snug",
              isReady ? "text-foreground" : "text-foreground/45",
            )}
          >
            A {entry.type} regarding{" "}
            <span className="italic">{entry.eventLabel}</span>
          </p>
        ) : (
          <div className="flex items-center gap-2.5">
            <div className="flex-1 h-1.5 bg-muted/60 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full w-2/5 rounded-full",
                  isReady ? "bg-primary/25" : "bg-muted-foreground/15",
                )}
              />
            </div>
            <span
              className={cn(
                "text-[11px] italic",
                isReady
                  ? "text-muted-foreground/70"
                  : "text-muted-foreground/30",
              )}
            >
              sealed
            </span>
          </div>
        )}

        {/* Footer line */}
        <p
          className={cn(
            "mt-2.5 text-[11px]",
            isReady ? "text-primary/70" : "text-muted-foreground/35",
          )}
        >
          {isReady
            ? "Tap to open your capsule"
            : `Opens ${format(new Date(entry.revealDate), "MMM d, yyyy")}`}
        </p>
      </div>

      {isReady && (
        <div className="absolute -right-3 -bottom-3 opacity-[0.04] pointer-events-none">
          <Mail className="w-28 h-28" />
        </div>
      )}
    </motion.div>
  );

  return isReady ? (
    <Link href={`/reveal/${entry.id}`} className="block h-full">
      {card}
    </Link>
  ) : (
    card
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
      <div className="relative mb-6">
        <div className="w-20 h-20 bg-muted/40 rounded-full flex items-center justify-center">
          <Mail className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
          <Lock className="w-3 h-3 text-primary/70" />
        </div>
      </div>
      <h2 className="text-lg font-serif font-medium text-foreground mb-2">
        Nothing locked away yet
      </h2>
      <p className="text-sm text-muted-foreground max-w-[240px] mb-7 leading-relaxed">
        Write down a worry or a hope, and see how you feel when it's time to
        open it.
      </p>
      <Link
        href="/new"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-primary/20 active:scale-95 transition-transform"
      >
        Create first entry
      </Link>
    </div>
  );
}

function AllOpenedState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center py-10 opacity-70">
      <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mb-5">
        <Mail className="w-8 h-8 text-muted-foreground/50" />
      </div>
      <h2 className="text-lg font-serif font-medium text-foreground mb-2">
        Nothing sealed right now
      </h2>
      <p className="text-sm text-muted-foreground max-w-[240px] leading-relaxed">
        All your entries have been opened. Add something new whenever you're
        ready.
      </p>
    </div>
  );
}
