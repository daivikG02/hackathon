"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TESTIMONIALS = [
  {
    quote:
      "Our design critique channel went from endless threads to a weekly webtoon. Clients actually read it now.",
    name: "Maya Chen",
    role: "Storyboard artist",
    initials: "MC",
  },
  {
    quote:
      "ComicVerse nails the Comic Chat nostalgia without feeling dated. The emotion detection is spooky good.",
    name: "Jordan Lee",
    role: "Indie game writer",
    initials: "JL",
  },
  {
    quote:
      "We exported our launch campaign as an Instagram carousel in one click. Engagement doubled overnight.",
    name: "Sam Okonkwo",
    role: "Community lead",
    initials: "SO",
  },
] as const;

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="muted" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Creators are shipping stories
          </h2>
          <p className="mt-4 text-muted-foreground">
            From indie studios to community moderators — ComicVerse turns chat into
            content people share.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="glass relative rounded-2xl p-6 sm:p-8"
            >
              <Quote
                className="absolute right-6 top-6 h-8 w-8 text-primary/15"
                aria-hidden
              />
              <p className="text-sm leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/15 text-sm font-semibold text-primary">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <cite className="font-display not-italic font-semibold">{t.name}</cite>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
