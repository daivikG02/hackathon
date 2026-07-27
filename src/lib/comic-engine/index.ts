import type {
  AiEmotionResult,
  ComicPanel,
  ComicStrip,
  Emotion,
  Message,
  SceneType,
  SpeechBubble,
  UserProfile,
} from "@/lib/types";

const EMOTION_KEYWORDS: Record<Emotion, string[]> = {
  excited: [
    "excited",
    "amazing",
    "awesome",
    "wow",
    "yay",
    "incredible",
    "can't wait",
    "hyped",
    "let's go",
    "lets go",
    "woohoo",
    "fire",
  ],
  happy: [
    "happy",
    "glad",
    "great",
    "love it",
    "nice",
    "hehe",
    "lol",
    "haha",
    "hello",
    "hi ",
    "hey",
    "thanks",
    "thank you",
    "😊",
    "😄",
  ],
  sad: [
    "sad",
    "failed",
    "miss",
    "lonely",
    "cry",
    "hurt",
    "unfortunately",
    "depressed",
    "heartbroken",
    "😢",
    "😭",
  ],
  angry: ["angry", "mad", "furious", "hate", "annoyed", "ugh", "ridiculous", "pissed", "😠"],
  surprised: ["what?!", "no way", "seriously", "shocked", "unexpected", "omg", "whoa", "😲"],
  confused: [
    "confused",
    "huh",
    "what do you mean",
    "???",
    "unclear",
    "wait",
    "idk",
    "don't get",
    "dont get",
    "🤔",
  ],
  love: ["love you", "love", "adore", "heart", "crush", "romantic", "miss you", "❤️", "💕"],
  embarrassed: ["embarrassed", "awkward", "oops", "my bad", "blush", "cringe", "😳"],
  thinking: ["think", "maybe", "perhaps", "consider", "wonder", "hmm", "how are you"],
  neutral: [],
};

const SCENE_KEYWORDS: Record<SceneType, string[]> = {
  cafe: ["coffee", "cafe", "latte", "espresso", "brunch"],
  park: ["park", "walk", "outside", "trees", "picnic"],
  office: ["work", "meeting", "deadline", "office", "boss", "project"],
  home: ["home", "couch", "netflix", "sleep", "apartment"],
  school: ["exam", "class", "homework", "school", "professor", "study"],
  "night-city": ["night", "city", "neon", "late", "midnight"],
  beach: ["beach", "ocean", "swim", "sand", "vacation"],
  space: ["space", "stars", "galaxy", "universe", "planet"],
  rain: ["rain", "storm", "umbrella", "drizzle", "wet"],
  abstract: [],
};

export function detectEmotion(text: string): AiEmotionResult {
  const lower = text.toLowerCase();
  let best: Emotion = "neutral";
  let bestScore = 0;

  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS) as [Emotion, string[]][]) {
    if (emotion === "neutral") continue;
    const score = keywords.reduce((acc, kw) => (lower.includes(kw) ? acc + 1 : acc), 0);
    if (score > bestScore) {
      bestScore = score;
      best = emotion;
    }
  }

  // Punctuation heuristics
  const bangs = (text.match(/!/g) || []).length;
  if (bangs >= 2 && best === "neutral") best = "excited";
  if ((text.match(/\?/g) || []).length >= 2 && best === "neutral") best = "confused";

  let scene: SceneType | undefined;
  let sceneScore = 0;
  for (const [s, keywords] of Object.entries(SCENE_KEYWORDS) as [SceneType, string[]][]) {
    const score = keywords.reduce((acc, kw) => (lower.includes(kw) ? acc + 1 : acc), 0);
    if (score > sceneScore) {
      sceneScore = score;
      scene = s;
    }
  }

  return {
    emotion: best,
    confidence: bestScore === 0 ? 0.45 : Math.min(0.95, 0.55 + bestScore * 0.15),
    scene: scene ?? inferSceneFromEmotion(best),
    intensity: Math.min(1, 0.4 + bestScore * 0.2 + bangs * 0.1),
  };
}

function inferSceneFromEmotion(emotion: Emotion): SceneType {
  switch (emotion) {
    case "sad":
      return "rain";
    case "excited":
      return "night-city";
    case "love":
      return "cafe";
    case "angry":
      return "office";
    case "thinking":
      return "home";
    default:
      return "abstract";
  }
}

export function bubbleStyleForEmotion(emotion: Emotion): SpeechBubble["style"] {
  switch (emotion) {
    case "excited":
    case "angry":
      return "shout";
    case "thinking":
    case "confused":
      return "thought";
    case "embarrassed":
    case "sad":
      return "whisper";
    default:
      return "speech";
  }
}

const SCENE_GRADIENTS: Record<SceneType, string> = {
  cafe: "linear-gradient(160deg, #3D2314 0%, #8B5A2B 40%, #D4A574 100%)",
  park: "linear-gradient(160deg, #1B4332 0%, #40916C 45%, #95D5B2 100%)",
  office: "linear-gradient(160deg, #1C1F26 0%, #3D4450 50%, #6B7280 100%)",
  home: "linear-gradient(160deg, #2D1B0E 0%, #5C3D2E 40%, #C4A484 100%)",
  school: "linear-gradient(160deg, #1A365D 0%, #2B6CB0 45%, #90CDF4 100%)",
  "night-city": "linear-gradient(160deg, #0B0D1A 0%, #1A1145 40%, #FF2E97 70%, #00D4FF 100%)",
  beach: "linear-gradient(160deg, #0077B6 0%, #00B4D8 40%, #FFE66D 100%)",
  space: "linear-gradient(160deg, #050510 0%, #1B1145 50%, #7B2CBF 80%, #E0AAFF 100%)",
  rain: "linear-gradient(160deg, #1A1D23 0%, #3A4550 50%, #6B7C8A 100%)",
  abstract: "linear-gradient(135deg, #0F1419 0%, #1A2332 40%, #00C2FF22 70%, #FF4D6A22 100%)",
};

export function getSceneBackground(scene: SceneType): string {
  return SCENE_GRADIENTS[scene];
}

export function emotionFace(emotion: Emotion): string {
  const faces: Record<Emotion, string> = {
    neutral: "😶",
    happy: "😊",
    excited: "🤩",
    sad: "😢",
    angry: "😠",
    surprised: "😲",
    confused: "😕",
    love: "😍",
    embarrassed: "😳",
    thinking: "🤔",
  };
  return faces[emotion];
}

export function buildPanelsFromMessages(
  messages: Message[],
  users: Record<string, UserProfile>,
  conversationId: string
): ComicStrip {
  const panels: ComicPanel[] = [];
  let buffer: Message[] = [];
  let currentScene: SceneType = "abstract";

  const flush = () => {
    if (buffer.length === 0) return;
    const scene = buffer[buffer.length - 1].scene ?? currentScene;
    currentScene = scene;
    const order = panels.length;

    const characters = Array.from(new Set(buffer.map((m) => m.senderId))).map((uid, i, arr) => {
      const user = users[uid];
      const msg = buffer.find((m) => m.senderId === uid)!;
      return {
        characterId: user?.character.id ?? uid,
        emotion: msg.emotion,
        pose: user?.character.pose ?? "standing",
        x: arr.length === 1 ? 50 : i === 0 ? 22 : 78,
        y: 62,
        scale: 1,
        facing: (i === 0 ? "right" : "left") as "left" | "right",
      };
    });

    const bubbles: SpeechBubble[] = buffer.map((m, i) => ({
      id: `bubble-${m.id}`,
      messageId: m.id,
      text: m.content,
      style: bubbleStyleForEmotion(m.emotion),
      x: characters.length === 1 ? 50 : m.senderId === buffer[0].senderId ? 28 : 72,
      y: 18 + i * 22,
      width: 36,
      tailDirection: (characters.findIndex((c) => c.characterId === (users[m.senderId]?.character.id ?? m.senderId)) === 0
        ? "left"
        : "right") as SpeechBubble["tailDirection"],
    }));

    panels.push({
      id: `panel-${order}-${buffer[0].id}`,
      messageIds: buffer.map((m) => m.id),
      layout: buffer.length === 1 ? "single" : buffer.length === 2 ? "split" : "triple",
      background: scene,
      characters,
      bubbles,
      stickers: [],
      sfx: buffer.some((m) => m.emotion === "excited")
        ? "BAM!"
        : buffer.some((m) => m.emotion === "surprised")
          ? "GASP!"
          : undefined,
      order,
      width: 100,
      height: buffer.length > 2 ? 70 : 56,
    });
    buffer = [];
  };

  for (const msg of messages) {
    if (msg.type === "system") continue;
    const sceneChanged = msg.scene && msg.scene !== currentScene && buffer.length > 0;
    const emotionShift =
      buffer.length > 0 &&
      buffer[buffer.length - 1].emotion !== msg.emotion &&
      buffer[buffer.length - 1].emotion !== "neutral" &&
      msg.emotion !== "neutral";

    if (sceneChanged || emotionShift || buffer.length >= 3) {
      flush();
    }
    if (msg.scene) currentScene = msg.scene;
    buffer.push(msg);
  }
  flush();

  return {
    id: `strip-${conversationId}`,
    conversationId,
    title: "Conversation Comic",
    panels,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function optimizePanelLayout(panels: ComicPanel[]): ComicPanel[] {
  return panels.map((panel, i) => ({
    ...panel,
    layout:
      panel.bubbles.length >= 3
        ? "triple"
        : panel.bubbles.length === 2
          ? "split"
          : i % 5 === 4
            ? "wide"
            : "single",
    height: panel.bubbles.length >= 3 ? 72 : panel.layout === "wide" ? 48 : 56,
  }));
}

export function summarizeConversation(messages: Message[]): string {
  if (messages.length === 0) return "No messages yet.";
  const emotions = messages.map((m) => m.emotion);
  const dominant = emotions.sort(
    (a, b) => emotions.filter((e) => e === b).length - emotions.filter((e) => e === a).length
  )[0];
  const topics = messages
    .slice(-5)
    .map((m) => m.content.slice(0, 40))
    .join(" → ");
  return `A ${dominant}-toned exchange across ${messages.length} beats. Recent arc: ${topics}`;
}
