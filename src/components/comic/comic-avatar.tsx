"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ComicCharacter, Emotion } from "@/lib/types";
import { emotionFace } from "@/lib/comic-engine";

const hairPaths: Record<string, string> = {
  "wavy-cyan": "M20 28c8-18 40-18 48 0-6-8-14-12-24-12s-18 4-24 12z",
  "short-bob-black": "M18 34c4-16 48-16 52 0v8H18z",
  "fade-brown": "M22 30c6-14 38-14 44 0-10-6-34-6-44 0z",
  "locs-dark": "M16 26c4-12 52-12 56 0l-4 18H20z",
};

interface ComicAvatarProps {
  character: ComicCharacter;
  emotion?: Emotion;
  size?: "sm" | "md" | "lg" | "xl";
  facing?: "left" | "right";
  className?: string;
  animated?: boolean;
}

const sizes = { sm: 48, md: 72, lg: 112, xl: 160 };

export function ComicAvatar({
  character,
  emotion = character.expressionDefault,
  size = "md",
  facing = "right",
  className,
  animated = true,
}: ComicAvatarProps) {
  const px = sizes[size];
  const face = emotionFace(emotion);
  const bounce =
    character.animationStyle === "bounce"
      ? { y: [0, -6, 0] }
      : character.animationStyle === "floaty"
        ? { y: [0, -10, 0] }
        : character.animationStyle === "snappy"
          ? { scale: [1, 1.04, 1] }
          : { y: [0, -4, 0] };

  return (
    <motion.div
      className={cn("relative inline-flex select-none", className)}
      style={{ width: px, height: px }}
      animate={animated ? bounce : undefined}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 88 88"
        width={px}
        height={px}
        className={cn(facing === "left" && "-scale-x-100")}
        aria-label={`${character.name} looking ${emotion}`}
      >
        <defs>
          <radialGradient id={`skin-${character.id}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={character.skinTone} />
            <stop offset="100%" stopColor={character.skinTone} stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <circle cx="44" cy="44" r="40" fill={character.colorPrimary} opacity="0.15" />
        <ellipse cx="44" cy="72" rx="22" ry="10" fill={character.colorSecondary} opacity="0.35" />
        {/* Body */}
        <path
          d="M22 78c4-18 14-28 22-28s18 10 22 28"
          fill={character.colorPrimary}
          stroke="#12141a"
          strokeWidth="2.5"
        />
        {/* Head */}
        <circle
          cx="44"
          cy="36"
          r="18"
          fill={`url(#skin-${character.id})`}
          stroke="#12141a"
          strokeWidth="2.5"
        />
        {/* Hair */}
        <path
          d={hairPaths[character.hair] ?? hairPaths["wavy-cyan"]}
          fill={
            character.hair.includes("cyan")
              ? "#00C2FF"
              : character.hair.includes("black") || character.hair.includes("dark")
                ? "#1a1a1a"
                : "#5c3d2e"
          }
          stroke="#12141a"
          strokeWidth="2"
        />
        {/* Eyes */}
        <circle cx="37" cy="36" r="2.5" fill="#12141a" />
        <circle cx="51" cy="36" r="2.5" fill="#12141a" />
        {/* Mouth by emotion */}
        {emotion === "happy" || emotion === "excited" || emotion === "love" ? (
          <path d="M38 44c3 4 9 4 12 0" fill="none" stroke="#12141a" strokeWidth="2" strokeLinecap="round" />
        ) : emotion === "sad" ? (
          <path d="M38 48c3-3 9-3 12 0" fill="none" stroke="#12141a" strokeWidth="2" strokeLinecap="round" />
        ) : emotion === "surprised" ? (
          <ellipse cx="44" cy="46" rx="3" ry="4" fill="#12141a" />
        ) : emotion === "angry" ? (
          <>
            <path d="M32 30l8 3" stroke="#12141a" strokeWidth="2" />
            <path d="M56 30l-8 3" stroke="#12141a" strokeWidth="2" />
            <path d="M38 46h12" stroke="#12141a" strokeWidth="2" />
          </>
        ) : (
          <path d="M39 45h10" stroke="#12141a" strokeWidth="2" strokeLinecap="round" />
        )}
        {character.accessories.includes("glasses") && (
          <g fill="none" stroke="#12141a" strokeWidth="2">
            <rect x="30" y="31" width="12" height="10" rx="2" />
            <rect x="46" y="31" width="12" height="10" rx="2" />
            <path d="M42 36h4" />
          </g>
        )}
        {character.accessories.includes("cap") && (
          <path d="M24 28h40l-4-8H28z" fill={character.colorSecondary} stroke="#12141a" strokeWidth="2" />
        )}
      </svg>
      <span
        className="absolute -right-1 -top-1 text-sm drop-shadow"
        aria-hidden
      >
        {face}
      </span>
    </motion.div>
  );
}
