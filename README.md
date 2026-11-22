# The Developer’s Studio

Arunadevi M’s portfolio pairs a light editorial site with an interactive miniature workspace. Visitors can browse experience, search the toolbox by category and technology, read five project case studies, explore the publication and leadership activities, view the public résumé, or send an enquiry.

## Run locally

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The site and mail link work without credentials. For contact delivery, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. The browser submits directly to Web3Forms, which sends enquiries to the inbox associated with the key. Rebuild after changing the key for a deployment. See [deployment](docs/deployment.md).

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright builds an isolated production test bundle under `.next/e2e`, serves it on port 3200, and intercepts submissions made with a dummy Web3Forms key. It uses Chromium and writes screenshots to `docs/screenshots`. The unit suite mocks Web3Forms responses.

## Project structure

| Path | Contents |
|---|---|
| `src/app` | App Router pages, metadata, robots, sitemap and the contact API |
| `src/data/portfolio.ts` | Profile, education, projects, experience, skills, publication and activities |
| `src/components/studio` | Illustrated studio, greeting, lamp switch, and Byte chat |
| `src/lib/contact-*` | Shared Zod schema and injectable server-side contact handling |
| `public` | Optimized studio illustration and owner-supplied original résumé |
| `tests` | Contact unit checks and Playwright coverage |

The site uses Next.js, TypeScript, React, Tailwind CSS with custom design tokens, Motion, Lucide, React Hook Form and Zod. The contact form sends validated JSON directly to Web3Forms from the browser. The app runs without a database, and the project has an npm lockfile.

## How the studio works

The studio uses the selected illustration. Activating Arunadevi shows a speech bubble and uses speech synthesis where supported. The lamp starts off and its switch restores the illustration’s original glow.

Byte opens from the companion peeking up from the homepage’s bottom-right corner. Byte answers from the public portfolio and keeps suggested questions available after each reply. It works without credentials. To enable generative answers, configure the optional OpenAI variables in [deployment](docs/deployment.md).

## Maintain the portfolio

- Edit `src/data/portfolio.ts` to update CGPA, roles, project data, publication links and leadership information. Adding a project entry generates its route and sitemap entry.
- Add authentic project screenshots under `public` after checking provenance and privacy. Populate a project’s `screenshots` field with the source path, dimensions and meaningful alt text.
- The résumé download serves the original PDF supplied by Arunadevi. Replace `public/resume/arunadevi-m.pdf` to update it. Files under `public` are available to visitors when deployed.
- Edit the greeting in `studio.tsx`. Adjust colors, typography, and image hotspot positions in `src/app/globals.css`.
- See [asset attribution and replacement](docs/assets.md), [content sources](docs/sources.md), [Vercel and email setup](docs/deployment.md) and [verification](docs/testing.md).
