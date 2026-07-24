"use client";

import { use } from "react";
import { ChatRoom } from "@/components/chat/chat-room";

export default function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <ChatRoom conversationId={id} />;
}
