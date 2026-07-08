# Architecture

This document outlines the high-level architecture, conventions, and design decisions for the **Starz Naked Tarot** application.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Framework | React 18 (functional components + hooks) |
| Language | TypeScript (strict mode) |
| Build Tool | Vite |
| Testing | Vitest + React Testing Library + Jest DOM matchers |
| Linting | ESLint + TypeScript ESLint |
| Formatting | Prettier |

## Project Structure

```
Starznakedtarot/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI pipeline
├── docs/
│   ├── getting-started.md      # Onboarding guide for new developers
│   └── architecture.md         # This document
├── src/
│   ├── App.tsx                 # Root application component
│   ├── main.tsx                # Application entry point (DOM mount)
│   └── vite-env.d.ts           # Vite client type declarations
├── tests/
│   ├── setup.ts                # Test setup (jest-dom matchers, cleanup)
│   └── App.test.tsx            # Example component test
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript compiler config (app code)
├── tsconfig.node.json          # TypeScript compiler config (tooling)
├── vite.config.ts              # Vite configuration
├── .env.example                # Example environment variables
├── .gitignore                  # Git ignore rules
├── AGENTS.md                   # Automation and agent guidelines
├── README.md                   # Project overview and usage instructions
└── LICENSE                     # MIT License
```

## Conventions

### Path Aliases

The `@/` alias is configured to map to the `src/` directory. Use it for all internal imports:

```typescript
// ✅ Good
import { Card } from '@/components/Card'

// ❌ Avoid
import { Card } from '../components/Card'
```

### Component Structure

- Use **functional components** with hooks.
- Keep components small and focused on a single responsibility.
- Co-locate related logic (hooks, utilities) near the component when possible.

### Styling Strategy

This starter uses **inline style objects** for simplicity. As the project grows, you may transition to:

- CSS Modules
- Tailwind CSS
- Styled Components
- Plain CSS files

Choose one approach and apply it consistently across the project.

### State Management

For now, use **React built-in hooks** (`useState`, `useReducer`, `useContext`).

If the app grows in complexity and you need global state, consider:

- Zustand (lightweight)
- Redux Toolkit (more structured)
- Jotai / Recoil (atomic state)

### Testing Strategy

- **Unit tests**: Test individual components and utility functions in `tests/`.
- **Integration tests**: Test component interactions and user flows.
- **Coverage goal**: Aim for >80% coverage on critical paths.

## Build and Deploy

### Development

Vite dev server (`npm run dev`) provides HMR and fast rebuilds.

### Production

`npm run build` generates a static site in the `dist/` directory. The output is a set of static HTML, CSS, and JS files that can be served by any static hosting provider (Netlify, Vercel, GitHub Pages, AWS S3, etc.).

## CI/CD Pipeline

GitHub Actions runs the following checks on every push and pull request to `main`:

1. **Install** dependencies (`npm ci`)
2. **Build** the project (`npm run build`)
3. **Lint** the code (`npm run lint`)
4. **Type check** (`npm run typecheck`)
5. **Run tests** (`npm run test`)

All checks must pass before merging.

## Future Considerations

- **Routing**: Add React Router when multiple pages are needed.
- **API Integration**: Add a data fetching layer (e.g., TanStack Query, SWR) when connecting to backend services.
- **Authentication**: Implement auth flow when user accounts are introduced.
- **Accessibility**: Add axe-core and a11y testing to the CI pipeline.
