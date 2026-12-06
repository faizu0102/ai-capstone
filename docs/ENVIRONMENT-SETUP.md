# Environment Variable Setup

## Variables Used in This Project

| Variable | Prefix | Used In | Purpose |
|----------|--------|---------|---------|
| `NEXT_PUBLIC_APP_URL` | `NEXT_PUBLIC_` | Client + Server | Base URL of the application |
| `HEALTH_DATA_URL` | (none) | Server only | External endpoint fetched by the health page |

---

## Variable Details

### NEXT_PUBLIC_APP_URL
- **Type:** Public (exposed to browser via `NEXT_PUBLIC_` prefix)
- **Example:** `http://localhost:3000`
- **Used in:** Available globally; can be used in `<meta>` tags or link generation
- **Local:** Set in `.env.local`
- **Vercel:** Set in Project Settings → Environment Variables for all three environments (Development, Preview, Production)

### HEALTH_DATA_URL
- **Type:** Server-only (no `NEXT_PUBLIC_` prefix — never sent to the browser)
- **Example:** `https://jsonplaceholder.typicode.com/todos/1`
- **Used in:** `src/lib/health.ts` — fetched only on the server during page render
- **Local:** Set in `.env.local`
- **Vercel:** Set in Project Settings → Environment Variables → Production + Preview
- **Why no NEXT_PUBLIC_:** This variable is consumed by a Server Component. Using `NEXT_PUBLIC_` would expose it to every browser that loads the page, which is unnecessary and a security risk if the URL were ever a private endpoint.

---

## Local Setup

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```

2. `.env.local` already contains working values for local development:
   ```
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   HEALTH_DATA_URL=https://jsonplaceholder.typicode.com/todos/1
   ```

3. `.env.local` is in `.gitignore` — it will never be committed.

---

## Vercel Setup

1. Go to your Vercel project → **Settings** → **Environment Variables**
2. Add each variable with the appropriate environments checked:

| Variable | Development | Preview | Production |
|----------|-------------|---------|------------|
| `NEXT_PUBLIC_APP_URL` | ✅ | ✅ | ✅ |
| `HEALTH_DATA_URL` | ✅ | ✅ | ✅ |

3. For Production, set `NEXT_PUBLIC_APP_URL` to your live domain, e.g. `https://ai-capstone.vercel.app`

---

## Security Rules

- `.env.local` is gitignored — confirmed in `.gitignore`
- `.env.example` is committed — it contains only placeholder values, no real secrets
- No secrets are hardcoded in any source file
- `HEALTH_DATA_URL` does not use `NEXT_PUBLIC_` — it stays server-side only
- Future variables that contain API keys, database URLs, or tokens must follow the same rule: never use `NEXT_PUBLIC_` for secrets

---

## Future Phases

Future phases may require additional variables. When added, document them here:

| Variable | Purpose | Server or Public |
|----------|---------|-----------------|
| `DATABASE_URL` | MongoDB/PostgreSQL connection | Server only |
| `JWT_SECRET` | Authentication token signing | Server only |
| `NEXT_PUBLIC_API_BASE_URL` | Public API base for client-side calls | Public |
