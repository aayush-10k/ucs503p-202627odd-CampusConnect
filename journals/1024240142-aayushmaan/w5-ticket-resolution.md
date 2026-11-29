# Week 5 : Phase 10 — Deliverable 8: Responsive Design Audit, Mobile Drawer & Shared Navigation Components

**Author:** Aayushmaan Singh Meyan (Roll No. 1024240142)  
**Project:** CampusConnect — Closed-Community Academic & Social Platform  
**Component:** Phase 10 — Deliverable 8: Responsive Polish & Navigation Architecture (Task 10.1)  
**Dates Active:** 19-11-2026 to 20-11-2026  

---

## 1. Overview of Assigned Tasks

During Week 5 (Sprint 5 — Stage 1), I was responsible for executing the cross-breakpoint responsive audit (`375px`, `768px`, `1280px`) for **Phase 10 (Task 10.1)** and resolving mobile navigation and layout overflow issues across the dashboard shell, group workspaces, and calendar:

1. **Unified Navigation Registry (`src/components/layout/navItems.ts`)**:
   - Extracted `getDashboardNavItems(userId, role)` into a shared utility consumed by both `DashboardSidebar.tsx` and the new mobile slide-over drawer so route definitions and role-based `Admin Control` visibility remain synchronized in a single place.
2. **Mobile Slide-Over Drawer & Compact Top Bar (`src/components/layout/TopNav.tsx`, `src/components/layout/DashboardSidebar.tsx`, `src/components/layout/MobileNav.tsx`)**:
   - Added a responsive hamburger trigger (`md:hidden`) in `TopNav.tsx` opening an accessible slide-over navigation drawer (`role="dialog"`, `aria-modal="true"`, Escape-key and backdrop dismissal, automatic close on route change) exposing **Course Materials**, **Direct Messages**, **Admin Control**, **Theme Mode**, and **Sign Out** on mobile viewports.
   - Compacted `TopNav.tsx` and `MobileNav.tsx` padding/truncation (`px-1.5`, `px-2 min-w-0`, `truncate`) so all five primary bottom tabs and header controls fit cleanly at `375px` width without horizontal overflow.
3. **Shared Group Sub-Navigation (`src/components/groups/GroupSubNav.tsx`)**:
   - Consolidated duplicated tab bars across `groups/[groupId]/page.tsx`, `groups/[groupId]/materials/page.tsx`, `groups/[groupId]/schedule/page.tsx`, and `groups/[groupId]/members/page.tsx` into one reusable component with `whitespace-nowrap shrink-0` pills.
4. **Calendar Month Grid Responsiveness (`src/components/schedule/CalendarView.tsx`)**:
   - Wrapped the 7-column Month calendar header and grid inside an `overflow-x-auto` container with `min-w-[640px]` so day cells and event badges remain legible on `375px` phones without squishing columns.

---

## 2. Technical Challenges & Ticket Resolutions

### Issue A: Unreachable Secondary Routes & Sign-Out on Mobile Viewports (`< 768px`)

#### Error / Problem Encountered:
Testing the dashboard shell at `375px` and `768px` revealed that `DashboardSidebar.tsx` was hidden below `md` (`hidden md:flex`), while `MobileNav.tsx` only displayed five bottom tabs (`Feed`, `Friends`, `Groups`, `Schedule`, `Profile`). Consequently, mobile users—and mobile administrators—had no navigation path to `/materials`, `/messages`, `/admin`, or the `Sign Out` button, and the top header risked crowding at `375px` with `ThemeToggle`, `NotificationDropdown`, and the user pill.

#### Key Observation:
Duplicating route arrays across desktop and mobile components causes drift over time. Extracting a single `getDashboardNavItems(userId, role)` helper and mounting a slide-over drawer inside `TopNav.tsx` gives mobile users 100% feature parity with desktop while keeping the `375px` top bar compact by moving `ThemeToggle` inside the drawer on `< sm` screens.

#### Solution:
Created `src/components/layout/navItems.ts` and wired the mobile drawer in `src/components/layout/TopNav.tsx`:
```typescript
export function getDashboardNavItems(
  userId?: string,
  role?: string
): DashboardNavItem[] {
  return [
    { label: "Community Feed", href: "/feed", icon: Home },
    { label: "Friends & Peers", href: "/friends", icon: Users },
    { label: "Academic Groups", href: "/groups", icon: BookOpen },
    { label: "Course Materials", href: "/materials", icon: FolderArchive },
    { label: "Schedule Board", href: "/schedule", icon: Calendar },
    { label: "Direct Messages", href: "/messages", icon: MessageSquare },
    ...(userId ? [{ label: "My Profile", href: `/profile/${userId}`, icon: UserIcon }] : []),
    ...(role === "ADMIN" ? [{ label: "Admin Control", href: "/admin", icon: ShieldAlert }] : []),
  ];
}
```
Paired with `useEffect` listeners for `pathname` changes and `Escape` key dismissal, mobile navigation now matches desktop capabilities cleanly across all breakpoints.

---

### Issue B: Group Tab Label Wrapping & 7-Column Calendar Compression at `375px`

#### Error / Problem Encountered:
Inside group workspaces (`Feed`, `Course Materials`, `Schedule`, `Members`), tab `<Link>` items lacked `whitespace-nowrap shrink-0`, causing multi-word tabs like `"Course Materials"` to wrap awkwardly into two lines inside the horizontal scroll strip on narrow mobile screens. Simultaneously, the Month view in `CalendarView.tsx` squeezed all 7 day columns (`grid-cols-7`) into `~340px`, truncating event titles to 1–2 characters.

#### Key Observation:
Horizontal tab bars require `whitespace-nowrap shrink-0` on every item to scroll smoothly, and multi-page tab strips should share a single component. Meanwhile, a 7-column calendar grid needs a `min-w-[640px]` inner container inside `overflow-x-auto` so desktop (`1280px`) and tablet (`768px`) views fill 100% width while `375px` screens scroll horizontally without breaking cell layout.

#### Solution:
Extracted `src/components/groups/GroupSubNav.tsx` for all four group routes and added the responsive horizontal scroll wrapper to `src/components/schedule/CalendarView.tsx`:
```tsx
{viewMode === "month" && (
  <div className="flex-1 flex flex-col overflow-x-auto">
    <div className="min-w-[640px] flex-1 flex flex-col">
      <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 text-center py-2.5">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayName) => (
          <span key={dayName} className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {dayName}
          </span>
        ))}
      </div>
      {/* ...7-column grid */}
    </div>
  </div>
)}
```

---

## 3. Verification & Empirical Testing

On **20-11-2026**, responsive and static checks were verified across breakpoints:

1. **Breakpoint Verification (`375px`, `768px`, `1280px`)**:
   - Verified zero horizontal document overflow in `TopNav`, `MobileNav`, `GroupSubNav`, and `CalendarView` Month/Week/Agenda modes.
   - Confirmed mobile drawer opens/closes cleanly via menu button, backdrop click, `Escape` key, and route transitions.
2. **Static Analysis**:
   - `npx tsc --noEmit`: Passed with 0 TypeScript errors.
   - `npm run lint`: Passed with 0 ESLint errors (removed unused icon imports across refactored group pages).

---

## 4. Key Takeaways & Architectural Learnings

- **Single Source of Truth for Navigation:** Sharing `getDashboardNavItems` between desktop sidebars and mobile drawers prevents route divergence as new modules are added.
- **DRY Sub-Navigation Components:** Extracting `GroupSubNav` eliminated 4 duplicated tab blocks and standardized mobile scrolling behavior across every group workspace tab.
