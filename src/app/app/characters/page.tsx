"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Save, RotateCcw } from "lucide-react";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppStore } from "@/lib/stores/app-store";
import { cn } from "@/lib/utils";
import type { ComicCharacter, Emotion } from "@/lib/types";
import { DEMO_USERS } from "@/lib/mock-data";

const HAIR_OPTIONS = [
  { id: "wavy-cyan", label: "Wavy Cyan", color: "#00C2FF" },
  { id: "short-bob-black", label: "Bob Black", color: "#1a1a1a" },
  { id: "fade-brown", label: "Fade Brown", color: "#5c3d2e" },
  { id: "locs-dark", label: "Locs Dark", color: "#2d2d2d" },
];

const EYE_OPTIONS = [
  { id: "round-bright", label: "Round Bright", icon: "👀" },
  { id: "almond", label: "Almond", icon: "😌" },
  { id: "sharp", label: "Sharp", icon: "😏" },
  { id: "warm", label: "Warm", icon: "🥰" },
];

const CLOTHES_OPTIONS = [
  { id: "hoodie-ink", label: "Hoodie Ink", color: "#00C2FF" },
  { id: "jacket-denim", label: "Denim Jacket", color: "#4a6fa5" },
  { id: "tee-graphic", label: "Graphic Tee", color: "#FFE66D" },
  { id: "coat-long", label: "Long Coat", color: "#7B2CBF" },
];

const ACCESSORY_OPTIONS = [
  { id: "headphones", label: "Headphones", icon: "🎧" },
  { id: "comic-pin", label: "Comic Pin", icon: "📌" },
  { id: "glasses", label: "Glasses", icon: "👓" },
  { id: "cap", label: "Cap", icon: "🧢" },
  { id: "earring", label: "Earring", icon: "💎" },
];

const EXPRESSION_OPTIONS: { id: Emotion; label: string; icon: string }[] = [
  { id: "happy", label: "Happy", icon: "😊" },
  { id: "excited", label: "Excited", icon: "🤩" },
  { id: "neutral", label: "Neutral", icon: "😶" },
  { id: "sad", label: "Sad", icon: "😢" },
  { id: "angry", label: "Angry", icon: "😠" },
  { id: "surprised", label: "Surprised", icon: "😲" },
  { id: "confused", label: "Confused", icon: "😕" },
  { id: "love", label: "Love", icon: "😍" },
  { id: "embarrassed", label: "Embarrassed", icon: "😳" },
  { id: "thinking", label: "Thinking", icon: "🤔" },
];

const POSE_OPTIONS = [
  { id: "standing", label: "Standing", icon: "🧍" },
  { id: "leaning", label: "Leaning", icon: "🕺" },
  { id: "action", label: "Action", icon: "⚡" },
  { id: "sitting", label: "Sitting", icon: "🪑" },
];

const ANIMATION_OPTIONS: {
  id: ComicCharacter["animationStyle"];
  label: string;
  desc: string;
}[] = [
  { id: "bounce", label: "Bounce", desc: "Playful bob" },
  { id: "smooth", label: "Smooth", desc: "Gentle drift" },
  { id: "snappy", label: "Snappy", desc: "Quick pulse" },
  { id: "floaty", label: "Floaty", desc: "Dreamy hover" },
];

const SKIN_TONES = ["#E8B89A", "#C68642", "#8D5524", "#5C3317", "#FFDBAC", "#D4A574"];

const COLOR_PRESETS = [
  { primary: "#00C2FF", secondary: "#FF4D6A" },
  { primary: "#FF4D6A", secondary: "#FFE66D" },
  { primary: "#7B2CBF", secondary: "#00C2FF" },
  { primary: "#FFE66D", secondary: "#12B886" },
  { primary: "#FF6B6B", secondary: "#4ECDC4" },
];

interface PickerGridProps<T extends string> {
  options: { id: T; label: string; icon?: string; color?: string }[];
  value: T | T[];
  onChange: (value: T | T[]) => void;
  multi?: boolean;
}

function PickerGrid<T extends string>({
  options,
  value,
  onChange,
  multi = false,
}: PickerGridProps<T>) {
  const selected = Array.isArray(value) ? value : [value];

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {options.map((opt) => {
        const isSelected = selected.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              if (multi) {
                const arr = selected as T[];
                onChange(
                  isSelected ? arr.filter((v) => v !== opt.id) : [...arr, opt.id]
                );
              } else {
                onChange(opt.id);
              }
            }}
            className={cn(
              "focus-ring flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition",
              isSelected
                ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                : "border-border bg-card/60 hover:bg-muted/60"
            )}
          >
            {opt.color && (
              <span
                className="size-8 rounded-full border-2 border-ink/20 shadow-sm"
                style={{ backgroundColor: opt.color }}
              />
            )}
            {opt.icon && <span className="text-2xl">{opt.icon}</span>}
            <span className="text-xs font-medium">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function CharactersPage() {
  const character = useAppStore((s) => s.character);
  const updateCharacter = useAppStore((s) => s.updateCharacter);
  const [previewEmotion, setPreviewEmotion] = useState<Emotion>(
    character.expressionDefault
  );
  const [draftName, setDraftName] = useState(character.name);

  const handleSave = () => {
    updateCharacter({ name: draftName.trim() || character.name });
    toast.success("Character saved!", {
      description: `${draftName || character.name} is ready for the next panel.`,
    });
  };

  const handleReset = () => {
    const defaultChar = DEMO_USERS.you.character;
    updateCharacter(defaultChar);
    setDraftName(defaultChar.name);
    setPreviewEmotion(defaultChar.expressionDefault);
    toast.info("Character reset to defaults.");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="default" className="mb-2">
            Character Creator
          </Badge>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Design your comic self
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Changes save to your local ComicVerse store instantly.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="size-4" />
            Reset
          </Button>
          <Button size="sm" onClick={handleSave}>
            <Save className="size-4" />
            Save Character
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(280px,360px)_1fr]">
        <div className="glass sticky top-20 h-fit rounded-2xl p-8 text-center">
          <p className="text-muted-foreground mb-4 text-xs uppercase tracking-wider">
            Live Preview
          </p>
          <div className="mb-6 flex justify-center">
            <ComicAvatar
              character={{ ...character, name: draftName || character.name }}
              emotion={previewEmotion}
              size="xl"
            />
          </div>
          <Input
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="Character name"
            className="mb-3 text-center"
          />
          <p className="text-muted-foreground text-sm">
            {character.animationStyle} · {character.pose}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <span
              className="size-6 rounded-full border border-border"
              style={{ backgroundColor: character.colorPrimary }}
              title="Primary"
            />
            <span
              className="size-6 rounded-full border border-border"
              style={{ backgroundColor: character.colorSecondary }}
              title="Secondary"
            />
            <span
              className="size-6 rounded-full border border-border"
              style={{ backgroundColor: character.skinTone }}
              title="Skin tone"
            />
          </div>
        </div>

        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="mb-4 w-full justify-start overflow-x-auto">
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="style">Style</TabsTrigger>
            <TabsTrigger value="colors">Colors</TabsTrigger>
          </TabsList>

          <TabsContent value="appearance" className="space-y-8">
            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Hair</h2>
              <PickerGrid
                options={HAIR_OPTIONS}
                value={character.hair}
                onChange={(v) => updateCharacter({ hair: v as string })}
              />
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Eyes</h2>
              <PickerGrid
                options={EYE_OPTIONS}
                value={character.eyes}
                onChange={(v) => updateCharacter({ eyes: v as string })}
              />
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Clothes</h2>
              <PickerGrid
                options={CLOTHES_OPTIONS}
                value={character.clothes}
                onChange={(v) => updateCharacter({ clothes: v as string })}
              />
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">
                Accessories
                <span className="text-muted-foreground ml-2 text-sm font-normal">
                  multi-select
                </span>
              </h2>
              <PickerGrid
                options={ACCESSORY_OPTIONS}
                value={character.accessories}
                onChange={(v) => updateCharacter({ accessories: v as string[] })}
                multi
              />
            </section>
          </TabsContent>

          <TabsContent value="style" className="space-y-8">
            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Expression</h2>
              <PickerGrid
                options={EXPRESSION_OPTIONS}
                value={character.expressionDefault}
                onChange={(v) => {
                  const emotion = v as Emotion;
                  updateCharacter({ expressionDefault: emotion });
                  setPreviewEmotion(emotion);
                }}
              />
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Pose</h2>
              <PickerGrid
                options={POSE_OPTIONS}
                value={character.pose}
                onChange={(v) => updateCharacter({ pose: v as string })}
              />
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Animation Style</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {ANIMATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateCharacter({ animationStyle: opt.id })}
                    className={cn(
                      "focus-ring rounded-xl border p-4 text-left transition",
                      character.animationStyle === opt.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card/60 hover:bg-muted/60"
                    )}
                  >
                    <p className="font-medium">{opt.label}</p>
                    <p className="text-muted-foreground text-xs">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="colors" className="space-y-8">
            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Skin Tone</h2>
              <div className="flex flex-wrap gap-2">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => updateCharacter({ skinTone: tone })}
                    className={cn(
                      "focus-ring size-10 rounded-full border-2 transition",
                      character.skinTone === tone
                        ? "border-primary ring-2 ring-primary/40"
                        : "border-border hover:scale-105"
                    )}
                    style={{ backgroundColor: tone }}
                    aria-label={`Skin tone ${tone}`}
                  />
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display mb-3 text-lg font-semibold">Color Presets</h2>
              <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                {COLOR_PRESETS.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() =>
                      updateCharacter({
                        colorPrimary: preset.primary,
                        colorSecondary: preset.secondary,
                      })
                    }
                    className={cn(
                      "focus-ring flex items-center gap-3 rounded-xl border p-3 transition",
                      character.colorPrimary === preset.primary &&
                        character.colorSecondary === preset.secondary
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card/60 hover:bg-muted/60"
                    )}
                  >
                    <span
                      className="size-8 rounded-full"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span
                      className="size-8 rounded-full"
                      style={{ backgroundColor: preset.secondary }}
                    />
                    <span className="text-xs font-medium">Preset {i + 1}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Primary Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={character.colorPrimary}
                    onChange={(e) => updateCharacter({ colorPrimary: e.target.value })}
                    className="size-10 cursor-pointer rounded-lg border border-border"
                  />
                  <Input
                    value={character.colorPrimary}
                    onChange={(e) => updateCharacter({ colorPrimary: e.target.value })}
                    className="font-mono text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Secondary Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={character.colorSecondary}
                    onChange={(e) => updateCharacter({ colorSecondary: e.target.value })}
                    className="size-10 cursor-pointer rounded-lg border border-border"
                  />
                  <Input
                    value={character.colorSecondary}
                    onChange={(e) => updateCharacter({ colorSecondary: e.target.value })}
                    className="font-mono text-xs"
                  />
                </div>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
