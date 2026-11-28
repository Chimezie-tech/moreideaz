import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function requireUser(locale: string) {
  const user = await getCurrentUser();
  if (!user) redirect({ href: "/login", locale });
  return user;
}