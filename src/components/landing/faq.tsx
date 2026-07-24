"use client";

import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    q: "What is ComicVerse?",
    a: "ComicVerse is a modern recreation of Microsoft Comic Chat (1996). It transforms real-time chat into illustrated comic strips with AI-detected emotions, custom characters, and export tools.",
  },
  {
    q: "How does emotion detection work?",
    a: "Our comic engine analyzes message text for keywords, punctuation, and tone patterns to infer emotions like excited, sad, confused, or love — then picks bubble styles, scenes, and character expressions automatically.",
  },
  {
    q: "Can I use my own characters?",
    a: "Yes. The character creator lets you customize hair, outfits, accessories, skin tone, and animation style. Every panel renders your avatar with the detected emotion.",
  },
  {
    q: "What export formats are supported?",
    a: "Export strips as PNG, PDF, animated GIF, vertical webtoon scrolls, or Instagram carousel layouts — all from the studio editor.",
  },
  {
    q: "Is there a free tier?",
    a: "ComicVerse Free includes unlimited DMs, basic emotion detection, and PNG export. Pro and Studio tiers unlock communities, advanced editing, and multi-format export.",
  },
  {
    q: "Does ComicVerse work with existing chat apps?",
    a: "ComicVerse is a standalone studio with built-in messaging. Import/export workflows and integrations with Discord and Slack are on the roadmap for Studio plans.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <Badge variant="outline" className="mb-4">
            FAQ
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Questions & answers
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know before opening the studio.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger className="font-display text-left text-base">
                {item.q}
              </AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
