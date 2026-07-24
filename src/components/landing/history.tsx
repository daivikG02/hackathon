"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const MILESTONES = [
  {
    year: "1996",
    title: "Microsoft Comic Chat",
    description:
      "David Kurlander's Comic Chat turned IRC into illustrated conversations — avatars, emotions, and comic panels in real time.",
    tag: "Origin",
  },
  {
    year: "2000s",
    title: "The golden era fades",
    description:
      "Instant messaging exploded, but the magic of expressive comic panels was lost to plain text bubbles and emoji reactions.",
    tag: "Legacy",
  },
  {
    year: "2024",
    title: "AI meets illustration",
    description:
      "Large language models and modern web graphics made it possible to detect tone, compose scenes, and render panels instantly.",
    tag: "Inflection",
  },
  {
    year: "2026",
    title: "ComicVerse launches",
    description:
      "A full studio for chat-to-comic workflows — character creators, community strips, editors, and multi-format export.",
    tag: "Now",
    highlight: true,
  },
] as const;

export function History() {
  return (
    <section id="history" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default" className="mb-4">
            History
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            From Comic Chat to ComicVerse
          </h2>
          <p className="mt-4 text-muted-foreground">
            Thirty years of expressive chat — rebuilt for creators, communities, and the
            modern web.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-primary/20 sm:left-1/2 sm:block sm:-translate-x-px"
            aria-hidden
          />

          <div className="flex flex-col gap-10 sm:gap-14">
            {MILESTONES.map((item, i) => {
              const highlighted = "highlight" in item && item.highlight;
              return (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className={`relative grid items-center gap-6 sm:grid-cols-2 ${
                  i % 2 === 1 ? "sm:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className={`${i % 2 === 0 ? "sm:text-right" : "sm:text-left"} pl-10 sm:pl-0`}>
                  <span
                    className={`font-display text-4xl font-black sm:text-5xl ${
                      highlighted
                        ? "bg-gradient-to-r from-[#00C2FF] to-[#FF4D6A] bg-clip-text text-transparent"
                        : "text-muted-foreground/40"
                    }`}
                  >
                    {item.year}
                  </span>
                </div>

                <div
                  className={`glass relative rounded-2xl p-6 sm:p-8 ${
                    highlighted ? "ring-1 ring-primary/30" : ""
                  }`}
                >
                  <span className="absolute -left-[1.65rem] top-8 hidden h-3 w-3 rounded-full border-2 border-primary bg-background sm:left-auto sm:top-1/2 sm:block sm:-translate-y-1/2 sm:[left:calc(50%-6px)]" />
                  <Badge variant={highlighted ? "accent" : "muted"} className="mb-3">
                    {item.tag}
                  </Badge>
                  <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
