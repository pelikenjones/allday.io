# allday.io

Source for [allday.io](https://allday.io): a Next.js site with content in Sanity.

The site ran on Gatsby 2 and Sanity Studio v2 until December 2026, when it was rebuilt on Next.js 16 and Sanity Studio 7.

## Layout

- `web/` the Next.js app (App Router, TypeScript, CSS Modules)
- `studio/` the Sanity Studio, with the schema and the content migration
- `netlify.toml` Netlify build settings (base directory is `web`)

Pages are built from blocks. A page, service or case study in Sanity holds a list of them, `web/src/sanity/queries.ts` fetches it, and `web/src/components/blocks/PageBuilder.tsx` picks the component for each one. Every route is served by `web/src/app/[[...slug]]/page.tsx`.

## Running it

Needs Node 24 (`nvm use`) and pnpm.

```sh
pnpm install
pnpm dev        # web on :3000 and studio on :3333
```

Or one at a time with `pnpm --filter web dev` and `pnpm --filter studio dev`.

Other scripts:

- `pnpm build` builds both apps
- `pnpm lint`, `pnpm typecheck`, `pnpm format`
- `pnpm typegen` regenerates `web/sanity.types.ts` after a schema or query change

## Environment

Everything has a default, so the site runs without any of these. To change one, copy `web/.env.example` to `web/.env.local` or `studio/.env.example` to `studio/.env`.

| Variable                        | Used by | Default                 | What it does                                                                  |
| ------------------------------- | ------- | ----------------------- | ----------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_DATASET`    | web     | `production`            | Dataset the site reads                                                        |
| `NEXT_PUBLIC_SITE_URL`          | web     | `https://allday.io`     | Address used in canonical links, the sitemap and share images                 |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | web     | `http://localhost:3333` | Where edit links point in draft mode                                          |
| `SANITY_API_READ_TOKEN`         | web     | none                    | Viewer token for draft mode. Only reaches the browser in a draft mode session |
| `SANITY_STUDIO_DATASET`         | studio  | `production`            | Dataset the studio edits                                                      |
| `SANITY_STUDIO_PREVIEW_URL`     | studio  | `http://localhost:3000` | Site the Presentation tool loads                                              |

The Sanity project is `rgyn2yg6`. The dataset is public-read.

## Draft mode

The studio's Presentation tool shows unpublished changes on the site and makes the text clickable. It needs `SANITY_API_READ_TOKEN` set for the web app, and the site's address added to the project's CORS origins. Without the token `/api/draft-mode/enable` answers 404 and the site only shows published content.

## Content migration

The content model changed with the move, and Sanity can't change a document's type in place, so the old content was exported, rewritten and imported into a new dataset. The script is kept for reference:

```sh
cd studio
pnpm exec sanity dataset export production ../export.tar.gz
# unpack it, then
pnpm migrate:export <export>/data.ndjson <out>/data.ndjson [<older export>/data.ndjson]
pnpm exec sanity dataset import <out>.tar.gz --dataset <dataset>
```

`studio/migrations/migrate-export.ts` says what the optional third argument is for.

## Deploys

Netlify builds the repository and deploys the `web` app with its Next.js adapter. Set the same environment variables there. Search engines are only let in on Netlify's production context, so branch and preview deploys stay out of search results.

Old URLs are redirected in `web/public/_redirects`. `web/public/sw.js` removes the service worker the Gatsby site installed.

The studio is deployed separately to [allday.sanity.studio](https://allday.sanity.studio). `SANITY_STUDIO_PREVIEW_URL` is read at build time, so set it when deploying:

```sh
cd studio
SANITY_STUDIO_PREVIEW_URL=https://allday.io pnpm exec sanity deploy
```
