import { useCapsule } from "@/lib/use-capsule";
import { CloudRain, Sun, Search, CheckCircle2, CircleDashed, XCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function History() {
  const { revealedEntries } = useCapsule();
  const [filter, setFilter] = useState<"all" | "worry" | "hope">("all");

  const filtered = revealedEntries
    .filter(e => filter === "all" || e.type === filter)
    .sort((a, b) => new Date(b.revealedDate!).getTime() - new Date(a.revealedDate!).getTime());

  return (
    <div className="flex-1 flex flex-col pt-8 px-6 pb-6 h-full">
      <header className="mb-6">
        <h1 className="text-2xl font-serif font-medium text-foreground">History</h1>
        <p className="text-muted-foreground mt-1 text-sm">Past entries you've opened.</p>
      </header>

      {revealedEntries.length > 0 && (
        <div className="flex bg-muted p-1 rounded-lg mb-6 shrink-0">
          {(["all", "worry", "hope"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 py-1.5 text-xs font-medium rounded-md capitalize transition-colors",
                filter === f ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-80 pb-20">
          <Search className="w-10 h-10 text-muted-foreground mb-4" />
          <h2 className="text-lg font-medium text-foreground mb-1">No history yet</h2>
          <p className="text-sm text-muted-foreground">
            Revealed entries will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4 overflow-y-auto pb-8 pr-1 -mr-1">
          {filtered.map(entry => (
            <div key={entry.id} className="bg-card border rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "p-1.5 rounded-md",
                    entry.type === "worry" ? "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400" : "bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400"
                  )}>
                    {entry.type === "worry" ? <CloudRain className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{entry.category}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {format(new Date(entry.revealedDate!), "MMM d, yyyy")}
                </span>
              </div>
              
              <p className="text-sm text-foreground font-serif leading-relaxed mb-4">
                "{entry.text}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <OutcomeBadge outcome={entry.outcome!} />
                
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex flex-col items-end">
                    <span className="text-muted-foreground/60">Predicted</span>
                    <span className="font-medium text-foreground">{entry.predictedRating}</span>
                  </div>
                  <div className="w-px h-6 bg-border"></div>
                  <div className="flex flex-col items-start">
                    <span className="text-muted-foreground/60">Actual</span>
                    <span className="font-medium text-foreground">{entry.actualRating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OutcomeBadge({ outcome }: { outcome: string }) {
  if (outcome === "came_true") {
    return (
      <div className="flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 px-2.5 py-1 rounded-full">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Came true
      </div>
    );
  }
  if (outcome === "partially") {
    return (
      <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-full">
        <CircleDashed className="w-3.5 h-3.5" />
        Partially
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-full">
      <XCircle className="w-3.5 h-3.5" />
      Didn't happen
    </div>
  );
}
