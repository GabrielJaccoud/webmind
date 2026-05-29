# WebMind TODO

## Database & Backend
- [x] DB schema: analyses table with all Design Bible fields
- [x] DB schema: share_tokens table for unique shareable URLs
- [x] tRPC router: analyze procedure (AI-powered analysis engine)
- [x] tRPC router: getAnalysis by ID
- [x] tRPC router: listAnalyses for history dashboard
- [x] tRPC router: createShareToken for shareable links
- [x] tRPC router: getAnalysisByToken for public share page
- [x] AI prompt engineering: full Design Bible extraction (Colors, Typography, Motion System, UX Patterns, Emotional Tone)
- [x] Tech stack detection logic
- [x] Framework detection (React, Next.js, GSAP, Three.js, Framer Motion, WebGL)
- [x] Motion & effects deconstruction (parallax, glassmorphism, scroll animations, easing)

## Frontend Pages
- [x] Global dark theme with elegant typography (Inter + Playfair Display)
- [x] Landing page: hero section with URL input, feature highlights
- [x] Analysis loading page with cinematic progress indicator
- [x] Analysis result page: Design Bible with all 5 sections
- [x] AI Mode tab: auto-generated prompts and code snippets
- [x] Dev Human Mode tab: step-by-step VS Code tutorial with commented code
- [x] History dashboard: list of past analyses with thumbnails
- [x] Shareable report page (public, no auth required)
- [x] 404 / error states

## UX & Polish
- [x] Smooth page transitions with Framer Motion
- [x] Elegant loading states and skeleton screens
- [x] Color palette visual swatches in Design Bible
- [x] Typography specimen display
- [x] Motion system timeline visualization
- [x] Copy-to-clipboard for code snippets
- [x] Share button with unique URL generation
- [x] Responsive design (mobile-first)

## Tests
- [x] Vitest: analysis router unit test
- [x] Vitest: share token generation test

## v2 — Luxury Premium Redesign + Agents + GitHub
- [ ] Upload official WebMind logo (gold + steel-blue) to webdev static assets
- [ ] Apply luxury-premium color palette (gold #C9A35B, steel-blue #2C3E50, ivory background)
- [ ] Replace landing hero, navbar, and favicon with the official logo
- [ ] Refine typography pairing (Cormorant Garamond / Playfair Display + Inter)
- [ ] Add subtle metallic gradient accents and glass surfaces
- [ ] Implement multi-agent architecture in `server/agents/`
  - [ ] Visual Auditor agent (palette, mood, emotional tone)
  - [ ] Tech Detective agent (frameworks, libraries, infra)
  - [ ] Motion Analyst agent (effects, easing, timeline)
  - [ ] Pattern Recognizer agent (UX patterns, layout, navigation)
  - [ ] Bible Composer agent (merges all into Design Bible JSON)
  - [ ] Mode Generator agent (AI Mode + Dev Human Mode outputs)
- [ ] Add agent live-status UI on analysis loading screen (each agent reports progress)
- [ ] Update tests for multi-agent flow
- [ ] Create GitHub repo `webmind` and push complete codebase
- [ ] Add comprehensive README.md with architecture diagram
- [ ] Add LICENSE (MIT) and CONTRIBUTING.md
