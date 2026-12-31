# wmars, corp.wmars.live

Company site for wmars. Next.js (App Router) + Tailwind v4. Font: Nunito. Icons: Lucide.

## Edit content (all in `lib/site.ts`)
- `FOCUS` focus areas, `PROJECTS` project pages, `ROADMAP`, `PRINCIPLES`, `UPDATES`, `TEAM`.
- Add an update: add an object to `UPDATES` (newest first). It shows on the home page and /updates.
- Team photos: put the image in `public/team/` and set `photo: "/team/martins.jpg"` on that member.
- Add a project: add to `PROJECTS`. It gets /projects/<slug> and a sitemap entry automatically.

## Community group link
The link lives in `lib/site.ts` (`COMMUNITY_URL`), and every Join button uses it. To change it, edit that line, or set `NEXT_PUBLIC_COMMUNITY_URL` in Vercel and redeploy.

## Deploy (Vercel)
1. Import this repo as a new Vercel project.
2. Add the environment variables from `.env.example` (same Supabase values as the martins site).
3. Settings > Domains > add `corp.wmars.live` and the DNS record Vercel shows.
4. Form messages go to the `partner_messages` table, role prefixed with "corp · ".

## Google
Submit `https://corp.wmars.live/sitemap.xml` in Search Console and request indexing for the home page.
