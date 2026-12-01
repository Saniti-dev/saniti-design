import { ActionLabel, type Action } from "./ActionLabel";
import { Badge, PiiBadge } from "./Badge";
import { formatCompact, formatExact, formatPercent } from "../lib/format";

export interface Finding {
  dataset: string;
  type: string;
  rows: number;
  match: number;
  flags: string[];
  action: Action;
}

// Synthetic example rows. Saniti never shows personal data values, only where they live.
export const sampleFindings: Finding[] = [
  { dataset: "public.users.phone", type: "IN_MOBILE", rows: 412_000, match: 0.941, flags: ["unencrypted"], action: "keep" },
  { dataset: "public.kyc_documents.pan", type: "PAN", rows: 38_214, match: 0.998, flags: ["legal hold"], action: "restrict" },
  { dataset: "mongo.events.payload.email", type: "EMAIL", rows: 2_140_551, match: 0.873, flags: ["no retention rule"], action: "anonymise" },
  { dataset: "s3://exports/leads_2022.csv:email", type: "EMAIL", rows: 1_204_330, match: 0.992, flags: ["no lawful basis"], action: "quarantine" },
  { dataset: "staging.users_copy.address", type: "ADDRESS", rows: 96_402, match: 0.64, flags: ["prod copy in staging"], action: "delete" },
];

export function FindingsTable({
  findings = sampleFindings,
  highlight,
  compact = false,
}: {
  findings?: Finding[];
  highlight?: number;
  compact?: boolean;
}) {
  const cell = "px-3";
  return (
    <div className="overflow-x-auto rounded-md border border-line bg-surface">
      <table className="w-full min-w-[40rem] border-collapse text-sm">
        <thead className="bg-sunken">
          <tr className="border-b border-line text-left">
            <th scope="col" className={`label-mono ${cell} py-2 font-medium`}>Field</th>
            <th scope="col" className={`label-mono ${cell} py-2 font-medium`}>Type</th>
            <th scope="col" className={`label-mono ${cell} py-2 text-right font-medium`}>Est. rows</th>
            {!compact && (
              <th scope="col" className={`label-mono ${cell} py-2 text-right font-medium`}>Match</th>
            )}
            <th scope="col" className={`label-mono ${cell} py-2 font-medium`}>Flags</th>
            <th scope="col" className={`label-mono ${cell} py-2 font-medium`}>Planned action</th>
          </tr>
        </thead>
        <tbody>
          {findings.map((f, i) => (
            <tr
              key={f.dataset}
              className={`h-9 border-b border-line last:border-b-0 hover:bg-sunken ${i === highlight ? "bg-accent-soft" : ""}`}
            >
              <td className={`ident ${cell} whitespace-nowrap text-ink`}>{f.dataset}</td>
              <td className={cell}>
                <PiiBadge type={f.type} />
              </td>
              <td className={`num ${cell} text-right`} title={formatExact(f.rows)}>
                {formatCompact(f.rows)}
              </td>
              {!compact && <td className={`num ${cell} text-right text-ink-2`}>{formatPercent(f.match)}</td>}
              <td className={`${cell} whitespace-nowrap`}>
                {f.flags.map((flag) => (
                  <Badge key={flag} tone="warning">
                    {flag}
                  </Badge>
                ))}
              </td>
              <td className={`${cell} whitespace-nowrap`}>
                <ActionLabel action={f.action} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
