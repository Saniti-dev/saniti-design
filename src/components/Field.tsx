import { CircleAlert } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const control =
  "h-8 w-full rounded border border-line-strong bg-surface px-2.5 text-sm text-ink placeholder:text-faint disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted aria-invalid:border-danger";

interface FieldProps {
  id: string;
  label: string;
  help?: string;
  error?: string;
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
}

/** Label above, help or error below. Wires up aria-describedby / aria-invalid. */
export function Field({ id, label, help, error, children }: FieldProps) {
  const describedBy = error ? `${id}-error` : help ? `${id}-help` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1 text-xs text-danger">
          <CircleAlert aria-hidden size={14} strokeWidth={1.5} />
          {error}
        </p>
      ) : help ? (
        <p id={`${id}-help`} className="text-xs text-muted">
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput(props: ComponentPropsWithoutRef<"input">) {
  return <input type="text" {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Select(props: ComponentPropsWithoutRef<"select">) {
  return <select {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Textarea(props: ComponentPropsWithoutRef<"textarea">) {
  return <textarea {...props} className={`${control} h-auto min-h-20 py-1.5 ${props.className ?? ""}`} />;
}

export function Checkbox({ label, ...props }: ComponentPropsWithoutRef<"input"> & { label: string }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-ink">
      <input type="checkbox" {...props} className="size-4 rounded-sm border-line-strong accent-accent" />
      {label}
    </label>
  );
}
