# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Setup & Commands

```bash
npm run setup        # Install deps + generate Prisma client + run migrations
npm run dev          # Start dev server with Turbopack (http://localhost:3000)
npm run build        # Production build
npm test             # Run Vitest test suite
npm run db:reset     # Force reset the SQLite database
```

Run a single test file:
```bash
npx vitest run src/components/chat/__tests__/ChatInterface.test.tsx
```

**Environment:** Add `ANTHROPIC_API_KEY` to `.env` to use real Claude. Without it, the app runs in mock mode (generates static sample components based on keywords).

## Architecture Overview

UIGen is an AI-powered React component generator with a 3-panel layout: Chat | Preview/Code editor.

### Key Data Flow

1. User types a prompt → `ChatContext` (`src/lib/contexts/chat-context.tsx`) sends it to `/api/chat`
2. Route handler (`src/app/api/chat/route.ts`) streams Claude's response via Vercel AI SDK `streamText()`
3. Claude uses two tools: `str_replace_editor` (edit files) and `file_manager` (create/delete files)
4. Tool calls update `FileSystemContext` (`src/lib/contexts/file-system-context.tsx`) — an in-memory `VirtualFileSystem` (no disk I/O)
5. `PreviewFrame` (`src/components/preview/PreviewFrame.tsx`) detects the entry point file, compiles JSX in-browser via `@babel/standalone`, maps imports to esm.sh CDN, and renders in an `<iframe>`
6. On AI finish, project messages + serialized VirtualFileSystem are saved to Prisma (SQLite)

### Auth

Server actions in `src/actions/index.ts` handle sign-up/sign-in using bcrypt + JWT cookies (via `jose`). Sessions are validated server-side in `src/lib/auth.ts`. Anonymous users have work tracked in localStorage (`src/lib/anon-work-tracker.ts`) and migrated to a project on sign-in.

### AI Provider

`src/lib/provider.ts` returns either `claude-haiku-4-5` (real) or a `MockLanguageModel` based on presence of `ANTHROPIC_API_KEY`. The system prompt lives in `src/lib/prompts/generation.tsx` and is sent with Anthropic ephemeral cache control for efficiency.

### Virtual File System

`VirtualFileSystem` in `src/lib/file-system.ts` is an in-memory tree. Files are serialized to JSON for DB persistence and deserialized on project load. Paths are normalized with a leading `/`.

### JSX Preview Pipeline

`src/lib/transform/jsx-transformer.ts` uses Babel standalone to compile JSX/TSX, strips CSS imports (injected as `<style>` tags), and generates an import map that redirects `react`/`react-dom` to esm.sh CDN and user files to blob URLs.

### Database

Prisma with SQLite (`prisma/dev.db`). Two models: `User` (email + bcrypt password) and `Project` (name, userId?, messages as JSON string, data as JSON string). Prisma client is generated to `src/generated/prisma/`.

### Path Alias

`@/*` maps to `src/*` throughout the codebase.
