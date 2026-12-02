# 0001 — Design direction, typeface and distribution

- Status: accepted
- Date: 2026-12-01

## Context

Saniti needs one visual language across a marketing site, a data-dense dashboard and a printed report. Requirements: dark mode, dense tables, PDF output, and Indian-language text (notices can be in any Eighth Schedule language). No existing brand assets.

## Decision

1. **Direction: "precise instrument".** Neutral warm paper, near-black ink, one accent (teal at first, saffron in 0002, steel blue since 0003), hairline structure, mono for machine data. Chosen over an editorial serif style and a dark dev-tool style.
2. **Typeface: IBM Plex** (Sans variable, Sans Devanagari, Mono), self-hosted via Fontsource.
3. **Distribution:** this repo is public and installed by apps as a git dependency pinned to a tag (`github:Saniti-dev/saniti-design#vX.Y.Z`); lockfiles pin the exact commit.

## Why

- Plex is the only common open superfamily with a matching Devanagari cut, a Mono, tabular figures and ₹ in one design. Inter and Geist have no Devanagari; mixing Noto Devanagari with them looks like two products.
- Self-hosting avoids third-party requests, which matters for a privacy product.
- Public git dependency: tokens and fonts aren't secret, and it needs no registry tokens in CI, Railway or Cloudflare (free). Private GitHub Packages was the fallback.

## Consequences

- Other Indic scripts use Noto Sans per page (documented in DESIGN.md §12).
- Nothing internal may be committed here (see AGENTS.md).
- Updating the system = tag a release, bump the tag in each app.
