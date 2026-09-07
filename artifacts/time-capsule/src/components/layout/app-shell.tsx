import { getStoredName } from "@/components/src/components/name-capture-popup";
import { Link, useLocation } from "wouter";
import { Home, BarChart2, Plus, History, Lock, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const SIDEBAR_W = 240;

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const userName = getStoredName();

  const navItems = [
    { href: "/", icon: Home, label: "Home", active: location === "/" },
    {
      href: "/checkin",
      icon: HeartHandshake,
      label: "Check In",
      active: location === "/checkin",
    },
    {
      href: "/insights",
      icon: BarChart2,
      label: "Insights",
      active: location === "/insights",
    },
    {
      href: "/history",
      icon: History,
      label: "History",
      active: location === "/history" || location.startsWith("/reveal"),
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-background flex">
      {/* ── Desktop sidebar ── */}
      <aside
        className="hidden md:flex fixed inset-y-0 left-0 flex-col bg-card border-r border-border/30 z-40"
        style={{ width: SIDEBAR_W }}
      >
        {/* Brand */}
        <div className="px-6 py-7 border-b border-border/20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary/15 rounded-xl flex items-center justify-center shrink-0">
              <Lock className="w-[18px] h-[18px] text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-serif font-semibold text-foreground leading-none">
                Dear Future
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                {userName
                  ? `${userName}'s private vault`
                  : "Your private vault"}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ href, icon: Icon, label, active }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
              )}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                strokeWidth={active ? 2.5 : 2}
              />
              {label}
            </Link>
          ))}
        </nav>

        {/* New Entry CTA */}
        <div className="px-4 py-5 border-t border-border/20">
          <Link
            href="/new"
            className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-medium shadow-md shadow-primary/15 hover:opacity-90 active:scale-[0.97] transition-all"
          >
            <Plus className="w-4 h-4" />
            New Entry
          </Link>
          <p className="mt-3 text-center text-[10px] text-muted-foreground/50 leading-relaxed">
            Stored privately on this device
          </p>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div
        className="flex-1 flex flex-col min-h-[100dvh]"
        style={{ marginLeft: 0 }}
      >
        {/* Desktop offset via CSS so we don't need inline style on children */}
        <div className="flex-1 flex flex-col md:ml-[240px]">
          {/* Page content — bottom-padded on mobile to clear arc nav */}
          <div className="flex-1 flex flex-col pb-[96px] md:pb-8">
            {children}
          </div>
        </div>
      </div>

      {/* ── Mobile arc bottom nav ── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div
          className="relative bg-card/95 backdrop-blur-md border-t border-border/30 rounded-t-[28px]"
          style={{ height: "76px" }}
        >
          {/* + button raised above arc */}
          <Link href="/new">
            <motion.div
              whileTap={{ scale: 0.88 }}
              className="absolute left-1/2 -translate-x-1/2 -top-[26px] bg-primary text-primary-foreground w-[52px] h-[52px] rounded-full shadow-xl shadow-primary/20 border-[3px] border-background flex items-center justify-center z-10"
            >
              <Plus className="w-5 h-5" />
            </motion.div>
          </Link>

          {navItems.map(({ href, icon: Icon, label, active }, i) => {
            const positions = [
              { left: "15%", top: "22px" },
              { left: "38%", top: "6px" },
              { left: "62%", top: "6px" },
              { left: "85%", top: "22px" },
            ];
            return (
              <Link
                key={href}
                href={href}
                style={{
                  position: "absolute",
                  left: positions[i].left,
                  top: positions[i].top,
                  transform: "translateX(-50%)",
                }}
                className="flex flex-col items-center gap-0.5 transition-colors"
              >
                <Icon
                  className={cn(
                    "w-5 h-5",
                    active ? "text-primary" : "text-muted-foreground/45",
                  )}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium leading-none",
                    active ? "text-primary" : "text-muted-foreground/45",
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
        <div
          className="bg-card/95"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 4px)" }}
        />
      </div>
    </div>
  );
}
