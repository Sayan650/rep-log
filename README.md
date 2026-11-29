# REPLOG

A mobile-first personal workout journal. This repository is the initial Next.js foundation, not the complete workout tracker yet.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS (v4 import setup) and custom dark design tokens
- Lucide icons
- Zustand for transient UI state
- Dexie / IndexedDB foundation for durable offline records
- Supabase client dependency reserved for cloud sync and authentication
- Recharts dependency reserved for analytics

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Current foundation

- Responsive app shell and five-item bottom navigation
- Dark REPLOG design system
- Dashboard with illustrative placeholder metrics
- Workout, active workout placeholder, history, reports and profile routes
- Domain types for sessions, exercises, sets and cardio
- Dexie database bootstrap for local workout-session persistence
- Zustand store for active UI state

## Important implementation notes

- Dashboard metrics and recent activity are mock data. They are not connected to a database.
- The active workout screen is a placeholder. Inline set editing, manual rest timer, workout review and autosave are next.
- Supabase is not configured. Add project credentials to `.env.local` only when backend integration begins.
- Add Supabase Row Level Security policies before storing user data remotely.
- Keep the local database as the immediate source of truth for active sessions; implement idempotent sync before enabling cloud writes.

## Suggested next milestones

1. Exercise library and workout template CRUD.
2. Active workout engine: add exercises, inline set logging, set completion, manual rest timer, review and save.
3. Dexie persistence and recovery after refresh / app suspension.
4. Supabase schema, authentication, RLS and conflict-safe synchronization.
5. History and analytics queries / charts.
