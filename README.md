# Moataz Abdelaziz — Cinematographer Portfolio

- **Live Website:** https://moataz-abdelaziz-portfolio.azizcinema.workers.dev
- **Repository:** https://github.com/DaemonSK/moataz-abdelaziz-portfolio

---

## Quick Edits in Your Browser (No Software Setup Needed)

Once your GitHub collaborator invite is accepted and Cloudflare Git integration is connected, any change saved to the `main` branch automatically updates the live site within ~30–60 seconds.

1. Open [src/data/portfolio.ts](src/data/portfolio.ts) in GitHub.
2. Click the **Edit (pencil)** icon in the top-right corner.
3. Update text, production credits, roles, years, IMDb links, or trailer links directly in that file.
   - `PROFILE` — name, bio paragraphs, Dubai base, phone, email, Instagram, camera systems, AI workflows, education.
   - `DP_2026_SLATE` & `DP_FEATURED_PROJECTS` — Director of Photography showcase (`02 — Selected DP Work`).
   - `NETFLIX_CREDITS` & `CAMERA_DEPT_CREDITS` — 1st AC / Focus Puller & Camera Operator showcase (`03 — Camera Department`).
   - `COMMERCIAL_CAMPAIGNS` — UAE commercial & documentary work (`04 — Commercials`).
4. Click **Commit changes...** → commit directly to `main`.

> **Tip:** Avoid breaking quotes (`'...'`), commas, or brackets `{ }` when editing `src/data/portfolio.ts`, or commit to a new branch and open a Pull Request to get a preview check before merging.

---

## Updating Photos, Stills, or Credit Screenshots

All images served on the website live under `public/media/`:

- **Portrait:** `public/media/portrait/moataz-abdelaziz.webp`
- **Director of Photography Stills:** `public/media/dp/`
- **Camera Operator Stills:** `public/media/camera/`
- **Broadcast End-Credit Screenshots:** `public/media/credits/`
- **Film & TV Posters:** `public/media/posters/`

To replace an image with the exact same filename (or add a new image and reference it in `src/data/portfolio.ts`), open the target folder on GitHub and click **Add file → Upload files**.

---

## Local Preview & Manual Deploy (Optional)

If you want to preview edits on your own computer before pushing:

```bash
npm install
npm run dev
```

*(On Windows PowerShell 5.1, use `npm.cmd install` and `npm.cmd run dev`.)*

To verify a production build cleanly:

```bash
npm run build
```

---

## Restore Points (Safety Backups)

Two tagged restore points exist in Git history so you can always inspect or restore earlier versions:

- `safe-first-version` — showcase-only version with minimal scroll fades (`c767d54`)
- `v2-cinema-motion` — spotlight cards, curtain reveals, parallax, and count-up upgrade (`1a27a36`)
