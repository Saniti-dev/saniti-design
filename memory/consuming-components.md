---
name: consuming-components
description: Apps need two things to use @saniti/design components - Tailwind @source and (Next.js) transpilePackages
type: gotcha
updated: 2026-12-01
---
Components ship as TypeScript source and are styled with Tailwind classes.

- Tailwind v4 doesn't scan `node_modules`, so `src/theme.css` contains `@source "./components";`. Apps that import `theme.css` get the component classes automatically; don't remove that line.
- Next.js apps must set `transpilePackages: ["@saniti/design"]` in `next.config.ts`. Vite apps need nothing.
- Components must not use hooks unless necessary: they're rendered as React Server Components in the landing site.

**How to apply:** if component styles are missing in an app, check the `@source` line and that the app imports `@saniti/design/theme.css`.
