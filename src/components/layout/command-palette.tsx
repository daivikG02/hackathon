"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import {
  BookOpen,
  LayoutGrid,
  MessageSquare,
  Palette,
  Search,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { DEMO_CONVERSATIONS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import type { ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Friends", href: "/app/friends", icon: Users },
  { label: "Communities", href: "/app/communities", icon: LayoutGrid },
  { label: "Character Creator", href: "/app/characters", icon: Sparkles },
  { label: "Comic Editor", href: "/app/editor/conv-maya", icon: Palette },
  { label: "Bookmarks", href: "/app/bookmarks", icon: BookOpen },
  { label: "Profile", href: "/app/profile", icon: User },
];
const VIEW_MODES: { mode: ViewMode; label: string; icon: typeof Sparkles }[] = [
  { mode: "classic", label: "Classic Chat", icon: MessageSquare },
  { mode: "comic", label: "Comic View", icon: Sparkles },
  { mode: "story", label: "Story View", icon: BookOpen },
];

export function CommandPalette() {
  const router = useRouter();
  const open = useAppStore((s) => s.commandOpen);
  const setOpen = useAppStore((s) => s.setCommandOpen);
  const setViewMode = useAppStore((s) => s.setViewMode);
  const setActiveConversationId = useAppStore((s) => s.setActiveConversationId);

  const run = useCallback(
    (fn: () => void) => {
      fn();
      setOpen(false);
    },
    [setOpen]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(!useAppStore.getState().commandOpen);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
      />
      <div className="absolute left-1/2 top-[15%] w-full max-w-xl -translate-x-1/2 px-4">
        <Command
          className="glass overflow-hidden rounded-2xl shadow-2xl"
          loop
        >
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              placeholder="Search conversations, pages, view modes…"
              className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>

            <Command.Group heading="View mode" className="px-2 py-1.5">
              <p className="mb-1 px-2 text-xs font-medium text-muted-foreground">View mode</p>
              {VIEW_MODES.map(({ mode, label, icon: Icon }) => (
                <Command.Item
                  key={mode}
                  value={`view ${label}`}
                  onSelect={() => run(() => setViewMode(mode))}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                    "aria-selected:bg-muted/80"
                  )}
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Conversations" className="px-2 py-1.5">
              <p className="mb-1 px-2 text-xs font-medium text-muted-foreground">
                Conversations
              </p>
              {DEMO_CONVERSATIONS.map((conv) => (
                <Command.Item
                  key={conv.id}
                  value={`chat ${conv.name} ${conv.lastMessage?.content ?? ""}`}
                  onSelect={() =>
                    run(() => {
                      setActiveConversationId(conv.id);
                      router.push(`/app/chat/${conv.id}`);
                    })
                  }
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                    "aria-selected:bg-muted/80"
                  )}
                >
                  <MessageSquare className="h-4 w-4 text-accent" />
                  <div className="flex-1 truncate">
                    <span className="font-medium">{conv.name}</span>
                    {conv.lastMessage && (
                      <span className="ml-2 truncate text-muted-foreground">
                        {conv.lastMessage.content}
                      </span>
                    )}
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                      {conv.unreadCount}
                    </span>
                  )}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Navigate" className="px-2 py-1.5">
              <p className="mb-1 px-2 text-xs font-medium text-muted-foreground">Navigate</p>
              {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
                <Command.Item
                  key={label}
                  value={`nav ${label}`}
                  onSelect={() => run(() => router.push(href))}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                    "aria-selected:bg-muted/80"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
