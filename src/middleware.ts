import { NextResponse } from "next/server";

/**
 * Demo mode: open middleware (no auth gate).
 * Production: set NEXT_PUBLIC_DEMO_MODE=false and real Clerk keys,
 * then swap this file for clerkMiddleware from @clerk/nextjs/server.
 */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
