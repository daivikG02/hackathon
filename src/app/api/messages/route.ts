import { NextResponse } from "next/server";
import { detectEmotion } from "@/lib/comic-engine";
import { DEMO_MESSAGES } from "@/lib/mock-data";
import type { Message } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get("conversationId");

  if (conversationId) {
    const messages = DEMO_MESSAGES[conversationId] ?? [];
    return NextResponse.json({ messages, conversationId });
  }

  return NextResponse.json({
    messagesByConversation: DEMO_MESSAGES,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversationId =
      typeof body.conversationId === "string" ? body.conversationId : "conv-maya";
    const content = typeof body.content === "string" ? body.content.trim() : "";

    if (!content) {
      return NextResponse.json({ error: "content is required" }, { status: 400 });
    }

    const ai = detectEmotion(content);
    const message: Message = {
      id: `api-${Date.now()}`,
      conversationId,
      senderId: body.senderId ?? "you",
      content,
      type: "text",
      emotion: ai.emotion,
      scene: ai.scene,
      reactions: [],
      readBy: ["you"],
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ message, created: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
