# projektprints-rebuild

High-fidelity rebuild of the mirrored `projektprints.com` site into a clean Vite + React + TypeScript project.

## Stack

- Vite
- React
- TypeScript
- React Router
- Local dev API middleware for contact form submission

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

The Vite server is configured with `host: true`.

- Localhost: `http://localhost:5173`
- Local network (phone/tablet): `http://<your-lan-ip>:5173`

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

This repo is prepared for Vercel deployment with:

- SPA route fallback via [`vercel.json`](./vercel.json)
- Production `/api/contact` serverless function via `api/contact.ts`

### One-time setup

```bash
# from project root
npx vercel link
```

### Deploy using API key/token

```bash
export VERCEL_TOKEN="your_vercel_api_token"
npx vercel deploy --prod --token "$VERCEL_TOKEN"
```

### CI / non-interactive deploy (recommended)

```bash
export VERCEL_TOKEN="your_vercel_api_token"
export VERCEL_ORG_ID="your_org_id"
export VERCEL_PROJECT_ID="your_project_id"

npx vercel pull --yes --environment=production --token "$VERCEL_TOKEN"
npm run build
npx vercel deploy --prebuilt --prod --token "$VERCEL_TOKEN"
```

## Rebuilt Routes

- `/`
- `/services`
- `/services-print-design`
- `/services-embroidery`
- `/services-graphics`
- `/projekts`
- `/contact-us`
- `/shipping-returns-policy`

## Source Assets

Assets and copy were rebuilt from a local HTTrack mirror export of `projektprints.com`.
The mirror files were used for extraction and are not required to run this project now.

Images are organized under:

- `src/assets/images/common`
- `src/assets/images/hero`
- `src/assets/images/services`
- `src/assets/images/projekts`
- `src/assets/images/galleries`

## Manually Rebuilt Plugin-like Behaviors

- Original page routing rebuilt with React Router
- Header navigation + services dropdown + mobile flyout menu
- Portfolio/recent-work image galleries rebuilt as React grids
- Gallery lightbox (open/close + prev/next + keyboard support)
- Reviews section rebuilt as a local carousel (autoplay + controls)
- Contact form rebuilt in React with typed validation
- `/api/contact` endpoint available in:
  - local dev via `vite.config.ts` middleware
  - production via `api/contact.ts` serverless function

## Contact Form / Backend Notes

- Frontend posts to `/api/contact`.
- In local dev, it is handled by Vite middleware.
- In production (Vercel), it is handled by `api/contact.ts`.
- Replace the mock success response with your real email/CRM integration when ready.

## Known Gaps / Ambiguities

- Trustindex/Google review embed is mirrored as static review content, not live widget loading.
- reCAPTCHA is represented as a placeholder block (not wired to Google verification).
- The mirrored `services-graphics` body text appears truncated in source and is kept as-is for parity.
- The mirrored `services-graphics` recent-work description duplicates embroidery text in source and is kept as-is for parity.
