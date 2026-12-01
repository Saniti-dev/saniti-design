---
name: print-specificity
description: Why the OS dark-mode block is limited to screen media, and print.css must be imported after theme.css
type: gotcha
updated: 2026-12-01
---
`:root:not([data-theme="light"])` (the OS dark-mode block) is more specific than the `:root` selector in `print.css`, so printing with the OS in dark mode would produce a dark PDF.

**How to apply:** keep the system dark block as `@media screen and (prefers-color-scheme: dark)`. `print.css` overrides `:root[data-theme="dark"]` at equal specificity, so it must be imported after `theme.css`.
