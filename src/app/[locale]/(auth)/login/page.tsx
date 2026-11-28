import { getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AuthForm } from "@/components/auth/auth-form";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getCurrentUser();
    if (user) redirect({ href: "/dashboard", locale });
  const t = await getTranslations("auth");
  return (
    <div className="bg-grid grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center font-display text-3xl font-bold">{t("title")}</h1>
        <p className="mb-8 text-center text-sm text-ink-muted">{t("subtitle")}</p>
        <AuthForm />
      </div>
    </div>
  );
}