import { ArrowRight, Copy, GitPullRequest, Plus, ShieldCheck, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import {
  ActionLabel,
  allActions,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  EmptyState,
  Field,
  FindingsTable,
  formatExact,
  PiiBadge,
  Select,
  StatusDot,
  Textarea,
  TextInput,
} from "../src/components";
import pkg from "../package.json";
import logoUrl from "../src/saniti-app-icon.svg";
import { Swatches, type SwatchSpec } from "./Swatches";
import { ThemeSwitcher } from "./ThemeSwitcher";

const sections = [
  ["preview", "Site preview"],
  ["principles", "Principles"],
  ["type", "Typography"],
  ["colour", "Colour"],
  ["shape", "Shape & elevation"],
  ["buttons", "Buttons"],
  ["forms", "Forms"],
  ["badges", "Badges & status"],
  ["actions", "Remediation actions"],
  ["feedback", "Banners & empty states"],
  ["table", "Data table"],
  ["confirm", "Destructive confirm"],
  ["report", "Report footer"],
] as const;

const neutrals: SwatchSpec[] = [
  { token: "paper", use: "Page background" },
  { token: "surface", use: "Cards, tables, inputs" },
  { token: "sunken", use: "Table header, wells" },
  { token: "line", use: "Hairlines, dividers" },
  { token: "line-strong", use: "Control borders", on: "surface", min: 3 },
  { token: "ink", use: "Primary text", on: "paper" },
  { token: "ink-2", use: "Secondary text", on: "paper" },
  { token: "muted", use: "Labels, captions", on: "paper" },
  { token: "faint", use: "Placeholder, disabled only", on: "surface", min: 3 },
];

const brand: SwatchSpec[] = [
  { token: "accent", use: "Primary action, links, focus", on: "paper" },
  { token: "accent-ink", use: "Text on accent", on: "accent" },
  { token: "accent-soft", use: "Selected row, active nav" },
];

const inverse: SwatchSpec[] = [
  { token: "inverse", use: "Logo navy band background" },
  { token: "inverse-ink", use: "Text on inverse", on: "inverse" },
  { token: "inverse-muted", use: "Secondary text on inverse", on: "inverse" },
  { token: "inverse-accent", use: "Logo teal on inverse", on: "inverse" },
  { token: "inverse-line", use: "Hairlines on inverse" },
];

const semantic: SwatchSpec[] = (["danger", "warning", "info", "success", "violet"] as const).flatMap((t) => [
  { token: t, use: `Text/icons on ${t}-soft`, on: `${t}-soft` },
  { token: `${t}-soft`, use: "Badge & banner background" },
]);

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-14">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {intro && <p className="mt-2 max-w-prose text-pretty text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-baseline gap-2 border-b border-line py-4 last:border-b-0 sm:grid-cols-[9rem_1fr]">
      <span className="label-mono">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Specimen() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="" className="size-8" />
            <span className="text-lg font-semibold tracking-tight">saniti</span>
            <Badge tone="accent">design v{pkg.version}</Badge>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[11rem_1fr]">
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="sticky top-24 flex flex-col gap-1 py-14 text-sm">
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded px-2 py-1 text-muted hover:bg-sunken hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 pb-24">
          <div className="py-14">
            <p className="label-mono text-accent">@saniti/design</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">A precise instrument.</h1>
            <p className="mt-4 max-w-prose text-lg text-pretty text-muted">
              Every type style, colour and component in @saniti/design, rendered live from <span className="ident">src/</span>.
              Edit a token or component and this page reloads. Switch the theme to check both palettes; contrast ratios are
              measured in your browser.
            </p>
          </div>

          <Section id="preview" title="Site preview" intro="The mark, text, actions and emphasis band together. Switch light and dark above to compare.">
            <div className="overflow-hidden rounded-md border border-line bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <img src={logoUrl} alt="Saniti" className="size-9" />
                  <span className="text-lg font-semibold tracking-tight text-ink">saniti</span>
                </div>
                <span className="text-sm text-muted">Product&nbsp;&nbsp; How it works&nbsp;&nbsp; About</span>
              </div>
              <div className="grid gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                <div>
                  <p className="label-mono text-accent">Know where personal data lives</p>
                  <h3 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">Find it. Fix it. Keep the proof.</h3>
                  <p className="mt-5 max-w-prose text-base text-ink-2">See what personal data you hold, act on what needs attention, and keep a clear record of every change.</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button icon={<ArrowRight aria-hidden size={16} strokeWidth={1.5} />}>Get an exposure scan</Button>
                    <Button variant="secondary">See how it works</Button>
                  </div>
                </div>
                <div className="rounded-md border border-line bg-paper p-5">
                  <p className="label-mono">Exposure overview</p>
                  <p className="mt-4 text-3xl font-semibold text-ink">12 <span className="text-sm font-normal text-muted">data sources scanned</span></p>
                  <div className="mt-4 border-t border-line py-3 text-sm text-ink-2">9 sources have a retention rule <Badge tone="success">Verified</Badge></div>
                  <div className="border-t border-line pt-3 text-sm text-ink-2">3 sources need review <Badge tone="warning">Review</Badge></div>
                </div>
              </div>
              <div className="bg-inverse px-6 py-8 text-inverse-ink sm:px-10">
                <p className="label-mono text-inverse-accent">A clear next step</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">Turn findings into an action plan.</p>
                <p className="mt-2 text-sm text-inverse-muted">Review each proposed change before it reaches your data.</p>
              </div>
            </div>
          </Section>

          <Section id="principles" title="Principles">
            <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
              {[
                ["Exact over impressive", "Real counts, real identifiers, real states. No vague scores."],
                ["Lines, not boxes", "Hairlines and alignment carry structure. Shadows only for things that float."],
                ["One accent, sparingly", "Teal marks the primary action and where you are. The rest is navy ink on paper."],
                ["Data is set in mono", "Anything a machine produced is monospaced, so data never blends into prose."],
                ["Inform, never alarm", "Red means destructive or failed, not 'scary'. We state facts plainly."],
              ].map(([title, body], i) => (
                <li key={title} className="bg-surface p-5">
                  <p className="num font-mono text-2xs text-muted">0{i + 1}</p>
                  <p className="mt-1 font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </li>
              ))}
              <li className="bg-sunken p-5">
                <p className="label-mono">Source</p>
                <p className="mt-1 text-sm text-ink-2">
                  Full rules in <span className="ident">DESIGN.md</span>, tokens in{" "}
                  <span className="ident">@saniti/design/theme.css</span>.
                </p>
              </li>
            </ol>
          </Section>

          <Section id="type" title="Typography" intro="IBM Plex Sans, Sans Devanagari and Mono, one superfamily, self-hosted. Weights 400, 500, 600.">
            <Card>
              <Row label="6xl · 60">
                <p className="text-6xl font-semibold tracking-tight">Find it. Fix it.</p>
              </Row>
              <Row label="4xl · 36">
                <p className="text-4xl font-semibold tracking-tight">Compliance in the data layer</p>
              </Row>
              <Row label="2xl · 24">
                <p className="text-2xl font-semibold tracking-tight">Exposure report</p>
              </Row>
              <Row label="lg · 18">
                <p className="text-lg">Saniti finds personal data across your databases, logs and storage.</p>
              </Row>
              <Row label="base · 16">
                <p className="text-base">Landing body. Every change ships as a pull request your engineers review and merge.</p>
              </Row>
              <Row label="sm · 14">
                <p className="text-sm">Dashboard body, table cells, inputs and buttons.</p>
              </Row>
              <Row label="xs · 12">
                <p className="text-xs text-muted">Metadata · last scanned 2026-12-01 14:02 IST</p>
              </Row>
              <Row label="label-mono">
                <p className="label-mono">Estimated rows</p>
              </Row>
              <Row label="ident">
                <p className="ident">s3://exports/leads_2022.csv · public.users.phone · a3f91c0e…</p>
              </Row>
              <Row label="num">
                <p className="num text-sm">
                  {formatExact(412000)} · {formatExact(2140551)} · 0123456789
                </p>
              </Row>
              <Row label="Weights">
                <p className="flex flex-wrap gap-6 text-lg">
                  <span className="font-normal">Regular 400</span>
                  <span className="font-medium">Medium 500</span>
                  <span className="font-semibold">Semibold 600</span>
                </p>
              </Row>
              <Row label="Devanagari">
                <p lang="hi" className="text-lg">
                  आपका व्यक्तिगत डेटा केवल उसी उद्देश्य के लिए रखा जाएगा जिसके लिए आपने सहमति दी थी।
                </p>
              </Row>
              <Row label="Rupee">
                <p className="text-lg">
                  Penalties up to <span className="num">₹250 crore</span> per instance
                </p>
              </Row>
            </Card>
          </Section>

          <Section id="colour" title="Colour" intro="Tokens only, never raw hex. Ratios are live: they update when you switch theme.">
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="label-mono mb-3">Neutrals</h3>
                <Swatches items={neutrals} />
              </div>
              <div>
                <h3 className="label-mono mb-3">Brand</h3>
                <Swatches items={brand} />
              </div>
              <div>
                <h3 className="label-mono mb-3">Inverse bands</h3>
                <Swatches items={inverse} />
                <div className="mt-4 rounded-md bg-inverse p-6 text-inverse-ink">
                  <p className="label-mono text-inverse-accent">The deadline</p>
                  <p className="mt-2 text-4xl font-semibold tracking-tight">
                    163 <span className="text-xl font-medium text-inverse-muted">days</span>
                  </p>
                  <p className="mt-2 max-w-prose text-sm text-inverse-muted">
                    Inverse bands are for at most two emphasis sections per landing page.
                  </p>
                  <div className="mt-4 border-t border-inverse-line pt-3 text-xs text-inverse-muted">Hairline on inverse</div>
                </div>
              </div>
              <div>
                <h3 className="label-mono mb-3">Semantic</h3>
                <Swatches items={semantic} columns={2} />
              </div>
            </div>
          </Section>

          <Section id="shape" title="Shape & elevation" intro="Small radii, 1px hairlines, and a shadow only on things that float.">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {[
                ["rounded-xs", "2px", "rounded-xs"],
                ["rounded-sm", "3px", "rounded-sm"],
                ["rounded", "4px", "rounded"],
                ["rounded-md", "6px", "rounded-md"],
                ["rounded-lg", "8px", "rounded-lg"],
              ].map(([name, px, cls]) => (
                <div key={name} className="flex flex-col gap-2">
                  <div className={`h-16 border border-line-strong bg-surface ${cls}`} />
                  <p className="ident text-xs">{name}</p>
                  <p className="num text-xs text-muted">{px}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-md border border-line bg-surface p-5">
                <p className="label-mono">Card · flat + hairline</p>
                <p className="mt-2 text-sm text-muted">Cards and tables never cast shadows.</p>
              </div>
              <div className="rounded-lg bg-surface p-5 shadow-overlay">
                <p className="label-mono">Overlay · shadow-overlay</p>
                <p className="mt-2 text-sm text-muted">Menus, popovers, dialogs, toasts.</p>
              </div>
            </div>
          </Section>

          <Section id="buttons" title="Buttons" intro="Verbs that say what happens. One primary per view. 32px in the dashboard, 40px on the landing site and in dialogs.">
            <Card>
              <Row label="md · 40">
                <div className="flex flex-wrap gap-3">
                  <Button icon={<ArrowRight aria-hidden size={16} strokeWidth={1.5} />}>Get a free DPDP Exposure Scan</Button>
                  <Button variant="secondary">Read the docs</Button>
                  <Button variant="ghost">Cancel</Button>
                  <Button variant="danger" icon={<Trash2 aria-hidden size={16} strokeWidth={1.5} />}>
                    Delete dataset
                  </Button>
                </div>
              </Row>
              <Row label="sm · 32">
                <div className="flex flex-wrap gap-3">
                  <Button size="sm" icon={<GitPullRequest aria-hidden size={16} strokeWidth={1.5} />}>
                    Open pull request
                  </Button>
                  <Button size="sm" variant="secondary" icon={<Plus aria-hidden size={16} strokeWidth={1.5} />}>
                    Add connector
                  </Button>
                  <Button size="sm" variant="ghost">
                    View plan
                  </Button>
                  <Button size="sm" disabled>
                    Approve rules
                  </Button>
                </div>
              </Row>
              <Row label="Icon only">
                <div className="flex gap-3">
                  <Button size="sm" variant="secondary" aria-label="Copy hash" title="Copy hash" className="w-8 px-0">
                    <Copy aria-hidden size={16} strokeWidth={1.5} />
                  </Button>
                </div>
              </Row>
            </Card>
          </Section>

          <Section id="forms" title="Forms" intro="Label above, help or error below. 32px controls with a 3:1 border.">
            <Card>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="f-name" label="Connector name" help="Shown in findings and receipts.">
                  {({ id, describedBy }) => <TextInput id={id} aria-describedby={describedBy} placeholder="prod-replica" />}
                </Field>
                <Field id="f-dsn" label="Read replica host" error="Host can't be reached from the agent.">
                  {({ id, describedBy, invalid }) => (
                    <TextInput id={id} aria-describedby={describedBy} aria-invalid={invalid} defaultValue="db-replica.internal:5432" />
                  )}
                </Field>
                <Field id="f-basis" label="Lawful basis">
                  {({ id }) => (
                    <Select id={id} defaultValue="consent">
                      <option value="consent">Consent</option>
                      <option value="legal_obligation">Legal obligation</option>
                      <option value="none">None</option>
                    </Select>
                  )}
                </Field>
                <Field id="f-disabled" label="Retention (suggested)" help="Defaults are suggestions; your DPO approves the final rule.">
                  {({ id, describedBy }) => <TextInput id={id} aria-describedby={describedBy} disabled defaultValue="P3Y" />}
                </Field>
                <Field id="f-note" label="Note for approver">
                  {({ id }) => <Textarea id={id} placeholder="Why this dataset is kept…" />}
                </Field>
                <div className="flex flex-col justify-end gap-3">
                  <Checkbox defaultChecked label="Quarantine before purge (30 days)" />
                  <Checkbox label="Notify approver by email" />
                </div>
              </div>
            </Card>
          </Section>

          <Section id="badges" title="Badges & status" intro="Soft background with strong text. PII types are data, so they're mono and neutral.">
            <Card>
              <Row label="Semantic">
                <div className="flex flex-wrap gap-2">
                  <Badge tone="danger">Failed</Badge>
                  <Badge tone="warning">No retention rule</Badge>
                  <Badge tone="info">Restricted</Badge>
                  <Badge tone="success" icon={<ShieldCheck aria-hidden size={12} strokeWidth={1.5} />}>
                    Chain verified
                  </Badge>
                  <Badge tone="violet">Anonymised</Badge>
                  <Badge>Draft</Badge>
                  <Badge tone="accent">Approved</Badge>
                </div>
              </Row>
              <Row label="PII type">
                <div className="flex flex-wrap gap-2">
                  {["AADHAAR", "PAN", "GSTIN", "IN_MOBILE", "EMAIL", "UPI_ID", "IFSC", "DOB"].map((t) => (
                    <PiiBadge key={t} type={t} />
                  ))}
                </div>
              </Row>
              <Row label="Environment">
                <span className="label-mono rounded bg-warning-soft px-1.5 py-0.5 text-warning">staging</span>
              </Row>
              <Row label="Status dot">
                <div className="flex flex-wrap gap-5">
                  <StatusDot tone="success" label="Agent online" />
                  <StatusDot tone="warning" label="Scan stale" />
                  <StatusDot tone="danger" label="Connector failing" />
                </div>
              </Row>
            </Card>
          </Section>

          <Section id="actions" title="Remediation actions" intro="Always label + icon + colour, so they survive greyscale printing and colour blindness.">
            <Card>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {allActions.map((a) => (
                  <ActionLabel key={a} action={a} />
                ))}
              </div>
            </Card>
          </Section>

          <Section id="feedback" title="Banners & empty states">
            <div className="flex flex-col gap-3">
              <Banner tone="info">Rules v3 is waiting for approval from your DPO.</Banner>
              <Banner
                tone="warning"
                action={
                  <Button size="sm" variant="secondary">
                    Add rule
                  </Button>
                }
              >
                7 fields contain personal data with no retention rule.
              </Banner>
              <Banner tone="danger">Plan expired: the schema changed since it was generated. Generate a new plan.</Banner>
              <Banner tone="success">Pull request #142 merged. 4 receipts written to the ledger.</Banner>
            </div>
            <div className="mt-6">
              <EmptyState
                title="No scans yet"
                body="Run the agent in your cloud to scan your first data source. Findings appear here; values never leave your environment."
                action={<Button size="sm">Copy install command</Button>}
              />
            </div>
          </Section>

          <Section id="table" title="Data table" intro="Sticky mono headers, identifiers in ident, counts right-aligned and tabular. Hover a count for the exact figure.">
            <FindingsTable highlight={1} />
            <p className="mt-3 text-xs text-muted">Synthetic example. Saniti shows where personal data lives, never the values.</p>
          </Section>

          <Section id="confirm" title="Destructive confirm" intro="Irreversible actions name the thing being destroyed and require typing it.">
            <div className="max-w-md rounded-lg bg-surface p-6 shadow-overlay">
              <p className="text-base font-semibold">Delete staging.users_copy?</p>
              <p className="mt-2 text-sm text-muted">
                This adds a delete step for <span className="num">{formatExact(96402)}</span> rows to plan{" "}
                <span className="ident">pln_7Q2</span>. It runs only after the pull request is merged.
              </p>
              <div className="mt-4">
                <Field id="f-confirm" label="Type staging.users_copy to confirm">
                  {({ id }) => <TextInput id={id} placeholder="staging.users_copy" />}
                </Field>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
                <Button size="sm" variant="danger" disabled>
                  Add delete step
                </Button>
              </div>
            </div>
          </Section>

          <Section id="report" title="Report footer" intro="Every page of the Exposure Report PDF carries this footer. Reports always print light.">
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-strong pt-2 text-xs text-muted">
              <span>
                Acme Fintech · report <span className="ident">rpt_01JD8K</span> · generated <span className="num">2026-12-01 14:02 IST</span>
              </span>
              <span className="num">Page 3 / 18</span>
              <span className="w-full">
                Generated by Saniti. This report is evidence of findings, not a certification of compliance.
              </span>
            </div>
          </Section>
        </main>
      </div>
    </>
  );
}
