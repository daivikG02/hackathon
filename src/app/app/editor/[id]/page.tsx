"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { nanoid } from "nanoid";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Image as ImageIcon,
  Sparkles,
  Sticker,
} from "lucide-react";
import { ComicPanelView } from "@/components/comic/comic-strip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppStore } from "@/lib/stores/app-store";
import { buildPanelsFromMessages, getSceneBackground } from "@/lib/comic-engine";
import { DEMO_CONVERSATIONS, DEMO_USERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { ComicPanel, ExportFormat, SceneType, StickerPlacement } from "@/lib/types";

const SCENE_OPTIONS: { id: SceneType; label: string }[] = [
  { id: "cafe", label: "Café" },
  { id: "park", label: "Park" },
  { id: "office", label: "Office" },
  { id: "home", label: "Home" },
  { id: "school", label: "School" },
  { id: "night-city", label: "Night City" },
  { id: "beach", label: "Beach" },
  { id: "space", label: "Space" },
  { id: "rain", label: "Rain" },
  { id: "abstract", label: "Abstract" },
];

const EXPORT_FORMATS: { id: ExportFormat; label: string; icon: string }[] = [
  { id: "png", label: "PNG", icon: "🖼️" },
  { id: "pdf", label: "PDF", icon: "📄" },
  { id: "gif", label: "GIF", icon: "🎞️" },
  { id: "webtoon", label: "Webtoon", icon: "📱" },
  { id: "instagram", label: "Instagram", icon: "📸" },
];

const QUICK_STICKERS = ["⭐", "💥", "❤️", "🔥", "✨", "😂", "💯", "⚡"];

interface AiSticker {
  id: string;
  emoji: string;
  label: string;
}

export default function EditorPage() {
  const params = useParams<{ id: string }>();
  const conversationId = params.id;

  const messages = useAppStore(
    (s) => s.messagesByConversation[conversationId] ?? []
  );
  const character = useAppStore((s) => s.character);
  const editorPanels = useAppStore((s) => s.editorPanels);
  const setEditorPanels = useAppStore((s) => s.setEditorPanels);
  const updatePanel = useAppStore((s) => s.updatePanel);

  const [selectedPanelId, setSelectedPanelId] = useState<string | null>(null);
  const [aiStickers, setAiStickers] = useState<AiSticker[]>([]);
  const [exporting, setExporting] = useState<ExportFormat | null>(null);

  const users = useMemo(
    () => ({ ...DEMO_USERS, you: { ...DEMO_USERS.you, character } }),
    [character]
  );

  const conversation = DEMO_CONVERSATIONS.find((c) => c.id === conversationId);

  useEffect(() => {
    const strip = buildPanelsFromMessages(messages, users, conversationId);
    setEditorPanels(strip.panels);
    if (strip.panels.length > 0) {
      setSelectedPanelId(strip.panels[0].id);
    }
  }, [conversationId, messages, users, setEditorPanels]);

  useEffect(() => {
    fetch("/api/ai/stickers")
      .then((r) => r.json())
      .then((data) => setAiStickers(data.stickers ?? []))
      .catch(() => {});
  }, []);

  const selectedPanel = editorPanels.find((p) => p.id === selectedPanelId);

  const movePanel = useCallback(
    (panelId: string, direction: "up" | "down") => {
      const panels = [...editorPanels].sort((a, b) => a.order - b.order);
      const idx = panels.findIndex((p) => p.id === panelId);
      if (idx === -1) return;
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= panels.length) return;

      [panels[idx], panels[swapIdx]] = [panels[swapIdx], panels[idx]];
      setEditorPanels(panels.map((p, i) => ({ ...p, order: i })));
    },
    [editorPanels, setEditorPanels]
  );

  const addSticker = useCallback(
    (emoji: string, stickerId?: string) => {
      if (!selectedPanelId) return;
      const placement: StickerPlacement = {
        id: nanoid(8),
        stickerId: stickerId ?? emoji,
        x: 20 + Math.random() * 60,
        y: 15 + Math.random() * 40,
        scale: 1,
        rotation: Math.random() * 20 - 10,
      };
      const panel = editorPanels.find((p) => p.id === selectedPanelId);
      if (!panel) return;
      updatePanel(selectedPanelId, {
        stickers: [...panel.stickers, placement],
      });
      toast.success(`Added ${emoji} sticker`);
    },
    [selectedPanelId, editorPanels, updatePanel]
  );

  const handleExport = async (format: ExportFormat) => {
    setExporting(format);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format, conversationId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Export failed");
      toast.success(`${format.toUpperCase()} export ready!`, {
        description: data.url,
        action: {
          label: "Copy URL",
          onClick: () => navigator.clipboard.writeText(data.url),
        },
      });
    } catch (err) {
      toast.error("Export failed", {
        description: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setExporting(null);
    }
  };

  const sortedPanels = [...editorPanels].sort((a, b) => a.order - b.order);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Badge variant="accent" className="mb-2">
            Comic Editor
          </Badge>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            {conversation?.name ?? conversationId}
          </h1>
          <p className="text-muted-foreground text-sm">
            {sortedPanels.length} panels · {messages.length} messages
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {EXPORT_FORMATS.map((fmt) => (
            <Button
              key={fmt.id}
              variant="outline"
              size="sm"
              disabled={exporting !== null}
              onClick={() => handleExport(fmt.id)}
            >
              {exporting === fmt.id ? (
                <Sparkles className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              {fmt.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {sortedPanels.length === 0 ? (
            <div className="glass rounded-2xl border border-dashed p-12 text-center">
              <ImageIcon className="text-muted-foreground mx-auto mb-3 size-10" />
              <p className="text-muted-foreground">
                No panels yet. Send messages to generate comic beats.
              </p>
            </div>
          ) : (
            sortedPanels.map((panel, i) => (
              <div key={panel.id} className="relative">
                <ComicPanelView
                  panel={panel}
                  users={users}
                  index={i}
                  interactive
                  onSelect={() => setSelectedPanelId(panel.id)}
                  className={cn(
                    selectedPanelId === panel.id && "ring-2 ring-primary ring-offset-2"
                  )}
                />
                <PanelStickerOverlay panel={panel} aiStickers={aiStickers} />
              </div>
            ))
          )}
        </div>

        <aside className="glass h-fit rounded-2xl p-4 lg:sticky lg:top-20">
          {!selectedPanel ? (
            <p className="text-muted-foreground text-sm">Select a panel to edit.</p>
          ) : (
            <Tabs defaultValue="panel">
              <TabsList className="mb-3 w-full">
                <TabsTrigger value="panel" className="flex-1">
                  Panel
                </TabsTrigger>
                <TabsTrigger value="stickers" className="flex-1">
                  Stickers
                </TabsTrigger>
              </TabsList>

              <TabsContent value="panel" className="space-y-4">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => movePanel(selectedPanel.id, "up")}
                  >
                    <ArrowUp className="size-4" />
                    Up
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => movePanel(selectedPanel.id, "down")}
                  >
                    <ArrowDown className="size-4" />
                    Down
                  </Button>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Background Scene</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SCENE_OPTIONS.map((scene) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() =>
                          updatePanel(selectedPanel.id, { background: scene.id })
                        }
                        className={cn(
                          "focus-ring flex items-center gap-2 rounded-lg border px-2 py-1.5 text-xs transition",
                          selectedPanel.background === scene.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:bg-muted/60"
                        )}
                      >
                        <span
                          className="size-4 shrink-0 rounded-sm border border-border"
                          style={{ background: getSceneBackground(scene.id) }}
                        />
                        {scene.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">SFX Text</label>
                  <Input
                    value={selectedPanel.sfx ?? ""}
                    onChange={(e) =>
                      updatePanel(selectedPanel.id, {
                        sfx: e.target.value || undefined,
                      })
                    }
                    placeholder="BAM! WHOOSH! GASP!"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Panel Height: {selectedPanel.height}
                  </label>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={selectedPanel.height}
                    onChange={(e) =>
                      updatePanel(selectedPanel.id, {
                        height: Number(e.target.value),
                      })
                    }
                    className="w-full accent-primary"
                  />
                </div>
              </TabsContent>

              <TabsContent value="stickers" className="space-y-4">
                <div>
                  <p className="text-muted-foreground mb-2 flex items-center gap-1 text-xs">
                    <Sticker className="size-3.5" />
                    Quick stickers
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_STICKERS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => addSticker(emoji)}
                        className="focus-ring rounded-xl border border-border bg-card/60 p-2 text-xl transition hover:bg-muted/60"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {aiStickers.length > 0 && (
                  <div>
                    <p className="text-muted-foreground mb-2 text-xs">AI suggestions</p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {aiStickers.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          title={s.label}
                          onClick={() => addSticker(s.emoji, s.id)}
                          className="focus-ring rounded-lg border border-border bg-card/60 p-2 text-lg transition hover:bg-muted/60"
                        >
                          {s.emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedPanel.stickers.length > 0 && (
                  <p className="text-muted-foreground text-xs">
                    {selectedPanel.stickers.length} sticker(s) on this panel
                  </p>
                )}
              </TabsContent>
            </Tabs>
          )}
        </aside>
      </div>
    </div>
  );
}

function PanelStickerOverlay({
  panel,
  aiStickers,
}: {
  panel: ComicPanel;
  aiStickers: AiSticker[];
}) {
  if (panel.stickers.length === 0) return null;

  const emojiMap = Object.fromEntries(aiStickers.map((s) => [s.id, s.emoji]));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {panel.stickers.map((s) => (
        <span
          key={s.id}
          className="absolute text-2xl drop-shadow-md md:text-3xl"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            transform: `translate(-50%, -50%) scale(${s.scale}) rotate(${s.rotation}deg)`,
          }}
        >
          {emojiMap[s.stickerId] ?? s.stickerId}
        </span>
      ))}
    </div>
  );
}
