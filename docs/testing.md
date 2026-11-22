# Verification

The production build was verified with Node.js 24.11.1, Next.js 16.4.6, and Playwright Chromium on Windows.

| Check | Result |
|---|---|
| `npm run lint` | Passed with zero warnings |
| `npm run typecheck` | Passed |
| `npm test` | 5 passed |
| `npm run build` | Passed with the webpack compiler |
| `npm run test:e2e` | 6 passed in 58.8 seconds |
| `npm audit --omit=dev` | 0 known vulnerabilities reported |
| Résumé download | The downloadable PDF’s SHA-256 matched the original owner-supplied file. |

## Browser coverage

- Chromium verifies that the original illustration has two controls, checks the lamp overlay in both states, and tests the greeting and lamp on a touch-enabled viewport. The desktop test asks Byte three questions in sequence, using the suggested follow-ups after each reply. The mobile test opens Byte from the corner pet and verifies that focus returns to it on close.
- The suite exercised Byte’s panel, keyboard focus restoration, lamp state, studio navigation, the skill explorer, project filters, the experience timeline, case routes, and résumé access.
- The test checked for horizontal overflow at 320, 375, 390, 768, 1024, 1440, and 1920 CSS pixels. It opened and dismissed the mobile navigation with Escape. The axe scan of the mobile homepage returned zero violations for the selected WCAG 2.0 and 2.1 A/AA rules.
- Contact tests cover the documented JSON payload, validation, the checked honeypot, duplicate submits, denied and rate-limited requests, unsuccessful JSON, and network errors. Playwright uses a dummy public key and intercepts browser requests to Web3Forms. It verifies that only confirmed acceptance triggers the studio celebration.
- Captures include the desktop hero, mobile hero, desktop and mobile studio, about, projects, all five case studies, and contact. They are under [screenshots](screenshots).

## Local performance sample

| Scenario | LCP | CLS |
|---|---:|---:|
| Desktop, 1440 × 1000, illustrated studio | 268 ms | 0.00044 |
| Mobile, 390 × 850, reduced motion | 120 ms | 0.26249 |

These are single local Chromium navigation samples from PerformanceObserver without network throttling. Physical-device performance, field Core Web Vitals, Lighthouse scores, and a full WCAG audit remain unmeasured.

## Remaining checks

- Add your public Web3Forms form key and verify actual inbox delivery on the deployed site. The test suite mocks the provider.
- The studio uses the approved illustration with a greeting and lamp toggle. Performance on physical devices remains unmeasured. Byte’s local answers were tested. The optional live OpenAI connection requires credentials and remains unverified.
- Authentic project screenshots, certificate files and verification URLs can be added using the optional content fields. Current case studies use conceptual diagrams.
- See [content sources](sources.md) for résumé provenance and external-link verification limits.
