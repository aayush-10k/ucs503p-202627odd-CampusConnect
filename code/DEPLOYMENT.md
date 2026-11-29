# CampusConnect — Production Deployment & UAT Guide

## 1. Architecture Note for Hosting

CampusConnect uses a custom HTTP + Socket.io server ([`server.ts`](./server.ts)) alongside Next.js App Router:

- **Full-Stack + Real-Time (Recommended):** Deploy `code/` as a persistent Node.js service on **Railway**, **Render**, or a **Docker/VPS** host using:
  - Build command: `npm ci && npx prisma generate && npm run build`
  - Start command: `NODE_ENV=production npm run start:socket`
- **Vercel Deployment (REST/SSR only):** Vercel can host the Next.js app (Root Directory = `code`), but serverless functions do not maintain persistent Socket.io WebSocket connections. If deploying the web app to Vercel, host [`server.ts`](./server.ts) separately on Railway/Render and set `NEXT_PUBLIC_SOCKET_URL` to that service's origin.

---

## 2. Database & Cloud Services Setup

1. **PostgreSQL (Neon / Railway / Supabase):**
   - Provision a PostgreSQL instance and copy the connection string into `DATABASE_URL`.
   - Apply all migrations and generate the Prisma client:
     ```bash
     npx prisma migrate deploy
     npx prisma generate
     ```
   - *(Optional, for demo/staging)* Seed sample users (`admin@campus.edu`, `teacher@campus.edu`, `alex@campus.edu`, `priya@campus.edu` — password `Password123!`):
     ```bash
     npx tsx prisma/seed.ts
     ```
2. **Cloudinary:** Create a Cloudinary account and set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
3. **Google Gemini AI:** Generate an API key in Google AI Studio and set `GEMINI_API_KEY` (when omitted, [`src/lib/gemini.ts`](./src/lib/gemini.ts) falls back to the built-in regex moderation engine).

---

## 3. Required Environment Variables

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string (`sslmode=require` for Neon/cloud DBs) |
| `NEXTAUTH_SECRET` | Random 32+ byte base64 secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Canonical public URL of the deployed app (e.g. `https://campusconnect.example.com`) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `GEMINI_API_KEY` | Google Gemini API key for AI content moderation |
| `NEXT_PUBLIC_SOCKET_URL` | *(Optional)* External Socket.io origin if hosting WebSockets separately from Next.js |

---

## 4. UAT Verification Checklist (Student / Teacher / Admin)

- **Student (`alex@campus.edu`):**
  - Sign in, view `/feed`, create post & comment, verify safe posts publish immediately.
  - Edit profile (`/profile/[id]`), manage friends/requests (`/friends`).
  - Browse/join open group (`/groups`), preview PDF in `/materials`, view `/schedule`, send/receive DMs in `/messages`.
- **Teacher (`teacher@campus.edu`):**
  - Create academic group (`/groups`), upload material (`/groups/[id]/materials`), schedule group lecture/exam (`/groups/[id]/schedule`).
  - Confirm non-admin access to `/admin` redirects back to `/feed`.
- **Admin (`admin@campus.edu`):**
  - Inspect KPI stats (`/admin`), search/filter/manage users (`/admin/users`) and verify self-lockout protection.
  - Submit violating test post, confirm auto-hide + `MODERATION_FLAG` notification + resolution in `/admin/moderation`.
  - Toggle AI moderation & sensitivity (`STRICT`/`MODERATE`/`LENIENT`) and generate/revoke invite links in `/admin/settings`.
