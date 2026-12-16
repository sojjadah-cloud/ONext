import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Password gate for the registration section. The password lives in REGISTRATION_PASSWORD on the server only;
 * the browser receives a signed, expiring, httpOnly cookie. Without the variable the section stays closed.
 */
const COOKIE = "onext_registration";
const HOURS = 8;
const secret = () => process.env.REGISTRATION_PASSWORD || null;
const digest = (v: string) => createHash("sha256").update(v).digest();
/** The password keys the signature, so changing it ends every open session. */
const sign = (expires: string, key: string) => createHmac("sha256", digest(`onext-session:${key}`)).update(expires).digest("hex");

export const isConfigured = () => secret() !== null;
export const passwordMatches = (input: string) => {
  const key = secret();
  return key !== null && timingSafeEqual(digest(input), digest(key));
};

export async function grantAccess() {
  const expires = String(Date.now() + HOURS * 3_600_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, secret()!)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/nominate", maxAge: HOURS * 3600,
  });
}
export async function revokeAccess() {
  (await cookies()).delete({ name: COOKIE, path: "/nominate" });
}
export async function hasAccess() {
  const key = secret();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!key || !expires || !signature || !(Number(expires) > Date.now())) return false;
  return timingSafeEqual(digest(signature), digest(sign(expires, key)));
}
