import type { ReactNode } from "react";

export type Tone = "neutral" | "accent" | "danger" | "warning" | "info" | "success" | "violet";

const tones: Record<Tone, string> = {
  neutral: "bg-sunken text-ink-2",
  accent: "bg-accent-soft text-accent",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  info: "bg-info-soft text-info",
  success: "bg-success-soft text-success",
  violet: "bg-violet-soft text-violet",
};

export function Badge({ tone = "neutral", icon, children }: { tone?: Tone; icon?: ReactNode; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {icon}
      {children}
    </span>
  );
}

/** PII type codes are data, so they're mono and neutral, never semantic colours. */
export function PiiBadge({ type }: { type: string }) {
  return (
    <span className="inline-flex items-center rounded-xs border border-line bg-surface px-1.5 py-0.5 font-mono text-2xs font-medium text-ink-2">
      {type}
    </span>
  );
}

export function StatusDot({ tone, label }: { tone: Exclude<Tone, "neutral" | "accent">; label: string }) {
  const dot: Record<typeof tone, string> = {
    danger: "bg-danger",
    warning: "bg-warning",
    info: "bg-info",
    success: "bg-success",
    violet: "bg-violet",
  };
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-2">
      <span aria-hidden className={`size-2 rounded-full ${dot[tone]}`} />
      {label}
    </span>
  );
}
