"use client";

import dynamic from "next/dynamic";
import { shouldUseClerk } from "@/lib/auth";
import { DemoSignIn } from "@/components/auth/demo-sign-in";

const ClerkSignInPage = dynamic(
  () => import("@/components/auth/clerk-auth").then((m) => m.ClerkSignInPage),
  { ssr: false }
);

export default function SignInPage() {
  if (shouldUseClerk()) {
    return <ClerkSignInPage />;
  }
  return <DemoSignIn mode="sign-in" />;
}
