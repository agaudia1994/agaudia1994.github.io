# Arvin Gaudia - developer portfolio

A responsive Next.js + TypeScript portfolio, statically exported for GitHub Pages.
The original appointment and queueing applications remain in their own repositories.

## Run locally

Requires Node.js 22 or newer (Node 24 LTS recommended).

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:3000. Build with `npm.cmd run build`; static output is in `out/`.
No database, API server, or secrets are required for the portfolio.

## Update content

- Public profile, skill groups, and project links: `src/data/profile.ts`
- Education, work history, introduction layout: `src/app/page.tsx`
- Colors and responsive layout: `src/app/globals.css`
- Page title and search/social metadata: `src/app/layout.tsx`

The example project interfaces are CSS illustrations, labeled as previews. MediBook
links to the deployed appointment app. QueueFlow describes the existing generic
queueing project; it has no live link because its public deployment is pending.
Work history and education reflect the provided screenshot. No fabricated clients,
results, skill percentages, email address, or downloadable CV are included.

## Publish free on GitHub Pages

Recommended repository: **agaudia1994.github.io** on account **agaudia1994**.
Use a public repository for GitHub Pages with GitHub Free. Do not initialize the
remote with a README or .gitignore if pushing this existing repository.

1. Push this source to the repository's `main` branch.
2. On GitHub, open **Settings > Pages > Build and deployment > Source > GitHub Actions**.
3. Open **Actions > Deploy portfolio to GitHub Pages > Run workflow** if needed.
4. Wait for the build and deploy jobs to succeed.
5. Visit **https://agaudia1994.github.io/**.

```powershell
git remote add origin https://github.com/agaudia1994/agaudia1994.github.io.git
git push -u origin main
```

The supplied workflow also supports a project repository such as `portfolio` by
reading the Pages base path. Its URL would be https://agaudia1994.github.io/portfolio/.
For a manual build with a project prefix, set NEXT_PUBLIC_BASE_PATH=/portfolio.
This is a build-time setting, not a browser secret.

For future updates: edit source, run `npm.cmd run typecheck` and `npm.cmd run build`,
then commit and push. Actions rebuilds/deploys automatically after Pages is configured.
Never commit node_modules, .next, out, or .env files; .gitignore excludes them.

External project links open in a new tab. Google Fonts is optional: the page uses
system fallback fonts if the font service is unavailable. GitHub is the public
contact destination; edit the content explicitly if you later want to publish email.
