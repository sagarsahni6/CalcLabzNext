# CalcLabzNext — calclabz.com

Next.js (App Router, TypeScript) app serving **https://calclabz.com**:
319 calculators, 126 guides, 11 categories (counts recomputed from
`src/data/calculator-db.ts` / `src/data/blog-db.ts`; see
`src/lib/seo/constants.ts` — update counts there when content changes).

## Run / test / build
```bash
npm ci
npm run dev          # local dev
npx tsc --noEmit     # typecheck
npm run lint         # ESLint
npm run test:unit    # Vitest unit + known-answer formula tests
npm run build        # production build (static generation)
npm start            # serve production build
```
Playwright smoke tests live in `tests/` (`npm test` also runs them; needs
`npx playwright install` and a running server — see `playwright.config.js`).

## Deploy
Vercel project connected to this repo; `master` is the production branch
(calclabz.com). Merge to `master` only with green CI/build. Rollback =
revert the merge commit or use Vercel instant rollback.

## Environment variables (Vercel → Settings → Environment Variables)
| Variable | Purpose |
|---|---|
| `WEB3FORMS_ACCESS_KEY` | Contact-form delivery (server-only) |
| `NEXT_PUBLIC_ADSENSE_SLOT` | Manual AdSense unit slot ID from the AdSense dashboard. **Empty = no manual ad units render.** Never invent a slot ID. |
| `NEXT_PUBLIC_ADSENSE_ID` | AdSense publisher ID (defaults to the site's `ca-pub-…`) |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (defaults to the site's ID) |

GA/AdSense load only after cookie-consent accept; Consent Mode v2 signals
default to denied and update on the user's choice (`ConsentBanner.tsx`).

## Notes
- Legacy calculator slugs 301-redirect to canonical slugs (`next.config.ts`).
- `/store/` is the Hero Connect PDI Automator landing page + downloads
  (`public/store/`) — unrelated to calculators; its fate is an owner decision.
- Formula correctness: known-answer tests in
  `__tests__/calculations/ported-fixes.test.ts` (BMI Asian cutoffs, TDEE
  Mifflin-St Jeor, income-tax FY2025-26 87A + marginal relief, GST
  intra/inter-state, 0% edges). Add a test with every formula change.
