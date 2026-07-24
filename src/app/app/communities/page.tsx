"use client";

import { motion } from "framer-motion";
import { Hash, Users } from "lucide-react";
import { AppTopbar } from "@/components/layout/app-topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DEMO_COMMUNITIES } from "@/lib/mock-data";

export default function CommunitiesPage() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <AppTopbar title="Communities" />
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-4xl p-6">
          <p className="mb-6 text-sm text-muted-foreground">
            Browse public comic communities — demo data
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {DEMO_COMMUNITIES.map((community, i) => (
              <motion.article
                key={community.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="glass overflow-hidden rounded-2xl"
              >
                <div className="h-24 bg-gradient-to-br from-primary/30 via-accent/20 to-transparent" />
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-semibold">{community.name}</h2>
                      <p className="text-xs text-muted-foreground">/{community.slug}</p>
                    </div>
                    {community.isPublic && (
                      <Badge variant="default">Public</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{community.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    {community.memberCount.toLocaleString()} members
                  </div>
                  {community.channels.length > 0 && (
                    <div className="space-y-1 border-t border-border pt-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Channels
                      </p>
                      {community.channels.map((ch) => (
                        <div
                          key={ch.id}
                          className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-muted/50"
                        >
                          <span className="flex items-center gap-2">
                            <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                            {ch.name}
                          </span>
                          {ch.unreadCount > 0 && (
                            <Badge variant="accent">{ch.unreadCount}</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  <Button variant="secondary" size="sm" className="w-full">
                    Join community
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
