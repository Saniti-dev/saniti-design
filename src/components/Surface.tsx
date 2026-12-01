import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-md border border-line bg-surface p-5 ${className}`}>
      {title && <h3 className="label-mono mb-3">{title}</h3>}
      {children}
    </section>
  );
}

type BannerTone = "info" | "warning" | "danger" | "success";

const banner: Record<BannerTone, { className: string; Icon: typeof Info }> = {
  info: { className: "bg-info-soft text-info", Icon: Info },
  warning: { className: "bg-warning-soft text-warning", Icon: TriangleAlert },
  danger: { className: "bg-danger-soft text-danger", Icon: CircleAlert },
  success: { className: "bg-success-soft text-success", Icon: CircleCheck },
};

export function Banner({ tone, children, action }: { tone: BannerTone; children: ReactNode; action?: ReactNode }) {
  const { className, Icon } = banner[tone];
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={`flex flex-wrap items-center gap-3 rounded-md px-4 py-3 text-sm ${className}`}>
      <Icon aria-hidden size={16} strokeWidth={1.5} className="shrink-0" />
      <p className="flex-1 text-ink">{children}</p>
      {action}
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-md border border-dashed border-line-strong p-8">
      <p className="text-base font-semibold text-ink">{title}</p>
      <p className="max-w-prose text-sm text-muted">{body}</p>
      {action}
    </div>
  );
}
