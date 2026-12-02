# Spatial Systems Architect Portfolio

An Apple-inspired warm-light interactive portfolio engineered with **React, TypeScript, Vite, Tailwind CSS, Three.js, and GSAP**, structured around **Inversion of Control (IoC)** so content, physics, audio feedback, and contact delivery remain completely decoupled.

## Key Features

- **Screen 1 — Interactive 3D Titanium Lanyard Badge (`Three.js`):** Grab, drag, and swing a beveled 3D credential pass suspended on a dynamic woven strap powered by a pure spring-pendulum physics solver (`LanyardPhysicsSolver`).
- **Screen 2 — Spatial Cybernetic HUD Portrait Scan (`Canvas 2D`):** Hover or tap the centered studio portrait to trigger a real-time cobalt-cyan laser scan beam that morphs the studio portrait into a pixel-aligned Spatial HUD telemetry hologram.
- **Screen 3 — Experience, Foundations & Animated Metrics:** Two-column timeline cards plus scroll-triggered count-up metrics with architectural watermarks.
- **Screen 4 — 4-Tab Portfolio & In-Page Architecture Detail View:** Switch across `Projects`, `Certificates`, `Achievements`, and `Tech Stack` with 3D kinetic card tilt, specular glare, category filters, and deep-dive architecture pages.
- **Screen 5 — Validated Contact Form & Quick Connect:** Honeypot spam protection, sanitized validation, one-click email copy, Web Audio SFX toggle, and subtle confetti confirmation.

## Architecture (Inversion of Control)

```text
src/
├── core/                 # Pure domain types, IoC ports (interfaces), physics & validation services
├── infrastructure/       # Centralized config, Three.js 3D lanyard, Canvas 2D HUD, Web Audio SFX, contact gateway
├── app/                  # Composition root (DI container) & React ServiceProvider
└── presentation/         # Apple warm-light UI sections & reusable 3D TiltCard
```

## Personalizing Your Portfolio

1. **Edit your data in one place:** Open `src/infrastructure/data/portfolio.config.ts` and update your name, roles, bio, 3D badge text, experience, metrics, projects, certificates, tech stack, and social links.
2. **Swap your portraits:** Place your photos inside `public/assets/` (e.g. `portrait-default.webp` and `portrait-hud.webp`) and update `portraitDefaultUrl` and `portraitHudUrl` in `src/infrastructure/data/portfolio.config.ts`.
3. **Connect a real email endpoint (optional):** Set `VITE_CONTACT_ENDPOINT` in a `.env` file (compatible with Formspree, Web3Forms, or your own JSON POST API).

## Scripts

```bash
npm run dev        # Start local development server
npm test           # Run Vitest unit tests
npm run typecheck  # Verify strict TypeScript types
npm run build      # Typecheck and create production bundle
```
