# Marc Perez, Bangkok and Phuket

Landing page for Marc Perez (Las Vegas real-estate professional) presenting new-build condominiums in Bangkok and Phuket to US investors. Client mission run by apphero.

| | |
|---|---|
| Preview (private, noindex) | https://marc-perez-thailand.apphero.tech |
| Leads | prmpt, organization "Marc Perez Thailand", web form "Marc Perez Thailand site" (only the preview address may post) |
| Deploy | `wrangler deploy` from this folder (Cloudflare Workers static assets, `public/`) |

## What is where
- `public/` — the site: `index.html`, `styles.css`, `form.js` (posts to prmpt), `img/` (Unsplash License photos), `fonts/` (SIL OFL).
- `docs/` — internal working files, kept on this Mac only (git-ignored: the repo is public).

## Gate
Nothing goes public before the SC Asset due diligence verdict, Marc's broker's OK and the legal review. Before going public: custom domain, add it to the prmpt form's origins, remove `noindex` and the robots.txt block.
