import type { ReactNode } from "react";

/**
 * A citation box: what the law actually provides, with the section number,
 * the operative Nepali text, and an English paraphrase. Distinct from
 * `GapCallout` (marks where the record stops answering) and `DataNote` (marks
 * our own reading of a chart): this one cites law, not a finding.
 *
 * Every claim here must trace to a primary source (Nepal Law Commission text
 * or a published court decision) — see `work/2026-12-03-research-site-legal-timing/LEGAL.md`
 * in the meta-repo for the research this box's content is drawn from. Never
 * invent a section number or quote; where the law is silent, say so.
 */
export function LegalNote({
  label,
  title,
  children,
}: {
  /** e.g. "What the law says". */
  label: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="mt-6 overflow-hidden rounded-lg border border-border border-l-[3px] border-l-accent/70 bg-[hsl(var(--surface))] px-5 py-4 md:px-6 md:py-5">
      <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent/85">
        {label}
      </p>
      {title ? (
        <h4 className="mt-2 font-display text-base font-bold leading-snug text-foreground md:text-lg">
          {title}
        </h4>
      ) : null}
      <div className="mt-2.5 max-w-3xl space-y-3 text-sm leading-6 text-foreground/85">
        {children}
      </div>
    </aside>
  );
}

/** One statute citation inside a LegalNote: the provision, quoted, with a plain-English reading. */
export function Statute({
  cite,
  nepali,
  english,
}: {
  /** e.g. "CIAA Act 2048, s.19(12)". */
  cite: string;
  /** The operative Nepali text, quoted verbatim from the primary source. */
  nepali?: string;
  /** Plain-English reading of what the provision does. */
  english: string;
}) {
  return (
    <p>
      <strong className="font-semibold text-foreground">{cite}.</strong>{" "}
      {english}
      {nepali ? (
        <span lang="ne" className="mt-1 block text-[0.84rem] italic text-foreground/70">
          “{nepali}”
        </span>
      ) : null}
    </p>
  );
}
