"use client";

import { Activity, BookOpen, LayoutDashboard, Radio, Settings, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", icon: LayoutDashboard, key: "dashboard" },
  { href: "/journal", icon: BookOpen, key: "journal" },
  { href: "/alerts", icon: Radio, key: "alerts" },
  { href: "/sentiment", icon: Sparkles, key: "sentiment" },
  { href: "/settings", icon: Settings, key: "settings" },
] as const;

export function DashboardSidebar() {
  const t = useTranslations("dashboard.nav");
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-e border-edge bg-surface/40 p-4 md:flex">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-2 font-display text-lg font-bold">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-pulse/15 text-pulse">
          <Activity size={18} />
        </span>
        EdgeDesk
      </Link>

      <nav className="space-y-1">
        {items.map(({ href, icon: Icon, key }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              pathname.startsWith(href)
                ? "bg-pulse/10 text-pulse"
                : "text-ink-muted hover:bg-white/5 hover:text-ink"
            )}
          >
            <Icon size={16} /> {t(key)}
          </Link>
        ))}
      </nav>
    </aside>
  );
}