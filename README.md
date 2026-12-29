# Agenda:Flourishing

A private, standalone website rebuilt from Daniela’s strategy brief and retained draft. The published site combines an editorial homepage, a sourced field-note library, article pages, methodology, collaboration offers, founder story and Ask & Explore.

## Editing the platform

Open `/studio` and sign in through Cloudflare Access as the owner. The Studio link then appears in the main navigation while that session lasts.

- **Field notes:** Create or edit Knowledge, Signal, Case, Tool, Essay and Q&A pieces. Save as Draft or Ready for review; choose Published deliberately when ready. Research notes, signals and cases require a source before publishing.
- **Calendar:** Organise pieces by planned date. Dates do not schedule automatic publication. The series choices include AI for Human Flourishing and Deeply Human Summit, without inventing event dates or programmes.
- **Inbox:** Review questions and collaboration enquiries. Archiving keeps the record. Publication permission is shown separately. Submissions never publish automatically; create an editorial Q&A only with the appropriate permission.
- **Updates:** View consented newsletter sign-ups. Email campaign delivery is not connected; no messages are automatically sent.

Seed notes in `lib/content.ts` are the initial library. Saved edits override their matching slug in D1. The content schema includes format, theme, sector, audience, source, related notes, status, date and series. This permits new case studies, resources, editorial plans and initiatives without redesigning templates. The current printable guide is a static HTML resource with print/save-to-PDF support. Uploaded files and rich-text editing are not part of this release.

## Local development

Use Node 22.13+ and the retained pnpm lockfile. Run `pnpm install --frozen-lockfile`. Local settings belong in ignored `.dev.vars`; use `EDITOR_EMAIL="seedy@sites.test"` with the Sites local sign-in helper, which works only in `pnpm dev`.

Apply the checked-in Drizzle migration to the local database with `pnpm exec wrangler d1 execute DB --local --config wrangler.local.jsonc --file=drizzle/0000_normal_karen_page.sql`, then run `pnpm dev`. Local sign-in is `/signin-with-chatgpt?return_to=/studio` and uses the development-only identity provided by Sites.

`pnpm exec tsc --noEmit` checks types. `pnpm build` creates the Cloudflare Worker output in `dist/server`. The Sites packaging helper includes `.openai/hosting.json` and the generated schema migration. Development data in `.wrangler` is excluded from source and publishing. Future schema changes should append new Drizzle migrations.

## Studio sign-in in production

Cloudflare Access handles the sign-in. The server then checks Access's signed token and compares its email with `EDITOR_EMAIL`. If any setting below is missing, the studio stays closed to everyone.

1. In Cloudflare Zero Trust, create one self-hosted Access application covering `/studio` and `/api/studio` on both `agendaflourishing.com` and `www.agendaflourishing.com`. Leave the cookie path setting off, so the Studio link can appear on other pages.
2. Add an Allow policy for the owner's email only.
3. Store the three settings as Worker secrets, so a deploy does not remove them. Run `pnpm exec wrangler secret put <NAME> --name agenda-flourishing` for each:
   - `EDITOR_EMAIL`: the owner's email, the same one as in the policy.
   - `ACCESS_TEAM_DOMAIN`: `https://<team>.cloudflareaccess.com`.
   - `ACCESS_AUD`: the Application Audience (AUD) tag from the Access application.
4. Run `pnpm build`, then `pnpm exec wrangler deploy --config dist/server/wrangler.json`.

## Content and provenance

The strategic proposition and methodology follow the supplied Agenda Flourishing Website Strategy Brief. Seed entries distinguish research descriptions from original editorial interpretation; the practice case is explicitly founder-linked. No institutional endorsement or evaluated impact is claimed.

Sources used:
- https://www.agendaflourishing.com/
- https://www.linkedin.com/in/danielabartos/
- https://hip.academy/
- https://hfh.fas.harvard.edu/global-flourishing-study
- https://www.oecd.org/en/data/tools/oecd-learning-compass-2030.html
- https://www.unesco.org/en/artificial-intelligence/recommendation-ethics

The portrait is the photograph supplied directly by Daniela as `Daniela.jpg`, used with its original proportions.

The site is intentionally private and marked noindex. Any future public launch requires a separate access decision. Studio access is checked on the server against the owner email in the verified Cloudflare Access token, and no private submissions are exposed by the public notes API.
