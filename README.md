<p align="center">
  <img src="public/logo.png" width="100" height="100" alt="MeowKnow">
</p>

<h1 align="center">MeowKnow</h1>

<p align="center">
  <strong>Every cat you meet, learn who they are</strong>
</p>

---

MeowKnow is an AI-powered cat breed recognition app. Identify cats, collect them all, and build your personal cat catalog.

## Features

- **Cat Collection** - Collect every cat you meet and build your own unique catalog
- **Smart Recognition** - Snap a photo to instantly identify cat breeds with AI
- **Breed Encyclopedia** - Explore 70+ breeds with personality traits and care guides
- **iCloud Sync** - Secure storage with seamless multi-device sync

## Download

[![Download on the App Store](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/app/id6758228626)

**Free to use · iOS 17.0+**

## Website

[meowknow.app](https://meowknow.app)

## Contact

For questions or feedback, please use the in-app feedback feature.

---

[中文](./README.zh.md)

## Development and deployment

The site uses TanStack Start, TanStack Router, React, Tailwind CSS and Cloudflare Workers. Node.js 22.12+ and pnpm 10 are required.

```sh
pnpm install --frozen-lockfile
pnpm cf-typegen
pnpm dev
```

Copy `.env.example` to `.env.local` and set `VITE_GA_ID` to keep Google Analytics enabled. The old `NEXT_PUBLIC_GA_ID` is also accepted during migration. Both are public, build-time settings. Vercel Analytics has been removed.

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm test
pnpm preview --port 4173 --strictPort
# In another terminal, with preview running:
pnpm test:smoke
```

Pages use server rendering on Workers so their complete text and metadata are present in the initial HTML. URLs stay `/`, `/zh`, `/fr`, plus `/privacy`, `/terms` and `/support` in each language. The language cookie and browser language are honored on unprefixed URLs. `/en` URLs redirect to their canonical unprefixed URLs. Language-specific HTML is not shared-cached. Static assets are served directly by Cloudflare; hashed assets have a one-year cache. The demo MP4 uses a small Worker handler for Safari-compatible byte ranges.

Run `pnpm run deploy` after `pnpm exec wrangler login` to build and deploy. `wrangler.jsonc` is the source of deployment configuration; the Cloudflare Vite plugin generates the deployable configuration in `dist/server/`. Run `pnpm test:smoke https://<deployment-host>` against the deployed site. The test always checks production canonical URLs at `https://meowknow.app`.

For Git-based deployment, connect this repository to **Cloudflare Workers Builds**, use Node.js 22, build command `pnpm build`, deploy command `pnpm exec wrangler deploy`, and set `VITE_GA_ID` in build variables. Use the repository root as the project root. The production custom domains `meowknow.app` and `www.meowknow.app` are declared in `wrangler.jsonc`; page requests on `www` redirect to the main domain.
