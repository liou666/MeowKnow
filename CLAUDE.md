# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
pnpm dev      # Start development server on localhost:3000
pnpm build    # Create production build
pnpm start    # Run production server
pnpm lint     # Run ESLint
```

## Architecture

This is a Next.js 16 application using the App Router pattern with React 19 and TypeScript.

**Key directories:**
- `app/` - Next.js App Router pages and layouts (server components by default)
- `public/` - Static assets

**Styling:** Tailwind CSS 4 with CSS custom properties for theming. Dark mode uses `prefers-color-scheme` media query. Responsive design uses mobile-first approach with `sm:` breakpoints.

**Fonts:** Geist font family loaded via `next/font/google` with CSS variable mapping.

**Path alias:** `@/*` maps to the project root.
