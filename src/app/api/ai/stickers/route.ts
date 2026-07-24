import { NextResponse } from "next/server";

const AI_STICKERS = [
  { id: "stk-star", emoji: "⭐", label: "Star burst", tags: ["celebration", "highlight"] },
  { id: "stk-boom", emoji: "💥", label: "Boom", tags: ["action", "sfx"] },
  { id: "stk-heart", emoji: "❤️", label: "Heart", tags: ["love", "reaction"] },
  { id: "stk-fire", emoji: "🔥", label: "Fire", tags: ["hype", "reaction"] },
  { id: "stk-sparkle", emoji: "✨", label: "Sparkle", tags: ["magic", "shine"] },
  { id: "stk-laugh", emoji: "😂", label: "LOL", tags: ["funny", "reaction"] },
  { id: "stk-think", emoji: "🤔", label: "Thinking", tags: ["confused", "pause"] },
  { id: "stk-cry", emoji: "😭", label: "Tears", tags: ["sad", "dramatic"] },
  { id: "stk-clap", emoji: "👏", label: "Applause", tags: ["celebration"] },
  { id: "stk-100", emoji: "💯", label: "100", tags: ["approval"] },
  { id: "stk-skull", emoji: "💀", label: "Dead", tags: ["funny", "shock"] },
  { id: "stk-bolt", emoji: "⚡", label: "Zap", tags: ["energy", "sfx"] },
];

export async function GET() {
  return NextResponse.json({
    stickers: AI_STICKERS,
    source: "ai-suggestions",
    generatedAt: new Date().toISOString(),
  });
}
