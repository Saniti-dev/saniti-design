

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Mode = "system" | "light" | "dark";

const modes: { mode: Mode; label: string; Icon: typeof Sun }[] = [
  { mode: "system", label: "System", Icon: Monitor },
  { mode: "light", label: "Light", Icon: Sun },
  { mode: "dark", label: "Dark", Icon: Moon },
];

/** Writes data-theme on <html> (DESIGN.md §11). "system" removes it so prefers-color-scheme applies. */
export function ThemeSwitcher() {
  const [mode, setMode] = useState<Mode>("system");

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "system") delete root.dataset.theme;
    else root.dataset.theme = mode;
    window.dispatchEvent(new Event("sn-theme-change"));
  }, [mode]);

  useEffect(() => () => void delete document.documentElement.dataset.theme, []);

  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex rounded border border-line-strong bg-surface p-0.5">
      {modes.map(({ mode: m, label, Icon }) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={mode === m}
          onClick={() => setMode(m)}
          className="inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium text-muted aria-checked:bg-accent-soft aria-checked:text-accent"
        >
          <Icon aria-hidden size={14} strokeWidth={1.5} />
          {label}
        </button>
      ))}
    </div>
  );
}
