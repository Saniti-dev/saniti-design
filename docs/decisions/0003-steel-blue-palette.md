# 0003 — Steel blue accent and near-neutral greys

- Status: accepted
- Date: 2026-12-01
- Supersedes 0002

## Context

Saffron (0002) was distinctive but did not read as a security company. The founders want buyers to see Saniti as a trusted, bank-grade security vendor at first glance.

## Decision

- Accent: steel blue (`#2B5590` light, `#7FA7DC` dark), still used as a signal only.
- Neutrals: near-neutral greys (`#F8F9FA` paper) and graphite ink (`#111827`).
- Inverse bands: graphite (`#121820`) with `#8FB3E8` highlights.
- A brighter signal blue (`#1D4ED8`) with blue-tinted greys was tried first and rejected as "too blue"; the muted accent and neutral greys keep the security feel without the page looking blue.
- Info moves from blue to cyan (`#0E7490` light, `#22D3EE` dark) so a notice never looks like the accent. Danger (crimson), warning (ochre), success and violet are unchanged.

## Why

- Blue is the colour buyers already associate with security, banks and trust, which lowers the bar for a non-technical buyer.
- It is the common choice in the category, so precision (sparing use, hairlines, no gradients) carries the distinctiveness instead of the hue.
- All pairs pass WCAG AA in light, dark and print (`npm run check`).

## Consequences

- Apps must not use blue for large fills or body text (DESIGN.md §4).
- Logo palette: steel blue `#2B5590`, ink `#111827`, paper `#F8F9FA`; on dark, `#8FB3E8` on `#121820`.
- Released as v0.4.0; apps bump their dependency tag.
