"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = { en: "EN", es: "ES", ar: "ع" };

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 rounded-xl border border-edge bg-white/5 p-1">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => router.replace(pathname, { locale: loc })}
          className={cn(
            "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
            loc === locale ? "bg-pulse text-abyss" : "text-ink-muted hover:text-ink"
          )}
        >
          {labels[loc]}
        </button>
      ))}
    </div>
  );
}