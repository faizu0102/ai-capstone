# CLAUDE.md — AI Collaboration Guide

This file provides context and conventions for AI assistants (Cursor, Claude Code, and similar tools) working on this repository.

## Project Overview

**ai-capstone** is the foundation repository for an AI-assisted software development capstone project. The goal is to demonstrate professional development practices while building a full-stack application with Node.js, Express.js, MongoDB, and Docker.

Current phase: **repository setup and documentation**. Application code will be added incrementally in future milestones.

## Coding Conventions

- Write clear, readable JavaScript using modern ES modules or CommonJS consistently (choose one when application code begins).
- Prefer small, single-responsibility functions and modules.
- Avoid premature abstraction; solve the current problem first.
- Match existing patterns in the codebase before introducing new ones.
- Keep changes focused; do not refactor unrelated code in the same commit.

## Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Files (modules) | kebab-case | `user-service.js` |
| Files (classes) | PascalCase | `UserController.js` |
| Variables & functions | camelCase | `getUserById`, `isValid` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |
| Database collections | lowercase plural | `users`, `orders` |
| Environment variables | UPPER_SNAKE_CASE | `MONGODB_URI` |
| Routes | kebab-case paths | `/api/users/:id` |
| Git branches | kebab-case | `feature/user-auth` |

## Folder Organization

```
ai-capstone/
├── src/
│   ├── config/         # App and database configuration
│   ├── controllers/    # Request handlers (thin layer)
│   ├── middleware/     # Express middleware
│   ├── models/         # Mongoose schemas and models
│   ├── routes/         # Route definitions
│   ├── services/       # Business logic
│   ├── utils/          # Shared helpers
│   └── index.js        # Application entry point
├── tests/              # Unit and integration tests
├── docs/               # Additional documentation
├── docker/             # Dockerfiles and compose configs (future)
├── .env.example        # Environment variable template (future)
├── .gitignore
├── CLAUDE.md
├── LICENSE
├── package.json
└── README.md
```

When adding new code, place files in the appropriate layer. Controllers handle HTTP; services contain business logic; models define data shape.

## JavaScript Standards

- Target **Node.js LTS** (v20 or later).
- Use `async/await` for asynchronous code; avoid callback pyramids.
- Validate input at route boundaries; never trust client data.
- Use strict equality (`===`) unless coercion is intentional.
- Export only what other modules need.
- Prefer `const` by default; use `let` when reassignment is required; avoid `var`.

## Git Workflow

1. Create a feature branch from `main` (or `master` until renamed):
   ```bash
   git checkout -b feature/short-description
   ```
2. Make small, logical commits with [Conventional Commits](https://www.conventionalcommits.org/) messages.
3. Push the branch and open a pull request for review.
4. Merge only after checks pass and the change is reviewed (self-review or peer review).
5. Delete the feature branch after merge.

**Branch naming:** `feature/`, `fix/`, `docs/`, `chore/`, `refactor/`

## Conventional Commits

Format: `<type>(<optional scope>): <description>`

| Type | Use when |
|------|----------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Code change, no feature or fix |
| `test` | Adding or updating tests |
| `chore` | Maintenance, tooling, dependencies |
| `ci` | CI/CD configuration |

Examples:

```
feat(auth): add JWT login endpoint
fix(users): handle duplicate email on registration
docs(readme): add Docker setup instructions
chore(deps): upgrade express to 4.21
```

Use imperative mood ("add", not "added"). Keep the subject line under 72 characters.

## Documentation Rules

- Update `README.md` when setup steps, scripts, or project structure change.
- Add inline comments only for non-obvious logic; prefer self-documenting names.
- Document environment variables in `.env.example` with brief comments.
- Keep documentation accurate; remove or update stale instructions immediately.

## Error Handling Guidelines

- Use try/catch around async operations that can fail (database, external APIs).
- Return consistent HTTP status codes and JSON error shapes from the API.
- Log errors with enough context for debugging; never log secrets or passwords.
- Fail fast on missing required environment variables at startup.
- Provide user-friendly messages in responses; reserve stack traces for development logs.

Example error response shape (future API):

```json
{
  "success": false,
  "error": {
    "message": "User not found",
    "code": "USER_NOT_FOUND"
  }
}
```

## AI Collaboration Instructions

When working with AI on this project:

1. **Read first** — Review `README.md`, this file, and relevant source before editing.
2. **Minimal diffs** — Change only what the task requires; do not rewrite unrelated files.
3. **Follow conventions** — Match naming, folder layout, and commit format defined here.
4. **Explain trade-offs** — When multiple approaches exist, briefly state why one was chosen.
5. **Verify changes** — Run tests and linters when they exist; fix introduced issues.
6. **No secrets** — Never commit `.env`, API keys, tokens, or credentials.
7. **Ask when unclear** — If requirements are ambiguous, clarify before large implementations.
8. **Portfolio quality** — Documentation and code should reflect professional, beginner-friendly standards suitable for public GitHub review.

## Code Review Checklist

Before considering work complete:

- [ ] Code follows naming and folder conventions
- [ ] No secrets or sensitive data in commits
- [ ] Error cases are handled appropriately
- [ ] README and `.env.example` updated if behavior or setup changed
- [ ] Commit messages follow Conventional Commits
- [ ] Changes are scoped to the stated task
- [ ] No unnecessary files or commented-out dead code
- [ ] Tests added or updated for new behavior (when test suite exists)
