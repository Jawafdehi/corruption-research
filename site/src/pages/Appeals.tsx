import { useTranslation } from "react-i18next";

import { useFormat } from "@/lib/format";

import {
  AppealAsymmetry,
  type AppealSide,
} from "@/components/research/AppealAsymmetry";
import { AppealDecisions } from "@/components/research/AppealDecisions";
import { DataNote } from "@/components/research/DataNote";
import { GapCallout } from "@/components/research/GapCallout";
import { LegalNote, Statute } from "@/components/research/LegalNote";
import {
  Block,
  Body,
  Caveat,
  Cite,
  Eyebrow,
  Figure,
  Lede,
  Ref,
  SectionHeading,
  StatRow,
  StatTile,
  Unknown,
} from "@/components/layout/Prose";
import { CITATIONS, REPORT } from "@/data/research-corruption";

export default function Appeals() {
  const { t } = useTranslation();
  const { n, pct1, date } = useFormat();
  const { appeals, ciaa, supremeDelay } = REPORT;
  /** All-case district-court fine ledger, latest year (Supreme Court annual report). */
  const fineLast = REPORT.fineLedger[REPORT.fineLedger.length - 1];

  // The Commission's own appeal/decline decisions, from the annual reports. Kept
  // entirely separate from the Supreme Court figures: a decision has no denominator
  // here, so these are only ever reported as counts and a share of each other.
  const ciaaDecisions = appeals.ciaaDecisions;
  const decisionTotals = ciaaDecisions.reduce(
    (a, r) => ({
      appealed: a.appealed + r.appealed,
      notAppealed: a.notAppealed + r.notAppealed,
      minAppealed: Math.min(a.minAppealed, r.appealed),
      maxAppealed: Math.max(a.maxAppealed, r.appealed),
    }),
    { appealed: 0, notAppealed: 0, minAppealed: Infinity, maxAppealed: 0 },
  );
  const declinedTotal = decisionTotals.appealed + decisionTotals.notAppealed;
  const declinedPct = declinedTotal
    ? (decisionTotals.notAppealed / declinedTotal) * 100
    : 0;

  // Per trial (H1): each side counted only against the verdict it can overturn — the
  // convicted against convictions, the Commission against acquittals. Its appeals against
  // convictions (for a heavier sentence or a larger बिगो) are a different event, shown
  // as a third row. Firm links, final outcomes only; trials, not people.
  const defendant = appeals.convictedVsConviction;
  const ciaaOnAcq = appeals.governmentVsAcquittal;
  const ciaaOnConv = appeals.governmentVsConviction;
  const acq = appeals.acquittals;

  // Share of registered appeals with no final outcome yet. Surfaced before the rates,
  // not after, so the per-trial pair is read as the decided minority.
  const untracedPct = appeals.appealsAll
    ? (appeals.appealsNoFinalOutcome / appeals.appealsAll) * 100
    : 0;

  const asymSides: AppealSide[] = [
    {
      key: "defendant",
      who: t(
        "research.corruption.appeals.whoDefendant",
        "The convicted person",
      ),
      stake: t(
        "research.corruption.appeals.stakeDefendant",
        "a win clears them",
      ),
      appeals: defendant.trials,
      decided: defendant.decided,
      reversed: defendant.reversed,
    },
    {
      key: "commission",
      who: t(
        "research.corruption.appeals.whoCommissionAcq",
        "The Commission, against an acquittal",
      ),
      stake: t(
        "research.corruption.appeals.stakeCommission",
        "a win converts an acquittal into a conviction",
      ),
      appeals: ciaaOnAcq.trials,
      decided: ciaaOnAcq.decided,
      reversed: ciaaOnAcq.reversed,
    },
  ];

  const sides = [
    {
      key: "defendant",
      who: t(
        "research.corruption.appeals.whoDefendantConv",
        "The convicted person, against a conviction",
      ),
      ...defendant,
    },
    {
      key: "commissionAcq",
      who: t(
        "research.corruption.appeals.whoCommissionAcq",
        "The Commission, against an acquittal",
      ),
      ...ciaaOnAcq,
    },
    {
      key: "commissionConv",
      who: t(
        "research.corruption.appeals.whoCommissionConv",
        "The Commission, against a conviction (for a heavier outcome)",
      ),
      ...ciaaOnConv,
    },
  ];

  return (
    <>
      <Block id="appeals">
        <Eyebrow>
          {t(
            "research.corruption.appeals.eyebrow",
            "What survives the Supreme Court",
          )}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.appeals.title",
            "The Special Court's acquittals are close to final. Its convictions are not.",
          )}
        </SectionHeading>
        <Lede>
          {t(
            "research.corruption.appeals.lede2",
            "A verdict at the Special Court is not the end of a case. {{appeals}} Supreme Court appeals come from Special Court corruption trials. Co-defendants appeal on separate dockets, so the rates below count trials, not appeals or people. The two sides fare very differently when they get there — which means the trial-court conviction rate overstates how much accountability actually sticks.",
            { appeals: n(appeals.appealsAll) },
          )}
        </Lede>

        <StatRow>
          <StatTile
            value={n(appeals.appealsAll)}
            label={t(
              "research.corruption.appeals.tileTotal2",
              "Appeals registered",
            )}
            note={t(
              "research.corruption.appeals.tileTotalNote2",
              "from Special Court corruption trials",
            )}
          />
          <StatTile
            value={n(defendant.decided + ciaaOnAcq.decided)}
            label={t(
              "research.corruption.appeals.tileDecided2",
              "Trials with a decided appeal",
            )}
            note={t(
              "research.corruption.appeals.tileDecidedNote",
              "the only ones that move a rate",
            )}
          />
          <StatTile
            tone="accent"
            value={pct1(defendant.pct)}
            label={t(
              "research.corruption.appeals.tileDefendant2",
              "Convictions overturned",
            )}
            note={t(
              "research.corruption.appeals.tileDefendantNote2",
              "in full, of decided trials appealed by the convicted",
            )}
          />
          <StatTile
            value={pct1(ciaaOnAcq.pct)}
            label={t(
              "research.corruption.appeals.tileCommission2",
              "Acquittals overturned",
            )}
            note={t(
              "research.corruption.appeals.tileCommissionNote2",
              "in full, of decided trials the Commission appealed",
            )}
          />
        </StatRow>

        <Unknown
          title={t(
            "research.corruption.appeals.tracingTitle2",
            "Read every rate below against this: {{pct}} of these appeals have no final outcome yet",
            { pct: pct1(untracedPct) },
          )}
        >
          {t(
            "research.corruption.appeals.tracingBody2",
            "{{no}} of {{total}} registered appeals carry no final outcome in the records used here (collected on {{censor}}), so every rate below is computed over trials whose appeal has one. Most are still pending; some may have been decided without the outcome reaching the records. Referrals to a larger bench and adjournments are not counted as outcomes.",
            {
              no: n(appeals.appealsNoFinalOutcome),
              total: n(appeals.appealsAll),
              censor: date(supremeDelay.censorDate),
            },
          )}
        </Unknown>
      </Block>

      <Block>
        <Figure
          id="appeal-asymmetry"
          title={t(
            "research.corruption.appeals.asymTitle",
            "Every appeal each side brought, and how far it got",
          )}
          subtitle={t(
            "research.corruption.appeals.asymSubtitle2",
            "Each bar is one side's trials with an appeal on record, not just the decided ones. The hatched band is the part of the record that stops.",
          )}
          caption={t(
            "research.corruption.appeals.asymCaption2",
            "A full reversal means opposite things on the two rows, which is the point of splitting them: when the convicted person wins they walk, and when the Commission wins an acquittal becomes a conviction. Rates underneath are computed over decided trials only. Counts are of trials, never of people.",
          )}
        >
          <AppealAsymmetry
            sides={asymSides}
            wonLabel={t("research.corruption.appeals.won", "succeeded of")}
            ofDecidedLabel={t(
              "research.corruption.appeals.ofDecidedTrials",
              "{{won}} of {{decided}} decided trials ended in a full reversal",
            )}
            untraced={{
              missing: appeals.appealsNoFinalOutcome,
              total: appeals.appealsAll,
            }}
            untracedLabel={t(
              "research.corruption.appeals.untraced2",
              "Not counted above: {{missing}} of the {{total}} appeals registered ({{pct}}) have no final outcome yet.",
            )}
          />
        </Figure>
      </Block>

      <Block>
        <Figure
          title={t(
            "research.corruption.appeals.tableTitle",
            "Who appeals, and who wins",
          )}
          subtitle={t(
            "research.corruption.appeals.tableSubtitle2",
            "Full reversals as a share of trials whose appeal has been decided.",
          )}
          caption={t(
            "research.corruption.appeals.tableCaption2",
            "Direction matters: a reversal means the opposite thing depending on who brought the appeal. Where the convicted person appeals, a reversal clears them; where the Commission appeals an acquittal, a reversal convicts. The Commission's appeals against convictions seek a heavier outcome and are shown separately. A trial counts as reversed when at least one of its decided appeals ended in a full reversal. Trials with no final outcome are excluded rather than counted as losses. Counts are of trials, not of people.",
          )}
        >
          <table className="w-full min-w-[32rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th
                  scope="col"
                  className="py-2 pr-4 font-medium text-muted-foreground"
                >
                  {t("research.corruption.appeals.colWho", "Appealed by")}
                </th>
                <th
                  scope="col"
                  className="py-2 pr-4 text-right font-medium text-muted-foreground"
                >
                  {t("research.corruption.appeals.colTrials", "Trials appealed")}
                </th>
                <th
                  scope="col"
                  className="py-2 pr-4 text-right font-medium text-muted-foreground"
                >
                  {t("research.corruption.appeals.colDecided", "Decided")}
                </th>
                <th
                  scope="col"
                  className="py-2 pr-4 text-right font-medium text-muted-foreground"
                >
                  {t(
                    "research.corruption.appeals.colReversed",
                    "Full reversals",
                  )}
                </th>
                <th
                  scope="col"
                  className="py-2 text-right font-medium text-muted-foreground"
                >
                  {t("research.corruption.appeals.colRate", "Rate")}
                </th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {sides.map((s) => (
                <tr key={s.key} className="border-b border-border/60">
                  <th
                    scope="row"
                    className="py-3 pr-4 text-left font-sans font-medium text-foreground"
                  >
                    {s.who}
                  </th>
                  <td className="py-3 pr-4 text-right text-muted-foreground">
                    {n(s.trials)}
                  </td>
                  <td className="py-3 pr-4 text-right text-muted-foreground">
                    {n(s.decided)}
                  </td>
                  <td className="py-3 pr-4 text-right text-foreground">
                    {n(s.reversed)}
                  </td>
                  <td className="py-3 text-right font-semibold text-foreground">
                    {pct1(s.pct)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Figure>

        <Body>
          {t(
            "research.corruption.appeals.body2",
            "Against acquittals, {{aRev}} of {{aDecided}} trials with a decided Commission appeal ended in a full reversal, {{aRevIncl}} counting partial reversals. The convicted, across {{dDecided}} trials with a decided appeal, won a full reversal in {{dRev}}. And about one acquittal in five never reaches the Supreme Court at all: for {{noAppeal}} of the {{judgeable}} acquittals old enough to judge ({{noPct}}), no government appeal was found. Put plainly: when the Commission loses at trial, that is usually the end of it; when it wins, the verdict is considerably less secure than it looks.",
            {
              aRev: n(ciaaOnAcq.reversed),
              aDecided: n(ciaaOnAcq.decided),
              aRevIncl: n(ciaaOnAcq.reversed + ciaaOnAcq.partialOnly),
              dDecided: n(defendant.decided),
              dRev: n(defendant.reversed),
              noAppeal: n(acq.noAppeal),
              judgeable: n(acq.judgeable),
              noPct: pct1(acq.noAppealPct),
            },
          )}
        </Body>
      </Block>

      {/*
        How long the appeal itself takes. It sits here rather than with the win rates
        because it answers a different question — not who prevails, but when anyone
        finds out. Figures come from corpus_data.supreme_appeal_duration_origin
        (registered 2008-2018, origin universe), with the Kaplan-Meier median beside
        the decided-only one, which is a floor.
      */}
      <Block id="appeal-duration">
        <Eyebrow>
          {t(
            "research.corruption.delay.eyebrow",
            "How long the last stage takes",
          )}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.delay.title",
            "An appeal takes a median of {{median}} years to be decided",
            { median: supremeDelay.medianYears.toFixed(1) },
          )}
        </SectionHeading>
        <Lede>
          {t(
            "research.corruption.delay.lede3",
            "Measured from the day an appeal is registered at the Supreme Court to the day it is decided — not from the complaint, and not from the trial. Of {{n}} corruption appeals registered between {{from}} and {{to}} that have since been decided, half took at least {{median}} years to resolve, and {{over}} took more than six. Counting the appeals still open as well, the median is about {{km}} years. An appeal by a convicted person takes longer, a median of {{person}} years; one by the Commission, {{gov}}.",
            {
              n: n(supremeDelay.decided),
              from: supremeDelay.fromYear,
              to: supremeDelay.toYear,
              median: supremeDelay.medianYears.toFixed(1),
              over: pct1(supremeDelay.overSixPct),
              km: (supremeDelay.kmMedianYears ?? supremeDelay.medianYears).toFixed(1),
              person: supremeDelay.bySide.person.medianYears.toFixed(1),
              gov: supremeDelay.bySide.government.medianYears.toFixed(1),
            },
          )}
        </Lede>

        <Body>
          {t(
            "research.corruption.delay.trend2",
            "The wait has been getting longer, not shorter. Appeals decided between {{eFrom}} and {{eTo}} had been waiting a median of {{eMed}} years; those decided between {{rFrom}} and {{rTo}} had been waiting {{rMed}}. Keyed on the year of decision rather than of registration — the one window that is not cut short by appeals still outstanding, since every appeal with a decision date has a known duration. It measures how old the appeals now being cleared are, not how long one filed today will take. The stage before it has moved the other way: time to a Special Court verdict has been falling.",
            {
              eFrom: supremeDelay.earlier.from,
              eTo: supremeDelay.earlier.to,
              eMed: supremeDelay.earlier.medianYears.toFixed(1),
              rFrom: supremeDelay.recent.from,
              rTo: supremeDelay.recent.to,
              rMed: supremeDelay.recent.medianYears.toFixed(1),
            },
          )}{" "}
          <Ref to="/court-outcomes#pace-and-backlog">
            {t(
              "research.corruption.delay.trendRef",
              "Pace at the Special Court",
            )}
          </Ref>
        </Body>

        <StatRow>
          <StatTile
            value={t("research.corruption.delay.tileMedian", "{{v}} yr", {
              v: supremeDelay.medianYears.toFixed(1),
            })}
            label={t(
              "research.corruption.delay.tileMedianLabel",
              "Median wait",
            )}
            note={t(
              "research.corruption.delay.tileMedianNote",
              "half of appeals took longer",
            )}
          />
          <StatTile
            value={pct1(supremeDelay.overSixPct)}
            label={t(
              "research.corruption.delay.tileOverLabel",
              "Took more than six years",
            )}
            note={t(
              "research.corruption.delay.tileOverNote",
              "of the {{n}} decided appeals",
              {
                n: n(supremeDelay.decided),
              },
            )}
          />
          <StatTile
            value={n(supremeDelay.withoutVerdict)}
            label={t(
              "research.corruption.delay.tileOpenLabel",
              "No recorded decision",
            )}
            note={t(
              "research.corruption.delay.tileOpenNote",
              "of {{all}} appeals registered",
              {
                all: n(supremeDelay.registeredAll),
              },
            )}
          />
        </StatRow>

        <Caveat>
          {t(
            "research.corruption.delay.caveat2",
            "The decided-only median is a floor: an appeal still open is by definition a slow one. The Kaplan-Meier median of {{km}} years counts the open appeals too, assuming they behave like decided ones of the same age. Registration years after {{to}} are excluded because too few of their appeals have been decided. Counts are of appeal dockets, and co-defendants file separately: one forest-felling trial registered in 2069/70 filed {{dockets}} dockets decided on a single day; without it the median is {{without}} years.",
            {
              km: (supremeDelay.kmMedianYears ?? supremeDelay.medianYears).toFixed(1),
              to: supremeDelay.toYear,
              dockets: n(supremeDelay.withoutMassTrial.dockets),
              without: supremeDelay.withoutMassTrial.medianYears.toFixed(1),
            },
          )}
        </Caveat>

        <LegalNote label={t("research.corruption.legal.label", "What the law says")}>
          <Statute
            cite="Special Court Act 2059, s.17"
            nepali="विशेष अदालतको फैसला वा अन्तिम आदेश उपर चित्त नबुझ्ने पक्षले त्यस्तो फैसला वा अन्तिम आदेश भएको मितिले पैंतीस दिनभित्र सर्वोच्च अदालतमा पुनरावेदन गर्न सक्नेछ।"
            english={t(
              "research.corruption.legal.sc17AppealWindow",
              "A party dissatisfied with a Special Court judgment or final order may appeal to the Supreme Court within 35 days of it, extendable once by up to 15 more days for circumstances beyond the party's control (s.11).",
            )}
          />
          <Statute
            cite="Special Court Act 2059, s.16"
            english={t(
              "research.corruption.legal.sc16DisposalTargets",
              "The Special Court should generally dispose of a filed case within six months; the Supreme Court should generally dispose of an appeal, as a priority, within three months of receiving the file. Both are directory (“सामान्यतया”, generally) deadlines, not hard limits — and the measured wait on this page, a median of several years, is far past either target.",
            )}
          />
        </LegalNote>

        <DataNote
          label={t(
            "research.corruption.fulltext.label",
            "A related measured lag: the full written judgment",
          )}
        >
          <p>
            {t(
              "research.corruption.fulltext.body",
              "Once the Supreme Court announces a decision, the reasoned written judgment (पूर्णपाठ) that actually names which defendant was convicted and which acquitted is not published the same day. Our own crawl of the Supreme Court's public full-text portal, covering 77,552 decisions from 2016 to 2026, finds a median of 159 days from decision to publication among judgments with published text — a typical spread of roughly three to nine months, and a tail running past 2,000 days in a meaningful minority of cases. This is the median among what is published, not a proven floor on every decision's eventual lag: a recently decided, still-unpublished judgment could in principle be published quickly, and if enough such judgments existed they could pull the true population median below 159 days. More than a third of the decisions the portal lists as decided (29,079 of 77,552) carry no published full text at all as of this check, by the court's own \"upload pending\" flag. This figure, and the 159-day measurement, cover the Supreme Court only; no equivalent portal publishes a decided/uploaded date pair for the Special Court, so its own publication lag is unmeasured here.",
            )}
          </p>
          <p>
            {t(
              "research.corruption.fulltext.legal",
              "The Supreme Court's own Rules set a target: the full judgment should generally be ready within seven days of the oral decision, or fifteen for a case of public interest or new precedent (Supreme Court Rules 2074, Rule 91); the Special Court's own Rules point to the general criminal procedure code's 21-working-day deadline (Criminal Procedure Code 2074, s.131(5)–(6)). Both are directory targets with an escape hatch — a short-form judgment can be issued on request if the full text will be late. The measured Supreme Court figure above misses its own 7/15-day target by months to years in practice, a gap the judiciary's own Fifth Strategic Plan (2081/82–2085/86) names as a long-standing, unresolved problem; the Special Court's own compliance with its 21-day target is not measured here.",
            )}
          </p>
        </DataNote>
      </Block>

      <Block id="review-delay">
        <Eyebrow>
          {t("research.corruption.reviewDelay.eyebrow", "Meanwhile")}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.reviewDelay.title",
            "What happens to a convicted person during a multi-year wait for appeal",
          )}
        </SectionHeading>
        <Body>
          {t(
            "research.corruption.reviewDelay.lede",
            "If a Special Court conviction takes three to six years to reach a Supreme Court decision, what happens to the convicted person in the meantime? Neither the Special Court Act nor the Prevention of Corruption Act addresses this directly — the Supreme Court has said so itself — so the answer comes from the general criminal procedure code.",
          )}
        </Body>
        <LegalNote label={t("research.corruption.legal.label", "What the law says")}>
          <Statute
            cite="Supreme Court precedent, NKP decision no. 11354"
            nepali="भ्रष्टाचार मुद्दामा विशेष अदालतले प्रतिवादीलाई कसुरदार ठहर्‍याई फैसला गरेउपर यस अदालतमा पुनरावेदन गर्दा कैदमा बसी वा धरौट जमानत दिई पुनरावेदन गर्न सक्ने नसक्ने सम्बन्धमा विशेष अदालत ऐन, २०५९ वा भ्रष्टाचार निवारण ऐन, २०५९ मा कुनै कार्यविधिगत व्यवस्था गरेको देखिँदैन।"
            english={t(
              "research.corruption.legal.nkp11354Gap",
              "The Supreme Court itself holds that neither the Special Court Act nor the Prevention of Corruption Act has any procedure on whether a Special-Court-convicted person may appeal in custody or on bail/deposit. The general Criminal Procedure Code fills the gap.",
            )}
          />
          <Statute
            cite="Criminal Procedure Code 2074, s.137(1)-(2), (4), (6)"
            nepali="(१) देहायको कुनै व्यक्तिले पुनरावेदन दिँदा कैदमा बसेर दिनु पर्नेछः– (क) जन्मकैदको सजाय भएको व्यक्ति, (ख) दश वर्षभन्दा बढी कैद सजाय भएको व्यक्ति, (ग) अनुसूची–१ वा अनुसूची–२ अन्तर्गतको कसूरमा कसूरदार ठहरी तीन वर्षभन्दा बढी कैदको सजाय पाएको व्यक्ति, (घ) पुर्पक्षको लागि थुनामा वसेकोमा कसूरदार ठहरी कैद सजाय पाएको व्यक्ति, (ङ) कैदको सजाय पाएको र नेपालभित्र स्थायी बसोबास नभएको व्यक्ति। (२) उपदफा (१) मा जुनसुकै कुरा लेखिएको भए तापनि पचहत्तर वर्षमाथिको व्यक्ति वा निको नहुने वा अत्यन्त कडा रोग लागी थुनामा बस्न नसक्ने भनी नेपाल सरकारले गठन गरेको मेडिकल बोर्डबाट सिफारिस भएको व्यक्ति वा अदालतबाट पुर्पक्षको लागि थुनामा राख्न नपर्ने आदेश भई थुनामा नबसेको अवस्थामा दश वर्षसम्म कैद सजाय भएको कसूरदारले थुनामा नबसी पुनरावेदन दिने अनुमतिको लागि कारण खुलाई निवेदन गरेमा र त्यस्तो कारण मनासिब देखिएमा पुनरावेदन सुन्ने अदालतले निजसँग धरौट वा जमानत लिई पुनरावेदन गर्ने अनुमति दिन सक्नेछ। (४) उपदफा (१) र (२) मा लेखिएको व्यक्ति बाहेक अन्य व्यक्तिले फैसला बमोजिम आफूलाई भएको सजाय बापत फैसला गर्ने वा पुनरावेदन सुन्ने अदालतमा धरौट वा जमानत दिई पुनरावेदन गर्न सक्नेछ। ... (६, संशोधित २०८१) उपदफा (२) वा (४) बमोजिमको धरौट वा जमानत दिन नसकी कैदमा बसी पुनरावेदन दिने व्यक्तिको पुनरावेदनउपर त्यस्तो पुनरावेदन दर्ता भएको मितिले एक वर्षभित्र फैसला हुन सक्नेछ।"
            english={t(
              "research.corruption.legal.s137CustodyRules",
              "Appealing from custody is mandatory, not optional, for: a life sentence (a); more than 10 years (b); more than 3 years under Schedule 1/2 offences (c); ANYONE convicted after pre-trial detention, regardless of the length of the sentence (d) — a four-year sentence after pre-trial custody still requires custody on appeal; and anyone with no permanent residence in Nepal (e). The no-custody route under s.137(2) applies only to a sentence of 10 years or less, and only if the applicant is over 75, is medical-board-certified too ill for custody, or was never held pending trial by court order — and even then, release against bail/deposit is the appellate court's discretion, not automatic. Everyone else (s.137(4)) may appeal on bail/deposit as of right. s.137(6) was amended in 2081 (2024): the original required release after six months if bail/deposit could not be furnished; the amendment changed this to a permissive one year (\"सक्नेछ\", may, not \"पर्नेछ\", must) at the appellate court's discretion.",
            )}
          />
          <p className="text-foreground/75">
            {t(
              "research.corruption.legal.s137NkpNote",
              "NKP decision no. 11354 (decided 2081/09/26) applies the pre-amendment six-month/mandatory-release version of s.137(6); the 2081 amendment to the Criminal Procedure Code (certified 2081/12/18, after that decision) changed it to the permissive one-year version quoted above. A ten-year-or-less convict applying under s.137(2) today has no entitlement to automatic release after any fixed period if bail cannot be furnished — only a discretionary one after a year.",
            )}
          </p>
          <Statute
            cite="Prevention of Corruption Act 2059, s.54"
            english={t(
              "research.corruption.legal.s54Custody",
              "Requires custody for a person sentenced under the Act — but the Supreme Court's own reading (NKP 11354) holds this applies once the judgment is final, not during the pendency of the appeal itself. (Not separately re-verified against the primary text this round; the s.137 citations above were.)",
            )}
          />
          <p className="text-foreground/75">
            {t(
              "research.corruption.legal.noCompensation",
              "If the conviction is later overturned after time was served, Nepali law has no dedicated compensation right for the person. The nearest mechanism, the Crime Victim Protection Act 2075's relief fund, compensates victims of the underlying crime, not a wrongly-held defendant. Where courts have ordered compensation at all, it has been a case-by-case directive order, not a statutory entitlement — and in at least one documented case it took eight years for such an order to actually be paid.",
            )}
          </p>
          <Statute
            cite="Criminal Procedure Code 2074, s.151(2),(4) and s.161(1)"
            nepali="१५१(२) पुनरावेदन सुन्ने अदालतबाट कुनै व्यक्ति कसूरदार ठहरी वा तल्लो अदालतको फैसला उल्टी भई वा बदर भई कसूरदार ठहरेकोमा त्यसको लगत खडा गरी कार्यान्वयन गर्न सम्बन्धित जिल्ला अदालतमा फैसलाको प्रतिलिपि पठाउनु पर्नेछ। (४) ...कैद सजाय पाउने व्यक्ति अदालतमा उपस्थित रहेको भए निजलाई अदालतले कारागारमा चलान गरी पठाउनु पर्नेछ र उपस्थित भएको रहेनछ वा थुना वा कैदमा पनि बसेको रहेनछ भने निजलाई पक्राउ गरी कारागारमा बुझाउने गरी ... १६१(१) अदालतबाट फैसला हुँदा कसूरदार ठहरी कैदको सजाय पाएको व्यक्ति अनुसन्धानको सिलसिलामा हिरासत वा थुनामा बसेको भए निजलाई त्यसरी थुनामा बसेको अवधि फैसला बमोजिमको कैदमा कटाई बाँकी अवधिको लागि मात्र कैद गर्नु पर्नेछ।"
            english={t(
              "research.corruption.legal.s151s161Execution",
              "If the Supreme Court affirms the conviction, the file goes to the District Court for execution; a person present in court is taken to prison at once, and a person not present or not already held is arrested and handed to prison — so freedom on bail does not survive an adverse ruling, provided a sentence remains to be served. Pre-trial detention/custody time is credited against the sentence first (s.161(1)); if that credit already equals or exceeds the final sentence, no further imprisonment follows — there is no term left to resume. Time spent free on bail, not being custody, earns no such credit.",
            )}
          />
        </LegalNote>

        <DataNote
          label={t("research.corruption.reviewDelay.analysisLabel", "Our own analysis — not law")}
        >
          <p>
            {t(
              "research.corruption.reviewDelay.analysisBody",
              "A years-long appeal wait can cost the convicted person years of actual custody, or years of bail restrictions, before any court has reviewed the trial verdict — and if ultimately cleared, there is currently no legal entitlement to be made whole for it. The same delay also costs the public: Nepal's corruption-specific rules bar suspension, parole and pardon once a sentence is final precisely because public trust is at stake, yet for years beforehand the question of guilt itself stays open. Both harms point to the same fix — a faster appeal, not a looser or stricter custody rule in either direction.",
            )}
          </p>
        </DataNote>
      </Block>

      <Block id="appeal-decisions">
        <Eyebrow>
          {t(
            "research.corruption.appealDecisions.eyebrow",
            "Before the appeal exists",
          )}
        </Eyebrow>
        <SectionHeading>
          {t(
            "research.corruption.appealDecisions.title",
            "The Commission decides whether a loss gets appealed at all, and often decides not to",
          )}
        </SectionHeading>
        <Body>
          {t(
            "research.corruption.appealDecisions.body",
            "Everything above counts appeals that were filed. But a verdict only reaches the Supreme Court if the Commission's own meeting votes to take it there, and that meeting records both answers. Across the {{years}} fiscal years where the annual reports print the decision table, it voted to appeal {{yes}} times and voted not to appeal {{no}} times — declining in {{noPct}} of the decisions it took.",
            {
              years: n(ciaaDecisions.length),
              yes: n(decisionTotals.appealed),
              no: n(decisionTotals.notAppealed),
              noPct: pct1(declinedPct),
            },
          )}
        </Body>

        <Figure
          title={t(
            "research.corruption.appealDecisions.chartTitle",
            "The Commission's own decisions on whether to appeal, by fiscal year",
          )}
          subtitle={t(
            "research.corruption.appealDecisions.chartSubtitle",
            "Decisions recorded at Commission meetings. Above the line: appeal. Below: do not appeal.",
          )}
          caption={
            <>
              {t(
                // TODO(claims): M121 unverified — 'no reason ... and no case number' is an absence claim
                // across seven reports, not checked report by report.
                "research.corruption.appealDecisions.chartCaption",
                "A decision is not a filing, and the year a decision is taken is not the year the verdict was handed down, so these counts are never divided into the Supreme Court figures above and no success rate is built from them. The reports print no reason for any individual decision not to appeal, and no case number, so a declined appeal cannot be traced to the verdict it concerned.",
              )}{" "}
              {ciaaDecisions.map((d, i) => (
                <span key={d.fy}>
                  {i > 0 ? " · " : ""}
                  {d.fy}
                </span>
              ))}
            </>
          }
        >
          <AppealDecisions
            rows={ciaaDecisions}
            appealedLabel={t(
              "research.corruption.appealDecisions.yes",
              "Decided to appeal",
            )}
            declinedLabel={t(
              "research.corruption.appealDecisions.no",
              "Decided not to appeal",
            )}
          />
        </Figure>

        <Body>
          {t(
            "research.corruption.appealDecisions.body2",
            "The two series move independently. Decisions to appeal swing from {{min}} in one year to {{max}} in another, while decisions to decline, between {{minNo}} and {{maxNo}}, vary somewhat less. A reader should resist the obvious inference: the reports do not say how many eligible verdicts there were in any year, so a low appeal count may mean the Commission lost less, declined more, or simply met less often.",
            {
              min: n(decisionTotals.minAppealed),
              max: n(decisionTotals.maxAppealed),
              minNo: n(Math.min(...ciaaDecisions.map((r) => r.notAppealed))),
              maxNo: n(Math.max(...ciaaDecisions.map((r) => r.notAppealed))),
            },
          )}
        </Body>

        <Unknown
          title={t(
            "research.corruption.appealDecisions.unknownTitle",
            "What would make this readable",
          )}
        >
          {t(
            "research.corruption.appealDecisions.unknownBody",
            "The number of verdicts eligible for appeal in each year, which would turn these counts into a rate, and a reason recorded against each decision not to appeal. Neither appears in any annual report. Without them, the clearest statement the evidence supports is that declining to appeal is a routine outcome rather than a rare one.",
          )}
        </Unknown>

        <GapCallout
          label={t(
            "research.corruption.gap.dLabel",
            "Accountability gap · Appeals",
          )}
          title={t(
            "research.corruption.gap.dTitle2",
            "Nearly half the appeals registered have no final outcome yet",
          )}
          showsLabel={t(
            "research.corruption.gap.shows",
            "What the record shows",
          )}
          questionLabel={t("research.corruption.gap.open", "The open question")}
          question={t(
            "research.corruption.gap.dQuestion",
            "What happened to the appeals that carry no recorded outcome?",
          )}
          shows={t(
            "research.corruption.gap.dEstablishes2",
            "{{no}} of the {{total}} appeals registered — {{pct}} — carry no final outcome in the records used here. Most are still pending; Supreme Court records may hold one for some of them.",
            {
              no: n(appeals.appealsNoFinalOutcome),
              total: n(appeals.appealsAll),
              pct: pct1(untracedPct),
            },
          )}
        >
          {t(
            "research.corruption.gap.dBody",
            "Part of the gap comes from how the records are kept, not from the bench. Trial and appeal cases sit in one table with nothing joining them, so the pairing was rebuilt from the Commission's register, from judgments naming the trial case, and failing both, by matching defendant names. Anything unresolved is counted as unknown — never as a case nobody appealed, and never as a loss.",
          )}
          <p>
            {t(
              "research.corruption.gap.dNeeded",
              "A link between a trial case and its appeal in the court system. Without one, every pairing has to be rebuilt by hand and coverage can never be proved complete.",
            )}
          </p>
        </GapCallout>

        {/* Checked 2026-12-19 on the saved Supreme Court case pages
            (work/2026-11-01-research/appeal-linking/sc_detail): 1,567 appeals by
            convicted people with a firm trial link; the trial number is on none. */}
        <GapCallout
          label={t("research.corruption.gap.dLabel", "Accountability gap · Appeals")}
          title={t(
            "research.corruption.gap.traceTitle",
            "The public can't track appeals filed by convicted people",
          )}
          showsLabel={t("research.corruption.gap.shows", "What the record shows")}
          questionLabel={t("research.corruption.gap.open", "The open question")}
          question={t(
            "research.corruption.gap.traceQuestion",
            "Did the Supreme Court uphold this corruption conviction, or overturn it?",
          )}
          shows={t(
            "research.corruption.gap.traceShows",
            "People found guilty can appeal to the Supreme Court, and many do. But the Supreme Court's case page for an appeal does not say which case it comes from. We checked {{checked}} appeals that we could match to their case. Not one shows the original case number.",
            { checked: n(1567) },
          )}
        >
          {t(
            "research.corruption.gap.traceBody",
            "Each person appeals separately, so one case can turn into dozens of appeals. One forest case (069-CR-0025) has 87. The CIAA lists its own appeals, but nobody lists the appeals filed by convicted people. For example, appeal 079-CR-0158 overturned the conviction in case 077-CR-0078 in March 2026, but the appeal's page never mentions 077-CR-0078. We only found the link by reading the full judgment.",
          )}
          <p>
            {t(
              "research.corruption.gap.traceNeeded",
              "Every appeal page should show the original case number.",
            )}
          </p>
          <p className="mt-2 text-sm">
            {t("research.corruption.gap.traceRecords", "Court records:")}{" "}
            <Cite href="https://jawafdehi.org/courtcase/special/069-cr-0025">069-CR-0025</Cite>
            {" · "}
            <Cite href="https://jawafdehi.org/courtcase/special/077-cr-0078">077-CR-0078</Cite>
            {" · "}
            <Cite href="https://jawafdehi.org/courtcase/supreme/079-cr-0158">079-CR-0158</Cite>
          </p>
        </GapCallout>

        <div id="recovery-gap" className="scroll-mt-6">
          <GapCallout
            label={t(
              "research.corruption.gap.eLabel",
              "Accountability gap · Recovery",
            )}
            title={t(
              "research.corruption.gap.eTitle",
              "The money is where the record simply stops",
            )}
            showsLabel={t(
              "research.corruption.gap.shows",
              "What the record shows",
            )}
            questionLabel={t(
              "research.corruption.gap.open",
              "The open question",
            )}
            question={t(
              "research.corruption.gap.eQuestion",
              "How much of the money a court orders repaid is ever collected?",
            )}
            shows={t(
              "research.corruption.gap.eEstablishes2",
              "The Commission publishes what it demands — Rs {{bn}} billion in FY2081/82. The Supreme Court's annual report publishes the district courts' fine ledger for all case types every year — in {{fy}}, Rs {{disposed}} billion of a Rs {{ledger}} billion ledger recorded as disposed of ({{pct}}) — but nothing for corruption cases on their own. The Special Court published a partial summary in July 2026, but we found no full account of what is recovered from corruption judgments, and the court record used here carries no amount.",
              {
                bn: ciaa.damagesClaimedYearBn,
                fy: fineLast.fy,
                disposed: (fineLast.disposedRs / 1e9).toFixed(3),
                ledger: (fineLast.ledgerRs / 1e9).toFixed(3),
                pct: pct1(fineLast.disposedPct),
              },
            )}
          >
            <>
              {t(
                "research.corruption.gap.eBody2",
                "Every other stage has an institution that publishes something about corruption cases in particular. This one has no ledger for corruption cases alone. The Special Court's July 2026 summary is partial and mixes in money-laundering cases. The district courts' ledger covers every kind of case, and its “disposed of” column counts imprisonment served in lieu of payment and entries written off as well as money paid. A finding on बिगो is a legal determination; no published source says whether a rupee followed it in a corruption case. Read the blank as missing, not as zero.",
              )}{" "}
              <Cite href={CITATIONS.ciaaReports}>
                {t("research.corruption.gap.eCite", "CIAA annual reports")}
              </Cite>{" "}
              <Cite href={fineLast.sourceUrl}>
                {t(
                  "research.corruption.gap.eCiteSc",
                  "Supreme Court annual report, {{fy}}, appendix 65(क)",
                  { fy: fineLast.fy },
                )}
              </Cite>
            </>
            <p>
              {t(
                "research.corruption.gap.eNeeded",
                "A published recovery ledger keyed to case numbers. Until one exists the last stage of accountability cannot be measured at all.",
              )}
            </p>
          </GapCallout>
        </div>
      </Block>

      <Block id="others">
        <Eyebrow>{t("research.corruption.others.eyebrow", "Beyond the CIAA and the courts")}</Eyebrow>
        <SectionHeading>
          {t("research.corruption.others.title", "Others: what the public record shows, and what it doesn't")}
        </SectionHeading>

        <Body>
          {t(
            "research.corruption.others.visibilityLede",
            "A journalist or a judge can often say who was convicted in a case the same day it is decided. The public, reading only what the courts publish online, usually cannot follow the same case in the same detail. The gap is not secrecy — it is which of four separate, unlinked publications carries which piece of information.",
          )}
        </Body>
        <DataNote
          label={t("research.corruption.others.visibilityLabel", "What each published list shows")}
        >
          <p>
            {t(
              "research.corruption.others.visibilityBody",
              "The cause list (पेशी सूची) shows, the same day, that a case is listed and — once decided — a one-word case-level result (e.g. “सफाई”, acquittal); it is how a reporter at the court reports the verdict immediately. The case-detail page (मुद्दाको बिस्तृत विवरण) adds the full named list of every defendant and the judges on each hearing, also the same day. The decided-cases index adds nothing beyond that. None of these three pages ever gives a defendant-by-defendant result: in a multi-defendant case, “convicted” or “acquitted” attaches to the case as a whole, not to each name. Only the full written judgment contains who among the defendants was convicted, the court's reasoning, and the amount each must repay — and, for the Supreme Court specifically, that full text lags the decision by a measured median of about five months (see above); the Special Court's own publication lag is not separately measured here. There is also no subscription or alert service anywhere on the court's site: the Special Court's own FAQ tells a litigant to re-check the website, ask their lawyer, or ask the bench officer in person.",
            )}
          </p>
        </DataNote>

        <Body>
          {t(
            "research.corruption.others.vigilanceLede",
            "Two other bodies sit alongside the CIAA and the courts in Nepal's corruption-accountability system. Both publish their own annual reports, and both name their own gaps in their own words.",
          )}
        </Body>
        <DataNote
          label={t("research.corruption.others.vigilanceLabel", "National Vigilance Centre (राष्ट्रिय सतर्कता केन्द्र)")}
        >
          <p>
            {t(
              "research.corruption.others.vigilanceBody",
              "NVC works under the Prevention of Corruption Act's ss.37, 38, 50 and 64 and the Good Governance Act 2064 — it has no dedicated Act of its own, a gap it states in its own 24th annual report (FY2081/82): “the Centre lacks its own dedicated Act to run its work effectively.” In FY2081/82 it had 1,936 complaints on its books (606 carried in, 1,330 new) and disposed of 1,452 (75%). Against its own long-term target of resolving 90% of Hello Sarkar complaints with complainant feedback by FY2085/86, it reported a current rate of 43.29% — under half the target. Its own report lists sixteen further gaps in its own words: no law of its own, a centralised structure outgrown by rising complaint volume, no mechanism to coordinate with other anti-corruption bodies, private-sector corruption still outside its legal reach despite Nepal's UNCAC membership, and shortages of specialist and IT staff, among others.",
            )}
          </p>
        </DataNote>
        <DataNote
          label={t("research.corruption.others.agLabel", "Office of the Attorney General")}
        >
          <p>
            {t(
              "research.corruption.others.agBody",
              "The Attorney General's Office (Constitution art. 158–159) reported, for FY2080/81, 68,917 case/writ/application disposals at a 68.29% success rate, out of 132,577 total matters pleaded that year — but the public summary does not break this figure out by offence type, so no corruption-specific success rate is published. At the report's own presentation, the President of Nepal publicly pressed the Attorney General to raise the success rate and make investigation and prosecution “more scientific, effective and fact-based” — the head of state using the occasion to flag the same weakness this research documents elsewhere.",
            )}
          </p>
        </DataNote>
      </Block>
    </>
  );
}
