import { NextResponse } from "next/server";
import { detectEmotion, getSceneBackground } from "@/lib/comic-engine";
import type { SceneType } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const text = typeof body.text === "string" ? body.text : "";

    if (!text.trim()) {
      return NextResponse.json({ error: "text is required" }, { status: 400 });
    }

    const ai = detectEmotion(text);
    const scene = (ai.scene ?? "abstract") as SceneType;

    return NextResponse.json({
      scene,
      background: getSceneBackground(scene),
      confidence: ai.confidence,
      emotion: ai.emotion,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
