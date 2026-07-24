"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Bookmark, MessageSquare, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/stores/app-store";
import { DEMO_CONVERSATIONS, DEMO_USERS } from "@/lib/mock-data";
import { emotionFace } from "@/lib/comic-engine";
import type { Message } from "@/lib/types";

interface BookmarkedItem {
  message: Message;
  conversationId: string;
  conversationName: string;
}

export default function BookmarksPage() {
  const messagesByConversation = useAppStore((s) => s.messagesByConversation);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);

  const bookmarks: BookmarkedItem[] = [];

  for (const [conversationId, messages] of Object.entries(messagesByConversation)) {
    const conv = DEMO_CONVERSATIONS.find((c) => c.id === conversationId);
    const name = conv?.name ?? conversationId;

    for (const message of messages) {
      if (message.bookmarked) {
        bookmarks.push({ message, conversationId, conversationName: name });
      }
    }
  }

  bookmarks.sort(
    (a, b) =>
      new Date(b.message.createdAt).getTime() - new Date(a.message.createdAt).getTime()
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <Badge variant="default" className="mb-2">
          Saved Beats
        </Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight">Bookmarks</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Messages you saved across all conversations.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="glass rounded-2xl border border-dashed p-12 text-center">
          <Bookmark className="text-muted-foreground mx-auto mb-4 size-10" />
          <h2 className="font-display mb-2 text-xl font-semibold">No bookmarks yet</h2>
          <p className="text-muted-foreground mb-6 text-sm">
            Bookmark messages in your chats to save the best comic beats here.
          </p>
          <Button asChild variant="secondary">
            <Link href="/app/editor/conv-maya">
              <MessageSquare className="size-4" />
              Open a conversation
            </Link>
          </Button>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookmarks.map(({ message, conversationId, conversationName }) => {
            const sender = DEMO_USERS[message.senderId];
            return (
              <li
                key={message.id}
                className="glass group rounded-2xl p-4 transition hover:brightness-105"
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg" aria-hidden>
                      {emotionFace(message.emotion)}
                    </span>
                    <div>
                      <p className="text-sm font-medium">
                        {sender?.displayName ?? message.senderId}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {conversationName} ·{" "}
                        {formatDistanceToNow(new Date(message.createdAt), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      onClick={() => toggleBookmark(conversationId, message.id)}
                      title="Remove bookmark"
                    >
                      <Bookmark className="size-4 fill-primary text-primary" />
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="size-8">
                      <Link href={`/app/editor/${conversationId}`}>
                        <ExternalLink className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <p className="font-hand text-lg leading-snug">{message.content}</p>
                {message.scene && (
                  <Badge variant="muted" className="mt-2">
                    {message.scene}
                  </Badge>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
