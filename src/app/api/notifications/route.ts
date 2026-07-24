import { NextResponse } from "next/server";
import { DEMO_NOTIFICATIONS } from "@/lib/mock-data";

export async function GET() {
  const unread = DEMO_NOTIFICATIONS.filter((n) => !n.read).length;

  return NextResponse.json({
    notifications: DEMO_NOTIFICATIONS,
    unread,
    count: DEMO_NOTIFICATIONS.length,
  });
}
