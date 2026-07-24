# ComicVerse

**Chat becomes comics.** A modern reinvention of Microsoft Comic Chat (1996) for 2026.

ComicVerse turns every conversation into a living comic strip — speech bubbles, emotional characters, scene-aware backgrounds, and export-ready panels — with the polish of Notion, Discord, Figma, and Linear.

![ComicVerse](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)

---

## Features

- **Comic Engine** — Messages become panels with speech bubbles, emotions, SFX, and scene backgrounds
- **Three views** — Classic Chat · Comic Strip · Animated Story
- **Character creator** — Hair, eyes, clothes, accessories, poses, animation styles
- **Comic editor** — Reorder panels, swap scenes, stickers, sound effects, export
- **AI placeholders** — Emotion detection, scene detection, summaries, magic comics, stickers
- **Social** — Friends, group chats, communities, reactions, pins, bookmarks, notifications
- **Quality** — Command palette (`Ctrl/Cmd+K`), dark/light mode, toasts, skeletons, error boundaries
- **Demo mode** — Fully usable without Clerk or Supabase keys

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router) + TypeScript |
| UI | Tailwind CSS 4, Radix/shadcn-style primitives, Framer Motion |
| State | Zustand + React Query |
| Auth | Clerk (optional) / Demo mode |
| Database | Supabase (stubs ready) |
| Deploy | Vercel |

---

## Installation

```bash
# Node 20+ recommended (Node 19 works with --legacy-peer-deps)
git clone <your-repo-url> comicverse
cd comicverse
npm install --legacy-peer-deps
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

Copy `.env.example` → `.env.local`:

```env
NEXT_PUBLIC_DEMO_MODE=true
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional — disable demo mode and set real keys to enable Clerk
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
# CLERK_SECRET_KEY=sk_...
# NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

With `NEXT_PUBLIC_DEMO_MODE=true`, the app runs entirely on local mock data and in-browser Zustand persistence.

---

## Architecture

```
src/
  app/
    page.tsx                 # Marketing landing
    app/                     # Authenticated product shell
      chat/[id]/            # Classic / Comic / Story room
      characters/            # Avatar creator
      editor/[id]/          # Panel editor + export
      communities/ friends/ profile/ bookmarks/
    api/
      ai/                    # Emotion, scene, summary, stickers, magic-comic
      messages/ comics/ export/ friends/ communities/ notifications/
    sign-in/ sign-up/        # Demo gate or Clerk
  components/
    landing/                 # Hero, history, demo, pricing, FAQ…
    comic/                   # Avatar, panel, strip views
    chat/                    # Composer, classic chat, room
    layout/                  # Sidebar, topbar, command palette
    ui/                      # Design system primitives
  lib/
    comic-engine/            # Emotion → panels → layouts
    stores/                  # Zustand app store
    mock-data.ts             # Demo conversations & users
    supabase/ auth.ts        # Optional integrations
```

### Comic pipeline

1. User sends a message  
2. `detectEmotion()` scores keywords → emotion + scene  
3. `buildPanelsFromMessages()` groups beats into panels  
4. `ComicPanelView` renders backgrounds, avatars, bubbles, SFX  
5. Editor / export APIs prepare shareable formats  

---

## Key routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/sign-in` | Demo enter or Clerk |
| `/app/chat/:id` | Conversation (3 view modes) |
| `/app/characters` | Character creator |
| `/app/editor/:id` | Comic editor |
| `/app/communities` | Communities |
| `/app/friends` | Friends |
| `/app/bookmarks` | Bookmarked beats |

### Keyboard

- `Ctrl/Cmd + K` — Command palette  
- View switcher in the top bar — Classic / Comic / Story  

---

## API overview

All AI routes are **placeholder-ready** and run locally with the comic engine:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/ai/emotion` | POST | Detect emotion from text |
| `/api/ai/scene` | POST | Infer scene background |
| `/api/ai/summary` | POST | Conversation recap |
| `/api/ai/magic-comic` | POST | Mock full-strip generation |
| `/api/ai/stickers` | GET | Sticker suggestions |
| `/api/export` | POST | PNG / PDF / GIF / Webtoon / Instagram job |
| `/api/messages` | GET/POST | Demo messages |
| `/api/comics/[id]` | GET | Strip JSON |

---

## Deployment (Vercel)

1. Push the repo to GitHub  
2. Import in [Vercel](https://vercel.com)  
3. Set environment variables (at minimum `NEXT_PUBLIC_DEMO_MODE=true`)  
4. Deploy  

For production auth:

1. Create a Clerk application → set publishable + secret keys  
2. Set `NEXT_PUBLIC_DEMO_MODE=false`  
3. Create a Supabase project → set URL + anon key  
4. Apply SQL schema from `supabase/schema.sql` when ready  

---

## Roadmap

- [ ] Realtime sync via Supabase Realtime  
- [ ] Production Clerk + RLS policies  
- [ ] True PNG/PDF/GIF raster export (canvas / Puppeteer)  
- [ ] Voice note transcription → emotion  
- [ ] Collaborative multiplayer editing of strips  
- [ ] Mobile native wrappers  
- [ ] Marketplace for character skins & sticker packs  

### Future improvements

- LLM-backed emotion/scene models instead of keyword heuristics  
- Panel layout ML optimizer  
- Webtoon vertical scroll publishing pipeline  
- Accessibility audit for comic panel readers  

---

## Design language

**Ink Studio 2026** — process cyan (`#00C2FF`), action coral (`#FF4D6A`), paper panels (`#FFF8EE`), glass surfaces, Syne + Outfit + Caveat typography. Nostalgia for Comic Chat’s soul; execution for a modern startup.

---

## Scripts

```bash
npm run dev      # Turbopack dev server
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
```

---

## License

MIT — built for hackathon demo & portfolio use. Comic Chat is a trademark of Microsoft; ComicVerse is an independent homage and reinvention.
