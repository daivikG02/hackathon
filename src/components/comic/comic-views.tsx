"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buildPanelsFromMessages, optimizePanelLayout } from "@/lib/comic-engine";
import { DEMO_USERS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import { ComicPanelView } from "./comic-strip";
import type { Message } from "@/lib/types";

export function ComicView({
  conversationId,
  messages,
}: {
  conversationId: string;
  messages: Message[];
}) {
  const strip = useMemo(() => {
    const built = buildPanelsFromMessages(messages, DEMO_USERS, conversationId);
    return { ...built, panels: optimizePanelLayout(built.panels) };
  }, [messages, conversationId]);

  return (
    <div className="mx-auto grid max-w-4xl gap-4 p-4 md:grid-cols-2">
      <AnimatePresence mode="popLayout">
        {strip.panels.map((panel, i) => (
          <ComicPanelView
            key={panel.id}
            panel={panel}
            index={i}
            className={
              panel.layout === "wide" || i % 5 === 0 ? "md:col-span-2" : undefined
            }
          />
        ))}
      </AnimatePresence>
      {strip.panels.length === 0 && (
        <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          Send a message — ComicVerse will ink the first panel.
        </div>
      )}
    </div>
  );
}

export function StoryView({
  conversationId,
  messages,
}: {
  conversationId: string;
  messages: Message[];
}) {
  const strip = useMemo(
    () => buildPanelsFromMessages(messages, DEMO_USERS, conversationId),
    [messages, conversationId]
  );

  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 py-6">
      {strip.panels.map((panel, i) => (
        <motion.div
          key={panel.id}
          className="w-[min(88vw,420px)] shrink-0 snap-center"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <ComicPanelView panel={panel} index={i} />
        </motion.div>
      ))}
    </div>
  );
}

export function useComicForActive() {
  const id = useAppStore((s) => s.activeConversationId);
  const messages = useAppStore((s) => s.messagesByConversation[id] ?? []);
  return { id, messages, strip: buildPanelsFromMessages(messages, DEMO_USERS, id) };
}
