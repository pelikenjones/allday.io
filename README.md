# allday.io

Source for [allday.io](https://allday.io): a Next.js site with content in Sanity.

The site is being moved from Gatsby 2 and Sanity Studio v2 to Next.js 16 and Sanity Studio 7. This is the `next` branch and it is not finished yet.

## Layout

- `web/` the Next.js app (App Router, TypeScript, CSS Modules)
- `studio/` the Sanity Studio
- `netlify.toml` Netlify build settings (base directory is `web`)

## Running it

Needs Node 22 (`nvm use`) and pnpm.

```sh
pnpm install
pnpm dev        # web on :3000 and studio on :3333
```

Or one at a time with `pnpm --filter web dev` and `pnpm --filter studio dev`.

Other scripts: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm format`.

## Environment

Copy `web/.env.example` to `web/.env.local`.

- `NEXT_PUBLIC_SANITY_DATASET` dataset the site reads, default `next`
- `SANITY_API_READ_TOKEN` viewer token, only needed for draft mode
- `SANITY_STUDIO_DATASET` dataset the studio edits, default `next` (studio only)

The Sanity project is `rgyn2yg6`. The datasets are public-read.

## Deploys

Netlify builds the repository and deploys the `web` app with its Next.js adapter. Set the same environment variables in Netlify. The studio is deployed separately with `sanity deploy`.
