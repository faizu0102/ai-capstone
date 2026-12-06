# Assignment Submission

## Assignment
Foundations Phase — Next.js Application Scaffolding, Tailwind, Git, Vercel Deployment & Health Check

## Project Name
AI Capstone — Settings Form Application

## Repository URL
https://github.com/faizu0102/ai-capstone

## Live Preview URL
PENDING — Not yet verified.
Complete the Vercel connection (see docs/DEPLOYMENT.md), then update this line with the actual preview URL from the foundations branch deployment.

## Framework
Next.js 15.5.29 (App Router)

## Styling
Tailwind CSS 3.4.19

## Deployment
Vercel (connection pending — local build passes)

---

## Completed

- [x] Application scaffolding (Next.js 15, TypeScript, React 19)
- [x] Root layout with shared Navbar
- [x] Required placeholder routes (/, /settings, /health, /api/health, 404)
- [x] Settings Form from WORKFLOW.md spec (Full Name + Email, validation, accessibility)
- [x] Tailwind CSS installed and configured
- [x] Design tokens defined (colors, typography, spacing, shadows)
- [x] Responsive layout (mobile 375px + desktop 1280px)
- [x] Server Components used by default
- [x] Client Components used only where interactivity is required
- [x] Health-check page with real server-side data fetch
- [x] /api/health JSON endpoint
- [x] Environment variable structure (.env.local + .env.example)
- [x] .env.local excluded from Git
- [x] No secrets committed
- [x] npm run build passes (exit code 0)
- [x] Branch pushed to GitHub

## Pending (requires your manual action)

- [ ] Connect ai-capstone repository to Vercel at https://vercel.com
- [ ] Add NEXT_PUBLIC_APP_URL and HEALTH_DATA_URL in Vercel environment variables
- [ ] Verify preview deployment URL after Vercel connection
- [ ] Update "Live Preview URL" above with actual URL
- [ ] Create pull request on GitHub to merge foundations branch into master

---

## How to Run Locally

```bash
git clone https://github.com/faizu0102/ai-capstone.git
cd ai-capstone
git checkout foundations/phase-1-scaffold
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000
