# DevVault AI

DevVault AI is an AI-powered developer memory and debugging assistant. It stores bugs, fixes, snippets, stack traces, terminal commands, and deployment notes, then uses Groq through the Vercel AI SDK to summarize and categorize each memory.

## Stack

- Next.js 15 App Router
- TypeScript
- TailwindCSS
- shadcn/ui-style components
- Framer Motion
- Supabase Auth and PostgreSQL
- Vercel AI SDK with Groq `llama-3.3-70b-versatile`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```bash
cp .env.example .env.local
```

3. Fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GROQ_API_KEY=
```

4. Start the app:

```bash
npm run dev
```

The app runs at `http://localhost:3000`.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication Providers, enable GitHub.
4. Add GitHub OAuth credentials from a GitHub OAuth App.
5. Set callback URLs in Supabase:

```text
http://localhost:3000/auth/callback
https://YOUR_VERCEL_DOMAIN/auth/callback
```

6. Copy the project URL and anon key into `.env.local`.

The schema creates:

- `users`
- `projects`
- `entries`
- `tags`
- `ai_insights`
- `debug_sessions`

All app tables have row level security enabled so each authenticated user can only access their own data.

## Vercel Deployment

1. Import `https://github.com/RehanHQ/DevVault-AI` into Vercel.
2. Add the environment variables from `.env.example`.
3. Set the Supabase production callback URL to:

```text
https://YOUR_VERCEL_DOMAIN/auth/callback
```

4. Deploy with the default Next.js settings.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## AI Behavior

- Entry saves call Groq to generate a summary, tags, issue type, and debugging suggestions.
- Emergency debug mode analyzes pasted logs for root cause, confidence, steps, fixes, and related issue suggestions.
- If `GROQ_API_KEY` is missing, the app uses deterministic fallback analysis so the UI remains usable during setup.

## Project Structure

```text
app/          Next.js routes, API routes, pages
actions/      Server actions for entries and auth
components/   App UI and shadcn-style primitives
hooks/        Reserved for shared client hooks
lib/          AI, Supabase, utilities, demo data
supabase/     SQL schema, indexes, RLS policies
types/        Shared TypeScript types
utils/        Reserved for future pure utilities
```
