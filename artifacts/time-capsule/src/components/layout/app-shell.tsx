import { Link, useLocation } from "wouter";
import { Home, BarChart2, Plus, History } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center">
      <div className="w-full max-w-[430px] flex-1 flex flex-col relative pb-24 shadow-2xl shadow-black/5 bg-background overflow-x-hidden">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 w-full max-w-[430px] mx-auto bg-card border-t border-border flex justify-between px-6 items-center h-16 pb-safe z-50">
        <NavItem href="/" icon={Home} label="Home" active={location === "/"} />
        <NavItem
          href="/insights"
          icon={BarChart2}
          label="Insights"
          active={location === "/insights"}
        />

        <Link href="/new" className="flex flex-col items-center justify-center -mt-8 relative group">
          <div className="bg-primary text-primary-foreground p-3.5 rounded-full shadow-lg shadow-primary/30 transition-transform active:scale-95 group-hover:bg-primary/90">
            <Plus className="w-6 h-6" />
          </div>
        </Link>

        <NavItem
          href="/history"
          icon={History}
          label="History"
          active={location === "/history" || location.startsWith("/reveal")}
        />
        {/* Invisible spacer to balance the flex if we wanted 5 items, but we have 4 (Home, Insights, New, History). New is absolute visually but takes space in flex? Actually no, New is flex-col so it takes space. 
            So we have 4 flex items. They distribute nicely. */}
      </div>
    </div>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string;
  icon: any;
  label: string;
  active: boolean;
}) {
  return (
    <Link href={href} className="flex flex-col items-center justify-center gap-1 min-w-[64px] text-muted-foreground transition-colors hover:text-foreground">
      <Icon
        className={cn("w-5 h-5", active ? "text-primary" : "text-muted-foreground/60")}
        strokeWidth={active ? 2.5 : 2}
      />
      <span
        className={cn(
          "text-[10px] font-medium transition-colors",
          active ? "text-primary" : "text-muted-foreground/60"
        )}
      >
        {label}
      </span>
    </Link>
  );
}
