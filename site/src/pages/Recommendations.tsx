import { useTranslation } from "react-i18next";

import { Block, Body, Eyebrow, Lede, Ref, SectionHeading } from "@/components/layout/Prose";

/** Proposals, kept apart from the report so that the report stays findings only
 *  (damo, 27 December 2026). Every figure here is one already shown on the linked page,
 *  except the 802-case trial run, which is from the decentralisation draft. */
const RECS = [
  {"key": "small", "title": "Let small cases be handled closer to where they happen", "body": "Send complaints to one of three levels by amount and type: district teams for simple cases up to Rs 10 lakh, the CIAA's provincial offices for the middle, and its central office for Rs 1 crore and above, senior officials and complex cases. The CIAA keeps the final decision to charge. The Special Court could start by travelling to the provinces, with permanent provincial benches later.", "why": "A trial run on 802 pending cases put about 27% at district level and 38% at provincial level. The remaining 35% held about 99% of the amount claimed.", "source": "From a discussion draft prepared by Jawafdehi's team and advisers, November 2026.", "to": "/investigation"},
  {"key": "closed", "title": "Say why complaints are closed", "body": "Publish the number of complaints closed for each reason, such as duplicate, no evidence or outside the CIAA's mandate. Let the person who complained see the status and the final decision.", "why": "In 2082/83 the CIAA closed 18,210 complaints, and 623 more with advice, without a full investigation.", "source": "", "to": "/investigation"},
  {"key": "charging", "title": "Give reasons when some people are charged and others are not", "body": "When people had similar roles in the same act, record in the charge sheet why some are charged and others are left out.", "why": "In 12 judgments the Special Court cleared defendants partly because the CIAA had charged selectively.", "source": "", "to": "/prosecution"},
  {"key": "person", "title": "Show the court's result for each defendant", "body": "On the case page, show who was convicted and who was cleared, instead of one result for the whole case.", "why": "This is missing for 3,038 of 8,846 defendant records.", "source": "", "to": "/court-outcomes"},
  {"key": "link", "title": "Put the trial number on every appeal, and list all appeals", "body": "Print the Special Court case number on the Supreme Court's page. Publish one list with the state's appeals and those filed by convicted people.", "why": "We checked 1,567 appeals by convicted people. None showed the trial's case number.", "source": "", "to": "/appeals"},
  {"key": "supreme", "title": "Rebuild the lost files and give the Supreme Court room to hear cases", "body": "Publish a list of files still missing, with a date for rebuilding each one. Fill any vacant judges' posts promptly and set aside time for corruption appeals.", "why": "865 pending corruption appeals were still marked “file destroyed” in November 2026, and 730 pending appeals had never been listed.", "source": "", "to": "/appeals"},
  {"key": "owner", "title": "Make one office answer for the final result", "body": "The CIAA and the Attorney General should publish one shared record of each case, from filing to final judgment, and a yearly review of why cases were lost. Parliament could also study whether the CIAA should have its own prosecutors.", "why": "About 4 in 10 decided CIAA cases end with every defendant acquitted, and no review of the reasons is published.", "source": "", "to": "/prosecution#who-prosecutes"},
  {"key": "money", "title": "Publish how much money comes back", "body": "Report each year how much was ordered and how much was recovered in corruption cases, separately from other fines.", "why": "Today we find only a partial summary from one court.", "source": "", "to": "/appeals#recovery-gap"},
];

export default function Recommendations() {
  const { t } = useTranslation();
  const k = (s: string) => `research.corruption.rec.${s}`;
  return (
    <>
      <Block id="recommendations">
        <Eyebrow>{t(k("eyebrow"), "Recommendations")}</Eyebrow>
        <SectionHeading>{t(k("title"), "What could close the gaps")}</SectionHeading>
        <Lede>
          {t(k("lede"), "The report only states what the records show. This page is separate: it is what Jawafdehi proposes. Some steps need only a decision to publish; others need a change in the law.")}
        </Lede>
      </Block>
      {RECS.map((r, i) => (
        <Block key={r.key} id={r.key}>
          <SectionHeading>{`${t(k("n") + (i + 1), String(i + 1))}. ${t(k(`${r.key}.title`), r.title)}`}</SectionHeading>
          <Body>{t(k(`${r.key}.body`), r.body)}</Body>
          <Body>
            <strong>{t(k("why"), "Why:")}</strong> {t(k(`${r.key}.why`), r.why)}{" "}
            {r.source ? `${t(k(`${r.key}.source`), r.source)} ` : null}
            <Ref to={r.to}>{t(k("evidence"), "See the evidence")}</Ref>
          </Body>
        </Block>
      ))}
    </>
  );
}
