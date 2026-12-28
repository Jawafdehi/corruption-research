import { useTranslation } from "react-i18next";

import { Cite } from "@/components/layout/Prose";
import { LegalNote, Statute } from "@/components/research/LegalNote";

/** Who decides to charge, and who argues the case, where a body investigates corruption.
 *  Read from each country's law or the body's own site, 27 December 2026; not a legal review. */
const ROWS = [
  ["id", "Indonesia (KPK)", "Yes. The law gives it investigation and prosecution.", "Law 19 of 2019, art. 6", "https://cms.kpk.go.id/storage/3900/UU-Nomor-19-Tahun-2019.pdf"],
  ["bd", "Bangladesh (ACC)", "Yes. The law gives it its own prosecution unit.", "ACC Act 2004, s. 33", "https://faolex.fao.org/docs/pdf/bgd202854.pdf"],
  ["ph", "Philippines (Ombudsman)", "Yes, through its own Special Prosecutor.", "Republic Act 6770, s. 11", "https://www.ombudsman.gov.ph/docs/republicacts/Republic_Act_No_6770.pdf"],
  ["lk", "Sri Lanka (CIABOC)", "Yes. The Commission directs its Director-General to start the case.", "Act 9 of 2023, s. 65", "https://documents.gov.lk/api/content-file-proxy?file=/act-content/09-2023_E_1784552872.pdf"],
  ["in", "India (Lokpal)", "Yes. The law provides for its own prosecution wing.", "Lokpal Act 2013, s. 12", "https://upload.indiacode.nic.in/view-casepdf?type=act&id=AC_CEN_26_36_00014_201401_1517807327889"],
  ["my", "Malaysia (MACC)", "Only by or with the consent of the Public Prosecutor.", "MACC Act 2009, s. 58", "https://www.dhl.com/content/dam/dhl/local/my/core/documents/pdf/my-core-addinfo-macc-act-2009-09012019.pdf"],
  ["hk", "Hong Kong (ICAC)", "No. The Secretary for Justice must consent and is responsible for the prosecution.", "OECD review, 2011", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2011/02/the-criminalisation-of-bribery-in-asia-and-the-pacific_g1g126ea/9789264097445-en.pdf"],
  ["ke", "Kenya (EACC)", "No. It recommends; the Director of Public Prosecutions decides and prosecutes.", "EACC", "https://eacc.go.ke/en/default/faq/does-the-commission-have-power-to-prosecute-cases-it-investigates/"],
] as const;

export function ProsecutionModels() {
  const { t } = useTranslation();
  const k = (s: string) => `research.corruption.models.${s}`;
  const cell = "break-words px-2 md:px-3 py-2.5 text-left align-top text-sm leading-6";
  return (
    <section id="who-prosecutes" className="mt-10 scroll-mt-6">
      <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
        {t(k("title"), "The CIAA files the case, but it usually does not argue it")}
      </h3>
      <p className="mt-3 max-w-3xl text-base leading-7 text-foreground/90">
        {t(k("body"), "The CIAA decides whether to charge and files in its own name. Government attorneys, who work under the Attorney General, or lawyers the CIAA appoints in coordination with that office, then argue the case. We found no public record in which the two offices together show each case from filing to its final result.")}
      </p>
      <LegalNote label={t(k("lawLabel"), "What the law says")}>
        <Statute
          cite={t(k("cite"), "CIAA Act 2048, s. 35(2)")}
          nepali="उपदफा (१) बमोजिम दायर भएको मुद्दाको बहस, पैरवी तथा प्रतिरक्षा सरकारी वकील वा आयोगले महान्यायाधिवक्ताको कार्यालयसँग समन्वय गरी नियुक्त गरेको कानून व्यवसायीबाट हुनेछ ।"
          english={t(k("english"), "A case is argued by a government attorney, or by a lawyer the CIAA appoints in coordination with the Office of the Attorney General.")}
        />
        <p>
          <Cite href="https://www.moljpa.gov.np/public/uploads/b9a7d08d-0e8f-419a-8ea7-d4e00df8fdca.pdf">{t(k("act"), "The Act")}</Cite>
          {" · "}
          {t(k("bill"), "A 2076 amendment bill would have given this work to government attorneys, with other lawyers only in addition. It lapsed when the House was dissolved in Bhadra 2082.")}{" "}
          <Cite href="https://na.parliament.gov.np/np/bills/W9047zf6">{t(k("billLink"), "Bill record")}</Cite>
        </p>
      </LegalNote>
      <h4 className="mt-8 font-display text-lg font-bold text-foreground">
        {t(k("tableTitle"), "Can an anti-corruption body prosecute? In some countries, yes")}
      </h4>
      <div className="chart-scroll mt-3 overflow-x-auto rounded-lg border border-border bg-[hsl(var(--surface))]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border">
              {[t(k("col1"), "Country and body"), t(k("col2"), "Can it prosecute its own cases?"), t(k("col3"), "Source")].map((h) => (
                <th key={h} scope="col" className={`${cell} font-semibold text-muted-foreground`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([id, name, answer, source, href]) => (
              <tr key={id} className="border-b border-border/60 last:border-0">
                <th scope="row" className={`${cell} font-semibold text-foreground`}>{t(k(`${id}.name`), name)}</th>
                <td className={`${cell} text-foreground/85`}>{t(k(`${id}.answer`), answer)}</td>
                <td className={cell}><Cite href={href}>{source}</Cite></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        {t(k("note"), "This shows what the laws provide, not which model works better. Read on 27 December 2026 and not yet checked by a lawyer; later amendments may not be reflected.")}
      </p>
    </section>
  );
}
