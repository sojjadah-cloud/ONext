"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { grantAccess, isConfigured, passwordMatches, revokeAccess } from "@/lib/access";

/** Slows guessing on a single server. Move to a shared store when running more than one instance. */
const attempts = new Map<string, { count: number; until: number }>();
const LIMIT = 5;
const WINDOW = 10 * 60_000;

export async function enter(_: string | null, form: FormData): Promise<string | null> {
  if (!isConfigured()) return "التسجيل مغلق حاليًا.";
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until < now) attempts.delete(key);
  const seen = attempts.get(ip) ?? { count: 0, until: now + WINDOW };
  if (seen.count >= LIMIT) return "محاولات كثيرة. حاول مرة أخرى بعد عشر دقائق.";

  const password = form.get("password");
  if (typeof password !== "string" || !password) return "اكتب كلمة المرور.";
  if (password.length > 200 || !passwordMatches(password)) {
    attempts.set(ip, { ...seen, count: seen.count + 1 });
    return "كلمة المرور غير صحيحة.";
  }
  attempts.delete(ip);
  await grantAccess();
  redirect("/nominate");
}

export async function leave() {
  await revokeAccess();
  redirect("/nominate");
}
