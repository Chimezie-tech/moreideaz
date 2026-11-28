import { getTranslations } from "next-intl/server";
import { Card } from "@/components/ui/card";

export default async function StubPage() {
  const t = await getTranslations("dashboard");
  return (
    <Card className="grid min-h-64 place-items-center p-10 text-center text-sm text-ink-muted">
      {t("stubText")}
    </Card>
  );
}