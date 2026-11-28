import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card } from "@/components/ui/card";

export default async function DashboardHome() {
  const t = await getTranslations("dashboard");

  const kpis = [
    { label: t("kpi.pnl"), value: "+€4,280", accent: "text-gain" },
    { label: t("kpi.winRate"), value: "61.4%", accent: "" },
    { label: t("kpi.trades"), value: "132", accent: "" },
    { label: t("kpi.bestDay"), value: "Tue", accent: "" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="p-5">
            <p className="text-xs text-ink-muted">{k.label}</p>
            <p className={`mt-1 font-display text-2xl font-bold ${k.accent}`}>{k.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <p className="mb-4 text-sm font-semibold">{t("equityTitle")}</p>
        <svg viewBox="0 0 300 80" className="h-28 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,60 C30,55 45,40 70,42 C95,44 110,30 140,32 C170,34 185,20 215,22 C245,24 260,12 300,10 L300,80 L0,80 Z" fill="url(#eq)" />
          <path d="M0,60 C30,55 45,40 70,42 C95,44 110,30 140,32 C170,34 185,20 215,22 C245,24 260,12 300,10" fill="none" stroke="#2dd4bf" strokeWidth="2" />
        </svg>
      </Card>

      <Card className="border-pulse/30 bg-pulse/5 p-6">
        <p className="flex items-center gap-2 text-xs font-semibold text-pulse">
          <Sparkles size={14} /> {t("aiTitle")}
        </p>
        <p className="mt-2 text-sm">{t("aiText")}</p>
      </Card>
    </div>
  );
}