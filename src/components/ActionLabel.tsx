import { Archive, Check, EyeOff, Lock, Trash2 } from "lucide-react";

export type Action = "delete" | "quarantine" | "restrict" | "anonymise" | "keep";

// DESIGN.md §4: every remediation action is label + icon + colour, never colour alone.
const actions = {
  delete: { label: "Delete", Icon: Trash2, className: "text-action-delete" },
  quarantine: { label: "Quarantine", Icon: Archive, className: "text-action-quarantine" },
  restrict: { label: "Restrict", Icon: Lock, className: "text-action-restrict" },
  anonymise: { label: "Anonymise", Icon: EyeOff, className: "text-action-anonymise" },
  keep: { label: "Keep", Icon: Check, className: "text-action-keep" },
} as const;

export function ActionLabel({ action }: { action: Action }) {
  const { label, Icon, className } = actions[action];
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${className}`}>
      <Icon aria-hidden size={16} strokeWidth={1.5} />
      {label}
    </span>
  );
}

export const allActions = Object.keys(actions) as Action[];
