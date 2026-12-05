# Graphikardia — "Brands with a pulse"

Studio site. Next.js 16 · React Three Fiber · GSAP ScrollTrigger · Lenis.

    npm install && npm run dev      # http://localhost:3000

Story: ECG preloader → beating 3D heart hero → manifesto ("flatline") → Vital signs (7 services as live monitors,
pinned horizontal) → Case files (pinned flip-through; Live vs Concept labelled) → Motion ward (reel columns) →
Protocol (check-up → diagnosis → treatment → recovery dial) → Founder → Contact + cursor-driven ECG footer.

Content lives in `src/data/content.ts`. Reel previews in `public/reels` are 6-second silent cuts of the
original Instagram videos from the Gk repo. Legal pages (privacy, terms, cookies, refund) from the old
`portfolio` repo are not ported yet.

## Admin (added 2026-12)

- `/admin`: one login for both sites (password + authenticator code, 5 tries per 15 min, 12-hour httpOnly SameSite=Strict session).
- Inbox (both contact forms, CSV export), Videos (upload/reorder/hide/delete per site), Text & info (every text field incl. SEO), Résumé (PDF for the GK site), Security.
- Data lives in `DATA_DIR` (`sites.db` + `uploads/`), shared with the GK site. Back it up.
- First run: `npm run admin:setup`. Deploy guide: `../DEPLOY.md`. Instagram playbook: `../INSTAGRAM.md`.
