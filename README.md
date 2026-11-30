# CampusConnect — Closed-Community Academic & Social Networking Platform

> **Course:** UCS503P — Software Engineering Project (2026–27 ODD)  
> **Institution:** Thapar Institute of Engineering & Technology (TIET), Patiala  
> **Supervisor:** Dr. Jeelani Asif  

[![Live App (Railway)](https://img.shields.io/badge/Live%20App-Railway-7C3AED?style=flat-square&logo=railway&logoColor=white)](https://ucs503p-202627odd-campusconnect-production.up.railway.app)
[![Docs (GitHub Pages)](https://img.shields.io/badge/Docs-GitHub%20Pages-2563EB?style=flat-square&logo=materialformkdocs&logoColor=white)](https://aayush-10k.github.io/ucs503p-202627odd-CampusConnect/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Prisma 7](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://prisma.io/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.8-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Gemini AI](https://img.shields.io/badge/AI-Gemini%202.5%20Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## Quick Links

- **Live Deployed App:** https://ucs503p-202627odd-campusconnect-production.up.railway.app
- **Project Documentation & Journals (GitHub Pages):** https://aayush-10k.github.io/ucs503p-202627odd-CampusConnect/
- **Final Project Report:** [CampusConnect_Final_Report.pdf](project-report-final/CampusConnect_Final_Report.pdf) ([LaTeX Source](project-report-final/CampusConnect_Final_Report.tex))
- **Final Presentation Deck:** [CampusConnect_Final_Presentation.pdf](project-report-final/CampusConnect_Final_Presentation.pdf)
- **QA Test Cases:** [docs/Test_Case.xlsx](docs/Test_Case.xlsx)
- **Master Gantt Chart:** [Excel](docs/campus_connect-gantt-chart_ms.xlsx) • [PDF](docs/campus_connect-gantt-chart_ms.pdf)
- **Deployment & UAT Guide:** [code/DEPLOYMENT.md](code/DEPLOYMENT.md)

---

## Team Members

| Role | Name | Roll Number | Email | Journal |
| :--- | :--- | :--- | :--- | :--- |
| **Project Lead & Full-Stack Architect** | **Aayushmaan Singh Meyan** | `1024240142` | `ameyan_be24@thapar.edu` | [W1–W5 Journal](journals/1024240142-aayushmaan/index.md) |
| **Backend & Real-Time Communications Lead** | **Divyansh Jasrotia** | `1024240008` | `djasrotia_be24@thapar.edu` | [W1–W5 Journal](journals/1024240008-divyansh/index.md) |
| **Database & AI Moderation Lead** | **Prakhar Saxena** | `1024240019` | `psaxena_be24@thapar.edu` | [W1–W5 Journal](journals/1024240019-prakhar/index.md) |

---

## Overview & Implemented Features

**CampusConnect** consolidates institutional social networking, academic group collaboration, course resource distribution, scheduling, real-time messaging, and AI content moderation into one private, role-aware platform for **Students**, **Teachers**, and **Administrators**.

- **Authentication & RBAC (D1):** NextAuth.js v4 JWT sessions, bcryptjs hashing, admin-issued invite links (`/join/[token]`), and route protection via `code/src/proxy.ts`.
- **Profiles, Friends & Social Feed (D2):** Personal profiles (`/profile/[id]`), friend requests and peer suggestions (`/friends`), and community/group feeds (`/feed`) with Cloudinary image uploads, likes, comments, and user reports.
- **Academic Groups & Materials Hub (D3):** `SUBJECT`, `BATCH`, `LAB`, and `CLUB` spaces (`/groups`), folder-organized course materials (`/materials`), and an in-browser PDF viewer (`PdfViewerModal`).
- **Academic Schedule Board (D4):** Interactive Month / Week / Agenda calendar (`/schedule` and `/groups/[id]/schedule`) with `LECTURE`, `EXAM`, `ASSIGNMENT`, and private `REMINDER` events plus `NEW_EVENT` member notifications.
- **Real-Time Communication (D5):** Co-hosted Next.js + Socket.io server (`code/server.ts`) for 1-on-1 direct messaging (`/messages`), typing indicators, read receipts, image lightboxes, and notifications.
- **Admin Control Panel (D6):** Platform metrics (`/admin`), debounced user management with self-lockout protection (`/admin/users`), moderation review queue (`/admin/moderation`), and governance settings/invites (`/admin/settings`).
- **Agentic AI Moderation (D7):** Pre-commit screening on posts and comments using Google Gemini (`gemini-2.5-flash`) with dynamic `STRICT` / `MODERATE` / `LENIENT` tiers, regex fallback, auto-quarantine, and admin alerts.
- **Polish, CI/CD & Production Readiness (D8):** Mobile navigation drawer, skeleton loaders, App Router error boundaries (`loading.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx`), and GitHub Actions CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `16.3.4` (App Router, React `19.2.8`) |
| **Language** | TypeScript `5.x` |
| **Styling & UI** | Tailwind CSS v4, Radix UI Primitives, Lucide React |
| **Database & ORM** | Neon PostgreSQL + Prisma `7.10.0` (`@prisma/adapter-pg`, 18 models, 7 enums) |
| **Authentication** | NextAuth.js v4 (Credentials + JWT) |
| **Real-Time** | Socket.io `4.8.3` (`code/server.ts`) |
| **File Storage** | Cloudinary CDN |
| **AI Moderation** | Google Gemini API (`gemini-2.5-flash`) + regex fallback |
| **Hosting & CI** | Railway (App + WebSockets), GitHub Actions (CI + MkDocs), GitHub Pages |

---

## Repository Structure

```text
ucs503p-202627odd-CampusConnect/
├── .github/workflows/
│   ├── ci.yml                          # Automated build, typecheck, lint & Prisma generate
│   └── mkdocs.yml                      # GitHub Pages documentation deployment
├── code/                               # Full-stack Next.js + Socket.io application
│   ├── prisma/                         # schema.prisma, migrations/, seed.ts
│   ├── scripts/                        # Phase & service verification scripts (verify-*.ts)
│   ├── src/                            # App Router pages, APIs, components, lib/, proxy.ts
│   ├── server.ts                       # Custom HTTP + Socket.io server
│   ├── DEPLOYMENT.md                   # Railway/Render/Vercel deployment & UAT guide
│   └── README.md                       # Detailed application developer guide
├── docs/                               # MkDocs documentation source, Diagrams/, Gantt, Test_Case.xlsx
├── journals/                           # Weekly sprint ticket journals (W1–W5) per member
├── project-proposal/                   # Project proposal (LaTeX & PDF)
├── project-report-prototype-stage/     # Mid-semester prototype report & slides
├── project-report-final/               # Final project report (LaTeX/PDF) & final presentation
├── mkdocs.yml                          # MkDocs Material site configuration
└── Makefile                            # Root documentation commands (make docs)
```

---

## Getting Started Locally

All application commands run from inside `code/`:

```bash
cd code
npm install
cp .env.example .env
# Fill DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL, CLOUDINARY_*, GEMINI_API_KEY in .env

npx prisma generate
npx prisma migrate deploy
npx tsx prisma/seed.ts

npm run dev:socket
```

Open http://localhost:3000 in your browser.

### Default Seeded Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@campus.edu` | `Password123!` |
| **Teacher** | `teacher@campus.edu` | `Password123!` |
| **Student** | `alex@campus.edu` | `Password123!` |
| **Student** | `priya@campus.edu` | `Password123!` |

### Local Documentation Preview (MkDocs)

From the repository root:

```bash
make docs
# or: mkdocs serve
```

---

## License

Distributed under the terms of the [MIT License](LICENSE).
