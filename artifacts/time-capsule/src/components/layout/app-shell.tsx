import { Link, useLocation } from "wouter";
import { Home, BarChart2, Plus, History } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center">
      <div className="w-full max-w-[430px] flex-1 flex flex-col relative pb-28 bg-background overflow-x-hidden">
        {children}
      </div>

      {/* Arc Bottom Navigation */}
      <div className="fixed bottom-0 w-full max-w-[430px] z-50">
        {/* Nav background */}
        <div
          className="relative bg-card/95 backdrop-blur-md border-t border-border/30 rounded-t-[28px]"
          style={{ height: "76px" }}
        >
          {/* Central + Button — raised above the bar at the apex of the arc */}
          <Link href="/new">
            <motion.div
              whileTap={{ scale: 0.88 }}
              className="absolute left-1/2 -translate-x-1/2 -top-[26px] bg-primary text-primary-foreground w-[52px] h-[52px] rounded-full shadow-xl shadow-primary/20 border-[3px] border-background flex items-center justify-center z-10"
            >
              <Plus className="w-5 h-5" />
            </motion.div>
          </Link>

          {/*
            Arc positions (r=65px, + center at y=-26px from nav top):
              Home    — 60° left of down  → x: center-56px, y from nav top: 7px
              Insights— straight down     → x: center,      y from nav top: 39px
              History — 60° right of down → x: center+56px, y from nav top: 7px
          */}
          <ArcNavItem
            href="/"
            icon={Home}
            label="Home"
            active={location === "/"}
            style={{ position: "absolute", left: "28%", top: "9px", transform: "translateX(-50%)" }}
          />

          <ArcNavItem
            href="/insights"
            icon={BarChart2}
            label="Insights"
            active={location === "/insights"}
            style={{ position: "absolute", left: "50%", top: "42px", transform: "translateX(-50%)" }}
          />

          <ArcNavItem
            href="/history"
            icon={History}
            label="History"
            active={location === "/history" || location.startsWith("/reveal")}
            style={{ position: "absolute", left: "72%", top: "9px", transform: "translateX(-50%)" }}
          />
        </div>

        {/* Safe-area spacer */}
        <div
          className="bg-card/95"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 4px)" }}
        />
      </div>
    </div>
  );
}

function ArcNavItem({
  href,
  icon: Icon,
  label,
  active,
  style,
}: {
  href: string;
  icon: any;
  label: string;
  active: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <Link href={href} style={style} className="flex flex-col items-center gap-0.5 transition-colors">
      <Icon
        className={cn("w-5 h-5", active ? "text-primary" : "text-muted-foreground/45")}
        strokeWidth={active ? 2.5 : 2}
      />
      <span
        className={cn(
          "text-[10px] font-medium leading-none",
          active ? "text-primary" : "text-muted-foreground/45"
        )}
      >
        {label}
      </span>
    </Link>
  );
}
