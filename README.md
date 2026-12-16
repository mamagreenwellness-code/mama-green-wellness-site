# Mama Green Wellness · Expo Edition (source)

- `index.html` – built site (open with its `img/` folder beside it).
- `dist/mama-green-expo-offline.html` – one file, works with no internet (images built in; uses system fonts).
- `src/` – source parts. Edit these, then run `python3 build.py --offline` to rebuild both files.
  - `data.js` – the one product/provider/campaign data structure (from the MGW WEB Drive sheets).
  - `body.html`, `base.css`, `new.css` – layout and styles. `app.js` + `ask.js`, `pres.js`, `assess.js`, `dims.js`, `icons.js` – behaviour.
- Routes: `#/` home, `#/shop`, `#/box`, `#/myhome`, `#/assessment`, `#/grow`, `#/partner`, `#/providers`, `#/provider/mama-green-kitchen`, `#/story`, `#/guided`, `#/voice`, `#/full`, `#/present` (Expo presentation).
- Ask Mama runs live only inside Claude's artifact viewer; anywhere else it falls back to an offline guided demo, labeled as such.
- Forms in this preview do not send. Real lead capture is the live Wix /assessment and /partner pages.

## Live site (Vercel)
- Static `index.html` + `img/`, plus serverless functions in `api/`: `api/submit.mjs` (all forms -> Supabase `submissions`) and `api/ask.mjs` (Ask Mama -> Claude Sonnet 5.5 via Vercel AI Gateway, logs to `ask_logs`).
- Supabase tables: `supabase/schema.sql`. Env vars: `.env.example`.
- After editing `src/`, run `python3 build.py` (rebuilds index.html and api/_prompt.mjs), commit, push. Vercel deploys on push.
