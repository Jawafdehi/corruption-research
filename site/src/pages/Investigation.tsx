import { useTranslation } from "react-i18next";

import {
  Block,
  Body,
  Cite,
  Eyebrow,
  Figure,
  Lede,
  Ref,
  SectionHeading,
  StatRow,
  StatTile,
} from "@/components/layout/Prose";
import { ClosingAnalysis } from "@/components/research/ClosingAnalysis";
import { GapCallout } from "@/components/research/GapCallout";
import { LegalNote, Statute } from "@/components/research/LegalNote";
import { TameliTrend } from "@/components/research/TameliTrend";
import { REPORT, tameliPct } from "@/data/research-corruption";
import { useFormat } from "@/lib/format";
import CIAA36 from "@/data/ciaa-2082-83.json";

/** Jawafdehi's own analysis of the sting ruling and what followed it. */
const STING_ANALYSIS = "https://jawafdehi.org/updates/sting-operation";

export default function Investigation() {
  const { t } = useTranslation();
  const { n, pct1, fy } = useFormat();
  const { chargeMixByYear, disposals } = REPORT;

  // Bribery filings around the sting ruling of 2078/01/08, which falls inside
  // FY2077/78. Taken from the data rather than written down, so the figures cannot
  // drift from the chart on the Prosecution page that plots the same series.
  const briberyPeak = chargeMixByYear.reduce((a, b) =>
    b.bribery > a.bribery ? b : a,
  );
  const peakIdx = chargeMixByYear.indexOf(briberyPeak);
  const briberyAfter = chargeMixByYear[peakIdx + 1] ?? briberyPeak;
  const briberyAfter2 = chargeMixByYear[peakIdx + 2] ?? briberyAfter;
  // Fake-credential filings across the same year, because they fell further in
  // proportion: bribery's is the largest fall in NUMBER, not in share (M051).
  const fakeBefore = chargeMixByYear[peakIdx];
  const fakeAfter = chargeMixByYear[peakIdx + 1] ?? fakeBefore;
  const sting = REPORT.stingRuling;
  // The year used here must match the home page's headline card end to end
  // (damo's correction, 2026-12-03): both the 33,519 → 722 headline AND this
  // page's तामेली/referred/other-action breakdown are now the SAME fiscal
  // year, FY2082/83 (the 36th report's press release), not a 2082/83 headline
  // over a 2081/82 breakdown.
  const latest = REPORT.complaintDisposal[REPORT.complaintDisposal.length - 1];
  // The press release behind the 2082/83 row has no completed-investigations count.
  // The full 36th report does (787, table 2.18), so take it from there, as the home page does.
  const cd = {
    ...latest,
    investigations_completed:
      latest.investigations_completed ??
      (latest.fy === CIAA36.fy ? CIAA36.investigations_completed : null),
  };

  // Shares at the screening stage are over the complaints DISPOSED OF in the year
  // (तालिका २.१४), never over the year's whole workload: 7,323 of the 37,026 were
  // still undecided at year end and have not "gone" anywhere (claims ledger M030-M036).
  const sentShare = (cd.to_investigation / cd.disposed) * 100;
  // What the whole page adds up to: Tameli at both filters, against the year's own
  // total. The two are different populations and are never chained into a rate, but
  // they are both outcomes for complaints on the same year's books, so adding them is
  // a count of complaints -- not a conversion.
  // Both of the report's Tameli rows over the year's own total. One population, one
  // denominator -- not the two filters added together, which mixes two.
  const tameliShareOfDisposed =
    ((cd.tameli + cd.tameli_with_advice) / cd.disposed) * 100;
  // NOTE on the third tile: its 137 is deliberately NOT given as a share of the 37,026.
  // Those cases came out of the 947 investigations FINISHED this year, which is a
  // different population from the 927 sent for investigation this year. Dividing one
  // into the other would read as a survival rate for a single batch of complaints, and
  // the reports do not support that. The base is named instead.

  const last = disposals[disposals.length - 1];
  // The SECOND (post-investigation-decision) card uses `last` (FY2081/82, the
  // only year that breakdown is published for) -- its own investigations-
  // completed figure, from the FY2081/82 complaintDisposal row, never the
  // first card's year (cd, now FY2082/83).
  const lastInvestigationsCompleted =
    REPORT.complaintDisposal.find((r) => r.fy === last.fy)
      ?.investigations_completed ?? last.total;
  // The turn is the finding, so it is derived rather than written down: the year the
  // Commission decided to prosecute most, and the year right after it. Taking the peak
  // from the data means the copy cannot drift when another report is added.
  const peak = disposals.reduce((a, b) => (b.filed > a.filed ? b : a));
  const afterPeak = disposals[disposals.indexOf(peak) + 1] ?? last;

  return (
    <>
      <Block id="investigation">
        <Eyebrow>
          {t(
            "research.corruption.investigation.eyebrow",
            "Complaint to charge",
          )}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.investigation.title",
            "Where corruption complaints stop before they reach a court",
          )}
        </SectionHeading>
        <Lede>
          {t(
            "research.corruption.investigation.lede",
            "In {{fy}} the Commission had {{total}} corruption complaints on its books, and sent {{sent}} of them for a full investigation. This page follows what happened to the rest, and to the ones it did investigate. Complaints are stopped at two separate points — soon after they arrive, and again after a full investigation — and this looks at how many stop at each, and what the published record says about why.",
            {
              fy: cd.fy,
              total: n(cd.total_complaints),
              sent: n(cd.to_investigation),
            },
          )}
        </Lede>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "research.corruption.investigation.tameliDefInline",
            "तामेली (Tameli) means the Commission puts a complaint aside for now rather than closing it for good: the file is kept, and the complaint can be reopened if new evidence turns up.",
          )}
        </p>

        <StatRow>
          <StatTile
            value={n(cd.total_complaints)}
            label={t(
              "research.corruption.tile.complaints",
              "Complaints on the Commission's books",
            )}
            note={t(
              "research.corruption.tile.complaintsNote",
              "{{carried}} carried over, {{fresh}} newly registered, {{fy}}",
              {
                carried: n(cd.carried_in),
                fresh: n(cd.registered_new),
                fy: cd.fy,
              },
            )}
          />
          <StatTile
            value={n(cd.to_investigation)}
            label={t(
              "research.corruption.investigation.tileInvestigated",
              "Sent for a full investigation",
            )}
            note={t(
              "research.corruption.investigation.tileInvestigatedNote2",
              "{{pct}} of the {{disposed}} complaints disposed of that year",
              {
                pct: pct1(sentShare),
                disposed: n(cd.disposed),
              },
            )}
          />
          <StatTile
            value={n(cd.inv_filed)}
            label={t("research.corruption.tile.filed", "Taken to court")}
            note={
              cd.investigations_completed != null
                ? t(
                    "research.corruption.tile.filedNote",
                    "of the {{done}} investigations completed that year",
                    { done: n(cd.investigations_completed) },
                  )
                : t(
                    "research.corruption.tile.filedNoteUnavailable",
                    "the {{fy}} summary does not give a separate completed-investigations count",
                    { fy: cd.fy },
                  )
            }
          />
          <StatTile
            tone="accent"
            value={n(cd.tameli + cd.tameli_with_advice)}
            label={t(
              "research.corruption.investigation.tileTameli2",
              "Closed at screening, kept in Tameli",
            )}
            note={t(
              "research.corruption.investigation.tileTameliNote2",
              "{{pct}} of the {{disposed}} complaints disposed of, {{fy}}",
              {
                pct: pct1((cd.tameli + cd.tameli_with_advice) / cd.disposed * 100),
                disposed: n(cd.disposed),
                fy: cd.fy,
              },
            )}
          />
        </StatRow>

        {/* The year's whole workload, divided on the report's own denominators.
            Moved here from Highlights: it is the Investigation story in full, and
            a highlight should point at it rather than contain it. */}
        <div className="mt-6 space-y-4">
          {/*
            Both of the Commission's filters, in one place and on the report's
            own denominators. The first row divides the year's whole workload
            (तालिका २.१४); the second is the outcome of investigations finished
            that year (बुँदा १३). They are separate events and are kept apart.
          */}
          <div className="rounded-lg border border-border bg-[hsl(var(--surface))] p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">
              {t(
                "research.corruption.investigation.layer1Label",
                "Layer 1 · प्रारम्भिक छानबिन (preliminary inquiry) — CIAA Act s.14",
              )}
            </p>
            <h3 className="font-display text-lg font-bold leading-snug text-foreground md:text-xl">
              {t(
                "research.corruption.hl.cdTitle2",
                "About one complaint in {{k}} disposed of is sent for a full investigation",
                { k: n(Math.round(cd.disposed / cd.to_investigation)) },
              )}
            </h3>
            <p className="mt-3 font-mono text-2xl font-semibold tabular-nums text-accent md:text-3xl">
              {n(cd.total_complaints)}
            </p>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {t(
                "research.corruption.hl.cdTotal",
                "{{carried}} complaints carried over from the previous year, and {{fresh}} new complaints registered during the year.",
                {
                  fy: cd.fy,
                  carried: n(cd.carried_in),
                  fresh: n(cd.registered_new),
                },
              )}{" "}
              {t(
                "research.corruption.hl.cdBase",
                "Shares below are of the {{disposed}} complaints disposed of during the year; the {{pending}} still pending at year end are shown as a count.",
                { disposed: n(cd.disposed), pending: n(cd.pending_out) },
              )}
            </p>

            <ul className="mt-5 space-y-2.5">
              {[
                {
                  k: "tameli",
                  v: cd.tameli + cd.tameli_with_advice,
                  l: t("research.corruption.hl.cdTameli", "kept in Tameli"),
                  hot: true,
                  // The report prints these as two rows. Both are Tameli decisions, so
                  // they are one row here -- with the split named, because a reader
                  // checking against the table will otherwise find neither figure.
                  sub: t(
                    "research.corruption.hl.cdTameliSplit",
                    "{{alone}} outright, {{advice}} with advice to the agency",
                    { alone: n(cd.tameli), advice: n(cd.tameli_with_advice) },
                  ),
                },
                {
                  k: "other",
                  v: cd.other_action,
                  l: t("research.corruption.hl.cdOther", "other action"),
                },
                {
                  k: "inv",
                  v: cd.to_investigation,
                  l: t(
                    "research.corruption.hl.cdInv",
                    "sent to detailed investigation",
                  ),
                },
                {
                  k: "pending",
                  v: cd.pending_out,
                  l: t(
                    "research.corruption.hl.cdPending",
                    "still pending, carried to the next year",
                  ),
                  countOnly: true,
                },
              ].map(
                (r: {
                  k: string;
                  v: number;
                  l: string;
                  hot?: boolean;
                  sub?: string;
                  countOnly?: boolean;
                }) => (
                  <li key={r.k}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span
                        className={
                          r.hot
                            ? "font-medium text-accent"
                            : "text-foreground/80"
                        }
                      >
                        {r.l}
                      </span>
                      <span className="shrink-0 font-mono tabular-nums">
                        {n(r.v)}
                        {r.countOnly ? null : (
                          <span
                            className={
                              r.hot
                                ? "ml-2 font-semibold text-accent"
                                : "ml-2 text-muted-foreground"
                            }
                          >
                            {pct1((r.v / cd.disposed) * 100)}
                          </span>
                        )}
                      </span>
                    </div>
                    {r.sub ? (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {r.sub}
                      </p>
                    ) : null}
                    {r.countOnly ? null : (
                    <div className="mt-1 h-2 w-full rounded-sm bg-foreground/[0.07]">
                      <div
                        className="h-full rounded-sm"
                        style={{
                          width: `${(r.v / cd.disposed) * 100}%`,
                          backgroundColor: r.hot
                            ? "hsl(var(--accent))"
                            : "hsl(var(--foreground) / 0.35)",
                        }}
                      />
                    </div>
                    )}
                  </li>
                ),
              )}
            </ul>
          </div>

          {/*
            After the investigation, on the decision table (तालिका २.१५ series) and its
            own total of decisions — the same base as the tile above and the Highlights
            card. The बुँदा १३ split over 947 completed investigations (137+794+10 = 941)
            gave 83.8% and contradicted both (claims ledger M038, M045).
          */}
          <div className="rounded-lg border border-border bg-[hsl(var(--surface))] p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">
              {t(
                "research.corruption.investigation.layer2Label",
                "Layer 2 · विस्तृत अनुसन्धान (detailed investigation) — CIAA Act s.20",
              )}
            </p>
            <h3 className="font-display text-lg font-bold leading-snug text-foreground md:text-xl">
              {t(
                "research.corruption.hl.cdInvTitle2",
                "Of the {{n}} decisions taken after a full investigation in {{fy}}, three in four were Tameli",
                { n: n(last.total), fy: last.fy },
              )}
            </h3>
            <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
              {t(
                "research.corruption.hl.cdInvNote",
                "{{done}} investigations were completed that year. One investigation can lead to more than one decision, so the decisions outnumber them.",
                { done: n(lastInvestigationsCompleted) },
              )}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-3">
              {[
                {
                  k: "filed",
                  v: last.filed,
                  l: t("research.corruption.hl.cdFiled", "taken to court"),
                },
                {
                  k: "tameli",
                  v: last.tameli,
                  l: t("research.corruption.hl.cdInvTameli", "kept in Tameli"),
                  hot: true,
                },
                {
                  k: "other",
                  v: last.advice + last.referred + last.held,
                  l: t(
                    "research.corruption.hl.cdInvOther",
                    "advice, referral or held in abeyance",
                  ),
                },
              ].map((r) => (
                <div key={r.k}>
                  <dt
                    className="font-mono text-xl font-semibold tabular-nums md:text-2xl"
                    style={r.hot ? { color: "hsl(var(--accent))" } : undefined}
                  >
                    {n(r.v)}
                    <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                      {pct1((r.v / last.total) * 100)}
                    </span>
                  </dt>
                  <dd className="mt-1 text-xs leading-4 text-muted-foreground">
                    {r.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <GapCallout
          label={t("research.corruption.gap.label", "Where the trail goes cold")}
          title={t(
            "research.corruption.investigation.handoverGapTitle",
            "What happens after CIAA refers or advises another body?",
          )}
          questionLabel={t("research.corruption.gap.question", "Open question")}
          question={t(
            "research.corruption.investigation.handoverGapQuestion",
            "Does the receiving body act on what CIAA sends it?",
          )}
        >
          <p>
            {t(
              "research.corruption.investigation.handoverGap",
              "Of {{n}} decisions after a full investigation in {{fy}}, {{advice}} were advice written to the relevant agency and {{referred}} were referred elsewhere for required action — together about one in ten of all decisions. The 35th annual report lists each individual referral case-by-case (Table 2.27: the receiving body, a one-line summary, and what CIAA told them), but never totals how many went to any one body, so there is no single count of how many referrals Nepal Police received, how many went to a given ministry, and so on. Beyond that, nothing in CIAA's own report, or in the annual reports of the bodies it refers to, tracks what the receiving body then did with a handed-over complaint. The trail runs case-by-case out of CIAA and does not resume anywhere else.",
              { n: n(last.total), fy: last.fy, advice: n(last.advice), referred: n(last.referred) },
            )}
          </p>
        </GapCallout>

        <LegalNote label={t("research.corruption.legal.label", "What the law says")}>
          <Statute
            cite="CIAA Act 2048, s.14(1)–(2)"
            nepali="(१) कुनै उजुरी वा प्रतिवेदन परी वा अन्य कुनै श्रोतबाट आयोगलाई कुनै जानकारी प्राप्त भै सार्वजनिक पद धारण गरेको व्यक्तिले भ्रष्टाचारको अपराध गरेको छ भन्ने विश्वास गर्नु पर्ने मनासिव कारण भएमा आयोगले त्यसको प्रारम्भिक छानबिन गोप्य रूपमा गर्नेछ। (२) उपदफा (१) बमोजिम भ्रष्टाचारको अपराधको प्रारम्भिक छानबिन गर्दा आयोगले यस ऐन अन्तर्गत अनुसन्धान र तहकीकातको सम्बन्धमा आयोगलाई प्राप्त अधिकारको प्रयोग गर्न सक्नेछ।"
            english={t(
              "research.corruption.legal.s14Layer1",
              "This is the statutory basis for the FIRST layer, प्रारम्भिक छानबिन (preliminary inquiry): on receiving a complaint or report, the Commission conducts a confidential preliminary inquiry, and may use its full investigation powers (s.19) even at this stage. The CIAA Procedure 2078's screening committee (§21) and division-head review (§22) are the Commission's own internal workflow for carrying this out — not a separate legal layer.",
            )}
          />
          <Statute
            cite="CIAA Act 2048, s.20(1)"
            nepali="यस ऐन बमोजिम अनुचित कार्य वा भ्रष्टाचारको अपराधको प्रारम्भिक छानबिन वा अनुसन्धान र तहकीकात गर्न आयोगले आवश्यकतानुसार कुनै आयुक्त वा आयोगको कुनै कर्मचारी वा नेपाल सरकारको वा सार्वजनिक संस्थाको कुनै कर्मचारीलाई अनुसन्धान अधिकृत नियुक्त गर्न वा तोक्न सक्नेछ।"
            english={t(
              "research.corruption.legal.s20Layer2",
              "This is the statutory basis for the SECOND layer, विस्तृत अनुसन्धान (detailed investigation): the Commission appoints an investigating officer — a Commissioner, its own staff, or a government/public-body employee — to carry out the investigation and report back. The CIAA Procedure's §25 (the Commission's decision on the investigation report) and CIAA Regulation 2059's rule 12 (case-by-case deadlines) govern this second layer's internal workflow.",
            )}
          />
          <Statute
            cite="CIAA Act 2048, s.19(12)–(13)"
            nepali="यस ऐनबमोजिम अनुसन्धान र तहकिकात गर्दै जाँदा सङ्कलित प्रमाणका आधारमा आरोप प्रमाणित हुन नसक्ने भएमा आयोगले तत्सम्बन्धी उजुरीलाई कारण सहितको पर्चा खडा गरी तामेलीमा राख्न सक्नेछ। तर पछि कुनै नयाँ प्रमाण फेला परेमा त्यस्तो उजुरीका सम्बन्धमा पुनः अनुसन्धान र तहकिकातको कारबाही अगाडि बढाउन यस दफाले कुनै बाधा पुर्‍याएको मानिने छैन।"
            english={t(
              "research.corruption.legal.s19Tameli",
              "This is the statutory basis for Tameli, usable at EITHER layer: if the evidence gathered does not establish the alleged offence, the Commission may close the complaint by a written, reasoned order — but new evidence can reopen it at any time. Subsection (13) requires the Commission to notify both the accused official and the complainant of a Tameli decision.",
            )}
          />
          <Statute
            cite="CIAA Procedure 2078 (कार्यविधि), §21(3)(ख), §22(3)(छ), §25(ग)"
            english={t(
              "research.corruption.legal.procedureThreePoints",
              "The Commission's own internal workflow implements the Act's two layers at three points: a consolidated Tameli recommendation during the preliminary-inquiry layer's initial screening (§21(3)(ख)), a reasoned Tameli submission if the preliminary inquiry itself finds no corruption (§22(3)(छ)), and a Tameli order after the detailed-investigation layer's report (§25(ग), which also requires notice within seven days). This कार्यविधि is the Commission's own internal procedure under its rule-making power — its own §1(3) states it binds the Commission internally and is not a matter courts will adjudicate; it is not Gazette-published subordinate legislation.",
            )}
          />
          <p className="text-foreground/75">
            {t(
              "research.corruption.legal.tameliNoDeadline",
              "No fixed deadline at either layer. Neither the Act, the 2078 procedure, nor the CIAA Regulation 2059 sets an outer time limit on preliminary inquiry or detailed investigation. Regulation 12(1), (3)–(4) instead has the Commission set a deadline case by case for each investigating officer at the detailed-investigation layer, which the officer can ask to extend — with no statutory ceiling on how many extensions, or how long.",
            )}
          </p>
        </LegalNote>
      </Block>

      <Block id="tameli">
        <Eyebrow>
          {t(
            "research.corruption.investigation.tameliEyebrow",
            "After the investigation",
          )}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.investigation.tameliTitle",
            "Prosecutions fell sharply as Tameli decisions increased",
          )}
        </SectionHeading>
        <Body>
          {t(
            "research.corruption.investigation.tameliBody",
            "After a full investigation, the Commission decides whether to file a case in court, recommend action to the relevant agency, write to the agency, or place the complaint under Tameli. A Tameli decision keeps a complaint on record but suspends further action unless new evidence or information emerges.",
          )}
        </Body>
        <Body>
          {t(
            "research.corruption.investigation.tameliCounts",
            "In {{peakFy}}, the Commission decided to prosecute {{peakFiled}} complaints and place {{peakTameli}} under Tameli. By {{lastFy}}, prosecutions had fallen to {{lastFiled}}, while Tameli decisions had risen to {{lastTameli}}.",
            {
              peakFy: peak.fy,
              peakFiled: n(peak.filed),
              peakTameli: n(peak.tameli),
              lastFy: last.fy,
              lastFiled: n(last.filed),
              lastTameli: n(last.tameli),
            },
          )}
        </Body>
        <Body>
          {t(
            "research.corruption.investigation.tameliStep",
            "The shift happened quickly. Between {{peakFy}} and {{afterFy}}, the share of decisions resulting in Tameli rose from {{peakPct}} to {{afterPct}}. It remained high in the years that followed.",
            {
              peakFy: peak.fy,
              afterFy: afterPeak.fy,
              peakPct: pct1(tameliPct(peak)),
              afterPct: pct1(tameliPct(afterPeak)),
            },
          )}
        </Body>
        <Body>
          {t(
            "research.corruption.investigation.tameliLeadership",
            "Two developments in the public record fall within this period. The chief commissioner's post was vacant for about five months from Bhadra {{vacancyBs}}, before a new chief commissioner was appointed — the first substantive chief commissioner since Lokman Singh Karki was removed in 2073. The available reports do not explain why the Commission's decisions changed, and the timing alone does not establish that the leadership change caused the shift.",
            { vacancyBs: "2077" },
          )}
        </Body>

        <Figure
          id="tameli-by-year"
          title={t(
            "research.corruption.investigation.chartTitle",
            "What the Commission decided to do with each investigated complaint, by year",
          )}
        >
          <TameliTrend
            rows={disposals}
            tameliLabel={t(
              "research.corruption.investigation.seriesTameli",
              "Kept in Tameli",
            )}
            filedLabel={t(
              "research.corruption.investigation.seriesFiled",
              "Taken to court",
            )}
            shareLabel={t(
              "research.corruption.investigation.seriesShare",
              "Share set aside",
            )}
            linkTitle={t(
              "research.corruption.investigation.chartLinkTitle",
              "Open the {{fy}} annual report",
            )}
          />
        </Figure>

        <ClosingAnalysis
          headline={t(
            "research.corruption.investigation.closeHeadline2",
            "Six in ten complaints disposed of end in Tameli, and the published tables give a reason for none of them",
          )}
          stat={pct1(tameliShareOfDisposed)}
          statCaption={t(
            "research.corruption.investigation.closeStat2",
            "Of the {{disposed}} complaints the Commission disposed of in {{fy}} ({{total}} were on its books, {{pending}} still pending at year end), {{alone}} were placed under Tameli and another {{advice}} were set aside with advice to the relevant agency. The share was higher still after a full investigation: {{after}} of the decisions taken on investigated complaints were Tameli.",
            {
              disposed: n(cd.disposed),
              total: n(cd.total_complaints),
              pending: n(cd.pending_out),
              fy: cd.fy,
              alone: n(cd.tameli),
              advice: n(cd.tameli_with_advice),
              after: pct1(tameliPct(last)),
            },
          )}
          questionLabel={t(
            "research.corruption.investigation.closeQLabel",
            "The open question",
          )}
          question={t(
            "research.corruption.investigation.closeQ",
            "What justified setting aside so many?",
          )}
        >
          <p>
            {t(
              "research.corruption.investigation.closeA1",
              "Tameli is not a failure in itself. The Commission has to be able to close complaints that fall outside its jurisdiction, that carry no usable evidence, or that have no basis to go further. The figures cannot tell us how many of these were that — because the published record stops exactly where the justification would begin.",
            )}
          </p>
          <p>
            {t(
              // TODO(claims): M046 unverified — whether any report gives per-complaint or
              // category-level grounds for Tameli needs a read of each report's Tameli section.
              "research.corruption.investigation.closeA2",
              "The reports count these decisions to the last complaint, but the tables that count them give no reason for any individual one. Nor do they say how many were ever revived, and Tameli is reversible when new evidence appears — so a count of revivals would show whether these files are being parked or simply cleared. No report has published one. What reached court instead is ",
            )}
            <Ref to="/prosecution#charge-mix">
              {t(
                "research.corruption.investigation.closeA2Ref",
                "a shrinking and changing set of charges",
              )}
            </Ref>
            {t("research.corruption.investigation.closeA2End", ".")}
          </p>
        </ClosingAnalysis>

        <div id="sting-operation" className="scroll-mt-6">
          <GapCallout
            label={t(
              "research.corruption.gap.sLabel",
              "Accountability gap · Investigation methods",
            )}
            title={t(
              "research.corruption.gap.sTitle",
              "The Supreme Court struck down the rule behind sting operations. Parliament then wrote it into the Act.",
            )}
            stat={t("research.corruption.gap.sStat", "{{a}} → {{b}}", {
              a: n(briberyPeak.bribery),
              b: n(briberyAfter.bribery),
            })}
            statCaption={t(
              "research.corruption.gap.sStatCaption2",
              "Bribery cases filed in court, {{peakFy}} compared with {{afterFy}}. The fall came before the ruling: {{before}} of the {{filed}} bribery cases filed in {{rulingFy}} were registered before it, {{after}} after.",
              {
                peakFy: fy(briberyPeak.fy),
                afterFy: fy(briberyAfter.fy),
                before: n(sting.before),
                after: n(sting.after),
                filed: n(sting.filed),
                rulingFy: sting.fy,
              },
            )}
            showsLabel={t(
              "research.corruption.gap.shows",
              "What the record shows",
            )}
            shows={
              <>
                <p>
                  {t(
                    "research.corruption.gap.sEstablishes",
                    "On 2078/01/08 the Supreme Court's constitutional bench held rule 30 of the CIAA Rules, 2059 — the provision the Commission relied on to run sting operations with its own money — void and invalid. The Commission records the decision in its own annual reports, and attributes a fall in its success rate to it: the share of its cases ending in full or partial conviction had run above 50% every year until FY2078/79.",
                  )}
                </p>
                <p>
                  {t(
                    // TODO(claims): M052 unverified — check section 62(d) and its date
                    // against the amended CIAA Act text before restoring a date here.
                    "research.corruption.gap.sEstablishes3",
                    "Bribery was the charge stings produced. Filings fell from {{a}} in {{peakFy}} to {{b}} in {{afterFy}} and {{c}} the year after — the largest fall in number of any charge in this archive, though fake-credential filings fell further in proportion the same year, from {{fa}} to {{fb}}. Section 62(d) has since put sting operations into the Act itself.",
                    {
                      a: n(briberyPeak.bribery),
                      b: n(briberyAfter.bribery),
                      c: n(briberyAfter2.bribery),
                      fa: n(fakeBefore.fake),
                      fb: n(fakeAfter.fake),
                      peakFy: fy(briberyPeak.fy),
                      afterFy: fy(briberyAfter.fy),
                    },
                  )}
                </p>
                <p className="text-xs">
                  <Cite href={STING_ANALYSIS}>
                    {t(
                      "research.corruption.gap.sCite",
                      "Read the full analysis",
                    )}
                  </Cite>
                </p>
              </>
            }
            questionLabel={t(
              "research.corruption.gap.open",
              "The open question",
            )}
            question={t(
              "research.corruption.gap.sQuestion",
              "Does putting sting operations in the Act answer what the Supreme Court actually objected to?",
            )}
          >
            <p>
              {t(
                "research.corruption.gap.sBody",
                "The Court did not only find that the provision sat in the wrong instrument. It described investigation as the search for what actually happened, and said an investigator's work is to gather evidence of it — not to create something that did not exist and turn that into evidence. That objection is about the limit on the state manufacturing the circumstances of an offence, not about the word “sting” or the technique.",
              )}
            </p>
            <p>
              {t(
                "research.corruption.gap.sBody2",
                "Section 62(d) addresses the defect the Court identified in rule 30, which was that a regulation could not carry it. Whether it answers the deeper objection is a separate question, and it is no longer only about whether the Commission may use its own money. It is whether the legislature can authorise the state to supply the funds that create the circumstances of an offence during an investigation. The Court was not asked that, and has not answered it.",
              )}
            </p>
          </GapCallout>
        </div>
      </Block>
    </>
  );
}
