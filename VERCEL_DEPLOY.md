Vercel deployment guide

Overview

This repository's client is a Vite + React + TypeScript app. A lightweight serverless endpoint exists at src/api/chat.js and is suitable for Vercel Serverless Functions. Follow the steps below to deploy successfully.

Required environment variables (set these in the Vercel project settings):

- GOOGLE_VERTEX_API_KEY
- GOOGLE_VERTEX_LOCATION
- GOOGLE_VERTEX_PROJECT
- NODE_ENV=production (recommended)

How deployment works

- Vercel will run `npm run build` (same as local). The project build produces `dist/` via Vite.
- The vercel.json present at the project root instructs Vercel to:
  - Build the static site with @vercel/static-build from `dist`
  - Treat files under `src/api/*.js` as Node serverless functions
  - Route /api/* to the corresponding src/api/*.js function

Notes and expectations

- The local `server.js` file is for local development only. On Vercel, the serverless function `src/api/chat.js` is used instead. Keep server.js for local dev or remove it if you prefer.
- Streaming responses are used by the AI helper; Vercel supports streaming but if you encounter platform-specific limitations you can adapt the function to buffer and return a single response instead.

Recommended production folder structure (enterprise-friendly)

client/
├─ public/                # Static public assets
├─ src/
│  ├─ pages/              # Page-level components (routes)
│  ├─ components/         # Reusable UI components
│  │  ├─ ui/              # Primitive UI building blocks
│  │  └─ layout/          # Layout components
│  ├─ api/                # Serverless API functions (deployed by Vercel)
│  ├─ services/           # Business logic and API wrappers
│  ├─ hooks/              # React hooks
│  ├─ lib/                # Low-level utilities (clients, adapters)
│  ├─ types/              # TypeScript types
│  ├─ styles/             # Global styles / Tailwind config
│  └─ assets/             # Image & other assets
├─ package.json
├─ vercel.json
└─ README.md

Deploy steps (quick)

1. Commit and push this folder (or connect repo) to Vercel.
2. In the Vercel dashboard, set the Environment Variables listed above.
3. Deploy — Vercel will run `npm install` then `npm run build`.

If issues arise

- Check Vercel build logs for errors from `tsc` or `vite build`.
- Confirm the function file path is `src/api/chat.js` and that imports are resolvable.
- Ensure environment variables are configured in Vercel (they are not included in this repo).

