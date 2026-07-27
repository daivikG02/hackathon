import type { Emotion } from "@/lib/types";
import { detectEmotion } from "@/lib/comic-engine";
import { DEMO_CONVERSATIONS } from "@/lib/mock-data";

type Intent =
  | "greeting"
  | "how_are_you"
  | "farewell"
  | "thanks"
  | "apology"
  | "compliment"
  | "question"
  | "comic"
  | "work"
  | "food"
  | "weather"
  | "excited"
  | "sad"
  | "angry"
  | "love"
  | "confused"
  | "laugh"
  | "night"
  | "default";

interface IntentRule {
  intent: Intent;
  keywords: string[];
  weight?: number;
}

const INTENT_RULES: IntentRule[] = [
  {
    intent: "greeting",
    keywords: [
      "hi",
      "hello",
      "hey",
      "yo",
      "sup",
      "what's up",
      "whats up",
      "good morning",
      "good afternoon",
      "good evening",
      "hola",
      "howdy",
    ],
    weight: 3,
  },
  {
    intent: "how_are_you",
    keywords: [
      "how are you",
      "how r you",
      "how're you",
      "how's it going",
      "hows it going",
      "how you doing",
      "you good",
      "you okay",
      "you alright",
    ],
    weight: 4,
  },
  {
    intent: "farewell",
    keywords: ["bye", "goodbye", "see you", "see ya", "later", "gotta go", "take care", "peace"],
    weight: 3,
  },
  {
    intent: "thanks",
    keywords: ["thanks", "thank you", "thx", "ty", "appreciate", "grateful"],
    weight: 3,
  },
  {
    intent: "apology",
    keywords: ["sorry", "my bad", "apologies", "forgive", "oops"],
    weight: 3,
  },
  {
    intent: "compliment",
    keywords: ["cool", "awesome", "amazing", "great job", "nice work", "proud of you", "legend", "goat"],
    weight: 2,
  },
  {
    intent: "comic",
    keywords: [
      "comic",
      "panel",
      "bubble",
      "strip",
      "character",
      "avatar",
      "sfx",
      "webtoon",
      "ink",
      "storyboard",
      "export",
    ],
    weight: 3,
  },
  {
    intent: "work",
    keywords: ["work", "deadline", "meeting", "project", "boss", "office", "exam", "homework", "study"],
    weight: 2,
  },
  {
    intent: "food",
    keywords: ["coffee", "cafe", "latte", "food", "lunch", "dinner", "hungry", "eat", "pizza", "brunch"],
    weight: 2,
  },
  {
    intent: "weather",
    keywords: ["rain", "sunny", "weather", "storm", "cold", "hot", "umbrella"],
    weight: 2,
  },
  {
    intent: "excited",
    keywords: ["excited", "hyped", "yay", "can't wait", "lets go", "let's go", "woo"],
    weight: 2,
  },
  {
    intent: "sad",
    keywords: ["sad", "failed", "lonely", "miss you", "depressed", "cry", "hurt"],
    weight: 3,
  },
  {
    intent: "angry",
    keywords: ["angry", "mad", "furious", "annoyed", "hate", "ugh", "ridiculous"],
    weight: 3,
  },
  {
    intent: "love",
    keywords: ["love you", "love", "miss u", "heart", "crush", "❤️", "💕"],
    weight: 2,
  },
  {
    intent: "confused",
    keywords: ["confused", "huh", "what do you mean", "???", "idk", "don't get it", "dont get it"],
    weight: 2,
  },
  {
    intent: "laugh",
    keywords: ["lol", "lmao", "haha", "hehe", "funny", "joke", "😂", "🤣"],
    weight: 2,
  },
  {
    intent: "night",
    keywords: ["night", "late", "midnight", "sleep", "tired", "insomnia"],
    weight: 2,
  },
];

type CharacterId = "maya" | "jordan" | "sam";

const CHARACTER_REPLIES: Record<CharacterId, Record<Intent, string[]>> = {
  maya: {
    greeting: [
      "Hey! Sketching a panel — what's up?",
      "Hihi. Perfect timing, I needed a break from inking.",
      "Hello! Drop me a beat and I'll turn it into a strip.",
      "Yo. Coffee in one hand, markers in the other.",
    ],
    how_are_you: [
      "I'm good — a little stuck on a layout, but inspired.",
      "Tired but happy. Storyboards ate my afternoon.",
      "Honestly? Better now that you texted.",
      "Doing okay! How's your comic brain today?",
    ],
    farewell: [
      "Bye! Don't forget to save your panels.",
      "Later — I'll send a sketch when I finish.",
      "See you. Ink carefully out there.",
      "Take care. Catch you in the next frame.",
    ],
    thanks: [
      "Anytime. That's what ink buddies are for.",
      "Of course! Hit me if you need another pass.",
      "You're welcome — now go publish that strip.",
      "No stress. Happy to help.",
    ],
    apology: [
      "You're fine. We all mess up a frame sometimes.",
      "All good. Reset and redraw.",
      "Don't worry about it — seriously.",
      "Apology accepted. Coffee fixes most things.",
    ],
    compliment: [
      "Aww thank you — that means a lot from you.",
      "Stop, you'll make me blush on panel 3.",
      "Thanks! Your taste in comics is elite.",
      "Okay that compliment just became a sticker in my head.",
    ],
    question: [
      "Hmm… let me think in panels for a sec.",
      "Good question. What if we flip the opening beat?",
      "Not sure yet — want to storyboard it together?",
      "Depends. Show me the context and I'll vibe-check it.",
    ],
    comic: [
      "Yes!! Let's push the speech bubbles wider.",
      "That panel needs more emotion in the eyes.",
      "I'm obsessed with that layout. Ship it.",
      "SFX idea: soft WHOOSH under the whisper line.",
      "Comic View is going to make that hit different.",
    ],
    work: [
      "Deadlines are the villain of every strip.",
      "Same. My exam stress became a rain scene.",
      "Want to co-work? Quiet cafe energy.",
      "Protect your focus time. Panels first.",
    ],
    food: [
      "Say less — latte run after this?",
      "I'm starving. Comic journaling over brunch?",
      "Coffee is basically my third character design.",
      "Pizza + critique night. Classic.",
    ],
    weather: [
      "Rainy walks make the best melancholy panels.",
      "If it's sunny, park picnic + sketchbooks.",
      "Storm outside = neon night-city backgrounds.",
      "Umbrella as a prop. Instant mood.",
    ],
    excited: [
      "AAAA I'm excited with you!!",
      "Yes!! Channel that into a splash page.",
      "Hyped. Let's ink this energy before it fades.",
      "That excitement needs a BAM! sticker.",
    ],
    sad: [
      "Hey… I'm here. Want to talk or just sit in a quiet panel?",
      "That sucks. Rain scene, soft bubble, no pressure.",
      "Failed pages happen. So do redraws — of life too.",
      "Come over. We'll comic-journal it out.",
    ],
    angry: [
      "Okay, valid rage. Want an angry shout bubble?",
      "Ugh I get it. Vent — I'll ink the steam.",
      "That situation is ridiculous. On your side.",
      "Deep breath. Then we redraw the villain.",
    ],
    love: [
      "You're sweet. Soft blush panel incoming.",
      "Aww. Keep that energy — it's rare.",
      "Heart sticker unlocked.",
      "Careful, my storyboard just got romantic.",
    ],
    confused: [
      "Wait, walk me through it again?",
      "Confused with you — clarify the beat?",
      "Huh. Maybe we need a thought bubble, not speech.",
      "I'm lost too. Start from panel one?",
    ],
    laugh: [
      "LOL okay that was funny.",
      "Hehe — adding a giggle SFX.",
      "You're ridiculous and I love it.",
      "Comic timing: chef's kiss.",
    ],
    night: [
      "Late night inking hits different.",
      "Sleep soon… or one more panel?",
      "Night-city glow. I'm still awake too.",
      "Tired artist club. Dim the lights.",
    ],
    default: [
      "Interesting beat — keep going.",
      "Noted. That could be a whole strip.",
      "I'm listening. Say more?",
      "Okay, that lands. What's next?",
      "Hmm. My brain just sketched three versions.",
    ],
  },
  jordan: {
    greeting: [
      "YO!! What's the vibe?",
      "Hey hey — got new SFX if you need 'em.",
      "Sup! Ready to make some noise?",
      "Hello from the sound booth in my head.",
    ],
    how_are_you: [
      "I'm hyped and slightly unhinged. You?",
      "Doing great — found a perfect BAM pack.",
      "Alive!! Barely slept, fully powered.",
      "Good! Brain is 80% sound effects today.",
    ],
    farewell: [
      "Later!! Don't ghost the group chat.",
      "Peace — drop a voice note when you're back.",
      "Bye bye WHOOSH.",
      "Catch you. Export before you sleep!",
    ],
    thanks: [
      "You got it!! Anytime.",
      "NP. That's what crew is for.",
      "Thanks back at you, legend.",
      "Boom. Favor repaid in SFX.",
    ],
    apology: [
      "All good!! Drama canceled.",
      "My bad accepted. Reset.",
      "We're chill. Next beat.",
      "Forget it — louder panels ahead.",
    ],
    compliment: [
      "DUDE yes thank you!!",
      "Okay I'm blushing under this cap.",
      "You always hype me up correctly.",
      "That compliment went BOOM in my brain.",
    ],
    question: [
      "Hmm good ask — maybe try a bigger SFX?",
      "No clue yet. A/B test the punchline.",
      "Wait what?? Say it again with more energy.",
      "I'd go louder. Always louder.",
    ],
    comic: [
      "Add a POW in the corner. Trust me.",
      "That strip needs motion lines ASAP.",
      "Export as GIF — animated chaos wins.",
      "Panel three is the money shot.",
      "Instagram carousel crop is confusing me still.",
    ],
    work: [
      "Deadlines hate to see us coming.",
      "Grind mode. Short breaks, big panels.",
      "Exam season = stress SFX library.",
      "Ship messy. Polish later.",
    ],
    food: [
      "Food run?? I'm starving like a cliffhanger.",
      "Coffee. Now. Non-negotiable.",
      "Pizza fuels SFX decisions.",
      "Brunch then bangers. Perfect schedule.",
    ],
    weather: [
      "Rain = perfect sad trombone weather.",
      "Stormy nights = free drama.",
      "Sunny? Park + portable speakers energy.",
      "Cold outside, hot takes inside.",
    ],
    excited: [
      "LETS GOOOOO!!",
      "I'm vibrating. This is so good.",
      "YES. Channel it. Make it loud.",
      "Excited squared. BAM!",
    ],
    sad: [
      "Aw man… come here. Group hug panel.",
      "That sucks. Want distraction SFX or quiet?",
      "Failed? Temporary. Your arc continues.",
      "I'm around. Vent or meme — your call.",
    ],
    angry: [
      "RAGE PANEL. Valid.",
      "Ugh same. Want me to roast the situation?",
      "Angry energy → action pose. Use it.",
      "That made ME mad. We ride together.",
    ],
    love: [
      "Aww soft boy hours activated.",
      "Heart eyes!! Don't tell Sam I said that.",
      "Love that for us.",
      "Okay cute. Adding sparkles.",
    ],
    confused: [
      "Huh?? Break it down for me.",
      "I'm lost. Draw me a diagram comic.",
      "Wait wait wait — start over.",
      "Confused face unlocked. Help.",
    ],
    laugh: [
      "LMAO I'm deceased.",
      "HAHA okay you win.",
      "That joke slapped.",
      "Sending a laugh track SFX.",
    ],
    night: [
      "Night owl mode. Neon on.",
      "Sleep is optional. Bangers aren't.",
      "Late drop energy. I'm in.",
      "Tired but make it fashion.",
    ],
    default: [
      "Okay but make it louder.",
      "Bet. What's the next move?",
      "Felt that. Keep cooking.",
      "Say less — or say MORE.",
      "Noted. Adding it to the vibe board.",
    ],
  },
  sam: {
    greeting: [
      "Hey. Welcome back to the verse.",
      "Hello — Night City is online.",
      "Hi. Need a channel or a quiet DM?",
      "Good to see you. What's the brief?",
    ],
    how_are_you: [
      "Steady. Moderating and sketching in parallel.",
      "I'm well — community's lively tonight.",
      "Doing fine. A little behind on critiques.",
      "Good. How are you holding up?",
    ],
    farewell: [
      "Take care. See you in #panel-critiques.",
      "Bye for now. Don't vanish on a cliffhanger.",
      "Later. The city keeps glowing.",
      "Rest well. Catch you next sync.",
    ],
    thanks: [
      "You're welcome. Glad it helped.",
      "Anytime — that's what communities are for.",
      "Happy to. Pay it forward in a critique.",
      "Of course. Come back if you need eyes.",
    ],
    apology: [
      "No harm done. We move.",
      "Accepted. Fresh page.",
      "It's fine — clarity > perfection.",
      "All good. Let's recalibrate.",
    ],
    compliment: [
      "Thank you. That lands.",
      "Appreciate it — quietly storing that win.",
      "Kind words. Means more than you think.",
      "Thanks. Now go make something sharp.",
    ],
    question: [
      "Interesting question. Context?",
      "I'd ask the community — or we can reason it out.",
      "Depends on the audience for the strip.",
      "Let me think… what constraint matters most?",
    ],
    comic: [
      "Strong panels beat perfect polish.",
      "Night-city splash pages still hit.",
      "Critiques welcome in the channel anytime.",
      "Vertical webtoon scroll might suit that arc.",
      "Keep character consistency across frames.",
    ],
    work: [
      "Deadlines reward systems, not panic.",
      "Block two hours. Protect them.",
      "Exam stress is a scene change — temporary.",
      "Ship a draft. Feedback unlocks the rest.",
    ],
    food: [
      "Cafe meetups are underrated syncs.",
      "Fuel first. Then pixels.",
      "I know a late-night spot near neon row.",
      "Tea over panic. Always.",
    ],
    weather: [
      "Rain softens the city — good mood lighting.",
      "Storms make excellent backgrounds.",
      "If it's clear, walk before you draw.",
      "Weather is free set design.",
    ],
    excited: [
      "Good. Hold onto that spark.",
      "Excitement is fuel — budget it wisely.",
      "Love the energy. Channel it into page one.",
      "Yes. The community will feel that.",
    ],
    sad: [
      "I'm sorry. You don't have to carry it alone.",
      "Hard days still count as chapters.",
      "Sit with it. Then redraw when ready.",
      "Here if you want quiet company.",
    ],
    angry: [
      "Anger can be information. What's it pointing at?",
      "Valid. Don't let it ink over the whole page.",
      "Take space. Then decide the next panel.",
      "I've got your back. Steady.",
    ],
    love: [
      "That's tender. Protect it.",
      "Soft moments deserve soft panels.",
      "Noted — and appreciated.",
      "Keep that warmth in the work.",
    ],
    confused: [
      "Let's slow down. What's the unclear beat?",
      "Confusion is a draft, not a failure.",
      "Ask again — no ego here.",
      "I might be missing context too.",
    ],
    laugh: [
      "Hah. Needed that.",
      "Okay, that was genuinely funny.",
      "Humor keeps communities healthy.",
      "Saving that line for a sticker pack.",
    ],
    night: [
      "Late hours in Night City. Classic.",
      "Sleep eventually. The neon will wait.",
      "Quiet night. Good for deep work.",
      "I'm around if you need a second pair of eyes.",
    ],
    default: [
      "Understood. Continue.",
      "Solid note. What's the intention?",
      "I'm with you — expand a little?",
      "That could belong in the community feed.",
      "Noted. We'll shape it.",
    ],
  },
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function containsWordish(haystack: string, needle: string): boolean {
  if (needle.length <= 2) {
    // short tokens like "hi", "yo" — word boundary style
    const re = new RegExp(`(?:^|[^a-z0-9])${needle}(?:[^a-z0-9]|$)`, "i");
    return re.test(haystack);
  }
  return haystack.includes(needle);
}

export function detectIntent(text: string): Intent {
  const lower = text.toLowerCase().trim();
  let best: Intent = "default";
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let hits = 0;
    for (const kw of rule.keywords) {
      if (containsWordish(lower, kw)) hits += 1;
    }
    if (hits === 0) continue;
    const score = hits * (rule.weight ?? 1);
    if (score > bestScore) {
      bestScore = score;
      best = rule.intent;
    }
  }

  if (best === "default") {
    if (/\?/.test(text)) return "question";
    const emotion = detectEmotion(text).emotion;
    if (emotion === "excited") return "excited";
    if (emotion === "sad") return "sad";
    if (emotion === "angry") return "angry";
    if (emotion === "love") return "love";
    if (emotion === "confused") return "confused";
    if (emotion === "happy" && /lol|haha|hehe|😂/.test(lower)) return "laugh";
  }

  return best;
}

export function resolveReplyCharacter(
  conversationId: string
): CharacterId {
  const conv = DEMO_CONVERSATIONS.find((c) => c.id === conversationId);
  if (!conv) return "maya";

  const others = conv.memberIds.filter((id): id is CharacterId =>
    id === "maya" || id === "jordan" || id === "sam"
  );

  if (others.length === 0) return "maya";
  if (conv.type === "group" || others.length > 1) return pick(others);
  return others[0]!;
}

export function generateCharacterReply(
  userText: string,
  conversationId: string
): { senderId: CharacterId; content: string; emotion: Emotion } {
  const intent = detectIntent(userText);
  const senderId = resolveReplyCharacter(conversationId);
  const bank = CHARACTER_REPLIES[senderId][intent] ?? CHARACTER_REPLIES[senderId].default;
  let content = pick(bank);

  // Light personalization: sometimes echo a keyword fragment
  if (intent === "greeting" && Math.random() < 0.35) {
    content = pick([
      content,
      `${pick(["Hi", "Hey", "Hello"])}! ${content}`,
    ]);
  }

  const emotion = detectEmotion(content).emotion;
  return { senderId, content, emotion };
}
