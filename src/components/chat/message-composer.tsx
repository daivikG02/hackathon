"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import {
  FileUp,
  ImageIcon,
  Mic,
  Paperclip,
  Send,
  Smile,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore } from "@/lib/stores/app-store";
import { cn } from "@/lib/utils";

const QUICK_EMOJIS = ["😀", "❤️", "🔥", "👍", "😂", "✨"];

interface MessageComposerProps {
  conversationId: string;
  className?: string;
}

export function MessageComposer({ conversationId, className }: MessageComposerProps) {
  const [text, setText] = useState("");
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sendMessage = useAppStore((s) => s.sendMessage);
  const setTyping = useAppStore((s) => s.setTyping);

  const handleTyping = useCallback(() => {
    setTyping(conversationId, "you", true);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      setTyping(conversationId, "you", false);
    }, 1200);
  }, [conversationId, setTyping]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(conversationId, trimmed);
    setText("");
    setTyping(conversationId, "you", false);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const stubAttach = (label: string) => {
    toast.info(`${label} coming soon`, {
      description: "Demo mode — attachments are mocked for now.",
    });
  };

  return (
    <div className={cn("glass border-t border-border p-3", className)}>
      <div className="mb-2 flex flex-wrap gap-1">
        {QUICK_EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            className="rounded-lg px-2 py-1 text-lg transition-colors hover:bg-muted/80"
            onClick={() => setText((t) => t + emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="flex items-end gap-2">
        <div className="flex shrink-0 gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => stubAttach("Image upload")}
            aria-label="Attach image"
          >
            <ImageIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => stubAttach("GIF picker")}
            aria-label="Attach GIF"
          >
            <Smile className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => stubAttach("File upload")}
            aria-label="Attach file"
          >
            <FileUp className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => stubAttach("Voice note")}
            aria-label="Record voice note"
          >
            <Mic className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 hidden sm:flex"
            onClick={() => stubAttach("Attachment")}
            aria-label="More attachments"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
        </div>

        <Textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            handleTyping();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Ink your message… (Enter to send)"
          className="min-h-[44px] max-h-32 resize-none py-2.5"
          rows={1}
        />

        <Button
          size="icon"
          className="h-10 w-10 shrink-0"
          onClick={handleSend}
          disabled={!text.trim()}
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
