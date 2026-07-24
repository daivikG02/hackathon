"use client";

import { motion } from "framer-motion";
import { AppTopbar } from "@/components/layout/app-topbar";
import { ComicAvatar } from "@/components/comic/comic-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_USERS } from "@/lib/mock-data";
import { useAppStore } from "@/lib/stores/app-store";
import type { Emotion } from "@/lib/types";

const EMOTIONS: Emotion[] = [
  "neutral",
  "happy",
  "excited",
  "sad",
  "angry",
  "surprised",
  "confused",
  "love",
  "thinking",
];

export default function ProfilePage() {
  const character = useAppStore((s) => s.character);
  const updateCharacter = useAppStore((s) => s.updateCharacter);
  const you = DEMO_USERS.you;

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <AppTopbar title="Profile" />
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-3xl p-6">
          <Tabs defaultValue="profile">
            <TabsList>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="character">Character</TabsTrigger>
              <TabsTrigger value="editor">Editor</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass flex flex-col items-center gap-4 rounded-2xl p-8 sm:flex-row sm:items-start"
              >
                <ComicAvatar character={character} size="xl" />
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="font-display text-2xl font-bold">{you.displayName}</h2>
                  <p className="text-muted-foreground">@{you.username}</p>
                  <p className="mt-3 text-sm">{you.bio}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                    <Badge variant="default" className="capitalize">
                      {you.status}
                    </Badge>
                    <Badge variant="outline">{you.friends.length} friends</Badge>
                  </div>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="character" className="space-y-6">
              <div className="glass rounded-2xl p-8">
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <ComicAvatar character={character} size="xl" emotion={character.expressionDefault} />
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Character name
                      </label>
                      <Input
                        value={character.name}
                        onChange={(e) => updateCharacter({ name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Primary color
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={character.colorPrimary}
                          onChange={(e) => updateCharacter({ colorPrimary: e.target.value })}
                          className="h-10 w-14 cursor-pointer rounded-lg border border-border"
                        />
                        <Input
                          value={character.colorPrimary}
                          onChange={(e) => updateCharacter({ colorPrimary: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Default expression
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {EMOTIONS.map((emotion) => (
                          <Button
                            key={emotion}
                            variant={character.expressionDefault === emotion ? "default" : "outline"}
                            size="sm"
                            className="capitalize"
                            onClick={() => updateCharacter({ expressionDefault: emotion })}
                          >
                            {emotion}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="editor" className="space-y-4">
              <div className="glass rounded-2xl p-8 text-center">
                <ComicAvatar character={character} size="lg" className="mx-auto mb-4" />
                <h3 className="font-display text-lg font-semibold">Comic Editor</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Panel editor coming soon. Customize your character above to preview how you&apos;ll
                  appear in comic panels.
                </p>
                <Button variant="accent" className="mt-4" disabled>
                  Open editor (demo)
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}
