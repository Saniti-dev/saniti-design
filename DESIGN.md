# Saniti Design System

The single source of truth for how Saniti looks, reads and behaves, on the marketing site (saniti.dev), the dashboard (app.saniti.dev) and the Exposure Report PDF.

Tokens live in `src/theme.css`, fonts in `src/fonts.css`, print rules in `src/print.css`. This document explains how to use them. If code and this document disagree, fix one of them in the same PR.

---

## 1. Direction: a precise instrument

Saniti touches the most sensitive data a company has. The interface should feel like a well-made measuring instrument: calm, exact, legible, and honest about what it knows.

**Five principles**

1. **Exact over impressive.** Show real counts, real identifiers, real states. No decorative charts, no vague "risk scores" without the numbers behind them.
2. **Structure with lines, not boxes.** Hairline rules, aligned columns and whitespace carry the layout. Shadows only for things that float (menus, dialogs).
3. **One accent, used sparingly.** Teal marks the primary action and the current location. Everything else is navy ink on paper. Semantic colours appear only when they mean something.
4. **Data is set in mono.** Anything a machine produced (table and column names, paths, hashes, IDs, PII type codes) is monospaced, so readers can tell data from prose at a glance.
5. **Never alarm, always inform.** We describe exposure plainly. Red is for destructive actions and real failures, not for marketing fear.

**What we are not:** neon dark-mode dev-tool, glassmorphism, gradients, illustrations of padlocks and shields, stock photos of servers, "AI sparkle".

---

## 2. Voice

- Plain, specific, calm. Short sentences. Every claim must survive a sceptical CTO checking it.
- **Write for the least technical person who will read it.** Marketing pages are plain language with no technical terms (founders, compliance leads and lawyers buy Saniti). The dashboard can show technical identifiers, but always next to a plain label.
- **British/Indian English spelling:** organisation, anonymise, colour, licence (noun).
- Say what happens, with numbers: "412,000 rows in `public.users` hold phone numbers" not "Your data is at risk!".
- **Never** say Saniti "certifies" or makes anyone "DPDP compliant". We find, fix, and keep evidence. No certification exists.
- Legal facts (dates, penalties) are quoted exactly and never exaggerated. Penalties are "up to ₹250 crore", never "₹250 crore fine".
- Buttons are verbs that say what happens: "Generate plan", "Open pull request", "Approve rules". Not "Submit", "OK", "Continue".
- Errors say what went wrong and what to do next. No blame, no jokes.

---

## 3. Typography

**Family:** IBM Plex, one superfamily that covers Latin, the rupee sign (₹) and Devanagari with a shared design, so English and Hindi text look like one product.

| Role | Font | Use |
|---|---|---|
| Sans | IBM Plex Sans (variable, 100–700) | All UI and prose |
| Devanagari | IBM Plex Sans Devanagari (400/500/600) | Hindi, Marathi, Nepali… (falls back automatically) |
| Mono | IBM Plex Mono (400/500) | Identifiers, counts in tables, code, labels |

Fonts are self-hosted through Fontsource. **No Google Fonts or other third-party font requests**: our own pages must not leak visits.

**Weights:** 400 body, 500 UI labels and table headers, 600 headings. Avoid 700+ (heavy weights read as shouting). Never use italic for emphasis in UI; use weight 500.

**Scale** (Tailwind classes, rem-based):

| Token | Size / line | Dashboard use | Landing use |
|---|---|---|---|
| `text-2xs` | 11 / 16 | `label-mono` column headers, eyebrows | eyebrows |
| `text-xs` | 12 / 16 | metadata, timestamps, badges | footnotes |
| `text-sm` | 14 / 20 | **body, table cells, inputs, buttons** | small print |
| `text-base` | 16 / 24 | lead text, dialogs | **body** |
| `text-lg` | 18 / 28 | section titles | lead paragraph |
| `text-xl`–`2xl` | 20–24 | page titles | sub-headings |
| `text-3xl`–`4xl` | 30–36 | — | section headings |
| `text-5xl`–`6xl` | 48–60 | — | hero only |

- Headings: weight 600, `tracking-tight` from `text-2xl` up, `text-balance`.
- Paragraphs: `text-pretty`, max line length ~70ch (`max-w-prose`).
- **Numbers that sit in columns** use the `num` utility (tabular figures, slashed zero).
- **Identifiers** use the `ident` utility (mono, slightly smaller, wraps anywhere).
- **Section labels and table headers** use `label-mono` (11px mono, uppercase, tracked, muted).

---

## 4. Colour

All colours are tokens. Apps never use raw hex or Tailwind's default palette (`bg-red-500`). Contrast is checked in CI (`npm run check`): every text pair meets WCAG AA (4.5:1) in light, dark and print; control borders and focus meet 3:1.

### Neutrals

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#F6F8F9` | `#0B1824` | page background (cool off-white / deep navy) |
| `surface` | `#FFFFFF` | `#122437` | cards, tables, inputs, sidebar |
| `sunken` | `#EDF2F4` | `#07131E` | table header row, code blocks, wells |
| `line` | `#DCE5E8` | `#263B4C` | hairlines, card borders, row dividers |
| `line-strong` | `#778A92` | `#647D8C` | input/checkbox borders (must be visible) |
| `ink` | `#091F38` | `#F3F7F7` | primary text |
| `ink-2` | `#294158` | `#CDDCE1` | secondary text |
| `muted` | `#536879` | `#A2B5BD` | labels, captions, metadata |
| `faint` | `#82949F` | `#718995` | placeholders, disabled. **Never for readable text.** |

### Brand: navy and teal

| Token | Light | Dark | Use |
|---|---|---|---|
| `accent` | `#006D6A` | `#5DD4CD` | primary button, links, active nav, focus ring |
| `accent-ink` | `#FFFFFF` | `#062727` | text on `accent` |
| `accent-soft` | `#E2F3F1` | `#103B40` | selected row, active nav background |

The logo's navy (`#091F38`) anchors ink and emphasis bands. Its original teal (`#00AAA5`) appears in the mark and on navy bands; `accent` uses a darker teal in light UI so button text and links pass AA. It is a **signal**, not a fill: one primary button per view, links, the current location, and small highlights. Avoid large teal backgrounds or teal body text.

### Inverse bands

| Token | Light | Dark | Use |
|---|---|---|---|
| `inverse` | `#091F38` | `#091F38` | logo navy emphasis sections on the landing site |
| `inverse-ink` | `#F6F8F9` | `#F3F7F7` | text on `inverse` |
| `inverse-muted` | `#A7BAC5` | `#A7BAC5` | secondary text on `inverse` |
| `inverse-accent` | `#00AAA5` | `#00AAA5` | original logo teal on `inverse` (eyebrows, numbers, links) |
| `inverse-line` | `#294158` | `#294158` | hairlines on `inverse` |

At most two inverse bands per page (e.g. the deadline and the final call to action). The dashboard doesn't use them. They print as plain light sections.

### Semantic

Each has a strong colour (text, icons, borders) and a `-soft` background for badges and banners. Text in the strong colour on its soft background passes AA. **Info is blue (`#2C6097` in light mode)**, distinct from the teal brand accent, so a notice never looks like a button. Danger is crimson and warning is ochre.

| Token | Meaning |
|---|---|
| `danger` | destructive actions, failed jobs, invalid configuration |
| `warning` | needs attention: no retention rule, unencrypted, quarantine pending |
| `info` | neutral notices, "restrict" actions |
| `success` | verified: receipt hash chain valid, plan merged, check passed |
| `violet` | "anonymise" actions |

### Remediation actions

The five legacy-data actions (product brief §6.2) always appear as **label + icon + colour**, never colour alone:

| Action | Token | Icon (Lucide) |
|---|---|---|
| Delete | `action-delete` (danger) | `trash-2` |
| Quarantine | `action-quarantine` (warning) | `archive` |
| Restrict | `action-restrict` (info) | `lock` |
| Anonymise | `action-anonymise` (violet) | `eye-off` |
| Keep | `action-keep` (muted) | `check` |

---

## 5. Layout and spacing

- **Base unit 4px** (Tailwind spacing). Common steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Dashboard:** sidebar 240px + fluid content, content padding 24–40px, max content width 1280px. Tables may use full width.
- **Landing:** 12-column grid, max width 1120px (`max-w-5xl`/`6xl`), section padding 96–128px vertical on desktop, 64px on mobile. Prose blocks max 70ch.
- **Alignment:** left-aligned everything, including headings on the landing page. Centred text only for very short hero statements and empty states.
- Everything works at **375px** wide. Tables scroll horizontally inside their own container; the page body never does.

---

## 6. Shape, borders, elevation

| Token | Value | Use |
|---|---|---|
| `rounded-xs` | 2px | inline code, small tags |
| `rounded-sm` | 3px | checkboxes |
| `rounded` | 4px | buttons, inputs, badges |
| `rounded-md` | 6px | cards, table containers |
| `rounded-lg` | 8px | dialogs, popovers |

- No pill shapes except small status dots. No radius above 8px.
- **Borders:** 1px `line` for structure. 1px `line-strong` for inputs. Never 2px borders except the focus ring.
- **Shadows:** only `shadow-overlay` on menus, popovers, dialogs, toasts. Cards and tables are flat with a hairline border.
- Overlays dim the page with `bg-overlay`.

---

## 7. Components

Shared components live in this package (`@saniti/design/components`): `Button`, `Badge`, `PiiBadge`, `StatusDot`, `ActionLabel`, `Field` + `TextInput`/`Select`/`Textarea`/`Checkbox`, `Card`, `Banner`, `EmptyState`, `FindingsTable`. See them all in the playground (`npm run dev`). Complex interactive pieces (menus, dialogs, comboboxes) come from shadcn/ui (Radix) in the dashboard, restyled with these tokens, and move here once a second app needs them.

- **Buttons:** heights 32px (dashboard default) / 40px (landing, dialogs). Variants: `primary` (accent fill), `secondary` (surface + `line-strong` border), `ghost` (text only), `danger` (danger fill; only for irreversible actions and always behind a confirmation that names the thing being destroyed).
- **Inputs:** 32px, `surface` fill, `line-strong` border, `rounded`. Label above (`text-sm` 500), help text below (`text-xs` muted), error text in `danger` with an icon.
- **Badges:** `text-xs` 500, `rounded`, soft background + strong text (e.g. `bg-warning-soft text-warning`). PII types render as mono badges in neutral colours (`IN_MOBILE`, `PAN`), not semantic colours.
- **Cards:** `surface`, 1px `line`, `rounded-md`, 16–24px padding. Title in `label-mono` or `text-sm` 600.
- **Empty states:** one sentence on what will appear here, one primary action. No illustrations.
- **Banners:** full-width, soft semantic background, icon + one sentence + optional action.
- **Confirmation for destructive actions:** type-to-confirm with the dataset or plan name.
- **Environment badge:** every non-production deployment shows a `warning` badge with the environment name next to the logo.

---

## 8. Data display (dense tables)

The dashboard is mostly tables of findings, plans and receipts.

- **Row height:** 36px default, 32px compact (toggle). Cell padding 8–12px horizontal.
- **Header row:** `sunken` background, `label-mono`, sticky on scroll.
- **Dividers:** 1px `line` between rows; no zebra striping; hover row `sunken`; selected row `accent-soft`.
- **Identifiers** (`public.users.phone`, `s3://exports/leads_2022.csv`): `ident`, left-aligned, truncate in the middle with full value in a tooltip and a copy button.
- **Numbers:** `num`, right-aligned. Abbreviate in tables (`412k`, `1.2M`) with the exact figure in the tooltip using Indian grouping (`4,12,000`; `Intl.NumberFormat('en-IN')`).
- **Money:** ₹ with Indian units in prose ("up to ₹250 crore"); exact `en-IN` grouping in tables.
- **Percentages:** one decimal (`94.1%`); confidence as a value, not a colour.
- **Dates:** prose `13 May 2027`; tables `2027-05-13 14:02 IST` (ISO date, 24h, explicit timezone). Relative time ("3h ago") only with the absolute value in a tooltip.
- **Hashes:** first 8 characters in `ident` (`a3f91c0e…`) with copy.
- **Personal data values never appear.** No "sample value" columns, no previews. If a value would show, the design is wrong.

---

## 9. Iconography

- **Lucide**, stroke 1.5, sizes 16px (inline, tables, buttons) and 20px (nav, empty states).
- Icons accompany labels; icon-only buttons need `aria-label` and a tooltip.
- No filled icons, emoji, or multicolour icons.

---

## 10. Motion

- Functional only: 120ms (`duration-fast`) for hover/press, 160ms (`duration-base`) for menus and dialogs, `ease-out`.
- No page transitions, parallax, scroll-jacking or looping animation. Progress for long jobs is a determinate bar with counts.
- `prefers-reduced-motion` is honoured globally (theme.css).

---

## 11. Dark mode

- Both themes ship from day one. Default follows the OS (`prefers-color-scheme`); `data-theme="light|dark"` on `<html>` overrides.
- Components use tokens only, so they need no `dark:` variants. Use `dark:` (bound to `data-theme="dark"`) only for genuine exceptions, such as swapping an image.
- Dark is not inverted light: surfaces get *lighter* as they rise (`sunken` < `paper` < `surface`), accents are brighter and desaturated enough to avoid glow.

---

## 12. Languages

DPDP lets people get notices in English or any language in the Eighth Schedule of the Constitution, so text we render for data principals (legacy notices, previews of notices) must handle Indic scripts.

- Set `lang` on any element whose language differs from the page (`<p lang="hi">`). Theme CSS raises line-height to 1.7 for Indic scripts.
- **Devanagari** is bundled (IBM Plex Sans Devanagari).
- **Other scripts** (Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam, Gurmukhi, Odia, …): import the matching `@fontsource/noto-sans-<script>` only on pages that render them.
- Never set Indic text in mono, in uppercase transforms, or with letter-spacing.
- UI chrome (the dashboard itself) is English for v1.

---

## 13. Print and the Exposure Report PDF

Import `@saniti/design/print.css` after the theme.

- A4, margins 18/16/20mm, 10pt base, always light theme, colours print exactly.
- Must read in **greyscale**: actions and severities carry labels/icons, never colour alone.
- Every page: header with workspace name + report ID; footer with page `n / N`, generation timestamp (IST), and "Generated by Saniti. This report is evidence of findings, not a certification of compliance."
- Tables repeat their header row on every page; rows never split.
- Identifiers in mono; numbers tabular; no personal data values (same rule as screen).
- Hide navigation and buttons (`.sn-no-print`); use `.sn-page-break` between major sections.

---

## 14. Accessibility

- WCAG 2.2 AA: text contrast 4.5:1 (checked in CI), non-text 3:1, visible focus ring (2px `focus`, 2px offset) on every interactive element.
- Everything works by keyboard; dialogs trap focus and return it on close.
- Semantic HTML first: real `<button>`, `<table>`, `<label>`. Tables have `<th scope>`; sortable headers announce sort state.
- Colour never carries meaning alone (see actions, badges).
- Touch targets at least 32×32px in the dashboard, 44×44px on the landing site.

---

## 15. Logo and wordmark

The app icon is `src/saniti-app-icon.svg`: a white and teal S-shaped mark with pixel squares on a rounded navy square. Use the original asset, including its colours and clear space; never recolour, outline or add effects. When paired with the lowercase **saniti** word, set the word in IBM Plex Sans 600, `tracking-tight`, in `ink`. Keep at least the height of the word's "s" as clear space around the lockup.

Use this same icon as the favicon in light and dark browser themes. Its navy background gives the white and teal mark a consistent contrast in both. Browser favicons follow the browser's theme, which may differ from an in-page theme switcher. Declare the SVG icon explicitly; apps may also provide a matching `.ico` fallback. Set the browser theme colour to `paper` for the matching light and dark system themes.

---

## 16. Surfaces

| | Landing (saniti.dev) | Dashboard (app.saniti.dev) |
|---|---|---|
| Density | spacious, `text-base` body | dense, `text-sm` body |
| Primary action | "Get a free DPDP Exposure Scan" | contextual (one per view) |
| Theme | follows OS | follows OS, user can override |
| Motion | none beyond hover | none beyond hover/menus |
| Imagery | plain-language product cards with made-up numbers, icon tiles, hairline diagrams; no code or terminal output | none |

---

## 17. Changing the system

1. Change tokens in `src/theme.css` (and `src/print.css` if colours change), never in an app.
2. Run `npm run check`.
3. Update this document in the same PR.
4. Tag a release (`vX.Y.Z`); apps update their dependency to the new tag.
