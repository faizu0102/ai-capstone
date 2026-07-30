# AI Capstone

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-green.svg)](https://nodejs.org/)

> A professional foundation repository for an AI-assisted software development capstone — built with modern tooling, clear documentation, and industry-standard practices.

**Repository:** [github.com/faizu0102/ai-capstone](https://github.com/faizu0102/ai-capstone)

---

## Project Description

This repository serves as the starting point for a capstone project that demonstrates **AI-assisted software development** using Cursor IDE and Claude. It is structured for a future full-stack application while keeping the current scope focused on version control, documentation, and development workflow best practices.

The project is designed to grow incrementally: from a clean Git foundation today to an Express.js API with MongoDB and Docker in later phases.

## Objectives

- Establish a **professional GitHub repository** suitable for a developer portfolio
- Practice **AI-assisted development** workflows with Cursor and Claude
- Follow **Conventional Commits** and structured Git branching
- Prepare a **scalable folder layout** for Express.js, MongoDB, and Docker
- Document conventions so humans and AI tools collaborate consistently
- Deliver production-minded habits: `.gitignore`, licensing, and clear setup docs

## Technology Stack

| Category | Technology | Status |
|----------|------------|--------|
| Runtime | [Node.js](https://nodejs.org/) (LTS v20+) | Planned |
| Language | JavaScript | Planned |
| Version Control | Git & GitHub | Active |
| IDE / AI | Cursor IDE, Claude Code | Active |
| Web Framework | [Express.js](https://expressjs.com/) | Future |
| Database | [MongoDB](https://www.mongodb.com/) | Future |
| Containers | [Docker](https://www.docker.com/) | Future |

## Folder Structure

Current layout (documentation phase):

```
ai-capstone/
├── .gitignore          # Node.js and environment exclusions
├── CLAUDE.md           # AI assistant collaboration guide
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

Recommended structure as the application grows:

```
ai-capstone/
├── src/
│   ├── config/         # Environment and database configuration
│   ├── controllers/    # HTTP request handlers
│   ├── middleware/     # Auth, validation, error handling
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Shared helper functions
│   └── index.js        # Application entry point
├── tests/              # Unit and integration tests
├── docs/               # Supplementary documentation
├── docker/             # Dockerfile and compose files
├── .env.example        # Environment variable template
├── .gitignore
├── CLAUDE.md
├── LICENSE
├── package.json
└── README.md
```

This separation keeps routing, business logic, and data access distinct — a pattern that scales well and is easy for AI tools to navigate.

## Prerequisites

Before you begin, install:

- [Git](https://git-scm.com/downloads)
- [Node.js LTS](https://nodejs.org/) (v20 or later) — required when application code is added
- [Cursor IDE](https://cursor.com/) (recommended for AI-assisted development)

Optional (future phases):

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [MongoDB](https://www.mongodb.com/try/download/community) or MongoDB Atlas account

## Installation Instructions

### 1. Clone the repository

```bash
git clone https://github.com/faizu0102/ai-capstone.git
cd ai-capstone
```

### 2. Verify the setup

```bash
git status
```

You should see a clean working tree on the default branch.

### 3. Future setup (when application code is added)

```bash
cp .env.example .env   # Configure environment variables
npm install            # Install dependencies
npm run dev            # Start development server
```

> Application scripts and dependencies will be added in a future milestone. This repository is currently in the **foundation and documentation** phase.

## Git Workflow

This project uses a simple, industry-standard Git workflow:

```
main (stable)
  └── feature/your-feature-name
  └── fix/bug-description
  └── docs/update-readme
```

### Daily workflow

1. **Pull latest changes**
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/add-user-model
   ```

3. **Commit with Conventional Commits**
   ```bash
   git add .
   git commit -m "feat(users): add User mongoose schema"
   ```

4. **Push and open a pull request**
   ```bash
   git push -u origin feature/add-user-model
   ```

5. **Merge via pull request** after review, then delete the feature branch.

### Branch naming

| Prefix | Purpose |
|--------|---------|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `docs/` | Documentation updates |
| `chore/` | Tooling, dependencies, maintenance |
| `refactor/` | Code restructuring without behavior change |

## Conventional Commit Examples

Format: `<type>(<optional scope>): <description>`

```
chore: initial repository setup
docs: add project README and MIT license
docs: add CLAUDE.md for AI collaboration guidelines
chore: add Node.js .gitignore
feat(auth): implement user registration endpoint
fix(api): return 404 when resource is not found
refactor(services): extract validation into shared utility
test(users): add integration tests for user routes
ci: add GitHub Actions workflow for Node.js
```

**Rules:**

- Use imperative mood: "add" not "added"
- Keep the subject line under 72 characters
- Reference issues when applicable: `fix(auth): resolve token expiry (#12)`

## Future Roadmap

| Phase | Milestone | Description |
|-------|-----------|-------------|
| 1 | Foundation | Repository structure, documentation, Git workflow |
| 2 | Backend API | Express.js server, routing, middleware |
| 3 | Database | MongoDB integration with Mongoose |
| 4 | Containerization | Dockerfile and docker-compose for local dev |
| 5 | Testing | Unit and integration test suite |
| 6 | CI/CD | GitHub Actions for lint, test, and build |
| 7 | Capstone delivery | Full feature set, polished docs, demo-ready |

## AI-Assisted Development

This project is intentionally set up for collaboration with AI coding assistants. See [CLAUDE.md](CLAUDE.md) for:

- Coding and naming conventions
- Folder organization rules
- Git and commit standards
- Error handling guidelines
- AI collaboration instructions
- Code review checklist

When prompting AI tools, reference specific files and keep tasks scoped to one concern at a time for the best results.

## Contributing

This is a personal capstone repository. If you are reviewing this project as an instructor or peer:

1. Open an issue to discuss significant changes
2. Fork the repository and create a feature branch
3. Follow Conventional Commits and the workflow above
4. Submit a pull request with a clear description of changes

## License

This project is licensed under the [MIT License](LICENSE) — you are free to use, modify, and distribute the code with attribution.

## Author

**faizu0102**

- GitHub: [@faizu0102](https://github.com/faizu0102)
- Repository: [ai-capstone](https://github.com/faizu0102/ai-capstone)

---

*Built as part of an AI-assisted software development capstone project.*
