
# Copilot Instructions for SlavkoKernel — META HIBRID

These instructions help AI coding agents work productively in this repo by summarizing architecture, conventions, workflows, and integration points. Update this file as the codebase evolves.

## Big Picture Architecture
- Vite + React app for the "META HIBRID" dashboard (SlavkoKernel, SlavkoScore, Gemini, v0.dev).
- UI shell is minimal; most domain logic is not yet implemented. See `README.md` for blueprint.
- Domain types: single source of truth in `types.ts`. Always import from here for consistency.
- Entry: `index.html` (Tailwind via CDN, import maps), `index.tsx` (renders `App.tsx`).
- `App.tsx` sets up providers, Suspense, and lazy-loads `./app/page`.
- Missing components referenced by `App.tsx` should be added as minimal stubs first.

## Project Conventions & Patterns
- TypeScript: ES2022, `moduleResolution: bundler`, `jsx: react-jsx`, alias `@/*` → repo root.
- Use `@/types` for type imports (not `@/src/types`).
- Environment: Only keys defined in `vite.config.ts` (e.g., `GEMINI_API_KEY`) are available in browser code via `process.env.*`.
- Styling: Tailwind and HSL CSS vars in `index.html`. If you add `index.css`, update the link in `index.html`.
- Routing: Lazy-load pages under `app/*` using `React.lazy` for bundle splitting.
- Providers: Add new global providers in `src/providers` and wire in `App.tsx`.
- Suspense: Wrap lazy pages in `Suspense` with `LoadingSpinner`. Use `ErrorBoundary` at the app shell.

## Developer Workflows
- Build/run: Use Vite commands from repo root:
  - `npx vite` (dev server)
  - `npx vite build` (production bundle)
  - `npx vite preview` (static preview)
- VS Code "build" task uses `msbuild` (ignore for web dashboard).
- Tests: Add test files as needed; no test runner is preconfigured for React/TS yet.
- Many CLI/test deps in `package.json` are for broader toolchain; use Vite until more code is added.

## Integration Points
- Gemini (@google/genai): Referenced in README and `index.html` import map. If adding `GeminiService`, read API key via `process.env.GEMINI_API_KEY`.
- v0.dev, Vercel: Only blueprints exist. Add adapters in `src/adapters`, keep network calls isolated behind typed methods (types from `types.ts`).

## Intentional Gaps & Safe Extensions
- Present: `index.html`, `index.tsx`, `App.tsx`, `types.ts`, `vite.config.ts`, `tsconfig.json`.
- Missing (safe to add):
  - `app/page.tsx` (main dashboard)
  - `components/ErrorBoundary.tsx`, `components/ui/LoadingSpinner.tsx`, `components/KeyboardShortcuts.tsx`
- When adding services/adapters, colocate as `src/services`, `src/adapters`, `src/scoring` and type all inputs/outputs in `types.ts`.

## Examples
- Domain-first: `type Score = ScoringResult['overallScore']`
- Render pattern: `function renderMilestone(m: KernelMilestone) { ... }`

## Gotchas
- `@` alias points to repo root, not `src`.
- `process.env.*` is compile-time substitution; undefined if not set in `vite.config.ts`.
- CDN import map in `index.html` pins React/etc. If adding npm deps, reconcile versions or remove import map to avoid duplicate React.

## Quick Start for AI Agents
1. Add missing UI stubs so shell renders:
   - `app/page.tsx` (dashboard placeholder)
   - `components/ErrorBoundary.tsx`, `components/ui/LoadingSpinner.tsx`, `components/KeyboardShortcuts.tsx`
2. For new services/adapters, define request/response shapes in `types.ts` and keep external calls isolated per README blueprint.

Reference files: `index.html`, `index.tsx`, `App.tsx`, `types.ts`, `vite.config.ts`, `tsconfig.json`, `README.md`.
