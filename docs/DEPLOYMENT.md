# Deployment

## Git Provider
GitHub

## Repository
- **Name:** ai-capstone
- **URL:** https://github.com/faizu0102/ai-capstone
- **Owner:** faizu0102

## Branches
| Branch | Purpose |
|--------|---------|
| `master` | Production — stable, reviewed code only |
| `foundations/phase-1-scaffold` | Foundations phase work — pushed, awaiting PR |

## Vercel Project
**Status: PENDING — requires manual authorization step.**

Vercel requires browser-based GitHub authentication to link a repository. This cannot be completed from the development environment. Follow these steps:

### Step 1 — Connect to Vercel
1. Go to https://vercel.com and sign in (or create a free account)
2. Click **Add New Project**
3. Import from GitHub — select **faizu0102/ai-capstone**
4. Vercel will auto-detect Next.js

### Step 2 — Configure the project
Vercel should auto-detect these settings. Verify:
- **Framework:** Next.js
- **Root Directory:** `.` (the repo root, where `package.json` lives)
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`
- **Production Branch:** `master`

### Step 3 — Add environment variables
Before deploying, add in Vercel → Settings → Environment Variables:
```
NEXT_PUBLIC_APP_URL = https://your-project.vercel.app
HEALTH_DATA_URL     = https://jsonplaceholder.typicode.com/todos/1
```

### Step 4 — Deploy
Click **Deploy**. Vercel will build from `master`.

### Step 5 — Enable preview deployments
Preview deployments are enabled by default for all non-production branches. When you push `foundations/phase-1-scaffold`, Vercel will automatically create a preview URL like:
```
https://ai-capstone-git-foundations-phase-1-scaffold-faizu0102.vercel.app
```

## Desired Git → Vercel Workflow

```
foundations/phase-1-scaffold branch
          |
          | git push
          ↓
  Vercel Preview Deployment
          |
          | Review + test preview URL
          ↓
  Merge PR into master
          |
          ↓
  Vercel Production Deployment
```

## Latest Verified Preview URL
PENDING — Not yet verified. Complete the Vercel connection steps above.

## Latest Verified Production URL
PENDING — Not yet verified.

## Build Status
Local build: ✅ PASSED — `npm run build` succeeded, 5 routes compiled.
Vercel build: PENDING — awaiting project connection.
