import { NextResponse } from "next/server";
import { buildPanelsFromMessages } from "@/lib/comic-engine";
import { DEMO_MESSAGES, DEMO_USERS } from "@/lib/mock-data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversationId =
      typeof body.conversationId === "string" ? body.conversationId : "conv-maya";

    const messages = DEMO_MESSAGES[conversationId] ?? [];
    const strip = buildPanelsFromMessages(messages, DEMO_USERS, conversationId);

    const jobId = `magic-${conversationId}-${Date.now()}`;

    return NextResponse.json({
      jobId,
      status: "completed",
      conversationId,
      panelCount: strip.panels.length,
      title: strip.title,
      previewUrl: `/app/editor/${conversationId}`,
      progress: 100,
      message: "Magic comic generated from conversation beats.",
      completedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
