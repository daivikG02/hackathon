"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ComicPanel, UserProfile } from "@/lib/types";
import { getSceneBackground } from "@/lib/comic-engine";
import { ComicAvatar } from "./comic-avatar";
import { DEMO_USERS } from "@/lib/mock-data";

interface ComicPanelViewProps {
  panel: ComicPanel;
  users?: Record<string, UserProfile>;
  index?: number;
  className?: string;
  interactive?: boolean;
  onSelect?: () => void;
}

export function ComicPanelView({
  panel,
  users = DEMO_USERS,
  index = 0,
  className,
  interactive,
  onSelect,
}: ComicPanelViewProps) {
  const userByChar = Object.values(users).reduce<Record<string, UserProfile>>((acc, u) => {
    acc[u.character.id] = u;
    return acc;
  }, {});

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={onSelect}
      className={cn(
        "comic-panel-frame relative overflow-hidden rounded-sm bg-paper",
        interactive && "cursor-pointer transition hover:brightness-105",
        className
      )}
      style={{ minHeight: `${panel.height * 4}px` }}
      aria-label={`Comic panel ${index + 1}`}
    >
      <div
        className="absolute inset-0"
        style={{ background: getSceneBackground(panel.background) }}
      />
      <div className="halftone absolute inset-0 opacity-25 mix-blend-multiply" />

      {panel.sfx && (
        <motion.span
          initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
          animate={{ scale: 1, rotate: -6, opacity: 1 }}
          className="font-display absolute left-3 top-3 z-20 rounded-md bg-[#FFE66D] px-2 py-1 text-sm font-black text-ink shadow-[3px_3px_0_#12141a]"
        >
          {panel.sfx}
        </motion.span>
      )}

      {panel.bubbles.map((bubble, i) => (
        <motion.div
          key={bubble.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 + i * 0.08 }}
          className={cn(
            "speech-bubble absolute z-10 max-w-[46%] text-base md:text-lg",
            bubble.style
          )}
          style={{
            left: `${Math.min(bubble.x, 58)}%`,
            top: `${bubble.y}%`,
            width: `${bubble.width}%`,
            transform: "translateX(-50%)",
          }}
        >
          {bubble.text}
        </motion.div>
      ))}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-around px-4 pb-2 pt-10">
        {panel.characters.map((c) => {
          const user = userByChar[c.characterId];
          if (!user) return null;
          return (
            <ComicAvatar
              key={`${panel.id}-${c.characterId}`}
              character={user.character}
              emotion={c.emotion}
              facing={c.facing}
              size="lg"
            />
          );
        })}
      </div>
    </motion.article>
  );
}
