"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MessageSquare,
  Palette,
  Search,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DEMO_CONVERSATIONS,
  DEMO_USERS,
} from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/app/communities", label: "Communities", icon: LayoutGrid },
  { href: "/app/friends", label: "Friends", icon: Users },
  { href: "/app/characters", label: "Characters", icon: Sparkles },
  { href: "/app/editor/conv-maya", label: "Editor", icon: Palette },
  { href: "/app/bookmarks", label: "Bookmarks", icon: MessageSquare },
  { href: "/app/profile", label: "Profile", icon: User },
];

function ConversationAvatar({ conversationId }: { conversationId: string }) {
  const conv = DEMO_CONVERSATIONS.find((c) => c.id === conversationId);
  if (!conv) return null;

  const otherId = conv.memberIds.find((id) => id !== "you");
  const user = otherId ? DEMO_USERS[otherId] : null;

  if (conv.type === "group") {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
        {conv.name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  if (user) {
    return <ComicAvatar character={user.character} size="sm" animated={false} />;
  }

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-xs">
      ?
    </div>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const setCollapsed = useAppStore((s) => s.setSidebarCollapsed);
  const setActiveConversationId = useAppStore((s) => s.setActiveConversationId);
  const you = DEMO_USERS.you;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_CONVERSATIONS;
    return DEMO_CONVERSATIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.lastMessage?.content.toLowerCase().includes(q)
    );
  }, [query]);

  const totalUnread = DEMO_CONVERSATIONS.reduce((n, c) => n + c.unreadCount, 0);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 280 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="glass relative flex h-full shrink-0 flex-col border-r border-border"
    >
      <div className="flex items-center gap-2 border-b border-border p-3">
        {!collapsed && (
          <Link href="/app" className="flex flex-1 items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold leading-none">ComicVerse</p>
              <p className="text-[10px] text-muted-foreground">Demo mode</p>
            </div>
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn("shrink-0", collapsed && "mx-auto")}
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {!collapsed && (
        <div className="p-3 pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter conversations…"
              className="h-9 pl-9 text-xs"
            />
          </div>
        </div>
      )}

      <ScrollArea className="flex-1 px-2">
        {!collapsed && (
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Conversations
            {totalUnread > 0 && (
              <Badge variant="accent" className="ml-2 px-1.5 py-0 text-[10px]">
                {totalUnread}
              </Badge>
            )}
          </p>
        )}

        <AnimatePresence mode="popLayout">
          {filtered.map((conv) => {
            const active = pathname === `/app/chat/${conv.id}`;
            return (
              <motion.div
                key={conv.id}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveConversationId(conv.id);
                    router.push(`/app/chat/${conv.id}`);
                  }}
                  className={cn(
                    "relative mb-0.5 flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors",
                    active ? "bg-primary/15 text-foreground" : "hover:bg-muted/60",
                    collapsed && "justify-center px-1"
                  )}
                  title={collapsed ? conv.name : undefined}
                >
                  <ConversationAvatar conversationId={conv.id} />
                  {!collapsed && (
                    <>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-medium">{conv.name}</span>
                          {conv.unreadCount > 0 && (
                            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                        {conv.lastMessage && (
                          <p className="truncate text-xs text-muted-foreground">
                            {conv.lastMessage.content}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                  {collapsed && conv.unreadCount > 0 && (
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-accent" />
                  )}
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        <div className="my-3 border-t border-border" />

        {!collapsed && (
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Explore
          </p>
        )}

        {NAV_LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href) && label !== "Editor" && label !== "Characters";
          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "mb-0.5 flex items-center gap-3 rounded-xl px-2 py-2 text-sm transition-colors",
                active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                collapsed && "justify-center px-1"
              )}
              title={collapsed ? label : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && label}
            </Link>
          );
        })}
      </ScrollArea>

      <div className="border-t border-border p-3">
        <Link
          href="/app/profile"
          className={cn(
            "flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/60",
            collapsed && "justify-center"
          )}
        >
          <ComicAvatar character={you.character} size="sm" animated={false} />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{you.displayName}</p>
              <p className="truncate text-xs text-muted-foreground">@{you.username}</p>
            </div>
          )}
        </Link>
      </div>
    </motion.aside>
  );
}
