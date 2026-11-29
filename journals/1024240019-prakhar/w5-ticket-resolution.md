# Week 5 : Phase 10 — Deliverable 8: GitHub Actions CI, Deployment Guide & Documentation Audit

**Author:** Prakhar Saxena (Roll No. 1024240019)  
**Project:** CampusConnect — Closed-Community Academic & Social Platform  
**Component:** Phase 10 — Deliverable 8: CI/CD Pipeline, Hosting Architecture & Tracker Verification (Tasks 10.3, 10.4 Prep & 10.5)  
**Dates Active:** 23-11-2026 to 24-11-2026  

---

## 1. Overview of Assigned Tasks

During Week 5 (Sprint 5 — Stage 3), I was responsible for automating build verification via GitHub Actions, preparing production deployment configuration/documentation, and auditing project trackers against the live codebase (**Tasks 10.3, 10.4 prep, and 10.5**):

1. **GitHub Actions CI Workflow (`.github/workflows/ci.yml` — Task 10.3)**:
   - Configured automated CI running on `push` and `pull_request` to `master`/`main` (scoped to `code/**` and `.github/workflows/ci.yml`, plus `workflow_dispatch`).
   - Executes inside `code/` on Node.js 20 (`actions/setup-node@v4` with npm cache): `npm ci`, `npx prisma generate`, `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
2. **Production Deployment Preparation (`code/package.json`, `code/DEPLOYMENT.md` — Task 10.4 Prep)**:
   - Added `"start:socket": "tsx server.ts"` to `code/package.json` for persistent Node + Socket.io hosting on Railway, Render, or Docker/VPS.
   - Authored `code/DEPLOYMENT.md` covering single-service hosting (Railway/Render) vs. split Vercel + Socket.io hosting (`NEXT_PUBLIC_SOCKET_URL`), Neon PostgreSQL migration steps (`npx prisma migrate deploy`), environment variables, and a complete Student/Teacher/Admin UAT checklist.
3. **Documentation & Progress Tracker Audit (`docs/index.md`, `code/progress.md` — Task 10.5)**:
   - Updated the project roadmap table in `docs/index.md` to reflect completed Phases 3–4 and active Phase 5 delivery.
   - Audited `code/progress.md` against `prisma/schema.prisma`, `src/proxy.ts`, and API routes—correcting the model count (18 models, 7 enums), middleware path (`src/proxy.ts`), `--webpack` bundler note, `PATCH /api/admin/users/[id]` route signature, Task 6.3 DB notification behavior, and known remaining gaps.

---

## 2. Technical Challenges & Ticket Resolutions

### Issue A: Prisma 7 `prisma.config.ts` & `devDependencies` Pitfalls in CI and Railway Builds

#### Error / Problem Encountered:
While configuring `.github/workflows/ci.yml` and drafting Railway deployment steps, inspecting `code/prisma.config.ts` and `code/package.json` surfaced two subtle build-time hazards:
1. `prisma.config.ts` resolves `url: env("DATABASE_URL")` eagerly even during `npx prisma generate`, meaning CI builds and cloud platforms fail during client generation if `DATABASE_URL` is omitted from the build environment.
2. `code/package.json` keeps `tsx`, `typescript`, `tailwindcss`, and `@tailwindcss/postcss` inside `devDependencies`. Setting `NODE_ENV=production` as a global build-and-runtime environment variable causes `npm ci` to skip `devDependencies`, breaking both `npm run build` and `npm run start:socket`.

#### Key Observation:
CI pipelines should supply safe placeholder build-time env vars (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`) for `npx prisma generate` and `npm run build`, while cloud deployments on Railway/Render must set `NODE_ENV=production` only on the runtime **Start Command** (`NODE_ENV=production npm run start:socket`) rather than in build variables.

#### Solution:
Configured `.github/workflows/ci.yml` with explicit build-stage environment variables and documented the Railway build/start separation in `code/DEPLOYMENT.md`:
```yaml
      - name: Generate Prisma Client
        env:
          DATABASE_URL: "postgresql://ci:ci@localhost:5432/campusconnect"
        run: npx prisma generate

      - name: TypeScript type check
        run: npx tsc --noEmit

      - name: ESLint check
        run: npm run lint

      - name: Production Next.js build
        env:
          DATABASE_URL: "postgresql://ci:ci@localhost:5432/campusconnect"
          NEXTAUTH_SECRET: "ci-build-placeholder-secret-32-chars-min"
          NEXTAUTH_URL: "http://localhost:3000"
        run: npm run build
```

---

### Issue B: Reconciling Architecture & Proposal Gaps in `code/progress.md`

#### Error / Problem Encountered:
Reviewing `code/progress.md` alongside the implemented repository revealed drift between documented status notes and the actual codebase: Task 1.1 listed 14 models instead of the current 18 models in `prisma/schema.prisma`, Task 2.8 referenced `src/middleware.ts` instead of `src/proxy.ts`, Task 10.5 (`docs/index.md`) was still unchecked despite already being populated, and `Known Issues & Blockers` still claimed `"project not started"`.

#### Key Observation:
Maintaining an accurate engineering tracker requires verifying claims directly against source files and documenting unimplemented proposal edge cases transparently (such as `joinPolicy` enforcement in `POST /api/register`, email-verification mailer wiring, and 30s notification polling vs. Socket.io push).

#### Solution:
Updated `code/progress.md` across Phases 0–10 with verified file paths, exact API methods, accurate Task 10.1–10.6 statuses, and a clear `Known Issues & Blockers` section for remaining UAT and deployment handoff.

---

## 3. Verification & Empirical Testing

On **24-11-2026**, CI configuration, TypeScript compilation, and linting were verified:

1. **Static & Lint Checks (`code/`)**:
   - `npx tsc --noEmit`: Passed with 0 errors.
   - `npm run lint`: Passed with 0 errors (75 non-blocking warnings for `<img>` / hook dependencies).
2. **Documentation & Workflow Review**:
   - Verified `.github/workflows/ci.yml` paths, Node 20 matrix, and `working-directory: code` alignment alongside existing `.github/workflows/mkdocs.yml`.
   - Verified `code/DEPLOYMENT.md` environment variables match `code/.env.example` and `src/lib/socket.ts`.

---

## 4. Key Takeaways & Architectural Learnings

- **Custom Server Hosting Constraints:** Co-hosting Next.js and Socket.io in `server.ts` requires persistent Node process hosts (Railway, Render, VPS) rather than purely serverless platforms unless the WebSocket layer is hosted separately via `NEXT_PUBLIC_SOCKET_URL`.
- **Reproducible CI Checks:** Passing synthetic build-time secrets in GitHub Actions allows full Prisma client generation and Next.js compilation verification on every push without exposing production credentials.
