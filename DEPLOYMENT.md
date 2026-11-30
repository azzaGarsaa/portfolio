# Deployment — GitHub + Cloudflare (free)

The site is fully static (`dist/`). Cloudflare Pages builds it from GitHub on every push to `main`

> **Live:** https://portfolio.azza-garsaa.workers.dev — deployed as a Cloudflare Worker named `portfolio` (static assets from `dist/`, see `wrangler.toml`). If the address changes, update `SITE_URL` in `astro.config.mjs`, the fallback in `src/layouts/Base.astro` and `public/robots.txt`.
and serves it on a free `*.pages.dev` subdomain with HTTPS and a global CDN. No paid services, no API tokens.

---

## 1. Push the project to GitHub (one time)

The repository is already initialised locally with a first commit.

1. Create an **empty** repository on GitHub (e.g. `portfolio`) — no README, no .gitignore.
   It can be public or private; Cloudflare Pages works with both.
2. From the project folder:

   ```bash
   git remote add origin git@github.com:<your-username>/portfolio.git
   git push -u origin main
   ```

> `_private/` (your CV versions and cover letters) is in `.gitignore` and will **not** be pushed.
> Verify with `git ls-files | grep -i private` → should print nothing.

## 2. Connect Cloudflare Pages (one time)

1. Sign in at <https://dash.cloudflare.com> (free account).
2. **Workers & Pages → Create → Pages → Connect to Git**.
3. Authorise GitHub and select the `portfolio` repository.
4. Build settings:

   | Setting                 | Value            |
   | ----------------------- | ---------------- |
   | Project name            | `azza-garsaa` → gives `https://azza-garsaa.pages.dev` |
   | Production branch       | `main`           |
   | Framework preset        | `Astro`          |
   | Build command           | `npm run build`  |
   | Build output directory  | `dist`           |

5. **Environment variables** (optional — `.nvmrc` already pins Node 22.23.5):
   - `NODE_VERSION` = `22.23.5` if the build ever picks an older Node.
6. Click **Save and Deploy**. The first build takes ~1 minute.

If the name `azza-garsaa` is taken, Cloudflare will suggest another subdomain. In that case update
`SITE_URL` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt` to match, commit and push
(or set a `SITE_URL` environment variable in Cloudflare).

## 3. Updating the site

```bash
# edit src/data/profile.ts (or replace public/cv/Azza_Garsaa_CV.pdf)
npm run build          # optional local check
git add -A
git commit -m "Update experience"
git push               # → Cloudflare rebuilds and deploys automatically
```

- Pushes to `main` → production.
- Pushes to other branches / pull requests → preview URLs (`<branch>.azza-garsaa.pages.dev`).
- Rollbacks: Cloudflare dashboard → your project → **Deployments** → any previous deployment → *Rollback*.

## 4. Custom domain (later)

1. Buy a domain from any registrar (or Cloudflare Registrar, at-cost).
2. Cloudflare dashboard → your Pages project → **Custom domains → Set up a custom domain**.
3. Follow the DNS instructions (automatic if the domain uses Cloudflare DNS).
4. Update the URL in the project and push:
   - `SITE_URL` in `astro.config.mjs`
   - `Sitemap:` in `public/robots.txt`

The `*.pages.dev` address keeps working alongside the custom domain.

## 5. After the first deploy — checklist

- [ ] Open the site, toggle dark/light mode, try the mobile menu.
- [ ] Click **Download CV** and confirm the PDF opens.
- [ ] Check the LinkedIn preview with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
- [ ] Submit `https://<your-domain>/sitemap-index.xml` in [Google Search Console](https://search.google.com/search-console) (free).
- [ ] Add the site URL to your LinkedIn profile (*Contact info → Website*) and CV.

## Notes

- `wrangler.toml` configures a Cloudflare Worker with static assets (`dist/`). It is what `npx wrangler deploy` reads when the project was created through the Workers "Connect to Git" flow.
- `public/_headers` sets security headers and long-term caching for hashed assets.
- `404.html` is served with a 404 status for unknown routes (`not_found_handling = "404-page"`).
