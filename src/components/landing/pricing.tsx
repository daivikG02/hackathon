"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TIERS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Start turning chats into comics today.",
    cta: "Get started",
    href: "/sign-in",
    variant: "outline" as const,
    features: [
      "Unlimited DMs",
      "Basic emotion detection",
      "1 custom character",
      "PNG export",
      "Classic + comic view",
    ],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    description: "For creators who publish regularly.",
    cta: "Start Pro trial",
    href: "/sign-in?plan=pro",
    variant: "default" as const,
    popular: true,
    features: [
      "Everything in Free",
      "Advanced panel editor",
      "PDF & GIF export",
      "5 custom characters",
      "Group chats & communities",
      "Priority emotion models",
    ],
  },
  {
    name: "Studio",
    price: "$39",
    period: "/month",
    description: "Teams, brands, and community studios.",
    cta: "Contact sales",
    href: "/sign-in?plan=studio",
    variant: "accent" as const,
    features: [
      "Everything in Pro",
      "Unlimited characters",
      "Webtoon & Instagram export",
      "Team workspaces",
      "Custom branding",
      "API access (beta)",
    ],
  },
] as const;

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default" className="mb-4">
            Pricing
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Pick your panel plan
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free, upgrade when your strips go viral.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={cn(
                "glass relative flex flex-col rounded-2xl p-6 sm:p-8",
                "popular" in tier && tier.popular && "ring-1 ring-primary/40 lg:-translate-y-2"
              )}
            >
              {"popular" in tier && tier.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Most popular
                </Badge>
              )}

              <div>
                <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tier.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-black">{tier.price}</span>
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <Button variant={tier.variant} size="lg" className="mt-8 w-full" asChild>
                <Link href={tier.href}>{tier.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
