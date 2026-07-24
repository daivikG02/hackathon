"use client";

import { useEffect } from "react";
import { Pin, Users } from "lucide-react";
import { ClassicChat } from "@/components/chat/classic-chat";
import { MessageComposer } from "@/components/chat/message-composer";
import { ComicView, StoryView } from "@/components/comic/comic-views";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DEMO_CONVERSATIONS, DEMO_USERS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";

interface ChatRoomProps {
  conversationId: string;
}

export function ChatRoom({ conversationId }: ChatRoomProps) {
  const viewMode = useAppStore((s) => s.viewMode);
  const setActiveConversationId = useAppStore((s) => s.setActiveConversationId);
  const messages = useAppStore((s) => s.messagesByConversation[conversationId] ?? []);

  const conversation = DEMO_CONVERSATIONS.find((c) => c.id === conversationId);
  const pinnedMessages = messages.filter((m) => m.pinned);

  useEffect(() => {
    setActiveConversationId(conversationId);
  }, [conversationId, setActiveConversationId]);

  if (!conversation) {
    return (
      <div className="flex flex-1 items-center justify-center text-muted-foreground">
        Conversation not found.
      </div>
    );
  }

  const members = conversation.memberIds
    .map((id) => DEMO_USERS[id])
    .filter(Boolean);

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <Badge variant="muted" className="gap-1 capitalize">
          {conversation.type}
        </Badge>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          {members.map((m) => m.displayName).join(", ")}
        </div>
        {conversation.unreadCount > 0 && (
          <Badge variant="accent">{conversation.unreadCount} unread</Badge>
        )}
        <div className="ml-auto flex gap-1">
          <Button variant="ghost" size="sm" className="h-7 text-xs">
            <Pin className="mr-1 h-3 w-3" />
            {conversation.pinnedMessageIds.length} pinned
          </Button>
        </div>
      </div>

      {pinnedMessages.length > 0 && (
        <div className="border-b border-border bg-muted/30 px-4 py-2">
          <p className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <Pin className="h-3 w-3" /> Pinned
          </p>
          <ScrollArea className="max-h-20">
            <div className="flex gap-2">
              {pinnedMessages.map((m) => (
                <div
                  key={m.id}
                  className="shrink-0 rounded-xl border border-border bg-card/80 px-3 py-1.5 text-xs"
                >
                  {m.content}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {viewMode === "classic" && <ClassicChat conversationId={conversationId} />}
        {viewMode === "comic" && (
          <ScrollArea className="flex-1">
            <ComicView conversationId={conversationId} messages={messages} />
          </ScrollArea>
        )}
        {viewMode === "story" && (
          <ScrollArea className="flex-1">
            <StoryView conversationId={conversationId} messages={messages} />
          </ScrollArea>
        )}
      </div>

      <MessageComposer conversationId={conversationId} />
    </div>
  );
}
