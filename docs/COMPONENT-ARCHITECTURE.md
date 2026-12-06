# Component Architecture

## Principle: Server Components by Default

In Next.js App Router, every component is a Server Component unless it explicitly declares `"use client"`. Server Components render on the server, produce no JavaScript bundle for the browser, and can safely access server-only resources.

## Server Components (no "use client")

| Component | File | Why server-side |
|-----------|------|-----------------|
| Root layout | src/app/layout.tsx | Static shell, no interactivity needed |
| Home page | src/app/page.tsx | Static content, no browser APIs |
| Settings page wrapper | src/app/settings/page.tsx | Wrapper only, passes no client state |
| Health page | src/app/health/page.tsx | Server-side data fetching via `fetchHealthData()` |
| Health API route | src/app/api/health/route.ts | API handler, server-only |
| 404 page | src/app/not-found.tsx | Static, no interactivity |
| Loading | src/app/loading.tsx | Static spinner markup |
| Health lib | src/lib/health.ts | Server-only fetch helper |
| Navigation config | src/config/navigation.ts | Shared data, no React |

## Client Components ("use client")

| Component | File | Why client-side |
|-----------|------|-----------------|
| Navbar | src/components/layout/Navbar.tsx | Needs `useState` (mobile menu open/close) and `usePathname` (active link highlighting) |
| SettingsForm | src/app/settings/SettingsForm.tsx | Needs `useState` for field values, errors, and success state; needs `onChange`/`onSubmit` event handlers |
| Error boundary | src/app/error.tsx | Next.js requires error.tsx to be a Client Component |

## Why This Split Matters

**Navbar**: The mobile hamburger button needs `isOpen` state toggled on click. The active link highlight needs `usePathname()` from the navigation hook. Without these, it would be impossible to build an interactive mobile menu or highlight the current page. The parent layout stays a Server Component.

**SettingsForm**: The form needs to track three pieces of state (name, email, success/loading), validate on submit, and show/hide error messages. All of this requires React state. Isolating this into its own Client Component keeps the page wrapper as a Server Component.

**error.tsx**: This is a Next.js framework requirement — error boundaries must be Client Components because they use the `reset()` function that retriggers rendering on the client.

## Folder Structure

```
src/
├── app/                   Next.js App Router pages and API routes
│   ├── layout.tsx         Root layout (Server)
│   ├── page.tsx           Home page (Server)
│   ├── globals.css        Design tokens + Tailwind base
│   ├── loading.tsx        Global loading state (Server)
│   ├── error.tsx          Error boundary (Client — required by Next.js)
│   ├── not-found.tsx      404 page (Server)
│   ├── settings/
│   │   ├── page.tsx       Settings page wrapper (Server)
│   │   └── SettingsForm.tsx  Actual form (Client)
│   ├── health/
│   │   └── page.tsx       Health check page (Server, async)
│   └── api/
│       └── health/
│           └── route.ts   JSON API endpoint (Server)
├── components/
│   └── layout/
│       └── Navbar.tsx     Navigation (Client)
├── config/
│   └── navigation.ts      Route definitions (no React)
└── lib/
    └── health.ts          Server-side fetch helper
```
