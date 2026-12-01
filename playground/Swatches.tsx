

import { useEffect, useState } from "react";

export interface SwatchSpec {
  token: string; // without --sn- prefix
  use: string;
  /** Background to measure text contrast against; omit for surfaces/lines. */
  on?: string;
  min?: number;
}

/** The CSS minifier shortens #ffffff to #fff; expand so values parse and display consistently. */
function normalizeHex(value: string) {
  const v = value.trim().toLowerCase();
  return /^#[0-9a-f]{3}$/.test(v) ? `#${[...v.slice(1)].map((c) => c + c).join("")}` : v;
}

function luminance(hex: string) {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Reads the live token values, so the hex and contrast always match the active theme. */
function useTokens(names: string[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  const key = names.join(",");

  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(key.split(",").map((n) => [n, normalizeHex(style.getPropertyValue(`--sn-${n}`))])));
    };
    read();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", read);
    window.addEventListener("sn-theme-change", read);
    return () => {
      media.removeEventListener("change", read);
      window.removeEventListener("sn-theme-change", read);
    };
  }, [key]);

  return values;
}

export function Swatches({ items, columns = 3 }: { items: SwatchSpec[]; columns?: 2 | 3 }) {
  const values = useTokens([...new Set(items.flatMap((i) => (i.on ? [i.token, i.on] : [i.token])))]);

  return (
    <ul
      className={`grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map(({ token, use, on, min = 4.5 }) => {
        const hex = values[token];
        const bg = on ? values[on] : undefined;
        const ratio = hex?.startsWith("#") && bg?.startsWith("#") ? contrast(hex, bg) : undefined;
        return (
          <li key={token} className="flex items-center gap-3 bg-surface p-3">
            <span
              aria-hidden
              className="size-10 shrink-0 rounded border border-line"
              style={{ background: `var(--sn-${token})` }}
            />
            <div className="min-w-0 flex-1">
              <p className="ident text-ink">{token}</p>
              <p className="truncate text-xs text-muted">{use}</p>
            </div>
            <div className="text-right">
              <p className="num font-mono text-xs text-ink-2">{hex || "…"}</p>
              {ratio !== undefined && (
                <p className={`num font-mono text-2xs ${ratio >= min ? "text-success" : "text-danger"}`}>
                  {ratio.toFixed(2)}:1 {ratio >= min ? (min >= 4.5 ? "AA" : "3:1") : "fail"}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
