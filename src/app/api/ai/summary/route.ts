import { NextResponse } from "next/server";
import { summarizeConversation } from "@/lib/comic-engine";
import { DEMO_MESSAGES } from "@/lib/mock-data";
import type { Message } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    let messages: Message[];

    if (rawMessages.length > 0 && typeof rawMessages[0] === "string") {
      messages = rawMessages.map((content: string, i: number) => ({
        id: `summary-${i}`,
        conversationId: "summary",
        senderId: i % 2 === 0 ? "you" : "maya",
        content,
        type: "text" as const,
        emotion: "neutral" as const,
        reactions: [],
        readBy: ["you"],
        createdAt: new Date().toISOString(),
      }));
    } else if (typeof body.conversationId === "string") {
      messages = DEMO_MESSAGES[body.conversationId] ?? [];
    } else {
      messages = [];
    }

    const summary = summarizeConversation(messages);
    const wordCount = messages.reduce((acc, m) => acc + m.content.split(/\s+/).length, 0);

    return NextResponse.json({
      summary,
      messageCount: messages.length,
      wordCount,
      generatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
