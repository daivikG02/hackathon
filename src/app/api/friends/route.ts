import { NextResponse } from "next/server";
import { DEMO_USERS } from "@/lib/mock-data";

export async function GET() {
  const friends = DEMO_USERS.you.friends
    .map((id) => DEMO_USERS[id])
    .filter(Boolean);

  return NextResponse.json({
    friends,
    count: friends.length,
  });
}
