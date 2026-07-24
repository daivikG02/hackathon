import { NextResponse } from "next/server";
import { buildPanelsFromMessages, optimizePanelLayout } from "@/lib/comic-engine";
import { DEMO_MESSAGES, DEMO_USERS } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const messages = DEMO_MESSAGES[id] ?? [];
  const strip = buildPanelsFromMessages(messages, DEMO_USERS, id);

  return NextResponse.json({
    ...strip,
    panels: optimizePanelLayout(strip.panels),
  });
}
