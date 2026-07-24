"use client";

import { useEffect, useRef } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import {
  Bookmark,
  Check,
  CheckCheck,
  Pin,
  Smile,
} from "lucide-react";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { emotionFace } from "@/lib/comic-engine";
import { DEMO_USERS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import type { Emotion, Message } from "@/lib/types";
import { cn } from "@/lib/utils";

const QUICK_REACTIONS = ["❤️", "😂", "🔥", "👍", "😮"];

const EMOTION_COLORS: Record<Emotion, string> = {
  neutral: "bg-muted text-muted-foreground",
  happy: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400",
  excited: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  sad: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  angry: "bg-red-500/15 text-red-600 dark:text-red-400",
  surprised: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  confused: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
  love: "bg-pink-500/15 text-pink-600 dark:text-pink-400",
  embarrassed: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  thinking: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
};

function EmotionChip({ emotion }: { emotion: Emotion }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize",
        EMOTION_COLORS[emotion]
      )}
    >
      <span>{emotionFace(emotion)}</span>
      {emotion}
    </span>
  );
}

function ReadReceipt({ message, isOwn }: { message: Message; isOwn: boolean }) {
  if (!isOwn) return null;
  const othersRead = message.readBy.filter((id) => id !== "you").length;
  const Icon = othersRead > 0 ? CheckCheck : Check;
  return (
    <Icon
      className={cn(
        "h-3 w-3",
        othersRead > 0 ? "text-primary" : "text-muted-foreground"
      )}
      aria-label={othersRead > 0 ? "Read" : "Sent"}
    />
  );
}

function MessageBubble({
  message,
  conversationId,
}: {
  message: Message;
  conversationId: string;
}) {
  const toggleReaction = useAppStore((s) => s.toggleReaction);
  const togglePin = useAppStore((s) => s.togglePin);
  const toggleBookmark = useAppStore((s) => s.toggleBookmark);

  const isOwn = message.senderId === "you";
  const sender = DEMO_USERS[message.senderId];
  const time = format(new Date(message.createdAt), "h:mm a");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("group flex gap-3", isOwn ? "flex-row-reverse" : "flex-row")}
    >
      {!isOwn && sender && (
        <ComicAvatar
          character={sender.character}
          emotion={message.emotion}
          size="sm"
          animated={false}
          className="mt-1 shrink-0"
        />
      )}

      <div
        className={cn(
          "flex max-w-[min(85%,520px)] flex-col gap-1",
          isOwn ? "items-end" : "items-start"
        )}
      >
        {!isOwn && sender && (
          <span className="px-1 text-xs font-medium text-muted-foreground">
            {sender.displayName}
          </span>
        )}

        <div
          className={cn(
            "relative rounded-2xl border px-4 py-2.5 shadow-sm transition-shadow group-hover:shadow-md",
            isOwn
              ? "rounded-br-md border-primary/30 bg-primary/10 text-foreground"
              : "rounded-bl-md border-border bg-card/90"
          )}
        >
          {message.pinned && (
            <Pin className="absolute -left-1 -top-1 h-3 w-3 rotate-45 text-primary" />
          )}
          <p className="text-sm leading-relaxed">{message.content}</p>
          <div
            className={cn(
              "mt-1.5 flex flex-wrap items-center gap-2",
              isOwn ? "justify-end" : "justify-start"
            )}
          >
            <EmotionChip emotion={message.emotion} />
            {message.scene && (
              <Badge variant="outline" className="text-[10px] capitalize">
                {message.scene.replace("-", " ")}
              </Badge>
            )}
          </div>
        </div>

        {message.reactions.length > 0 && (
          <div className="flex flex-wrap gap-1 px-1">
            {message.reactions.map((r) => (
              <button
                key={r.emoji}
                type="button"
                onClick={() => toggleReaction(conversationId, message.id, r.emoji)}
                className={cn(
                  "flex items-center gap-1 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-xs transition-colors hover:bg-muted",
                  r.userIds.includes("you") && "border-primary/40 bg-primary/10"
                )}
              >
                {r.emoji}
                <span className="text-muted-foreground">{r.userIds.length}</span>
              </button>
            ))}
          </div>
        )}

        <div
          className={cn(
            "flex items-center gap-2 px-1 opacity-0 transition-opacity group-hover:opacity-100",
            isOwn ? "flex-row-reverse" : "flex-row"
          )}
        >
          <div className="flex items-center gap-0.5">
            {QUICK_REACTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                className="rounded-lg p-1 text-sm hover:bg-muted"
                onClick={() => toggleReaction(conversationId, message.id, emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => togglePin(conversationId, message.id)}
            aria-label="Pin message"
          >
            <Pin className={cn("h-3.5 w-3.5", message.pinned && "fill-primary text-primary")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => toggleBookmark(conversationId, message.id)}
            aria-label="Bookmark message"
          >
            <Bookmark
              className={cn("h-3.5 w-3.5", message.bookmarked && "fill-accent text-accent")}
            />
          </Button>
        </div>

        <div
          className={cn(
            "flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground",
            isOwn && "flex-row-reverse"
          )}
        >
          <span>{time}</span>
          <ReadReceipt message={message} isOwn={isOwn} />
          {message.bookmarked && <Bookmark className="h-2.5 w-2.5 text-accent" />}
        </div>
      </div>
    </motion.div>
  );
}

function TypingIndicator({ userIds }: { userIds: string[] }) {
  if (userIds.length === 0) return null;

  const names = userIds
    .map((id) => DEMO_USERS[id]?.displayName ?? id)
    .join(", ");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground"
    >
      <Smile className="h-3.5 w-3.5" />
      <span>{names} {userIds.length === 1 ? "is" : "are"} typing</span>
      <span className="flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </span>
    </motion.div>
  );
}

export function ClassicChat({ conversationId }: { conversationId: string }) {
  const messages = useAppStore((s) => s.messagesByConversation[conversationId] ?? []);
  const typingUsers = useAppStore((s) => s.typingUsers[conversationId] ?? []);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typingUsers.length]);

  return (
    <ScrollArea className="flex-1">
      <div className="flex flex-col gap-4 p-4 pb-2">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} conversationId={conversationId} />
        ))}
        <TypingIndicator userIds={typingUsers} />
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
