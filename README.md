# Brian Kyole

A Next.js App Router site with a statically rendered portfolio at `/` and an authenticated Sanity editor at `/studio`. The four shareable links end in `#meet`, `#experience`, `#projects` and `#articles`.

## Run locally

Use Node 22.20+ and pnpm 12.21.0. Run these commands from the project root with access to the npm registry.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit http://localhost:3000. Leave the Sanity project ID blank to use `content/data.ts`. Set `OFFLINE=1` to skip GitHub and RSS requests. Leave it blank for live data. The install and build scripts generate a small set of social paths in `app/icons.json` from Simple Icons. Lucide supplies fallback glyphs.

No environment file is required. For optional integrations, use an ignored `.env.local` during development and the deployment provider’s environment settings in production. Only public values belong in variables prefixed with `NEXT_PUBLIC_`. Never commit API tokens.

### Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm e2e
pnpm build
pnpm start
```

Playwright uses port 3190 and local fixtures. Close other Next dev processes in this folder first. Test a production deployment with Lighthouse, a keyboard, a screen reader and a physical trackpad before launch. The performance and accessibility scores are targets.

## Sanity setup

1. Create a Sanity project with a **public** dataset for published portfolio content. The public front end reads the published perspective without credentials. Keep secrets and private information out of published documents.
2. Add `http://localhost:3000` and the final HTTPS origin to the project's CORS origins with credentials enabled for Studio sign-in. Invite only authorized editors.
3. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. Put a server-only token with document creation permission in `SANITY_WRITE_TOKEN`. Use a separate limited token for ongoing imports if available.
4. Run `pnpm seed` once **before** building with the project ID. The script creates missing documents by fixed ID, without replacing existing ones. Re-running after deletion or unpublishing can restore those records. Never seed during routine deployments.
5. Restart Next and sign in at `/studio`. Edit the existing Settings, SEO and Contact records. Keep one published document of each. Their fields are required. Other collections may be empty. Unpublish a record to remove it from the published collection. Lower rank sorts first in curated lists. Articles are ordered by original publication date.

With a configured project, invalid or unavailable CMS data fails regeneration so an existing successful page can remain available. Fix validation or restore the three required documents before rebuilding. A fresh build requires a readable seeded dataset. The deployed page revalidates on requests after one hour. A new deployment also refreshes the page.

### Updating content

- **Portrait**. Upload a centered 4:5 portrait to Image in Site settings and publish. Keep the face near the upper center and leave room at the edges. Clear the image to restore the abstract artwork. For local-only use replace `public/placeholder.webp` with a transparent or pre-cropped WebP of the same name. The fallback uses contain sizing. Update the alt text in Meet if switching to a real local portrait.
- **Biography and profiles**. Settings controls the heading, tagline, role, bio, location, experience label, focus topics and discovery sources. Content Tagline and Content Focus control the two sentences beside the follow links. The first and last topics label the two expandable categories around the artwork. Their descriptions live in content/topics.ts. Social records take a platform name and HTTPS URL. Use the platform spellings from the seed. Update Contact for email and collaboration copy. SEO holds the title and description.
- **Experience and credentials**. Add an Employment document with period, role, company, optional logo and details. For promotions, add Previous Role and Previous Period and enter the full company date range and duration in Tenure. Use Certification for professional credentials or Course for completed training. Enter issuer, issue month and optional expiry month as YYYY-MM, plus an optional verification URL and image. A credential remains active through its expiry month in UTC. Update the Settings credential label when it changes.
- **Projects**. Add an exact public GitHub repository URL, name, description, problem, technology list, screenshot, update date, optional demo and featured flag. Rank featured records to choose the lead. Only the four repositories in content/data.ts are displayed. GitHub refreshes their metadata without importing other projects. Use Settings → Exclude to hide a repository by owner/repo. Forks and archives are filtered. Cached GitHub responses refresh after 12 hours. A failed request retains curated information. A public-only GitHub token is optional for higher rate limits.
- **Articles**. Create an Article, choose LinkedIn or Medium and enter its original publication date, URL and title. Add category, excerpt, reading minutes and cover as available. LinkedIn content is entered manually. Medium RSS is merged by canonical URL on regeneration. Existing editorial metadata wins. With a write token, newly discovered stories are saved in Sanity along with import records to prevent re-import after unpublishing. Keep those records. Without write access, feed-only stories can disappear as the feed rolls over. Regenerate regularly enough to catch new stories before they leave the feed.
- **Social content**. Create a Video document with the original URL, platform, title, date, category and a portrait thumbnail. Featured entries appear first. A provider embed URL is optional. Embeds load only after a click, and providers may block sandboxed frames. The original link remains available. Until videos are published, visitors see direct platform links.

## Deploy to Vercel

Push the source to your own repository, import it in Vercel with the Next.js preset and set Node 22.x. Use pnpm install --frozen-lockfile and pnpm build. Commit pnpm-lock.yaml and pnpm-workspace.yaml together. Only esbuild 0.27.0 is approved to run dependency build scripts. Vercel supplies the production domain through `VERCEL_PROJECT_PRODUCTION_URL`. If system variables are disabled, or for a different host, set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin including the scheme, without a path. Set the Sanity variables above if using Studio. Keep `OFFLINE` blank. Add the deployment origin to Sanity CORS and redeploy after any public variable changes. Verify the root page, shared hashes, Studio login, /robots.txt, /sitemap.xml and /opengraph-image.

### Optional integrations and deployment access

- A Sanity project, dataset, CORS entries and editor login for Studio. A restricted server write token enables seeding and permanent Medium imports.
- An optional `GITHUB_TOKEN` with public read access only. No Medium or LinkedIn credentials are needed.
- Vercel access and a chosen site origin for deployment. No email provider is required.
- Brian's portrait, optional logos, project screenshots and social video assets are not included.
