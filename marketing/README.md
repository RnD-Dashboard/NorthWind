# Lasso marketing website

The public website, a Next.js project in this folder. The dashboard app lives at the repository root.

## Branches

- `main`: the live website and dashboard V2. Production deploys from here.
- `marketing-v1-backup`: the website as it stood before V2 became main.
- `dashboard-v1-backup`: dashboard V1.

## Deploys

The Vercel project `lasso-website` builds this folder. A push to `main` that changes files in `marketing/` deploys to production; pushes that change nothing here are skipped.
