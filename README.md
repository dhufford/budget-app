# Budget App

A personal budget tracking application built with React 19, TypeScript, Vite, and Tailwind CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd budget-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the App

### Development

Start the local development server with hot module replacement (HMR):

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Production Build

Compile TypeScript and bundle the app for production:

```bash
npm run build
```

Output is placed in the `dist/` directory.

### Preview Production Build

Serve the production build locally to verify it before deploying:

```bash
npm run preview
```

## Linting

Run ESLint to check for code issues:

```bash
npm run lint
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | ~5.9 | Type safety |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 4 | Utility-first styling |
| ESLint | 9 | Linting |

## Project Structure

```
budget-app/
├── public/          # Static assets (favicon, icons)
├── src/
│   ├── assets/      # Images and SVGs
│   ├── App.tsx      # Root application component
│   ├── App.css      # App-level styles
│   └── main.tsx     # Entry point
├── index.html       # HTML template
├── vite.config.ts   # Vite configuration
├── tsconfig.json    # TypeScript configuration
└── eslint.config.js # ESLint configuration
```

## ESLint Configuration

For production applications, enable type-aware lint rules in `eslint.config.js`:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      // or tseslint.configs.strictTypeChecked for stricter rules
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```
