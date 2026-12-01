#!/usr/bin/env node
// Checks WCAG 2.x contrast for every text/background pair the design system allows.
// Reads token values straight from src/theme.css (light :root block and [data-theme="dark"] block)
// and src/print.css. Exits non-zero if any required pair fails.
import { readFileSync } from 'node:fs'

const theme = readFileSync(new URL('../src/theme.css', import.meta.url), 'utf8')
const print = readFileSync(new URL('../src/print.css', import.meta.url), 'utf8')

function block(css, selectorRe) {
  const m = css.match(selectorRe)
  if (!m) throw new Error(`block not found: ${selectorRe}`)
  const start = m.index + m[0].length
  let depth = 1, i = start
  while (depth > 0 && i < css.length) {
    if (css[i] === '{') depth++
    else if (css[i] === '}') depth--
    i++
  }
  return css.slice(start, i - 1)
}

function tokens(body) {
  const out = {}
  for (const [, name, value] of body.matchAll(/--sn-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) out[name] = value
  return out
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [foreground, background, minimum]
const TEXT = 4.5, UI = 3
const pairs = [
  ...['ink', 'ink-2', 'muted', 'accent', 'danger', 'warning', 'info', 'success', 'violet'].flatMap((fg) =>
    ['paper', 'surface', 'sunken'].map((bg) => [fg, bg, TEXT]),
  ),
  ...['danger', 'warning', 'info', 'success', 'violet', 'accent'].map((c) => [c, `${c}-soft`, TEXT]),
  ['ink', 'accent-soft', TEXT],
  ['accent-ink', 'accent', TEXT],
  ['faint', 'surface', UI],
  ['line-strong', 'surface', UI],
  ['focus', 'paper', UI],
  ['inverse-ink', 'inverse', TEXT],
  ['inverse-muted', 'inverse', TEXT],
  ['inverse-accent', 'inverse', TEXT],
]

const themes = {
  light: tokens(block(theme, /:root\s*\{/)),
  dark: tokens(block(theme, /:root\[data-theme="dark"\]\s*\{/)),
  print: tokens(block(print, /:root,\s*:root\[data-theme="dark"\]\s*\{/)),
}

let failed = 0
for (const [name, t] of Object.entries(themes)) {
  for (const [fg, bg, min] of pairs) {
    if (!t[fg] || !t[bg]) continue
    const r = ratio(t[fg], t[bg])
    if (r < min) {
      failed++
      console.error(`FAIL ${name}: ${fg} on ${bg} = ${r.toFixed(2)} (needs ${min})`)
    }
  }
}

// The dark tokens are duplicated (media query + data-theme); make sure they never drift.
const darkMedia = tokens(block(theme, /:root:not\(\[data-theme="light"\]\)\s*\{/))
for (const [k, v] of Object.entries(themes.dark)) {
  if (darkMedia[k] !== v) {
    failed++
    console.error(`DRIFT dark token --sn-${k}: media=${darkMedia[k]} data-theme=${v}`)
  }
}

if (failed) {
  console.error(`\n${failed} problem(s).`)
  process.exit(1)
}
console.log(`contrast ok: ${pairs.length} pairs × ${Object.keys(themes).length} themes, dark blocks in sync`)
