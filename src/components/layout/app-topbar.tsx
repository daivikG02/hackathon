"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  BookOpen,
  ChevronDown,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_CONVERSATIONS, DEMO_NOTIFICATIONS, DEMO_USERS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import type { ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

const VIEW_TABS: { value: ViewMode; label: string; icon: typeof Sparkles }[] = [
  { value: "classic", label: "Classic", icon: MessageSquare },
  { value: "comic", label: "Comic", icon: Sparkles },
  { value: "story", label: "Story", icon: BookOpen },
];

function DropdownPanel({
  open,
  onClose,
  children,
  align = "right",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className={cn(
        "absolute top-full z-50 mt-2 min-w-[280px] overflow-hidden rounded-2xl border border-border bg-card shadow-xl",
        align === "right" ? "right-0" : "left-0"
      )}
    >
      {children}
    </div>
  );
}

export function AppTopbar({ title }: { title?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const viewMode = useAppStore((s) => s.viewMode);
  const setViewMode = useAppStore((s) => s.setViewMode);
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);
  const activeConversationId = useAppStore((s) => s.activeConversationId);
  const you = DEMO_USERS.you;

  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const isChat = pathname.startsWith("/app/chat");
  const activeConv = DEMO_CONVERSATIONS.find((c) => c.id === activeConversationId);

  const pageTitle =
    title ??
    (pathname.startsWith("/app/friends")
      ? "Friends"
      : pathname.startsWith("/app/communities")
        ? "Communities"
        : pathname.startsWith("/app/characters")
          ? "Character Creator"
          : pathname.startsWith("/app/editor")
            ? "Comic Editor"
            : pathname.startsWith("/app/bookmarks")
              ? "Bookmarks"
              : pathname.startsWith("/app/profile")
                ? "Profile"
                : isChat
                  ? (activeConv?.name ?? "Chat")
                  : "ComicVerse");

  return (
    <header className="glass flex h-14 shrink-0 items-center gap-3 border-b border-border px-4">
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-base font-semibold">{pageTitle}</h1>
      </div>

      {isChat && (
        <Tabs
          value={viewMode}
          onValueChange={(v) => setViewMode(v as ViewMode)}
          className="hidden sm:block"
        >
          <TabsList className="h-9">
            {VIEW_TABS.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className="gap-1.5 px-3 text-xs">
                <Icon className="h-3.5 w-3.5" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      <Button
        variant="outline"
        size="sm"
        className="hidden gap-2 text-muted-foreground md:flex"
        onClick={() => setCommandOpen(true)}
      >
        <Search className="h-3.5 w-3.5" />
        <span className="text-xs">Search…</span>
        <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">
          Ctrl+K
        </kbd>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setCommandOpen(true)}
        aria-label="Open command palette"
      >
        <Search className="h-4 w-4" />
      </Button>

      <ThemeToggle />

      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          onClick={() => {
            setNotifOpen(!notifOpen);
            setUserOpen(false);
          }}
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadNotifs > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          )}
        </Button>
        <DropdownPanel open={notifOpen} onClose={() => setNotifOpen(false)}>
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-sm font-semibold">Notifications</span>
            {unreadNotifs > 0 && (
              <Badge variant="accent">{unreadNotifs} new</Badge>
            )}
          </div>
          <ul className="max-h-72 overflow-y-auto">
            {notifications.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full flex-col gap-0.5 px-4 py-3 text-left transition-colors hover:bg-muted/60",
                    !n.read && "bg-primary/5"
                  )}
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((item) =>
                        item.id === n.id ? { ...item, read: true } : item
                      )
                    );
                    setNotifOpen(false);
                    if (n.href) router.push(n.href);
                  }}
                >
                  <span className="text-sm font-medium">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.body}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </DropdownPanel>
      </div>

      <div className="relative">
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl p-1 transition-colors hover:bg-muted/60"
          onClick={() => {
            setUserOpen(!userOpen);
            setNotifOpen(false);
          }}
        >
          <ComicAvatar character={you.character} size="sm" animated={false} />
          <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
        </button>
        <DropdownPanel open={userOpen} onClose={() => setUserOpen(false)}>
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-semibold">{you.displayName}</p>
            <p className="text-xs text-muted-foreground">@{you.username}</p>
          </div>
          <div className="p-1">
            <Link
              href="/app/profile"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted/60"
              onClick={() => setUserOpen(false)}
            >
              <Settings className="h-4 w-4" />
              Profile & settings
            </Link>
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-muted/60"
              onClick={() => setUserOpen(false)}
            >
              <LogOut className="h-4 w-4" />
              Sign out (demo)
            </button>
          </div>
        </DropdownPanel>
      </div>
    </header>
  );
}
