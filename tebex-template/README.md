# OrangeSMP Tebex Store Integration

You can deploy this store in **two ways**:

## Option A — Tebex Headless API (Recommended for this React App)
1. In Tebex Control Panel → **Webstore → Headless API**, copy your **Public Token**.
2. Create a `.env` file in `orangesmp-web/` with:
   ```env
   VITE_TEBEX_PUBLIC_TOKEN=your-public-token-here
   ```
3. Map each package's `tebexPackageId` in `src/config/serverConfig.ts` to your Tebex package IDs.
4. Orders clicked through **Checkout** will automatically create a Tebex basket via `src/services/tebexService.ts` and redirect to Tebex's secure checkout page.

## Option B — Tebex Creator Twig Template (`tebex-template/`)
1. Place `logo.webp` at `assets/img/logo.webp`, `style.css` at `assets/css/style.css`, and `script.js` at `assets/js/script.js` inside your Tebex template zip.
2. Upload the zip under **Tebex → Appearance → Custom Templates**.
3. Discord (`https://discord.gg/QUWdsxqKVj`) and `play.orangesmp.fun` player counts update automatically from `script.js`.
