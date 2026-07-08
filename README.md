# Starz Naked Tarot

A modern tarot reading web application built with **React**, **TypeScript**, and **Vite**.

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/michellemcbean5-droid/Starznakedtarot.git
cd Starznakedtarot

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The dev server will start at `http://localhost:5173` by default.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server (HMR enabled) |
| `npm run build` | Production build + type checking |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run all tests once (CI mode) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Run ESLint on `.ts` and `.tsx` files |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | TypeScript type checking without emitting files |

## 🏗️ Architecture

- **Frontend**: React 18 with functional components and hooks
- **Build Tool**: Vite (fast HMR and optimized builds)
- **Language**: TypeScript with strict mode enabled
- **Testing**: Vitest + React Testing Library + Jest DOM matchers
- **Linting**: ESLint + TypeScript ESLint + React Hooks/Refresh rules
- **Formatting**: Prettier

## 📁 Project Structure

```
├── .github/workflows/     # GitHub Actions CI pipeline
├── docs/                   # Project documentation
├── src/                    # Source code
│   ├── App.tsx             # Root application component
│   ├── main.tsx             # Application entry point
│   └── vite-env.d.ts       # Vite client type declarations
├── tests/                  # Unit and integration tests
├── index.html              # HTML entry point
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript compiler configuration
└── vite.config.ts          # Vite configuration
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and set required values:

```bash
cp .env.example .env
```

> **Never commit `.env` files or secrets to the repository.**

## 🧪 Testing

Tests are written with **Vitest** and **React Testing Library**.

```bash
# Run all tests once
npm run test

# Run tests in watch mode (useful during development)
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

Test files are located in the `tests/` directory and should be named `*.test.tsx` or `*.test.ts`.

## 🔍 CI / CD

This project uses **GitHub Actions** for continuous integration.

The CI pipeline (`.github/workflows/ci.yml`) runs on every push and pull request to `main` and performs:

1. **Checkout** code
2. **Setup Node.js** 18
3. **Install** dependencies (`npm ci`)
4. **Build** the project (`npm run build`)
5. **Lint** the code (`npm run lint`)
6. **Run tests** (`npm run test`)

## 🚀 Deployment

The project builds a static site in the `dist/` folder.

### Static Hosting (Netlify, Vercel, GitHub Pages, etc.)

1. Run `npm run build` to generate the `dist/` folder.
2. Deploy the `dist/` folder to your preferred static hosting provider.

### GitHub Pages

If using GitHub Pages, add a `deploy.yml` workflow or configure your Pages source to deploy from the `gh-pages` branch or via GitHub Actions.

## 📝 License

This project is licensed under the [MIT License](LICENSE).

## 🙏 Contributing

Contributions are welcome! Please ensure:

1. All tests pass (`npm run test`)
2. Code is linted (`npm run lint`)
3. Types are valid (`npm run typecheck`)
4. Code is formatted (`npm run format`)
