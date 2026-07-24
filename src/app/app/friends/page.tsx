"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DEMO_USERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_COLORS = {
  online: "bg-green-500",
  away: "bg-yellow-500",
  offline: "bg-muted-foreground",
  dnd: "bg-red-500",
} as const;

const CONV_BY_FRIEND: Record<string, string> = {
  maya: "conv-maya",
  jordan: "conv-jordan",
  sam: "conv-studio",
};

export default function FriendsPage() {
  const you = DEMO_USERS.you;
  const friends = you.friends.map((id) => DEMO_USERS[id]).filter(Boolean);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <AppTopbar title="Friends" />
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-3xl p-6">
          <p className="mb-6 text-sm text-muted-foreground">
            {friends.length} friends · Demo mode
          </p>
          <div className="grid gap-3">
            {friends.map((friend, i) => (
              <motion.div
                key={friend.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass flex items-center gap-4 rounded-2xl p-4"
              >
                <div className="relative">
                  <ComicAvatar character={friend.character} size="md" />
                  <span
                    className={cn(
                      "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card",
                      STATUS_COLORS[friend.status]
                    )}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{friend.displayName}</h3>
                    <Badge variant="outline" className="capitalize text-[10px]">
                      {friend.status}
                    </Badge>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">@{friend.username}</p>
                  <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{friend.bio}</p>
                </div>
                <Button variant="outline" size="sm" className="shrink-0 gap-1.5" asChild>
                  <a href={`/app/chat/${CONV_BY_FRIEND[friend.id] ?? "conv-maya"}`}>
                    <MessageCircle className="h-3.5 w-3.5" />
                    Message
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
