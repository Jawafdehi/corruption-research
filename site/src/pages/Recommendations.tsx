import { useTranslation } from "react-i18next";

import { Block, Body, Cite, Eyebrow, Lede, Ref, SectionHeading } from "@/components/layout/Prose";
import groups from "@/data/recommendations.json";

type Text = { en: string; ne: string };
type Item = {
  key: string;
  title: Text;
  body?: Text;
  points?: Text[];
  link?: Text & { href: string };
  why?: Text;
  /** The home-page finding this rests on. */
  gap?: string;
  /** A report page, when no single finding holds the evidence. */
  to?: string;
};
type Group = { key: string; title: Text; note?: Text; items: Item[] };

/** Proposals, kept apart from the report so that the report stays findings only.
 *  The text is in data/recommendations.json, which the home page's short section also uses;
 *  scripts/check_home_copy.mjs checks its figures. */
export default function Recommendations() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as keyof Text;
  const k = (s: string) => `research.corruption.rec.${s}`;
  const evidence = t(k("evidence"), "See the evidence");
  return (
    <>
      <Block id="recommendations">
        <Eyebrow>{t(k("eyebrow"), "Recommendations")}</Eyebrow>
        <SectionHeading>{t(k("title"), "What could close the gaps")}</SectionHeading>
        <Lede>
          {t(k("lede"), "The report only states what the records show. This page is separate: it is what Jawafdehi proposes, grouped by who would act. Some steps need only a decision to publish; others need a change in the law.")}
        </Lede>
      </Block>
      {(groups as Group[]).map((g) => (
        <Block key={g.key} id={g.key}>
          <SectionHeading>{g.title[lang]}</SectionHeading>
          {g.note ? <Body>{g.note[lang]}</Body> : null}
          <ol className="mt-6 max-w-3xl space-y-8">
            {g.items.map((r, i) => (
              <li key={r.key} id={r.key} className="scroll-mt-6 border-t border-border pt-5">
                <h3 className="font-display text-lg font-bold leading-snug text-foreground md:text-xl">
                  {`${(i + 1).toLocaleString(lang === "ne" ? "ne-NP-u-nu-deva" : "en")}. ${r.title[lang]}`}
                </h3>
                {r.body ? <Body>{r.body[lang]}</Body> : null}
                {r.points ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground/80 md:text-base md:leading-7">
                    {r.points.map((p) => <li key={p.en}>{p[lang]}</li>)}
                  </ul>
                ) : null}
                {r.link ? <Body><Cite href={r.link.href}>{r.link[lang]}</Cite></Body> : null}
                {r.why ? (
                  <Body>
                    <strong>{t(k("why"), "Why:")}</strong> {r.why[lang]}{" "}
                    {r.to ? <Ref to={r.to}>{evidence}</Ref> : null}
                    {r.gap ? (
                      <a className="font-medium text-accent underline underline-offset-2" href={`${import.meta.env.BASE_URL}?lang=${lang}#f=${r.gap}`}>
                        {evidence}
                      </a>
                    ) : null}
                  </Body>
                ) : null}
              </li>
            ))}
          </ol>
        </Block>
      ))}
    </>
  );
}
