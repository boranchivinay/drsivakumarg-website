# Hostinger Deployment, Backup & Rollback Guide — `drsivakumarg.com`

## 1. Pre-Deployment Backup (MANDATORY Before Touching Production)
1. Log into **Hostinger hPanel** → Websites → `drsivakumarg.com` → **Files → Backups**.
2. Generate and download a **Full File Backup** (`/home/u455386365/domains/drsivakumarg.com/public_html`) and **WordPress MySQL Database Backup**.
3. Store both archives in an off-server location (e.g., Google Drive `dr siva kumar/backups/`).

## 2. Continuous Deployment Workflow
`Local Dev → GitHub Repository → Automated Build & QA → Hostinger Staging Subdomain → Doctor Approval → Hostinger Production (drsivakumarg.com)`

## 3. Hostinger Node.js Deployment Steps
Your Hostinger **Premium Web Hosting** plan (`order_id: 67067777`) natively supports Node.js Web Apps (confirmed active on the same order).

1. Push this repository to GitHub (private or organization repository).
2. In Hostinger hPanel → **Websites → Add Website → Node.js Web App** (first test on a staging subdomain such as `staging.drsivakumarg.com`).
3. Connect the GitHub repository and configure:
   - **Node.js Version:** `22.x`
   - **Build Command:** `npm ci && npm run build`
   - **Start Command:** `npm run start`
4. Set environment variables from `.env.example` (`AUTH_SECRET`, `ADMIN_INITIAL_PASSWORD`, `NEXT_PUBLIC_SITE_URL`).
5. Ensure persistent directory `data/` (SQLite database `data/drsivakumarg.db`) and `public/uploads/` are preserved across deploys.
6. Verify **SSL (Let's Encrypt / Hostinger SSL)** is active with HTTPS redirect enabled.

## 4. Rollback Procedure
If any issue occurs after switching `drsivakumarg.com`:
1. In Hostinger hPanel, restore the pre-deployment WordPress file backup into `public_html` and re-import the backed-up MySQL database, **OR**
2. Revert the GitHub branch to the previous verified commit and trigger a redeploy in Hostinger Node.js Web App.
