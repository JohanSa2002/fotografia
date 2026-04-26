# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Type-check (tsc -b) then bundle (vite build)
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

No test framework is configured.

## Architecture

Single-page React 19 + TypeScript + Vite application. The entire site is a linear scroll experience — no client-side routing. Navigation uses anchor links with smooth scroll.

**Rendering flow:**
```
index.html → src/main.tsx → src/App.tsx → src/sections/*
```

**Section layout order in App.tsx:**
1. `Navigation` — fixed header, scroll-aware backdrop blur
2. `Hero` — full-viewport, video background, character-by-character text reveal
3. `Showcase` — sticky pinned section with 3-slide image carousel
4. `Services` — 3 service cards with parallax + clip-path reveal
5. `Archive` — 2×2 portfolio grid, grayscale→color hover
6. `Footer` — CTA, contact info, social links

## Key Patterns

**Animations:** All scroll-driven animations use GSAP + ScrollTrigger. Always clean up with `gsap.context().revert()` in `useEffect` return. Text animations split content character-by-character using DOM manipulation, not a splitting library.

**Smooth scroll:** Lenis (Studio Freight) is initialized in `App.tsx` and drives the entire scroll behavior. GSAP ScrollTrigger is synced to Lenis via the ticker.

**Styling:** Tailwind with extended theme. Use the `cn()` helper from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional classes. Custom brand tokens: `cream` (#F4EFE6), `charcoal` (#1B1B1B), `terracotta` (#C94A3E). Fluid typography uses `vw` units.

**UI components:** 50+ shadcn/ui components live in `src/components/ui/` built on Radix UI. They are available but most are unused in the current design. Add new ones via the shadcn CLI pattern, not by hand.

**Asset paths:** All media in `/public/assets/` — reference with absolute paths like `/assets/img_portrait_1.jpg`.

## Codebase Notes

- `kimi-plugin-inspect-react` in `vite.config.ts` is a dev-only React inspection plugin — do not remove.
- `src/pages/Home.tsx` exists but is a thin wrapper; the real content is in `src/sections/`.
- Form libraries (React Hook Form + Zod) and chart library (Recharts) are installed but not yet wired to a backend — no form submissions or API calls exist.
- Dark mode support (`next-themes`) is configured but not actively used.
