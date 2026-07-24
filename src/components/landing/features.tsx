"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Download,
  Layers,
  Palette,
  PenTool,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FEATURES = [
  {
    icon: Layers,
    title: "Comic Engine",
    description:
      "Messages auto-compose into panels with layouts, SFX, and scene backgrounds tuned to the conversation.",
    color: "text-primary",
  },
  {
    icon: Bot,
    title: "AI Emotions",
    description:
      "Detect tone, intensity, and scene context from every message — excited shouts, sad whispers, and more.",
    color: "text-accent",
  },
  {
    icon: Palette,
    title: "Character Creator",
    description:
      "Design avatars with hair, outfits, accessories, and animation styles that react to detected emotions.",
    color: "text-primary",
  },
  {
    icon: PenTool,
    title: "Panel Editor",
    description:
      "Drag bubbles, swap backgrounds, add stickers, and fine-tune every beat before you publish.",
    color: "text-accent",
  },
  {
    icon: Download,
    title: "Multi-format Export",
    description:
      "Ship strips as PNG, PDF, GIF, webtoon scrolls, or Instagram carousels — ready for your audience.",
    color: "text-primary",
  },
  {
    icon: Users,
    title: "Communities",
    description:
      "Public channels where group chats become shared comic timelines — Night City Comics and beyond.",
    color: "text-accent",
  },
  {
    icon: Wand2,
    title: "Story Mode",
    description:
      "Switch from classic chat to cinematic story view — perfect for long arcs and serialized narratives.",
    color: "text-primary",
  },
  {
    icon: Sparkles,
    title: "Live Reactions",
    description:
      "Emoji reactions, pinned beats, and bookmarked panels keep the drama organized and replayable.",
    color: "text-accent",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default" className="mb-4">
            Features
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            A full studio for chat comics
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to turn conversations into shareable visual stories.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="glass group rounded-2xl p-6 transition-shadow hover:shadow-[0_12px_40px_rgba(0,194,255,0.08)]"
            >
              <div
                className={`mb-4 inline-flex rounded-xl bg-muted/60 p-2.5 ${feature.color} transition-transform group-hover:scale-110`}
              >
                <feature.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="font-display text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
