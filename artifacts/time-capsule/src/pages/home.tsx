import { useCapsule } from "@/lib/use-capsule";
import { isBefore, startOfDay, differenceInDays } from "date-fns";
import { Link } from "wouter";
import { Lock, Mail, Unlock, CloudRain, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Home() {
  const { entries, lockedEntries } = useCapsule();
  const today = startOfDay(new Date());

  const readyToOpen = lockedEntries.filter((e) =>
    isBefore(new Date(e.revealDate), today) || new Date(e.revealDate).getTime() === today.getTime()
  );
  const stillLocked = lockedEntries.filter(
    (e) => !isBefore(new Date(e.revealDate), today) && new Date(e.revealDate).getTime() !== today.getTime()
  );

  // True empty: no entries of any kind have ever been created
  const trulyEmpty = entries.length === 0;

  return (
    <div className="flex-1 flex flex-col pt-8 px-6 pb-6">
      <header className="mb-8">
        <h1 className="text-2xl font-serif font-medium text-foreground">
          Your Time Capsule
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          A quiet place to store what you fear and what you hope for.
        </p>
      </header>

      {trulyEmpty ? (
        // No entries at all — show full empty state with CTA
        <div className="flex-1 flex flex-col items-center justify-center text-center mt-12 mb-12 opacity-80">
          <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-medium text-foreground mb-2">
            Nothing locked away yet
          </h2>
          <p className="text-sm text-muted-foreground max-w-[250px] mb-6">
            Write down a worry or a hope, and see how you feel when it's time to open it.
          </p>
          <Link
            href="/new"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium shadow-sm active:scale-95 transition-transform"
          >
            Create first entry
          </Link>
        </div>
      ) : lockedEntries.length === 0 ? (
        // Entries exist but all have been revealed — quiet "all clear" message
        <div className="flex-1 flex flex-col items-center justify-center text-center mt-12 mb-12 opacity-70">
          <div className="w-20 h-20 bg-muted/40 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-muted-foreground/60" />
          </div>
          <h2 className="text-lg font-medium text-foreground mb-2">
            Nothing sealed right now
          </h2>
          <p className="text-sm text-muted-foreground max-w-[250px]">
            All your entries have been opened. Add something new whenever you're ready.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {readyToOpen.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-primary flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Ready to open
              </h3>
              <div className="space-y-3">
                {readyToOpen.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} isReady />
                ))}
              </div>
            </div>
          )}

          {stillLocked.length > 0 && (
            <div className="space-y-3 mt-8">
              <h3 className="text-sm font-medium text-muted-foreground">
                Sealed for later
              </h3>
              <div className="space-y-3">
                {stillLocked.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} isReady={false} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function EntryCard({ entry, isReady }: { entry: any; isReady: boolean }) {
  const daysUntil = differenceInDays(new Date(entry.revealDate), startOfDay(new Date()));

  const isWorry = entry.type === "worry";
  const Icon = isWorry ? CloudRain : Sun;

  return (
    <Link href={isReady ? `/reveal/${entry.id}` : "#"}>
      <motion.div
        whileTap={isReady ? { scale: 0.98 } : {}}
        className={cn(
          "relative overflow-hidden p-5 rounded-2xl border transition-all duration-300 flex flex-col gap-3",
          isReady
            ? "bg-card border-primary/30 shadow-[0_0_20px_-5px_rgba(var(--ring),0.2)] cursor-pointer"
            : "bg-muted/30 border-transparent opacity-80 cursor-default"
        )}
      >
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "p-2 rounded-full",
                isWorry ? "bg-slate-500/10 text-slate-600 dark:text-slate-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
              )}
            >
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {entry.category}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs font-medium bg-background px-2 py-1 rounded-full shadow-sm">
            {isReady ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary">Open now</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">
                  {daysUntil === 1 ? "1 day" : `${daysUntil} days`}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="pt-2">
          {entry.eventLabel ? (
            <p className="text-base font-serif font-medium text-foreground">
              A {entry.type} regarding {entry.eventLabel}
            </p>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-muted-foreground/20 rounded-full" />
              </div>
              <span className="text-xs text-muted-foreground italic">sealed</span>
            </div>
          )}
        </div>

        {isReady && (
          <div className="absolute -right-4 -bottom-4 opacity-[0.03] pointer-events-none">
            <Mail className="w-32 h-32" />
          </div>
        )}
      </motion.div>
    </Link>
  );
}
