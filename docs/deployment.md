# Cloudflare deployment

The TanStack Start site runs as the `meowknow-land` Cloudflare Worker with static assets.

- Production: https://meowknow.app
- Alias: https://www.meowknow.app (page requests redirect to the main domain)
- Worker URL: https://meowknow-land.xinqiliou.workers.dev
- Deploy: `pnpm run deploy`
- Validate: `pnpm test:smoke https://meowknow.app`

The migration was performed on 2026-11-12. Before the move, Vercel returned HTTP 402 with `DEPLOYMENT_DISABLED`. The previous DNS records below are retained for recovery; returning to Vercel also requires re-enabling its deployment.

| Name | Type | Content | TTL | Proxied |
| --- | --- | --- | --- | --- |
| meowknow.app | A | 216.198.79.1 | Auto (1) | Yes |
| www.meowknow.app | CNAME | b163d2908a38f88d.vercel-dns-017.com | Auto (1) | Yes |

Cloudflare Custom Domains owns the replacement web records. To revert to the previous host, remove these custom domain bindings and restore the two records above. Keep mail, verification and other unrelated DNS records intact.

The deployment source is the repository's `main` branch. Deployments currently run through `pnpm run deploy`. Git-based automatic deployments are a separate setup: connect the GitHub repository to Workers Builds, select Node.js 22, set `VITE_GA_ID` as a build variable, use `pnpm build` as build command and `pnpm exec wrangler deploy` as deploy command.
