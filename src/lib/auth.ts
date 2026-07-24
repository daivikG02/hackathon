import { DEMO_USERS } from "@/lib/mock-data";
import type { UserProfile } from "@/lib/types";

export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE === "true";
}

export function hasClerkKeys(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";
  const sk = process.env.CLERK_SECRET_KEY ?? "";
  return (
    pk.startsWith("pk_") &&
    !pk.includes("xxx") &&
    pk.length > 20 &&
    sk.startsWith("sk_") &&
    !sk.includes("xxx") &&
    sk.length > 20
  );
}

export function shouldUseClerk(): boolean {
  return !isDemoMode() && hasClerkKeys();
}

export function getDemoUser(): UserProfile {
  return DEMO_USERS.you;
}

export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}
