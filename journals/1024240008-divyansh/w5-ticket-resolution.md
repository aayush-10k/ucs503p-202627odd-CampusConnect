# Week 5 : Phase 10 — Deliverable 8: Skeleton Loaders, Error Boundaries & Custom Server Webpack Fix

**Author:** Divyansh Jasrotia (Roll No. 1024240008)  
**Project:** CampusConnect — Closed-Community Academic & Social Platform  
**Component:** Phase 10 — Deliverable 8: Loading States, Error Boundaries & Server Runtime Stability (Task 10.2)  
**Dates Active:** 21-11-2026 to 22-11-2026  

---

## 1. Overview of Assigned Tasks

During Week 5 (Sprint 5 — Stage 2), I was responsible for implementing loading skeletons, empty states, App Router error boundaries (**Task 10.2**), and resolving a Windows runtime bundler crash in the custom HTTP + Socket.io server (`server.ts`):

1. **Reusable Skeleton Design System (`src/components/ui/Skeleton.tsx`)**:
   - Built composable skeleton primitives matching CampusConnect's dark/light card dimensions: `Skeleton`, `PostCardSkeleton`, `FeedSkeleton`, `ProfileSkeleton`, `CardGridSkeleton`, `AdminOverviewSkeleton`, and `DashboardFallbackSkeleton`.
2. **Next.js App Router Boundaries & Route Loading States**:
   - `src/app/not-found.tsx`: Branded 404 recovery page with navigation back to `/feed` and `/login`.
   - `src/app/global-error.tsx`: Root-level fallback error boundary with retry trigger.
   - `src/app/(dashboard)/error.tsx`: Dashboard segment error boundary with contextual message, **Retry** button, and **Back to Feed** recovery link.
   - Route-segment `loading.tsx` files for `(dashboard)`, `feed`, `profile/[id]`, `groups`, and `admin`.
3. **Client Page Skeleton & Empty State Upgrades**:
   - Replaced bare `<Loader2>` spinners with structured skeletons in `feed/page.tsx`, `profile/[id]/page.tsx`, `friends/page.tsx`, `admin/page.tsx`, and `groups/[groupId]/members/page.tsx` (which previously assigned `isLoading` without rendering a loading state, and now also displays an empty search state when `filteredMembers.length === 0`).
4. **Custom Socket.io Server Windows Bundler Fix (`code/server.ts`)**:
   - Diagnosed and fixed a Windows Turbopack panic triggered when running `npx tsx server.ts` (`npm run dev:socket`) and verified localhost routing + Socket.io handshake.

---

## 2. Technical Challenges & Ticket Resolutions

### Issue A: Windows Turbopack Junction Point Crash (`os error 5`) in `server.ts`

#### Error / Problem Encountered:
While `package.json` explicitly passed `--webpack` to `next dev` and `next build`, invoking `next({ dev, hostname, port })` programmatically inside `code/server.ts` defaulted to Next.js 16's **Turbopack** bundler. When compiling API routes that import `pg` (such as `/api/admin/invite/validate`), Turbopack attempted to create a Windows directory junction inside `.next/dev/node_modules/pg-*` and panicked with `Error [TurbopackInternalError]: failed to create junction point ... Access is denied. (os error 5)`, returning HTTP `500`.

#### Key Observation:
Inspecting `next/dist/server/next.d.ts` (`NextBundlerOptions`) confirmed that `createServer` accepts `{ webpack: true }` for custom servers. Aligning `server.ts` with `package.json`'s `--webpack` configuration eliminates the Windows junction symlink error completely.

#### Solution:
Updated `code/server.ts` line 10 to select Webpack explicitly:
```typescript
const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port, webpack: true });
const handle = app.getRequestHandler();
```
After updating `server.ts`, the Turbopack panic disappeared completely on Windows and all SSR/redirect routes and Socket.io polling handshakes operated cleanly.

---

### Issue B: Layout Shift & Missing Error Recovery Across Async Dashboard Views

#### Error / Problem Encountered:
Several core pages (`feed`, `profile/[id]`, `friends`, `admin`, and `groups/[groupId]/members`) either rendered a centered spinner that caused jarring layout shifts once data arrived, or had no `loading.tsx` / `error.tsx` / `not-found.tsx` boundaries at the App Router level to catch transient failures or invalid routes gracefully.

#### Key Observation:
Matching skeleton geometry to the final layout (`PostCardSkeleton` for feed/profile timelines, `CardGridSkeleton` for groups/friends/members grids, and `AdminOverviewSkeleton` for KPI cards) stabilizes perceived performance while App Router `error.tsx` and `not-found.tsx` prevent unhandled exceptions from leaving users on blank error screens.

#### Solution:
Implemented `src/components/ui/Skeleton.tsx` alongside segment boundaries, and wired `isLoading` + empty-state handling in `src/app/(dashboard)/groups/[groupId]/members/page.tsx`:
```tsx
{isLoading ? (
  <CardGridSkeleton count={6} />
) : filteredMembers.length === 0 ? (
  <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/50 space-y-2">
    <Users className="w-10 h-10 text-slate-300 mx-auto" />
    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
      No members match your search
    </p>
    <p className="text-xs text-slate-400">
      Try a different name, email, or department filter.
    </p>
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {/* Member cards */}
  </div>
)}
```

---

## 3. Verification & Empirical Testing

On **22-11-2026**, server stability and UI boundary checks were verified:

1. **Localhost HTTP & Socket.io Probe (`npx tsx server.ts`)**:
   - `GET /` → `307` (redirects to `/login`)
   - `GET /login` → `200`
   - `GET /register` → `200`
   - `GET /feed` → `307` (unauthenticated guard via `src/proxy.ts`)
   - `GET /socket.io/?EIO=4&transport=polling` → `200` (Socket.io engine active)
2. **TypeScript & Lint Verification**:
   - `npx tsc --noEmit`: 0 errors across `server.ts`, `Skeleton.tsx`, and all boundary pages.
   - `npm run lint`: 0 errors (cleaned up unused `isLoading` and `Loader2` lint warnings across 5 pages).

---

## 4. Key Takeaways & Architectural Learnings

- **Bundler Parity Across Entrypoints:** Whenever `package.json` pins `--webpack` for CLI scripts, custom Node servers (`server.ts`) must pass `webpack: true` to `next()` so dev behavior remains consistent across OS environments.
- **Layered Resilience:** Combining App Router `loading.tsx`/`error.tsx`/`not-found.tsx` with component-level skeletons and empty states handles both route-transition latency and client-fetch edge cases cleanly.
