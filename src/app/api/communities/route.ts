import { NextResponse } from "next/server";
import { DEMO_COMMUNITIES } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    communities: DEMO_COMMUNITIES,
    count: DEMO_COMMUNITIES.length,
  });
}
