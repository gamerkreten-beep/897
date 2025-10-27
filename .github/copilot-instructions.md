# Copilot instructions for SlavkoKernel — META HIBRID

These notes make AI coding agents productive quickly in this repo by describing how the current skeleton is wired, what’s missing by design, and how to extend it safely.

## Big picture
- This is a Vite + React app that will host the “META HIBRID” dashboard (SlavkoKernel + SlavkoScore + Gemini + v0.dev). The README includes a blueprint; only a thin UI shell exists here.
- Domain types live in `types.ts` (single source of truth). Prefer importing from there to keep the model consistent across new code.
- Bootstrapping is done via `index.html` (Tailwind via CDN + import maps) and `index.tsx` which renders `App.tsx`.
- `App.tsx` sets up providers and Suspense, and lazy-loads `./app/page` (which is not yet present). Missing components referenced by `App.tsx` should be added as minimal stubs first.

## Project conventions
- TypeScript config: ES2022 targets, `moduleResolution: bundler`, `jsx: react-jsx`, and path alias `@/* -> ./*` (root-based). Example: `import { MetaHybridResult } from '@/types'`.
- Environment: `vite.config.ts` injects `process.env.GEMINI_API_KEY` (and `API_KEY`) at build time. In browser code, only these defined keys are available.
- Styling: `index.html` defines Tailwind via CDN and HSL CSS vars for the "dark cockpit / teal" theme. An `index.css` link exists but the file is missing; keep styles in `index.html` unless you add the file.
- Lazy routing: `App.tsx` defers the main page via `React.lazy(() => import('./app/page'))`. New pages should live under `./app/*` and be loaded via `React.lazy` to keep initial bundle small.

## What exists vs. what’s missing (intentional gaps)
- Present: `index.html`, `index.tsx`, `App.tsx`, `types.ts`, `vite.config.ts`, `tsconfig.json`.
- Missing (safe to add):
  - `app/page.tsx` — main dashboard entry.
  - `components/ErrorBoundary.tsx`, `components/ui/LoadingSpinner.tsx`, `components/KeyboardShortcuts.tsx` — referenced by `App.tsx`.
- The README showcases Gemini/V0 adapters and scoring engines but those classes aren’t implemented here; when you add them, colocate as `src/services`, `src/adapters`, `src/scoring`, keeping types in `types.ts`.

## Build, run, test
- Dev server (Vite): run from repo root.
  - Optional: `npx vite` (serve) • `npx vite build` (bundle) • `npx vite preview` (static preview)
- A VS Code task called "build" exists but uses `msbuild` and is unrelated to this app. Don’t use it for the web dashboard.
- package.json contains many CLI/test deps from a broader toolchain, but corresponding `src/*` entries don’t exist here; prefer Vite commands (above) until code is added.

## Integration points
- Gemini (@google/genai): referenced in README and `index.html` import map. If you add a `GeminiService`, read the key via `process.env.GEMINI_API_KEY` (string-replaced by Vite). Avoid reading other env vars client-side unless defined in `vite.config.ts`.
- v0.dev and Vercel: blueprint-only here. Add adapters under `src/adapters` and keep their network calls isolated behind thin methods (inputs/outputs typed from `types.ts`).

## Patterns to follow (with examples)
- Domain-first: import and reuse types from `types.ts`.
  - Example: `type Score = ScoringResult['overallScore']` and `function renderMilestone(m: KernelMilestone) { ... }`.
- Provider shell: `App.tsx` wraps children with providers (e.g., `I18nProvider`). Add new global providers in `src/providers` and wire them here.
- Suspense + fallbacks: wrap lazy pages in `Suspense` with `LoadingSpinner`. Keep `ErrorBoundary` at the app shell.

## Gotchas
- The alias `@` points to repo root, not `src`. Use `@/types` not `@/src/types`.
- `process.env.*` is compile-time text substitution in Vite. If a key isn’t defined in `define` within `vite.config.ts`, it will be `undefined` in the browser.
- The CDN import map in `index.html` pins React and other libs. If you add local npm deps that overlap (e.g., different React version), reconcile versions or remove the import map to avoid duplicate React.

## Quick starter tasks for agents
1) Add the missing UI stubs so the shell renders:
   - `app/page.tsx` with a simple dashboard placeholder
   - `components/ErrorBoundary.tsx`, `components/ui/LoadingSpinner.tsx`, `components/KeyboardShortcuts.tsx`
2) If you introduce services/adapters, define their request/response shapes in `types.ts` and keep external calls isolated per the README’s blueprint.

Reference files: `index.html`, `index.tsx`, `App.tsx`, `types.ts`, `vite.config.ts`, `tsconfig.json`, and the architectural notes in `README.md`.
