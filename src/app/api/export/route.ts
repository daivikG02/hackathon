import { NextResponse } from "next/server";
import { getAppUrl } from "@/lib/auth";
import type { ExportFormat } from "@/lib/types";

const VALID_FORMATS: ExportFormat[] = ["png", "pdf", "gif", "webtoon", "instagram"];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const format = body.format as ExportFormat;
    const conversationId =
      typeof body.conversationId === "string" ? body.conversationId : "conv-maya";

    if (!VALID_FORMATS.includes(format)) {
      return NextResponse.json(
        { error: `format must be one of: ${VALID_FORMATS.join(", ")}` },
        { status: 400 }
      );
    }

    const jobId = `export-${format}-${Date.now()}`;
    const baseUrl = getAppUrl();

    return NextResponse.json({
      jobId,
      status: "completed",
      format,
      conversationId,
      url: `${baseUrl}/exports/${conversationId}.${format === "instagram" ? "png" : format}`,
      downloadUrl: `${baseUrl}/api/export/${jobId}/download`,
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      message: `Your ${format.toUpperCase()} export is ready.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
