"use client";

import Link from "next/link";
import { Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { getDemoUser } from "@/lib/auth";

interface DemoSignInProps {
  mode?: "sign-in" | "sign-up";
}

export function DemoSignIn({ mode = "sign-in" }: DemoSignInProps) {
  const user = getDemoUser();
  const isSignUp = mode === "sign-up";

  return (
    <div className="ink-grid flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="glass w-full max-w-md rounded-3xl p-8 text-center">
        <div className="mb-6 flex justify-center">
          <ComicAvatar character={user.character} size="xl" />
        </div>

        <Badge variant="accent" className="mb-3">
          Demo Mode
        </Badge>

        <h1 className="font-display mb-2 text-3xl font-bold tracking-tight">
          {isSignUp ? "Join ComicVerse" : "Welcome to ComicVerse"}
        </h1>

        <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
          {isSignUp
            ? "Create your comic persona and start inking conversations — no account needed in demo mode."
            : "Turn chats into living comic panels. Demo mode runs fully offline with mock data."}
        </p>

        <div className="space-y-3">
          <Button asChild size="lg" className="w-full" variant="default">
            <Link href="/app">
              <Sparkles className="size-4" />
              {isSignUp ? "Start as Ink Pilot" : "Enter Demo App"}
            </Link>
          </Button>

          <Button asChild size="lg" className="w-full" variant="outline">
            <Link href={isSignUp ? "/sign-in" : "/sign-up"}>
              {isSignUp ? "Already have an account?" : "New here? Create persona"}
            </Link>
          </Button>
        </div>

        <div className="text-muted-foreground mt-8 flex items-center justify-center gap-2 text-xs">
          <Zap className="size-3.5 text-primary" />
          <span>NEXT_PUBLIC_DEMO_MODE=true — Clerk & Supabase optional</span>
        </div>
      </div>
    </div>
  );
}
