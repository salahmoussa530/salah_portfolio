# Implementation Summary

## Design

- Premium black and charcoal visual system with selective `#00E676` accents.
- Large editorial typography, curved section transitions, restrained glow, grid texture, and precise borders.
- Spot is the primary case study and uses every supplied promotional image in varied layouts.
- POS and Electronic Shop use abstract technical visuals rather than invented screenshots.
- Responsive sticky navigation, accessible mobile menu, visible focus states, reduced-motion support, and semantic sections.

## Content architecture

All editable portfolio content is centralized in:

```text
src/data/portfolio.ts
```

GitHub and LinkedIn buttons are intentionally omitted until valid URLs are supplied.

## Local commands

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Validation commands:

```bash
npm run lint
npm run typecheck
npm run build
```

Production start:

```bash
npm run build
npm run start
```

## Environment

Create `.env.local` from `.env.example` and set the final public domain:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Vercel deployment

1. Push this project to a Git repository.
2. Import the repository into Vercel.
3. Keep the detected framework as Next.js.
4. Add `NEXT_PUBLIC_SITE_URL` with the final production URL.
5. Use `npm run build` as the build command.
6. Deploy, then update the environment variable if Vercel assigned a different final domain and redeploy.

## Netlify deployment

1. Push this project to a Git repository.
2. Create a new Netlify site from the repository.
3. Select Next.js when detected.
4. Use `npm run build` as the build command.
5. Add `NEXT_PUBLIC_SITE_URL` in Site configuration → Environment variables.
6. Deploy and confirm the generated Next.js functions and image handling are enabled by Netlify's Next.js integration.

## Information still needed

- Final portfolio domain.
- GitHub profile URL, when ready.
- LinkedIn profile URL, when ready.
- Any legitimate live links for the POS or Electronic Shop projects.
- A PDF résumé only if a PDF download is preferred in addition to the supplied DOCX.
