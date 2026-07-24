"use client";

import { SignIn, SignUp } from "@clerk/nextjs";

export function ClerkSignInPage() {
  return (
    <div className="ink-grid flex min-h-screen items-center justify-center p-4">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
    </div>
  );
}

export function ClerkSignUpPage() {
  return (
    <div className="ink-grid flex min-h-screen items-center justify-center p-4">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
    </div>
  );
}
