"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { bubbleStyleForEmotion, getSceneBackground } from "@/lib/comic-engine";
import { DEMO_USERS } from "@/lib/mock-data";
import type { Emotion } from "@/lib/types";

const STRIP_BEATS: Array<{ emotion: Emotion; line: string; sfx?: string }> = [
  { emotion: "excited", line: "We got into the finals!!", sfx: "WOW!" },
  { emotion: "sad", line: "…but I lost my sketchbook.", sfx: "sigh" },
];

const heroCharacter = DEMO_USERS.you.character;

function MiniComicStrip() {
  const [beatIndex, setBeatIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBeatIndex((i) => (i + 1) % STRIP_BEATS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-xl">
      <motion.div
        className="absolute -inset-4 rounded-3xl bg-[#00C2FF]/10 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.95, 1.02, 0.95] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.div
        className="absolute -right-6 top-8 h-32 w-32 rounded-full bg-[#FF4D6A]/15 blur-3xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />

      <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {STRIP_BEATS.map((panelBeat, i) => {
          const isActive = i === beatIndex;
          const panelScene = panelBeat.emotion === "excited" ? "night-city" : "rain";

          return (
            <motion.button
              key={panelBeat.emotion}
              type="button"
              onClick={() => setBeatIndex(i)}
              className="comic-panel-frame relative aspect-[4/5] overflow-hidden rounded-sm bg-paper text-left outline-none focus-visible:ring-2 focus-visible:ring-primary"
              animate={{
                scale: isActive ? 1 : 0.94,
                opacity: isActive ? 1 : 0.55,
                rotate: isActive ? 0 : i === 0 ? -2 : 2,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              aria-label={`Panel: ${panelBeat.line}`}
              aria-pressed={isActive}
            >
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{ background: getSceneBackground(panelScene) }}
              />
              <div className="halftone absolute inset-0 opacity-20 mix-blend-multiply" />

              <AnimatePresence mode="wait">
                {isActive && panelBeat.sfx && (
                  <motion.span
                    key={panelBeat.sfx}
                    initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
                    animate={{ scale: 1, rotate: -8, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="font-display absolute left-2 top-2 z-20 rounded-md bg-[#FFE66D] px-2 py-0.5 text-xs font-black text-ink shadow-[2px_2px_0_#12141a]"
                  >
                    {panelBeat.sfx}
                  </motion.span>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={panelBeat.line}
                  initial={{ scale: 0.85, opacity: 0, y: 8 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`speech-bubble absolute left-1/2 top-[14%] z-10 w-[78%] -translate-x-1/2 text-sm sm:text-base ${bubbleStyleForEmotion(panelBeat.emotion)}`}
                >
                  {panelBeat.line}
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 flex justify-center pb-2 pt-8">
                <ComicAvatar
                  character={heroCharacter}
                  emotion={panelBeat.emotion}
                  size="md"
                  animated={isActive}
                />
              </div>

              {isActive && (
                <motion.div
                  layoutId="panel-glow"
                  className="pointer-events-none absolute inset-0 ring-2 ring-primary/60 ring-offset-2 ring-offset-transparent"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {STRIP_BEATS.map((b, i) => (
          <button
            key={b.emotion}
            type="button"
            onClick={() => setBeatIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === beatIndex ? "w-8 bg-primary" : "w-3 bg-muted-foreground/30"
            }`}
            aria-label={`Show ${b.emotion} panel`}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 ink-grid" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#00C2FF]/8 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-32 h-80 w-80 rounded-full bg-[#FF4D6A]/8 blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="accent" className="mb-2 px-3 py-1 text-xs uppercase tracking-wider">
              Microsoft Comic Chat, reborn
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.92] tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <span className="block bg-gradient-to-r from-[#00C2FF] via-foreground to-[#FF4D6A] bg-clip-text text-transparent">
              ComicVerse
            </span>
          </motion.h1>

          <motion.p
            className="font-display max-w-lg text-2xl font-semibold leading-snug text-foreground sm:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            Every message becomes a panel.
          </motion.p>

          <motion.p
            className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            Turn group chats, DMs, and communities into living comic strips — with AI
            emotions, custom characters, and export-ready stories.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 pt-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <Button variant="default" size="lg" asChild>
              <Link href="/app">
                Open Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" onClick={scrollToDemo}>
              <Play className="h-4 w-4" />
              Watch demo
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <MiniComicStrip />
        </motion.div>
      </div>
    </section>
  );
}
