# AGENTS.md — saniti-design

Instructions for any coding agent working in this repo. `CLAUDE.md` imports this file.

## What this repo is

`@saniti/design`: Saniti's shared design system, consumed by `saniti-landing` (Next.js) and `saniti-dashboard` (Vite + React). It contains:

- `DESIGN.md`: the rules (read it before any change)
- `src/theme.css`: colour, type, radius and motion tokens for Tailwind CSS v4, light + dark
- `src/fonts.css`: self-hosted IBM Plex via Fontsource
- `src/print.css`: A4 / PDF report styles
- `scripts/check-contrast.mjs`: WCAG contrast check for all token pairs

## This repo is PUBLIC

Only put things here that are fine on the open internet.

- Never commit: pricing, roadmap, customer or prospect names, competitor notes, internal decisions about the business, credentials, internal URLs, screenshots containing real data.
- `memory/` is public too. Only design-system learnings go there.
- Product context lives in the private app repos (`docs/product-brief.md` there), not here.

## Rules

- Tokens change only in `src/theme.css` (and `src/print.css` for print colours). The dark tokens exist twice (media query + `[data-theme="dark"]`); keep them identical. The checker fails if they drift.
- After changing any colour: `npm run check` must pass.
- Every change to tokens or rules updates `DESIGN.md` in the same commit.
- No new runtime dependencies without a decision record. Fonts come only from Fontsource packages (no CDN).
- Releases: bump `version` in `package.json`, tag `vX.Y.Z`, push the tag. Apps pin the tag.

## Commands

```
npm install
npm run check     # contrast + dark-token sync
```

## Memory

`memory/MEMORY.md` is the index of durable learnings (one fact per file, frontmatter `name`, `description`, `type`, `updated`). Read it at the start of a task; update or add entries for non-obvious, durable lessons. Keep it public-safe.

Decisions with alternatives go in `docs/decisions/NNNN-title.md`.
