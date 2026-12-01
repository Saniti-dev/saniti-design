# @saniti/design

Design system for [Saniti](https://saniti.dev): tokens, fonts and print styles for Tailwind CSS v4, plus [`DESIGN.md`](DESIGN.md), the rules for using them.

## Install

```sh
npm install github:Saniti-dev/saniti-design#v0.2.0
```

```css
/* app CSS entry */
@import "tailwindcss";
@import "@saniti/design/fonts.css";
@import "@saniti/design/theme.css";
@import "@saniti/design/print.css"; /* optional, must come after theme.css */
```

Then use token utilities: `bg-paper`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `bg-accent text-accent-ink`, `bg-warning-soft text-warning`, plus `num`, `ident` and `label-mono`.

## Develop

```sh
npm install
npm run check   # WCAG contrast for every token pair, light/dark/print
```

Release: bump `version`, commit, `git tag vX.Y.Z && git push --tags`, then bump the tag in each app.

Fonts: IBM Plex (SIL Open Font License 1.1) via Fontsource.
