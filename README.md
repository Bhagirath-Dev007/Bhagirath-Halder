# Bhagirath Halder

**Frontend Developer & WordPress Specialist** · [View the live portfolio](https://bhagirathhalder.co.uk/)

A selection of WordPress and Wix Studio projects I worked on at Nightowl Tech Solutions. The portfolio pairs each project with a short brief, a preview and a link to the live site. It also covers my experience, services and ways to get in touch.

[![Bhagirath Halder portfolio preview](public/portfolio-preview.jpg)](https://bhagirathhalder.co.uk/)

## How it works

The site uses the Next.js App Router, React, strict TypeScript and Tailwind CSS. Server Components render the page content. Client components handle navigation, project interactions and motion. The interface supports keyboard navigation and respects reduced motion preferences.

## Local development

Use Node.js 26.15.1 as specified in `.nvmrc` and npm.

```sh
git clone https://github.com/Bhagirath-Dev007/Bhagirath-Halder.git
cd Bhagirath-Halder
npm ci
npm run dev
```

Open [localhost on port 3000](http://127.0.0.1:3000). No environment variables are required for local development.

## Updating the portfolio

| Location                                   | Contents                                                        |
| ------------------------------------------ | --------------------------------------------------------------- |
| [src/content/site.ts](src/content/site.ts) | Project entries, skills, experience, services and contact links |
| [src/app/page.tsx](src/app/page.tsx)       | Section layout, introductory copy and footer                    |
| [src/components](src/components)           | Navigation, hero scene, gallery and interactive behavior        |
| [src/app/globals.css](src/app/globals.css) | Design tokens, typography and responsive styles                 |
| [public](public)                           | Project previews, portraits, social preview and résumé          |

## Verification

Install Playwright’s Chromium headless shell once. Build the production site before running the browser tests.

```sh
npx playwright install chromium --only-shell
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run test:e2e
```

Playwright starts the production server on port 3131. The tests cover responsive layouts, keyboard navigation, reduced motion, project links and metadata. Screenshots are saved in `test-results/`.

## Deployment

Run `npm run build` followed by `npm start` on a Node.js host. The production origin defaults to [bhagirathhalder.co.uk](https://bhagirathhalder.co.uk/). For a different domain, set `SITE_URL` before building so canonical links, social metadata, the sitemap and robots.txt use the same origin.
