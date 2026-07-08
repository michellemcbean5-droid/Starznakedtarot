# Getting Started

Welcome to the **Starz Naked Tarot** project! This guide will help you set up your local development environment and get the app running in minutes.

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18.0.0
- [npm](https://www.npmjs.com/) >= 9.0.0 (or [pnpm](https://pnpm.io/) / [yarn](https://yarnpkg.com/))

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/michellemcbean5-droid/Starznakedtarot.git
   cd Starznakedtarot
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables (optional)**

   ```bash
   cp .env.example .env
   # Edit .env and add any required API keys or configuration
   ```

## Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

Vite provides **Hot Module Replacement (HMR)**, so changes you make to the source code will be reflected instantly in the browser without a full page reload.

## Running Tests

```bash
# Run all tests once (CI mode)
npm run test

# Run tests in watch mode (useful during development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Linting and Formatting

```bash
# Check for linting errors
npm run lint

# Auto-fix linting errors
npm run lint:fix

# Format code with Prettier
npm run format
```

## Building for Production

```bash
npm run build
```

The production build will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Next Steps

- Read the [architecture.md](architecture.md) to understand the project structure and conventions.
- Check out [AGENTS.md](../AGENTS.md) for automation and agent guidelines.
- Start building in the `src/` directory! Add new components, pages, and utilities as needed.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm install` fails | Ensure you are using Node.js >= 18. Run `node -v` to check. |
| Port 5173 is in use | Vite will automatically pick the next available port. Check the terminal output for the actual URL. |
| Tests fail after adding a component | Make sure you import React Testing Library utilities correctly and clean up after each test. |
