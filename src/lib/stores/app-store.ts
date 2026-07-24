"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ComicCharacter,
  ComicPanel,
  Emotion,
  Message,
  ViewMode,
} from "@/lib/types";
import { DEMO_MESSAGES, DEMO_USERS } from "@/lib/mock-data";
import { detectEmotion } from "@/lib/comic-engine";

interface AppState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  messagesByConversation: Record<string, Message[]>;
  sendMessage: (conversationId: string, content: string) => void;
  toggleReaction: (conversationId: string, messageId: string, emoji: string) => void;
  togglePin: (conversationId: string, messageId: string) => void;
  toggleBookmark: (conversationId: string, messageId: string) => void;
  typingUsers: Record<string, string[]>;
  setTyping: (conversationId: string, userId: string, typing: boolean) => void;
  character: ComicCharacter;
  updateCharacter: ( partial: Partial<ComicCharacter>) => void;
  editorPanels: ComicPanel[];
  setEditorPanels: (panels: ComicPanel[]) => void;
  updatePanel: (panelId: string, partial: Partial<ComicPanel>) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      viewMode: "comic",
      setViewMode: (mode) => set({ viewMode: mode }),
      activeConversationId: "conv-maya",
      setActiveConversationId: (id) => set({ activeConversationId: id }),
      messagesByConversation: DEMO_MESSAGES,
      sendMessage: (conversationId, content) => {
        const ai = detectEmotion(content);
        const msg: Message = {
          id: `local-${Date.now()}`,
          conversationId,
          senderId: "you",
          content,
          type: "text",
          emotion: ai.emotion,
          scene: ai.scene,
          reactions: [],
          readBy: ["you"],
          createdAt: new Date().toISOString(),
        };
        set({
          messagesByConversation: {
            ...get().messagesByConversation,
            [conversationId]: [...(get().messagesByConversation[conversationId] ?? []), msg],
          },
        });
        // Simulated reply typing
        get().setTyping(conversationId, "maya", true);
        setTimeout(() => {
          get().setTyping(conversationId, "maya", false);
          if (conversationId === "conv-maya") {
            const replies = [
              "That panel hits different.",
              "Wait… say that again?!",
              "I'm so happy you said that.",
              "Hmm, I need to think about it.",
            ];
            const reply = replies[Math.floor(Math.random() * replies.length)];
            const rAi = detectEmotion(reply);
            const replyMsg: Message = {
              id: `reply-${Date.now()}`,
              conversationId,
              senderId: "maya",
              content: reply,
              type: "text",
              emotion: rAi.emotion,
              scene: rAi.scene,
              reactions: [],
              readBy: ["maya"],
              createdAt: new Date().toISOString(),
            };
            set({
              messagesByConversation: {
                ...get().messagesByConversation,
                [conversationId]: [
                  ...(get().messagesByConversation[conversationId] ?? []),
                  replyMsg,
                ],
              },
            });
          }
        }, 1600);
      },
      toggleReaction: (conversationId, messageId, emoji) => {
        const list = get().messagesByConversation[conversationId] ?? [];
        set({
          messagesByConversation: {
            ...get().messagesByConversation,
            [conversationId]: list.map((m) => {
              if (m.id !== messageId) return m;
              const existing = m.reactions.find((r) => r.emoji === emoji);
              if (existing) {
                const hasYou = existing.userIds.includes("you");
                return {
                  ...m,
                  reactions: hasYou
                    ? m.reactions
                        .map((r) =>
                          r.emoji === emoji
                            ? { ...r, userIds: r.userIds.filter((id) => id !== "you") }
                            : r
                        )
                        .filter((r) => r.userIds.length > 0)
                    : m.reactions.map((r) =>
                        r.emoji === emoji ? { ...r, userIds: [...r.userIds, "you"] } : r
                      ),
                };
              }
              return {
                ...m,
                reactions: [...m.reactions, { emoji, userIds: ["you"] }],
              };
            }),
          },
        });
      },
      togglePin: (conversationId, messageId) => {
        const list = get().messagesByConversation[conversationId] ?? [];
        set({
          messagesByConversation: {
            ...get().messagesByConversation,
            [conversationId]: list.map((m) =>
              m.id === messageId ? { ...m, pinned: !m.pinned } : m
            ),
          },
        });
      },
      toggleBookmark: (conversationId, messageId) => {
        const list = get().messagesByConversation[conversationId] ?? [];
        set({
          messagesByConversation: {
            ...get().messagesByConversation,
            [conversationId]: list.map((m) =>
              m.id === messageId ? { ...m, bookmarked: !m.bookmarked } : m
            ),
          },
        });
      },
      typingUsers: {},
      setTyping: (conversationId, userId, typing) => {
        const current = get().typingUsers[conversationId] ?? [];
        set({
          typingUsers: {
            ...get().typingUsers,
            [conversationId]: typing
              ? Array.from(new Set([...current, userId]))
              : current.filter((id) => id !== userId),
          },
        });
      },
      character: DEMO_USERS.you.character,
      updateCharacter: (partial) =>
        set({ character: { ...get().character, ...partial } }),
      editorPanels: [],
      setEditorPanels: (panels) => set({ editorPanels: panels }),
      updatePanel: (panelId, partial) =>
        set({
          editorPanels: get().editorPanels.map((p) =>
            p.id === panelId ? { ...p, ...partial } : p
          ),
        }),
      commandOpen: false,
      setCommandOpen: (open) => set({ commandOpen: open }),
      sidebarCollapsed: false,
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
    }),
    {
      name: "comicverse-store",
      partialize: (s) => ({
        viewMode: s.viewMode,
        character: s.character,
        messagesByConversation: s.messagesByConversation,
        sidebarCollapsed: s.sidebarCollapsed,
      }),
    }
  )
);

export type { Emotion };
