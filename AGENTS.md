# Agents & Automation Guide

## Project Overview

**Starz Naked Tarot** is a modern tarot reading web application built with React, TypeScript, and Vite. This repository follows a minimal, modular starter pattern designed for rapid iteration and CI/CD integration.

## Agent Instructions

### When Modifying Code

1. **Language & Framework**: All source code is TypeScript (`src/**/*.ts`, `src/**/*.tsx`). Use React functional components with hooks.
2. **Path Alias**: Use `@/` as the base path alias (e.g., `import Card from '@/components/Card'`).
3. **Styling**: Prefer inline style objects or CSS modules. Avoid adding heavy UI libraries unless explicitly requested.
4. **Testing**: Every new component or utility should have a corresponding test in `tests/` using Vitest + React Testing Library + Jest DOM matchers.
5. **Linting**: Run `npm run lint` and `npm run typecheck` before committing. Fix all errors.
6. **Formatting**: Run `npm run format` to apply Prettier formatting before committing.

### When Adding Dependencies

- Prefer well-maintained, lightweight packages.
- Update `package.json` and run `npm install`.
- Add a brief note in the commit message explaining why the dependency was added.

### When Updating CI/CD

- CI configuration lives in `.github/workflows/ci.yml`.
- The workflow runs on `ubuntu-latest` with Node.js 18 and executes: build, lint, test.
- Any new checks should be added to the `ci.yml` workflow and reflected in the `scripts` section of `package.json`.

### Environment Variables

- Copy `.env.example` to `.env` and fill in required values.
- Never commit `.env` files or secrets.

## File Structure

```
├── .github/workflows/ci.yml  # GitHub Actions CI
├── docs/                     # Documentation
├── src/                      # Application source code
│   ├── App.tsx               # Root component
│   ├── main.tsx              # Entry point
│   └── vite-env.d.ts         # Vite environment types
├── tests/                    # Vitest tests
├── docs/                     # Project documentation
├── index.html                # HTML entry point
├── package.json              # Dependencies & scripts
├── tsconfig.json             # TypeScript config (app)
├── tsconfig.node.json        # TypeScript config (node/tooling)
└── vite.config.ts            # Vite build configuration
```

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run test` | Run tests once (CI) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Run Prettier |
| `npm run typecheck` | TypeScript type checking (no emit) |
