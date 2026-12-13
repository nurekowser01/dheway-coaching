# Handoff — Dhe Way® Coaching site

Preview: https://dheway-coaching.vercel.app  
Admin: https://dheway-coaching.vercel.app/admin/login  
Repo: https://github.com/nurekowser01/dheway-coaching

## What shipped

- One-page redesign of the Carrd site (content preserved, layout modernized)
- Motion, DNA stepper, responsive sections, polished header / back-to-top
- **Visual Admin CMS** — edit the live-looking site in place (not a form dump)
- Hero background fix — `AnimatedImage` no longer forces `relative` over hero `absolute inset-0` (fill image had collapsed to 0 height)
- Credentials strip polish — Fraunces/ink proof band with vertical sage hairlines (under Who I Am), plus small color-coded icons (award / bars / heart / clock / globe) matched by label
- DNA stepper detail cards — each of the 10 elements has a round atmospheric image with text wrapping via `shape-outside`; images live in `public/images/dna/` and are replaceable in admin
- Living Best Life areas — text left / areas right; compact 2×3 photo tiles with live title overlays in the top-right corner, desktop height matched to intro column; files in `public/images/areas/`, CMS-replaceable
- System Explained pillars — round images alternate left/right with body text wrapping via `shape-outside`
- About · Who I Am — replaced the tall rectangular headshot grid with a soft circular float portrait; title and body wrap around it via `shape-outside` (same pattern as DNA / pillars); removed the extra “About” eyebrow above the heading
- About · Why I Do It — soft circular float place image (`images.origin` → `/images/origin.jpg`, distinct from System Explained desert); CMS-replaceable; Work With Me stays text + CTA only

## Admin access (Edge)

1. Open https://dheway-coaching.vercel.app/admin/login
2. Sign in with:
   - **Email:** `edgewalker@dhewaycoaching.com`
   - **Password:** `mx8kIxk9w-Zz` (temporary — change after first login)
3. You land on a **visual copy of the homepage**
4. In Edit mode:
   - Click any text to change it
   - Hover images → **Replace image** (max 5 MB; auto WebP)
   - Use **Add / Delete / Up / Down** on paragraphs, credentials, Living Best Life areas, DNA items, pillars, packages, executive points
5. Use **Preview** to hide editor chrome and check the look
6. Hit **Save** to publish

To change the password later: generate a new bcrypt hash, set `ADMIN_PASSWORD_HASH` in the Vercel project env, redeploy.

## Storage

| Data | Store |
|------|--------|
| Images | Vercel Blob (public CDN) |
| Editable text | Neon Postgres (mirrored to Blob as backup) |

## Notes for Edge

- Contact form still uses email (`mailto:`) unless Formspree is wired later
- Social URLs are still placeholders (`#`)
- Production custom domain (`dhewaycoaching.com`) can point at this Vercel project when ready

## Notes for developers

After finishing meaningful work: update this handoff, commit, push to `master`, and `npx vercel --prod --yes` (see `.cursor/rules/`).

```bash
npm install
vercel env pull .env.local --environment=production --yes
# then restore/set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, ADMIN_SESSION_SECRET locally
npm run dev
```

Required env (Vercel): `BLOB_READ_WRITE_TOKEN`, `DATABASE_URL` (Neon), `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`.

Shared renderer: `src/components/SiteCanvas.tsx` (public + admin).

## Suggested client message

```
Hi Edge —

Your new Dhe Way® Coaching site preview is ready:

https://dheway-coaching.vercel.app

You can edit the site visually here (it looks like the real page):

https://dheway-coaching.vercel.app/admin/login

Email: edgewalker@dhewaycoaching.com
Temporary password: mx8kIxk9w-Zz

Click text to edit, hover images to replace them, and use Add/Delete on lists
(paragraphs, life areas like Relationships/Health/Wealth, packages, etc.).
Use Preview to check the look, then Save.

After you’re in, we should replace that temporary password.
When you’re happy, we can point dhewaycoaching.com at this site.

Thanks,
[Your name]
```
