import { Activity } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";

export async function SiteHeader() {
  const t = await getTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-abyss/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-pulse/15 text-pulse">
            <Activity size={18} />
          </span>
          EdgeDesk
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-ink-muted md:flex">
          <Link href="/#features" className="hover:text-ink">{t("features")}</Link>
          <Link href="/#pricing" className="hover:text-ink">{t("pricing")}</Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
            {t("login")}
          </Button>
          <Button size="sm">{t("getStarted")}</Button>
        </div>
      </div>
    </header>
  );
}