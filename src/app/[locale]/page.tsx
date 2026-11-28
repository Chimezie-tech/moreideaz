import { ArrowRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GlassPanel } from "@/components/ui/glass-panel";

export default async function LandingPage() {
  const t = await getTranslations();

  return (
    <div className="relative min-h-screen">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <SiteHeader />

      <main className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/5 px-4 py-1.5 text-xs font-medium text-pulse">
          <Sparkles size={14} /> {t("hero.badge")}
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-bold leading-tight md:text-6xl">
          {t("hero.title")}{" "}
          <span className="bg-gradient-to-r from-pulse to-pulse-soft bg-clip-text text-transparent">
            {t("hero.titleAccent")}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-muted">
          {t("hero.subtitle")}
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button size="lg">
            {t("hero.ctaPrimary")} <ArrowRight size={16} />
          </Button>
          <Button variant="outline" size="lg">{t("hero.ctaSecondary")}</Button>
        </div>

        {/* Cockpit preview — the "wow" moment */}
        <GlassPanel className="mx-auto mt-16 max-w-4xl p-6 text-start">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4">
              <p className="text-xs text-ink-muted">{t("preview.pnl")}</p>
              <p className="mt-1 font-display text-2xl font-bold text-gain">+€4,280</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-ink-muted">{t("preview.winRate")}</p>
              <p className="mt-1 font-display text-2xl font-bold">61.4%</p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-ink-muted">{t("preview.trades")}</p>
              <p className="mt-1 font-display text-2xl font-bold">132</p>
            </Card>
          </div>

          <Card className="mt-4 border-pulse/30 bg-pulse/5 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-pulse">
              <Sparkles size={14} /> {t("preview.ai")}
            </p>
            <p className="mt-2 text-sm text-ink">{t("preview.aiText")}</p>
          </Card>
        </GlassPanel>
      </main>

      <footer className="border-t border-edge py-8 text-center text-xs text-ink-muted">
        © 2026 EdgeDesk. {t("footer.rights")}
      </footer>
    </div>
  );
}