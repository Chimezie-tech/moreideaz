"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError(t("error"));
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <Card className="p-8">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-ink-muted">{t("email")}</label>
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@edgedesk.io" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-ink-muted">{t("password")}</label>
          <Input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        {error && <p className="text-sm text-loss">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {isSignUp ? t("signUp") : t("signIn")}
        </Button>
      </form>
      <button
        onClick={() => setIsSignUp((v) => !v)}
        className="mt-4 w-full text-center text-xs text-ink-muted hover:text-pulse"
      >
        {isSignUp ? t("switchToSignIn") : t("switchToSignUp")}
      </button>
    </Card>
  );
}