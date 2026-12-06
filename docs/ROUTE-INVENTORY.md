# Route Inventory

Routes derived from the application specification in WORKFLOW.md and CLAUDE.md.

| No. | Screen | Route | Purpose | Status |
|-----|--------|-------|---------|--------|
| 1 | Home | / | Landing page with navigation to Settings and Health | ✅ Complete |
| 2 | Settings Form | /settings | Full Name + Email form with validation and accessibility | ✅ Complete |
| 3 | Health Check | /health | Server-side data fetch, app status, external API status | ✅ Complete |
| 4 | Health API | /api/health | JSON endpoint returning app status and timestamp | ✅ Complete |
| 5 | 404 Not Found | /* (catch-all) | Friendly 404 page for unknown routes | ✅ Complete |
| 6 | Error Boundary | (global) | Renders when an unhandled runtime error occurs | ✅ Complete |
| 7 | Loading State | (global) | Spinner shown during route transitions | ✅ Complete |

## Notes

- Settings Form is the core feature from the specification (WORKFLOW.md).
- All routes return a rendered page — none return 404 from a missing file.
- `/api/health` is the only API route; all other routes are page routes.
