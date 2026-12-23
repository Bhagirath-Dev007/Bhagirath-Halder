# Project instructions

## Framework and workflow

Use Next.js App Router, React, strict TypeScript and Tailwind CSS. Read relevant documentation in node_modules/next/dist/docs before changing framework code. Follow installed-version conventions and deprecation notices. Prefer Server Components and isolate interactive client code. Use npm and keep package-lock.json current. On this Windows workspace use .\npm-local.cmd in place of npm if Node is missing from PATH.

## Art direction

- Create premium, original, art-directed websites with Framer-inspired layouts and interactions, strong visual hierarchy and editorial typography. Use clamp() for responsive fluid type.
- Use consistent spacing, centralized design tokens, professional color palettes, generous whitespace and pixel-perfect alignment. Choose creative asymmetry where appropriate and high-quality relevant imagery.
- Avoid generic AI-generated aesthetics, repetitive template sections, excessive rounded cards and gradients, and unnecessary glassmorphism. Never use emoji as interface icons. Use Lucide React or custom SVG.

## Motion and interaction

- Choreograph cinematic hero entrances, staggered text reveals and smooth image reveals. Consider scroll-triggered animations, subtle parallax, sticky scrolling sections, magnetic buttons, premium hover interactions, animated navigation, smooth page transitions and interactive portfolio galleries where appropriate.
- Use professional easing curves. Be selective and never overload a site with animations. Maintain smooth performance, prefer transform and opacity, and clean up listeners, timelines and animation frames.
- Use Motion for React for component interactions and GSAP with ScrollTrigger for complex timelines. Enable Lenis only when it improves the experience. Preserve native scrolling, anchors, focus and keyboard accessibility. Respect prefers-reduced-motion and keep content readable without animation. Add Three.js and React Three Fiber only when needed.

## Responsive design

Test at 375px, 390px, 768px, 1024px, 1440px and 1920px. Check intermediate widths. Prevent horizontal overflow, overlapping elements, broken layouts and unintended text wrapping.

## Technical SEO

- Use semantic HTML5, a logical heading hierarchy and search engine accessible content. Give every page unique metadata including Open Graph and Twitter metadata. Set canonical URLs when the domain is known.
- Maintain an XML sitemap, robots.txt and appropriate JSON-LD structured data based on verified content. Keep production URLs consistent with SITE_URL.
- Optimize images, fonts and Core Web Vitals. Write meaningful alt text for informative images and empty alt text for decorative images. Target Lighthouse scores above 95 where feasible. Never claim scores without measuring them.

## Engineering

Write production-ready, reusable, maintainable components. Keep a clean folder structure, separate content from presentation and minimize dependencies. Ensure accessible navigation and forms, visible focus, working links and functional buttons. Never fabricate testimonials or business information.

## Required QA after implementing any website

1. Run the development server with npm run dev and check the site.
2. Run npm run lint, npm run typecheck and npm run format:check.
3. Run npm run build for a production build.
4. Test with Playwright when available using npm run test:e2e. Update tests to match the site. Check keyboard interaction and reduced motion.
5. Capture desktop and mobile screenshots.
6. Inspect the visual result at the specified widths.
7. Fix layout and animation issues and rerun affected checks.
8. Report actual test results and disclose any unverified checks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
