# PhantomYar | فانتوم‌یار

**«همراه هوشمند تو در تمام مراحل آموزش فانتوم دندانپزشکی»**

PhantomYar is a fully client-side, offline-capable, RTL Persian educational web application designed for dental students preparing for and practicing in preclinical phantom laboratories.

---

## Architecture Overview (Phase 1 Foundation)

- **100% Static Frontend**: Built with React, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons, and `vite-plugin-pwa`.
- **Zero External Runtime Dependencies**: No external databases, authentication servers, runtime AI APIs, external font CDNs, or remote image dependencies.
- **Data-Separated Structure**:
  - `src/types/` — Strongly typed interfaces (`Category`, `PracticalTask`, `EducationalStep`, `Deliverable`, `Reference`, `EducationalImage`, `UserLocalState`).
  - `src/data/` — Local structured data registries (`categories/`, `tasks/`, `references/`, `images/`), strictly separated from UI components.
  - `src/services/` — Versioned `localStorage` persistence (`storageService.ts`) with JSON backup/restore validation, and internal Persian/English search engine (`searchService.ts`).
  - `src/utils/persian.ts` — Persian/Arabic/English text normalization (`ي/ی`, `ك/ک`, ZWNJ / نیم‌فاصله, numerals, diacritics).
  - `src/components/` — Reusable layout, navigation, category, search, and UI primitives.
  - `src/pages/` — All core application routes (`/`, `/modules`, `/modules/:categorySlug`, `/tasks/:taskSlug`, `/search`, `/saved`, `/progress`, `/settings`, `/about`, and 404).
  - `public/` — Local PWA icons (`icon.svg`, `pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, `apple-touch-icon.png`) and asset directories for Phase 2 content.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Tests

```bash
npm run build
npm run lint
npm test
```

## Deploying to Vercel

This repository includes `vercel.json` configured with SPA fallback rewrites so direct navigation and browser refresh work properly on nested routes (`/modules/...`, `/tasks/...`).

1. Push the project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the repository in **Vercel**.
3. Keep the default Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. No environment variables or backend services are required.
