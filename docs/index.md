![Tiet Logo](assets/tiet-logo.svg){ .tiet-logo }

**UCS503P: Software Engineering (Project)**  
**Thapar Institute of Engineering & Technology, Patiala**

# 🎓 CampusConnect: Academic & Social Networking Platform
### *Role-Aware Closed Campus Community, Course & Batch Hubs, and Agentic AI Moderation Platform*

<div class="badges" markdown>
[![Release Status](https://img.shields.io/badge/Status-v1.0%20Delivered-brightgreen?style=flat-square)](#interactive-platform-demonstration)
[![Live App](https://img.shields.io/badge/Live%20Demo-Railway-7C3AED?style=flat-square&logo=railway&logoColor=white)](https://ucs503p-202627odd-campusconnect-production.up.railway.app)
[![Frontend](https://img.shields.io/badge/Frontend-Next.js%2016%20%2F%20TailwindCSS%20v4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Backend](https://img.shields.io/badge/Backend-Next.js%20API%20%2F%20Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-Neon%20PostgreSQL-00E599?style=flat-square&logo=postgresql&logoColor=white)](https://neon.tech/)
[![ORM](https://img.shields.io/badge/ORM-Prisma%207-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://prisma.io/)
[![Real--Time](https://img.shields.io/badge/Real--Time-Socket.io-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)
[![AI Moderation](https://img.shields.io/badge/AI%20Engine-Google%20Gemini%202.5%20Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect)
</div>

---

## 👥 Academic & Team Profile

| Role | Team Member | Roll Number | Email | Department |
| :--- | :--- | :--- | :--- | :--- |
| **Project Lead & Full-Stack Architect** | **Aayushmaan Singh Meyan** | `1024240142` | [`ameyan_be24@thapar.edu`](mailto:ameyan_be24@thapar.edu) | Computer Science & Engineering |
| **Backend & Real-Time Communications Lead** | **Divyansh Jasrotia** | `1024240008` | [`djasrotia_be24@thapar.edu`](mailto:djasrotia_be24@thapar.edu) | Computer Science & Engineering |
| **Database & AI Moderation Lead** | **Prakhar Saxena** | `1024240019` | [`psaxena_be24@thapar.edu`](mailto:psaxena_be24@thapar.edu) | Computer Science & Engineering |

* **Academic Supervisor & Lab Instructor:** **Dr. Jeelani Asif** (Department of Computer Science & Engineering, TIET Patiala)
* **Course Code:** UCS503P — Software Engineering Project (Academic Year 2026–27)

---

## 📌 Executive Overview

In modern higher education institutions, academic communication is deeply fragmented across informal WhatsApp channels, unverified Telegram groups, and crowded email inboxes. This lack of centralized infrastructure causes missed academic deadlines, unverified circulars, compromised access control, and lost lecture materials.

!!! abstract "The Campus Communication Fragmentation Problem"
    There is a critical disconnect between **official institutional communication channels** and **dynamic peer collaboration**. Students miss critical deadline announcements amidst noisy social chats, faculty lack structured batch broadcasting channels, and unmoderated campus forums risk academic integrity violations.

**CampusConnect** bridges this gap through a unified, role-aware academic social networking platform (Phases 0–10, all 8 deliverables implemented):

1. **Strict Role-Based Access Control (RBAC):** Verified institutional identity segregation for **Students**, **Teachers / Faculty**, and **Administrators**, enforced via NextAuth.js JWT sessions and `src/proxy.ts` route guards.
2. **Social Feed, Profiles & Friend Network:** Community-wide and group-scoped posts with image attachments, likes, comments, user reporting, personal profiles, and canonical bidirectional friendships with peer suggestions.
3. **Structured Course & Batch Hubs:** Dedicated spaces (`SUBJECT`, `BATCH`, `LAB`, `CLUB`) with folder-organized course materials, in-browser PDF previews, and member role management.
4. **Unified Academic Schedule Board:** Interactive Month, Week, and Agenda calendar consolidating group lectures, exams, and assignment deadlines with private student reminders and automated `NEW_EVENT` notifications.
5. **Low-Latency Real-Time Messaging:** 1-on-1 direct messaging, typing indicators, read receipts, image attachments, and live notification bell powered by a custom HTTP + Socket.io server (`code/server.ts`).
6. **Admin Control Panel & Agentic AI Moderation:** Platform analytics, debounced user directory with self-lockout protection, cohort invite tokens, human/AI moderation review queue, and dynamic Google Gemini (`gemini-2.5-flash`) moderation with `STRICT` / `MODERATE` / `LENIENT` sensitivity controls and regex fallback.

---

## ✨ Key Platform Capabilities

<div class="grid cards" markdown>

-   :material-account-supervisor-circle: **Role-Based Workflows & Verified Access**

    ---

    Cryptographically signed NextAuth.js JWT sessions, invite-token onboarding (`/join/[token]`), and granular role guards distinguishing **Students**, **Teachers**, and **Administrators** in `src/proxy.ts` and `/api/admin/*`.

-   :material-book-education: **Course & Batch Knowledge Repositories**

    ---

    Dedicated academic groups categorized by subject, batch, lab, and club. Supports folder organization, Cloudinary asset uploads, search/filtering, and in-browser PDF previews (`PdfViewerModal`).

-   :material-calendar-clock: **Academic Schedule & Event Board**

    ---

    Centralized interactive calendar (Month / Week / Agenda) consolidating lectures, assignment deadlines, exams, and personal reminders with automated group-member `NEW_EVENT` notifications.

-   :material-message-text-fast: **Real-Time Direct Messaging**

    ---

    Persistent WebSocket communication powered by Socket.io (`code/server.ts`), featuring instant 1-on-1 delivery, live typing presence, read receipts (`CheckCheck`), image lightboxes, and unread inbox counts.

-   :material-shield-account: **Agentic AI Content Moderation (Gemini)**

    ---

    Autonomous pre-commit screening (`gemini-2.5-flash` + regex fallback) inspecting posts and comments across `STRICT`, `MODERATE`, and `LENIENT` tiers, auto-hiding violations, queuing `ModerationReport` entries, and notifying admins.

-   :material-database-lock: **PostgreSQL, Cloud CDN & CI/CD**

    ---

    Neon Cloud PostgreSQL paired with Prisma 7 (`@prisma/adapter-pg`, 18 models & 7 enums), Cloudinary CDN storage, GitHub Actions CI (`ci.yml`), and App Router skeleton loaders & error boundaries.

</div>

---

## 🏗️ System Architecture & Layered Decomposition

CampusConnect decouples presentation, API orchestration, real-time WebSockets, and AI moderation across 4 modular layers inside [`code/`](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/tree/master/code):

<div class="grid cards" markdown>

-   :material-monitor-dashboard: **Presentation & Dashboard Layer (Next.js 16 / Tailwind CSS v4)**

    ---

    - App Router pages with dark/light themes, mobile bottom bar, and slide-over mobile drawer (`TopNav.tsx`).
    - Reusable skeleton loaders (`Skeleton.tsx`), `loading.tsx` segments, `error.tsx`, `global-error.tsx`, and `not-found.tsx`.
    - Accessible Radix UI primitives (`dialog`, `dropdown-menu`, `avatar`, `toast`) and Lucide icons.

-   :material-server-network: **Application & API Gateway (Next.js App Router APIs)**

    ---

    - RESTful route handlers under `/api/*` with Zod schema validation and Prisma 7 transactions.
    - NextAuth.js v4 credentials authentication, bcryptjs hashing, and `src/proxy.ts` RBAC enforcement.
    - Cloudinary upload pipeline (`/api/upload`) and admin governance APIs (`/api/admin/*`).

-   :material-message-processing: **Real-Time WebSocket Engine (`code/server.ts` / Socket.io)**

    ---

    - Custom Node HTTP + Socket.io server co-hosting Next.js and WebSockets on a single origin (`npm run dev:socket` / `npm run start:socket`).
    - Targeted `user:<id>` and sorted `chat:<userA>:<userB>` rooms for messages, typing presence, and notifications.

-   :material-robot: **Agentic AI Moderation Engine (Google Gemini 2.5 Flash)**

    ---

    - Runtime `SystemSetting` lookup for global toggle and `STRICT` / `MODERATE` / `LENIENT` prompts.
    - Structured JSON classification (`HATE_SPEECH`, `HARASSMENT`, `EXPLICIT`, `ACADEMIC_DISHONESTY`, `SCAM`) with deterministic rule-based fallback.
    - Automated quarantine, `ModerationReport` creation, and `Promise.allSettled` admin notification fan-out.

</div>

---

## 📊 Engineering Verification & Quality Gates

CampusConnect has been verified across automated phase scripts, static checks, and structured QA test cases:

| Verification Gate | Scope Covered | Result / Artifact |
| :--- | :--- | :--- |
| **TypeScript Static Check** | Strict compiler check across all pages, components, and API routes (`npx tsc --noEmit`) | **0 Errors** |
| **ESLint Code Quality Gate** | Next.js & TypeScript lint verification (`npm run lint`) | **0 Errors** |
| **GitHub Actions CI Pipeline** | Automated `npm ci`, `prisma generate`, `tsc`, `lint`, and `next build` on push/PR | [`.github/workflows/ci.yml`](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/.github/workflows/ci.yml) |
| **Phase Integration Scripts** | DB, Auth, Cloudinary, Gemini, Groups/Materials, Schedule, Messaging, Admin & AI tests | [`code/scripts/verify-*.ts`](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/tree/master/code/scripts) |
| **QA & Functional Test Cases** | Positive, negative, and boundary test execution log across deliverables | [`Test_Case.xlsx`](Test_Case.xlsx) |

---

## 🚀 Interactive Platform Demonstration

- **Live Hosted Application (Railway):** [https://ucs503p-202627odd-campusconnect-production.up.railway.app](https://ucs503p-202627odd-campusconnect-production.up.railway.app)
- **Deployment Guide:** [`code/DEPLOYMENT.md`](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/code/DEPLOYMENT.md)

### 1. Running the Full-Stack Application Locally

```bash
# 1. Clone the repository
git clone https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect.git
cd ucs503p-202627odd-CampusConnect/code

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env

# 4. Generate Prisma client & sync database
npx prisma generate
npx prisma migrate dev --name init

# 5. Seed default test accounts & batch data
npx tsx prisma/seed.ts

# 6. Start the Next.js + Socket.io development server
npm run dev:socket
```

Open your browser and navigate to: **`http://localhost:3000`**

### 2. Live Evaluation Demonstration Scenarios

CampusConnect includes preconfigured seed data (`prisma/seed.ts`) across all three user roles:

=== "🎓 Scenario 1: Verified Student Workflow"
    * **Test Target:** Student Account (`alex@campus.edu` / `Password123!` or `priya@campus.edu` / `Password123!`)
    * **Platform Actions:** Browses `/feed`, joins CSE Batch 2024 group, previews PDFs in `/materials`, tracks deadlines on `/schedule`, and sends real-time DMs in `/messages`.
    * **System Verification:** Confirms RBAC restriction on `/admin` (redirects to `/feed`), strict group membership checks, and live WebSocket message delivery.

=== "👨‍🏫 Scenario 2: Faculty Course Hub & Dispatch"
    * **Test Target:** Faculty Account (`teacher@campus.edu` / `Password123!`)
    * **Platform Actions:** Creates a course/subject group (`/groups`), uploads syllabus/lecture slides (`/groups/[id]/materials`), and schedules lectures or exams (`/groups/[id]/schedule`).
    * **System Verification:** Elevated `TEACHER` permissions, Cloudinary ingestion, and automatic `NEW_EVENT` notifications dispatched to enrolled group members.

=== "🛡️ Scenario 3: Agentic AI Policy Moderation"
    * **Test Target:** Simulated Non-Compliant Post or Comment
    * **Platform Actions:** User submits abusive, harassing, or academically dishonest content on `/feed`.
    * **System Verification:** Google Gemini `gemini-2.5-flash` analyzes payload against the active `SystemSetting.aiSensitivity`, quarantines the post (`isFlagged: true, isHidden: true`), queues a `ModerationReport`, and alerts all admins.

=== "⚙️ Scenario 4: Administrator Governance Console"
    * **Test Target:** Admin Account (`admin@campus.edu` / `Password123!`)
    * **Platform Actions:** Inspects `/admin` telemetry, manages users (`/admin/users`), resolves flagged posts (`/admin/moderation`), tunes AI sensitivity, and issues invite links (`/admin/settings`).
    * **System Verification:** Self-lockout guard prevents self-suspension/demotion/deletion, and atomic Prisma transactions keep report and post states synchronized.

---

## 📐 Formal Software Engineering & Architectural Deliverables

All academic reports, system modeling diagrams, schedules, and QA artifacts are published and linked below:

### Reports, Presentations, Schedule & Test Cases

| Deliverable | Description | Access Link |
| :--- | :--- | :--- |
| **Final Project Report (PDF / LaTeX)** | Complete end-semester report covering Phases 0–10, architecture, diagrams, test cases, and RBAC audit | [:material-file-pdf-box: View Final Report PDF](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/project-report-final/CampusConnect_Final_Report.pdf) • [TeX](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/project-report-final/CampusConnect_Final_Report.tex) |
| **Final Presentation Deck** | End-semester project defense presentation slides | [:material-file-pdf-box: View Final Presentation PDF](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/project-report-final/CampusConnect_Final_Presentation.pdf) |
| **Mid-Semester Prototype Report** | Prototype-stage LaTeX evaluation report (Phases 0–5) | [:material-file-pdf-box: View Prototype Report PDF](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/project-report-prototype-stage/CampusConnect_Report_Prototype.pdf) |
| **Prototype Presentation Deck** | Mid-semester prototype demonstration slides | [:material-file-powerpoint: Download PPTX](CampusConnect-PrototypeReport.pptx) |
| **Project Proposal Report** | Formal LaTeX project proposal detailing problem formulation, modules, and roadmap | [:material-file-pdf-box: View Proposal PDF](https://github.com/aayush-10k/ucs503p-202627odd-CampusConnect/blob/master/project-proposal/campus%20connect%20proposal.pdf) |
| **Master Gantt Chart & Schedule** | Complete Phase 0–10 task schedule, ownership, and completion tracking | [:material-file-pdf-box: View Gantt PDF](campus_connect-gantt-chart_ms.pdf) • [:material-file-excel: Excel (.xlsx)](campus_connect-gantt-chart_ms.xlsx) |
| **QA Test Cases Workbook** | Designated functional, negative, and boundary test cases across deliverables | [:material-file-excel: Download Test Cases (.xlsx)](Test_Case.xlsx) |

### System Modeling & UML Diagrams

| Diagram | Coverage | Format |
| :--- | :--- | :--- |
| **UML Use Case Diagram** | System boundary, actors (`Student`, `Teacher`, `Admin`, `AI Agent`), `<<include>>` & `<<extend>>` flows | [:material-file-pdf-box: UseCaseDiagram.pdf](Diagrams/UseCaseDiagram.pdf) |
| **UML Class Diagram** | Domain entities, service relationships, and controller boundaries | [:material-file-pdf-box: Class_diagram.pdf](Diagrams/Class_diagram.pdf) |
| **Entity-Relationship (ER) Diagram** | Relational schema modeling, primary/foreign keys, and cardinalities | [:material-file-pdf-box: CampusConnect_ERDiagram.pdf](Diagrams/CampusConnect_ERDiagram.pdf) |
| **3-Level Data Flow Diagrams (DFDs)** | Level 0 Context, Level 1 System Decomposition, and Level 2 Subsystem flows | [:material-file-pdf-box: DataflowDiagram.pdf](Diagrams/DataflowDiagram.pdf) |
| **UML Activity Diagram** | Multi-swimlane workflow across user roles and AI moderation pipeline | [:material-file-pdf-box: CampusConnect_ActivityDiagram.pdf](Diagrams/CampusConnect_ActivityDiagram.pdf) |
| **UML Sequence Diagram** | Chronological request/response and WebSocket/AI moderation lifecycles | [:material-file-pdf-box: Sequence_diagram.pdf](Diagrams/Sequence_diagram.pdf) |
| **UML Collaboration Diagram** | Object-interaction topology across frontend, APIs, Prisma, and external services | [:material-file-pdf-box: Collaboration_diagram.pdf](Diagrams/Collaboration_diagram.pdf) |
| **UML Deployment Diagram** | Runtime nodes: Client Browser, Next.js + Socket.io Server, Neon DB, Cloudinary & Gemini | [:material-file-pdf-box: Deployment_diagram.pdf](Diagrams/Deployment_diagram.pdf) |

---

## 📓 Team Sprint Journals (Weeks 1–5)

Weekly engineering ticket resolutions, debugging logs, and verification notes for each team member:

- **Aayushmaan Singh Meyan (`1024240142`):** [Journal Index](journals/1024240142-aayushmaan/index.md) — [W1](journals/1024240142-aayushmaan/w1-ticket-resolution.md) • [W2](journals/1024240142-aayushmaan/w2-ticket-resolution.md) • [W3](journals/1024240142-aayushmaan/w3-ticket-resolution.md) • [W4](journals/1024240142-aayushmaan/w4-ticket-resolution.md) • [W5](journals/1024240142-aayushmaan/w5-ticket-resolution.md)
- **Divyansh Jasrotia (`1024240008`):** [Journal Index](journals/1024240008-divyansh/index.md) — [W1](journals/1024240008-divyansh/w1-ticket-resolution.md) • [W2](journals/1024240008-divyansh/w2-ticket-resolution.md) • [W3](journals/1024240008-divyansh/w3-ticket-resolution.md) • [W4](journals/1024240008-divyansh/w4-ticket-resolution.md) • [W5](journals/1024240008-divyansh/w5-ticket-resolution.md)
- **Prakhar Saxena (`1024240019`):** [Journal Index](journals/1024240019-prakhar/index.md) — [W1](journals/1024240019-prakhar/w1-ticket-resolution.md) • [W2](journals/1024240019-prakhar/w2-ticket-resolution.md) • [W3](journals/1024240019-prakhar/w3-ticket-resolution.md) • [W4](journals/1024240019-prakhar/w4-ticket-resolution.md) • [W5](journals/1024240019-prakhar/w5-ticket-resolution.md)

---

## 📅 Project Roadmap & Development Phases (Synced with Master Gantt Chart)

| Phase | Milestone / Engineering Objectives | Timeline | Status |
| :--- | :--- | :--- | :--- |
| **Phase 0: Project Scaffold** | Next.js 16 + TypeScript + Tailwind CSS v4, Prisma 7 config, `.env.example`, `Makefile`, `next.config.ts`, `globals.css` | Aug 17 – Aug 28, 2026 | **Completed** |
| **Phase 1: Database Schema (Prisma)** | Full PostgreSQL relational schema, initial migration & Neon DB seed (`prisma/seed.ts`) | Aug 28 – Sep 01, 2026 | **Completed** |
| **Phase 2: Core Library Setup** | `prisma.ts`, NextAuth (`auth.ts`), type extensions, `cloudinary.ts`, `gemini.ts`, `utils.ts`, `socket.ts`, route guard | Sep 01 – Sep 06, 2026 | **Completed** |
| **Phase 3: Auth & User System (D1)** | NextAuth API, Register API, Login/Register/Verify UI, `SessionProvider`, Invite Link system (`/join/[token]`) | Sep 10 – Sep 11, 2026 | **Completed** |
| **Phase 4: Profiles & Social Network (D2)** | Dashboard shell, Profile page & API, Friend requests & suggestions, AI-moderated Social Feed | Sep 12 – Sep 13, 2026 | **Completed** |
| **Phase 5: Groups & Course Materials (D3)** | Groups API & Hub (`SUBJECT`/`BATCH`/`LAB`/`CLUB`), Member management, Cloudinary Materials Hub & PDF viewer | Sep 14, 2026 | **Completed** |
| **Phase 6: Schedule Board (D4)** | Events API, interactive `CalendarView` (Month/Week/Agenda) & `EventModal`, group event notifications | Oct 04 – Oct 06, 2026 | **Completed** |
| **Phase 7: Real-Time Communication (D5)** | Custom HTTP + Socket.io `server.ts`, Messaging API & Chat UI, Notifications API & `NotificationDropdown` | Oct 07 – Oct 10, 2026 | **Completed** |
| **Phase 8: Admin Control Panel (D6)** | Admin stats, user directory, moderation queue & settings APIs/pages, role guards & self-lockout protection | Oct 10 – Oct 25, 2026 | **Completed** |
| **Phase 9: AI Agentic Moderation (D7)** | Pre-commit Gemini 2.5 Flash screening on posts/comments, `STRICT`/`MODERATE`/`LENIENT` tiers, 24h analytics | Oct 26 – Oct 29, 2026 | **Completed** |
| **Phase 10: Polish & Deployment (D8)** | Responsive audit, skeletons & error boundaries, GitHub Actions CI, Railway deploy, docs sync & UAT verification | Nov 19 – Nov 29, 2026 | **Completed** |

---

<p align="center">
  <b>CampusConnect</b> • Academic & Social Networking Platform • Academic Year 2026–27<br>
  <i>Thapar Institute of Engineering and Technology, Patiala</i>
</p>
