"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ComicPanelView } from "@/components/comic/comic-strip";
import {
  bubbleStyleForEmotion,
  detectEmotion,
  emotionFace,
} from "@/lib/comic-engine";
import { DEMO_USERS } from "@/lib/mock-data";
import type { ComicPanel, Emotion } from "@/lib/types";

const SUGGESTIONS = [
  "I'm so excited for tonight!!",
  "I failed the exam…",
  "Wait, what do you mean???",
  "I love this community ❤️",
];

const EMOTION_COLORS: Record<Emotion, string> = {
  neutral: "bg-muted text-muted-foreground",
  happy: "bg-primary/15 text-primary",
  excited: "bg-[#FFE66D]/20 text-[#FFE66D]",
  sad: "bg-secondary text-secondary-foreground",
  angry: "bg-accent/20 text-accent",
  surprised: "bg-primary/20 text-primary",
  confused: "bg-muted text-muted-foreground",
  love: "bg-accent/15 text-accent",
  embarrassed: "bg-accent/10 text-accent",
  thinking: "bg-muted text-muted-foreground",
};

function buildDemoPanel(text: string, emotion: Emotion, scene: ComicPanel["background"]): ComicPanel {
  return {
    id: "demo-panel-live",
    messageIds: ["demo-msg"],
    layout: "single",
    background: scene,
    characters: [
      {
        characterId: "char-you",
        emotion,
        pose: "leaning",
        x: 50,
        y: 62,
        scale: 1,
        facing: "right",
      },
    ],
    bubbles: [
      {
        id: "demo-bubble",
        messageId: "demo-msg",
        text: text || "Type a message…",
        style: bubbleStyleForEmotion(emotion),
        x: 50,
        y: 18,
        width: 42,
        tailDirection: "bottom",
      },
    ],
    stickers: [],
    sfx:
      emotion === "excited"
        ? "BAM!"
        : emotion === "surprised"
          ? "GASP!"
          : undefined,
    order: 0,
    width: 100,
    height: 56,
  };
}

export function InteractiveDemo() {
  const [input, setInput] = useState("I'm so excited for tonight!!");

  const result = useMemo(() => detectEmotion(input), [input]);
  const panel = useMemo(
    () => buildDemoPanel(input, result.emotion, result.scene ?? "abstract"),
    [input, result.emotion, result.scene]
  );

  return (
    <section id="demo" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="accent" className="mb-4">
            Live Demo
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Type it. Feel it. Panel it.
          </h2>
          <p className="mt-4 text-muted-foreground">
            ComicVerse reads your message and updates the strip in real time — emotion,
            bubble style, scene, and SFX included.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="glass rounded-2xl p-6 sm:p-8">
            <label htmlFor="demo-input" className="text-sm font-medium">
              Your message
            </label>
            <div className="mt-3 flex gap-2">
              <Input
                id="demo-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Say something dramatic…"
                className="flex-1"
              />
              <Button
                type="button"
                size="icon"
                aria-label="Send message"
                onClick={() => setInput((v) => v.trim())}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setInput(s)}
                  className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={result.emotion}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden>
                    {emotionFace(result.emotion)}
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Detected emotion
                    </p>
                    <p className="font-display text-lg font-semibold capitalize">
                      {result.emotion}
                    </p>
                  </div>
                  <Badge className={EMOTION_COLORS[result.emotion]}>
                    {Math.round(result.confidence * 100)}% confidence
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">Scene</p>
                    <p className="font-medium capitalize">{result.scene ?? "abstract"}</p>
                  </div>
                  <div className="rounded-xl bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">Intensity</p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="h-full rounded-full bg-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${result.intensity * 100}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                      <Zap className="h-3.5 w-3.5 text-accent" aria-hidden />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            key={panel.background + result.emotion}
            initial={{ opacity: 0.6, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative"
          >
            <ComicPanelView
              panel={panel}
              users={DEMO_USERS}
              index={0}
              className="min-h-[280px] w-full sm:min-h-[320px]"
            />
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Live preview using {DEMO_USERS.you.character.name}&apos;s character
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
