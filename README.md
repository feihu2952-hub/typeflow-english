# TypeFlow English

> AI-powered English sentence output training platform.  
> Build fluency through muscle memory — not memorization.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 · React 18 · TypeScript · Tailwind CSS |
| Backend | Next.js API Routes (App Router) |
| Database | PostgreSQL via Supabase |
| ORM | Prisma |
| Auth | NextAuth.js (Google OAuth) |
| AI | Anthropic Claude (sentence generation) |
| Deploy | Vercel |

---

## Quick Start

### 1. Clone & install

```bash
git clone https://github.com/your-username/typeflow-english.git
cd typeflow-english
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
# Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# Supabase (create project at supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
DATABASE_URL=postgresql://postgres:password@db.xxxx.supabase.co:5432/postgres

# NextAuth
NEXTAUTH_SECRET=your-random-32-char-secret
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (optional — for login)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### 3. Set up the database

```bash
npm run db:generate    # generate Prisma client
npm run db:push        # push schema to Supabase
```

### 4. Seed sentences

```bash
npx ts-node prisma/seed.ts
```

### 5. Run locally

```bash
npm run dev
# → http://localhost:3000
```

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard or:
vercel env add ANTHROPIC_API_KEY
vercel env add DATABASE_URL
# ... etc
```

Then push to GitHub and connect your repo in the Vercel dashboard for automatic deployments.

---

## Project Structure

```
typeflow-english/
├── prisma/
│   ├── schema.prisma        # Full DB schema (User, Sentence, Progress, Reviews...)
│   └── seed.ts              # Seed sentences
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Homepage
│   │   ├── practice/page.tsx           # Main typing interface
│   │   ├── dashboard/page.tsx          # User stats & review queue
│   │   ├── auth/signin/page.tsx        # Sign-in page
│   │   └── api/
│   │       ├── generate/route.ts       # AI sentence generation
│   │       ├── tts/route.ts            # TTS (stub → server TTS)
│   │       ├── progress/route.ts       # Save progress + spaced repetition
│   │       └── auth/[...nextauth]/     # NextAuth handler
│   ├── components/
│   │   └── typing/
│   │       ├── TypingEngine.tsx        # Core typing + validation engine
│   │       ├── StatsBar.tsx            # WPM / accuracy / combo display
│   │       ├── SettingsPanel.tsx       # Toggle settings modal
│   │       └── AIGeneratorModal.tsx    # AI sentence generation UI
│   ├── lib/
│   │   ├── utils.ts         # Typing logic, WPM, SM-2 spaced repetition
│   │   ├── store.ts         # Zustand stores (settings + session)
│   │   ├── sentences.ts     # Static seed sentence data
│   │   ├── prisma.ts        # Prisma client singleton
│   │   ├── supabase.ts      # Supabase client
│   │   └── auth.ts          # NextAuth options
│   └── types/index.ts       # Shared TypeScript types
└── README.md
```

---

## Features Implemented

### ✅ MVP (This Release)

- [x] Real-time character-by-character typing validation
- [x] Green/red color feedback with cursor highlight
- [x] Progress bar per sentence
- [x] **Ignore capitalization** toggle
- [x] **Auto space** — automatically inserts space after each word
- [x] **Ignore punctuation** toggle
- [x] **Smart apostrophe** toggle (don't = dont)
- [x] WPM + accuracy + combo stats
- [x] 3 training modes: Normal / Hidden / Translation Recall
- [x] Category filter (Movie, TV Show, Novel, Business, IELTS…)
- [x] Rich sentence library with source attribution
- [x] AI sentence generation via Claude API
- [x] Spaced repetition scheduling (SM-2 algorithm)
- [x] Database schema (User, Progress, Review, Upload)
- [x] Google OAuth authentication
- [x] Vercel-ready deployment

### 🚧 Coming Next

- [ ] Listening mode (Web Speech API)
- [ ] Shadow typing mode
- [ ] PDF / EPUB upload → sentence extraction
- [ ] TTS audio playback (OpenAI TTS or ElevenLabs)
- [ ] Full user dashboard with charts
- [ ] Daily streaks and XP system
- [ ] Japanese / Korean translation support

---

## Adding Sentences

### Via the UI
Click **✦ AI** in the practice header → type a topic → sentences are generated and added to your session.

### Via seed file
Edit `src/lib/sentences.ts` and add entries to `SEED_SENTENCES`, then run `npx ts-node prisma/seed.ts`.

### Via the database
Insert directly into the `sentences` table in your Supabase dashboard.

---

## License

MIT — free to use, modify, and deploy.
