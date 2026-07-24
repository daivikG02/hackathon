"use client";

import dynamic from "next/dynamic";
import { shouldUseClerk } from "@/lib/auth";
import { DemoSignIn } from "@/components/auth/demo-sign-in";

const ClerkSignUpPage = dynamic(
  () => import("@/components/auth/clerk-auth").then((m) => m.ClerkSignUpPage),
  { ssr: false }
);

export default function SignUpPage() {
  if (shouldUseClerk()) {
    return <ClerkSignUpPage />;
  }
  return <DemoSignIn mode="sign-up" />;
}
