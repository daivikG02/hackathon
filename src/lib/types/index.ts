export type Emotion =
  | "neutral"
  | "happy"
  | "excited"
  | "sad"
  | "angry"
  | "surprised"
  | "confused"
  | "love"
  | "embarrassed"
  | "thinking";

export type SceneType =
  | "cafe"
  | "park"
  | "office"
  | "home"
  | "school"
  | "night-city"
  | "beach"
  | "space"
  | "abstract"
  | "rain";

export type ViewMode = "classic" | "comic" | "story";

export type MessageType =
  | "text"
  | "image"
  | "gif"
  | "voice"
  | "file"
  | "sticker"
  | "system";

export type ExportFormat =
  | "png"
  | "pdf"
  | "gif"
  | "webtoon"
  | "instagram";

export interface ComicCharacter {
  id: string;
  userId: string;
  name: string;
  hair: string;
  eyes: string;
  clothes: string;
  accessories: string[];
  skinTone: string;
  expressionDefault: Emotion;
  pose: string;
  animationStyle: "bounce" | "smooth" | "snappy" | "floaty";
  colorPrimary: string;
  colorSecondary: string;
}

export interface UserProfile {
  id: string;
  clerkId?: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
  character: ComicCharacter;
  status: "online" | "away" | "offline" | "dnd";
  friends: string[];
  createdAt: string;
}

export interface Reaction {
  emoji: string;
  userIds: string[];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: MessageType;
  emotion: Emotion;
  scene?: SceneType;
  reactions: Reaction[];
  replyToId?: string;
  attachments?: Attachment[];
  pinned?: boolean;
  bookmarked?: boolean;
  readBy: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface Attachment {
  id: string;
  url: string;
  name: string;
  mimeType: string;
  size: number;
}

export interface Conversation {
  id: string;
  type: "dm" | "group" | "community";
  name: string;
  description?: string;
  memberIds: string[];
  lastMessage?: Message;
  unreadCount: number;
  pinnedMessageIds: string[];
  communityId?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  memberCount: number;
  channels: Conversation[];
  isPublic: boolean;
  bannerUrl?: string;
  iconUrl?: string;
}

export interface ComicPanel {
  id: string;
  messageIds: string[];
  layout: "single" | "split" | "triple" | "wide" | "focus";
  background: SceneType;
  characters: Array<{
    characterId: string;
    emotion: Emotion;
    pose: string;
    x: number;
    y: number;
    scale: number;
    facing: "left" | "right";
  }>;
  bubbles: SpeechBubble[];
  stickers: StickerPlacement[];
  sfx?: string;
  order: number;
  width: number;
  height: number;
}

export interface SpeechBubble {
  id: string;
  messageId: string;
  text: string;
  style: "speech" | "thought" | "shout" | "whisper" | "narration";
  x: number;
  y: number;
  width: number;
  tailDirection: "left" | "right" | "bottom" | "none";
}

export interface StickerPlacement {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface ComicStrip {
  id: string;
  conversationId: string;
  title: string;
  panels: ComicPanel[];
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  type: "message" | "friend" | "reaction" | "mention" | "system";
  title: string;
  body: string;
  read: boolean;
  href?: string;
  createdAt: string;
}

export interface AiEmotionResult {
  emotion: Emotion;
  confidence: number;
  scene?: SceneType;
  intensity: number;
}
