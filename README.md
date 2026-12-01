# @saniti/design

Design system for [Saniti](https://saniti.dev): tokens, fonts, print styles and React components for Tailwind CSS v4, plus [`DESIGN.md`](DESIGN.md), the rules for using them.

## Playground

A live specimen of everything in the package, rendered straight from `src/`:

```sh
npm install
npm run dev        # http://localhost:5180, reloads on any token or component change
```

Edit `src/theme.css` or a component in `src/components/`, watch it change, run `npm run check`, then release. No publish-and-reinstall loop. The same page is published to GitHub Pages from `main`.

## Install in an app

```sh
npm install github:Saniti-dev/saniti-design#v0.3.1
```

```css
/* app CSS entry */
@import "tailwindcss";
@import "@saniti/design/fonts.css";
@import "@saniti/design/theme.css";   /* also registers the components with Tailwind */
@import "@saniti/design/print.css";   /* optional, must come after theme.css */
```

```tsx
import { Button, Badge, FindingsTable } from "@saniti/design/components";
```

Components ship as TypeScript source. Next.js apps add `transpilePackages: ["@saniti/design"]` to `next.config.ts`; Vite apps need nothing extra. Peer dependencies: `react` 19, `lucide-react`, `tailwindcss` 4.

## Develop

```sh
npm run check       # WCAG contrast for every token pair, light/dark/print
npm run typecheck
npm run build       # builds the playground to dist-playground/
```

Release: bump `version`, commit, `git tag vX.Y.Z && git push --tags`, then bump the tag in each app.

Fonts: IBM Plex (SIL Open Font License 1.1) via Fontsource.
