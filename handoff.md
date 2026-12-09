# Handoff — Dhe Way® Coaching site

Preview: https://dheway-coaching.vercel.app  
Admin: https://dheway-coaching.vercel.app/admin/login  
Repo: https://github.com/nurekowser01/dheway-coaching

## What shipped

- One-page redesign of the Carrd site (content preserved, layout modernized)
- Motion, DNA stepper, responsive sections, polished header / back-to-top
- **Admin CMS** so Edge can edit text and replace images without code

## Admin access (Edge)

1. Open https://dheway-coaching.vercel.app/admin/login
2. Sign in with:
   - **Email:** `edgewalker@dhewaycoaching.com`
   - **Password:** `mx8kIxk9w-Zz` (temporary — change after first login)
3. Edit copy by section, replace images (max **5 MB**; auto-compressed to WebP), then **Save changes**
4. View the public site to confirm updates

To change the password later: generate a new bcrypt hash, set `ADMIN_PASSWORD_HASH` in the Vercel project env, redeploy.

## Storage

| Data | Store |
|------|--------|
| Images | Vercel Blob (public CDN) |
| Editable text | Neon Postgres (mirrored to Blob as backup) |

## Notes for Edge

- Contact form still uses email (`mailto:`) unless Formspree is wired later
- Stripe package links and book URL are editable in admin where exposed; social URLs are still placeholders (`#`)
- Production custom domain (`dhewaycoaching.com`) can point at this Vercel project when ready

## Notes for developers

```bash
npm install
vercel env pull .env.local --environment=production --yes
# then restore/set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, ADMIN_SESSION_SECRET locally
npm run dev
```

Required env (Vercel): `BLOB_READ_WRITE_TOKEN`, `DATABASE_URL` (Neon), `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`.

## Suggested client message

```
Hi Edge —

Your new Dhe Way® Coaching site preview is ready:

https://dheway-coaching.vercel.app

You can update the wording and images yourself here:

https://dheway-coaching.vercel.app/admin/login

Email: edgewalker@dhewaycoaching.com
Temporary password: mx8kIxk9w-Zz

Please sign in, change anything you’d like, hit Save, then check the public page. After you’re in, we should replace that temporary password.

When you’re happy with the preview, we can point dhewaycoaching.com at this site.

Thanks,
[Your name]
```
