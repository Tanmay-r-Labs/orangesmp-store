# OrangeSMP Website & Store — Quick Go-Live Guide

## 1. GitHub Pages Setup (`store.orangesmp.fun`)
1. In your GitHub repo (`Settings` → `Pages` → `Build and deployment`), change **Source** from `Deploy from a branch` to **`GitHub Actions`**.
2. Push this entire project folder to `main` using Git (do **not** use the web "Upload files" button, because it skips nested folders like `src/`):
   ```powershell
   cd "$env:USERPROFILE\Desktop\OrangeSMP-Website"
   git init -b main
   git add .
   git commit -m "Deploy full OrangeSMP store"
   git remote add origin https://github.com/Tanmay-r-Labs/orangesmp-store.git
   git push -u origin main --force
   ```
3. Wait ~1 minute for the **Deploy OrangeSMP Store to GitHub Pages** workflow (`.github/workflows/deploy.yml`) to turn green. `public/CNAME` and `public/404.html` are automatically built into `dist/`.

## 2. Alternative: 10-Second Drag & Drop (Netlify Drop / Cloudflare Pages)
Upload the pre-built **`dist/`** folder directly to:
- **Netlify Drop**: https://app.netlify.com/drop
- **Cloudflare Pages** (Direct Upload)

`dist/_redirects` and `dist/404.html` are already inside `dist/` so `/store`, `/store/ranks`, `/vote`, and `/rules` work on refresh.

## 3. Customize Prices, Names, IP, Discord & Tebex
- Edit `src/config/serverConfig.ts` to update rank names, prices, crate drops, vote links, and rules.
- To connect **live Tebex Headless checkout**, add `.env`:
  ```env
  VITE_TEBEX_PUBLIC_TOKEN=your_tebex_public_token
  ```
  and set each item's `tebexPackageId` in `src/config/serverConfig.ts`.
- To upload as a **Tebex Creator Twig Template** instead, zip the contents of `tebex-template/`.

## 4. Run Locally
```bash
npm install
npm run dev
```
