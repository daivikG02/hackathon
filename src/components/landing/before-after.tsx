"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ComicPanelView } from "@/components/comic/comic-strip";
import type { ComicPanel } from "@/lib/types";

const PLAIN_MESSAGES = [
  { sender: "Maya", text: "Coffee later?", align: "left" as const },
  { sender: "You", text: "I'm so excited!! Yes!!", align: "right" as const },
  { sender: "Maya", text: "I failed the exam though…", align: "left" as const },
];

const DEMO_PANEL: ComicPanel = {
  id: "landing-before-after",
  messageIds: ["la1", "la2"],
  layout: "split",
  background: "cafe",
  characters: [
    {
      characterId: "char-maya",
      emotion: "sad",
      pose: "standing",
      x: 22,
      y: 62,
      scale: 1,
      facing: "right",
    },
    {
      characterId: "char-you",
      emotion: "happy",
      pose: "leaning",
      x: 78,
      y: 62,
      scale: 1,
      facing: "left",
    },
  ],
  bubbles: [
    {
      id: "la-b1",
      messageId: "la1",
      text: "I failed the exam though…",
      style: "whisper",
      x: 28,
      y: 16,
      width: 38,
      tailDirection: "left",
    },
    {
      id: "la-b2",
      messageId: "la2",
      text: "Want to talk over that latte?",
      style: "speech",
      x: 72,
      y: 28,
      width: 38,
      tailDirection: "right",
    },
  ],
  stickers: [],
  order: 0,
  width: 100,
  height: 56,
};

export function BeforeAfter() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4">
            Before & After
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Plain chat vs. comic panels
          </h2>
          <p className="mt-4 text-muted-foreground">
            Same conversation — one feels like a transcript, the other feels like a
            story you want to share.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <p className="mb-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Before — plain bubbles
            </p>
            <div className="flex flex-col gap-3">
              {PLAIN_MESSAGES.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-1 ${
                    msg.align === "right" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="text-xs text-muted-foreground">{msg.sender}</span>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.align === "right"
                        ? "bg-primary/20 text-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-primary">
              After — ComicVerse panel
            </p>
            <ComicPanelView panel={DEMO_PANEL} index={0} className="w-full rounded-sm" />
            <motion.div
              className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 rounded-full bg-accent/20 blur-2xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
