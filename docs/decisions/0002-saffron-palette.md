# 0002 — Saffron accent and warm neutrals

- Status: superseded by 0003
- Date: 2026-12-01
- Supersedes the colour part of 0001

## Context

The first palette (cool navy ink, teal accent) was calm but generic: it looked like most security and dev-tool brands. The founders wanted a colour scheme that defines Saniti and reads as Indian.

## Decision

- Accent: saffron (`#C2410C` light, `#FB923C` dark), used as a signal only.
- Neutrals: warm ledger paper (`#FAF8F4`) and near-black ink (`#111111`).
- New inverse tokens for warm-black bands (`#1A1410`) on the landing site.
- Semantic colours moved to stay distinct from saffron: danger is crimson (`#B4123A`), warning is ochre (`#7F6200`). Info, success and violet are unchanged.

## Why

- Saffron is distinctive in the category and carries an Indian identity without flags or clichés.
- An orange accent next to a red danger and an amber warning would make primary buttons look like errors. Hue spacing of about 30° (crimson 345°, saffron 17°, ochre 46°), plus label + icon on every action, keeps them apart.
- All pairs pass WCAG AA in light, dark and print (`npm run check`).

## Consequences

- Apps must not use saffron for large fills or body text (DESIGN.md §4).
- Released as v0.2.0; apps bump their dependency tag.
