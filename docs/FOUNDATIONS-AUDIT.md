# Foundations Phase Audit

## Existing Project Structure

```
ai-capstone/
├── docs/                  (documentation only, no source code)
├── node_modules/          (Express, Jest, supertest installed)
├── .gitignore
├── CLAUDE.md              (AI collaboration guidelines + project rules)
├── LICENSE                (MIT)
├── package-lock.json
├── README.md              (project overview)
└── WORKFLOW.md            (application specification: Settings Form)
```

## Current Framework and Versions

- **Runtime:** Node.js v24.16.0
- **Package manager:** npm v11.13.0
- **Backend:** Express 4.21.2 (installed in node_modules)
- **Testing:** Jest 29.7.0 + supertest 7.0.0
- **Frontend framework:** None (no Next.js, no React, no Vite)
- **Styling:** None (no Tailwind, no CSS framework)

## Existing Dependencies

Production: express, accepts, body-parser, and Express peer deps  
Dev: jest, supertest, and Babel transform chain

## Existing Routes

None. No `src/` directory exists yet. The package.json shows no start script.

## Existing Design System

None.

## Git Repository Status

- **Provider:** GitHub
- **Repository:** https://github.com/faizu0102/ai-capstone
- **Branch:** master (up to date with origin)
- **Working tree:** Clean — nothing uncommitted
- **History:** 5 commits (repo setup + documentation)

## Deployment Status

Not deployed. No Vercel project configured.

## Application Specification (from WORKFLOW.md + CLAUDE.md)

The application is a **Settings Form** with:
- Full Name input (required, minimum 2 characters, whitespace-only invalid)
- Email Address input (required, valid format)
- Save Changes button
- Field-level error messages with `aria-describedby`, `role="alert"`, `aria-invalid`
- Success message on valid submission with `role="status"`
- Accessible labels for every input

## Missing Requirements for Foundations Phase

1. Next.js + React scaffold (not installed)
2. TypeScript configuration
3. Tailwind CSS
4. App Router route structure
5. Root layout and navigation
6. All placeholder pages
7. Health-check page + API endpoint
8. Environment variable structure (.env.local, .env.example)
9. Vercel project connection
10. not-found.tsx, error.tsx, loading.tsx

## Changes Required

- Create Next.js app inside `ai-capstone/` (or as a subdirectory — decided: scaffold in-place since README says `src/` is planned)
- Install: next, react, react-dom, typescript, @types/react, @types/node, tailwindcss, postcss
- Create App Router structure under `src/app/`
- Preserve existing: CLAUDE.md, README.md, WORKFLOW.md, LICENSE, .gitignore, existing node_modules/jest setup
- Create a foundations branch before committing
