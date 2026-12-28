/* Real cases and the courts' own words for a finding, shown in its evidence drawer.
   `quote` is copied from the judgment (Nepali original); `en` is our translation.
   Case facts: Special Court judgments and Supreme Court case pages read 1-3 November 2026.
   Findings about closed complaints have none: the CIAA publishes no case it closes. */
(function () {
  const cc = (p, en, ne) => ({ href: "https://jawafdehi.org/courtcase/" + p, en, ne });
  const JAL = cc("special/080-cr-0047", "Court record 080-CR-0047", "अदालती अभिलेख 080-CR-0047");
  const JAL_SC = cc("supreme/081-cr-1635", "Court record 081-CR-1635", "अदालती अभिलेख 081-CR-1635");
  const WIDE = cc("special/080-cr-0145", "Court record 080-CR-0145", "अदालती अभिलेख 080-CR-0145");
  const TRANS = cc("supreme/074-cr-0496", "Court record 074-CR-0496", "अदालती अभिलेख 074-CR-0496");
  const BRIBE = [cc("special/077-cr-0078", "Trial 077-CR-0078", "सुरु मुद्दा 077-CR-0078"), cc("supreme/079-cr-0158", "Appeal 079-CR-0158", "पुनरावेदन 079-CR-0158")];
  // Jawafdehi's own page for each case: the example's title links to it.
  const pg = (slug) => "https://jawafdehi.org/case/" + slug;
  const P = { jal: pg("jalahari"), wide: pg("widebody-aircraft-purchase"), trans: pg("nea-transformer-purchase-irregularity-070-cr-0025"), bribe: pg("lagankhel-malpot-land-bribe-demand-077-cr-0078") };
  const ORD = (no) => ({ href: "https://jawafdehi.org/material/court_order/supreme." + no, en: "Full judgment", ne: "पूर्ण फैसला" });
  const X = {
    whyLost: [{
      page: pg("birendra-mahaseth-toll-irregularity-070-cr-0022"),
      title: { en: "Road toll case, Supreme Court, 2 May 2018", ne: "सडक दस्तुर मुद्दा, सर्वोच्च अदालत, २०७५ वैशाख १९" },
      quote: "प्रतिवादीहरुबाट रकम बरामद हुनु नै राजस्व रकम हिनामिना हुनु हो भनी अनुमानको भरमा कसूरदार कायम गर्न फौजदारी न्यायको मान्य सिद्धान्त विपरीत हुन जान्छ, कसूर प्रमाणित हुन स्वतन्त्र वस्तुनिष्‍ठ प्रमाणको आवश्यकता हुन्छ।",
      en: "To hold them guilty on the assumption that recovering money from the defendants is itself embezzlement of revenue goes against accepted principles of criminal justice; proving an offence needs independent, objective evidence.",
      text: { en: "Money was found, but nothing proved that it was toll revenue.", ne: "रकम भेटियो, तर त्यो सडक दस्तुरकै रकम हो भन्ने प्रमाण पुगेन।" },
      links: [ORD("072-cr-0694"), cc("supreme/072-cr-0694", "Court record 072-CR-0694", "अदालती अभिलेख 072-CR-0694")],
    }, {
      page: pg("police-custody-release-bribe-076-cr-0338"),
      title: { en: "Bribe to free a suspect, Supreme Court, 6 August 2026", ne: "हिरासतबाट छुटाउन घुस दिएको मुद्दा, सर्वोच्च अदालत, २०८३ साउन २१" },
      quote: "भ्रष्टाचारको कसुरको अनुसन्धान गर्न अधिकार क्षेत्र भएको अख्तियार दुरुपयोग अनुसन्धान आयोगबाट बाहेक अन्य निकायबाट भएको त्यस्तो बरामदी मुचुल्कालाई भ्रष्टाचारजन्य कसुरको हकमा अधिकार सम्पन्न निकाय र अधिकारीबाट भएको भनी मान्न मिल्ने देखिएन।",
      en: "A seizure record made by a body other than the CIAA, which has the authority to investigate corruption, cannot be treated as made by an authorised body and officer for a corruption offence.",
      text: { en: "The police, not the CIAA, had seized the money and written the record.", ne: "रकम बरामद गरी मुचुल्का बनाउने काम अख्तियारले होइन, प्रहरीले गरेको थियो।" },
      links: [ORD("079-cr-0489"), cc("supreme/079-cr-0489", "Court record 079-CR-0489", "अदालती अभिलेख 079-CR-0489")],
    }, {
      page: pg("kohalpur-police-bribe-attempt-075-cr-0156"),
      title: { en: "Alleged bribe offer to police in Kohalpur, Supreme Court, 2 July 2026", ne: "कोहलपुरमा प्रहरीलाई घुस दिन खोजेको भनिएको मुद्दा, सर्वोच्च अदालत, २०८३ असार १८" },
      quote: "प्रतिवादीहरुले आरोप माग दावी वमोजिमको कसूर गरेको भन्ने तथ्य प्रमाणहरुबाट स्थापित हुन सकेको अवस्था नदेखिदा निज प्रतिवादीहरुलाई आरोपित कसूरबाट सफाई दिई फैसला गर्नु पर्नेमा कसूर स्थापित भएको भनी सजाय समेत गरेको विशेष अदालतको फैसला त्रुटिपूर्ण हुँदा",
      en: "As the evidence does not establish that the defendants committed the offence charged, they should have been acquitted; the Special Court's judgment convicting and sentencing them is in error.",
      text: { en: "The court found no direct evidence beyond the police officer's own account.", ne: "प्रहरी अधिकृतको आफ्नै भनाइबाहेक प्रत्यक्ष प्रमाण नभएको अदालतले औँल्यायो।" },
      links: [ORD("077-cr-0934"), cc("supreme/077-cr-0934", "Court record 077-CR-0934", "अदालती अभिलेख 077-CR-0934")],
    }, {
      page: pg("tilathi-koiladi-saptari-bribe-075-cr-0031"),
      title: { en: "Tilathi Koiladi bribery case, Supreme Court, 27 August 2024", ne: "तिलाठी कोइलाडी घुस मुद्दा, सर्वोच्च अदालत, २०८१ भदौ ११" },
      quote: "मूलतः प्रस्तुत मुद्दामा माथि उल्लिखित संवैधानिक इजलासको फैसलाबाट बरामद मुचुल्कालाई प्रमाणमा ग्रहण गर्न नमिल्ने र सो बाहेक प्रतिवादीको कसूर पुष्टि हुने अन्य भरपर्दो प्रमाणको अभाव रहेको देखियो।",
      en: "In essence, under the Constitutional Bench's judgment mentioned above, the seizure record cannot be accepted as evidence in this case, and there is no other reliable evidence to prove the defendants' offence.",
      text: { en: "The CIAA itself had supplied the bribe money, so it could not be used as evidence.", ne: "घुसको रकम अख्तियारले नै उपलब्ध गराएको थियो, त्यसैले त्यो प्रमाणमा लाग्न सकेन।" },
      links: [ORD("077-cr-0126"), cc("supreme/077-cr-0126", "Court record 077-CR-0126", "अदालती अभिलेख 077-CR-0126")],
    }],
    lossRate: [{
      page: P.jal,
      title: { en: "Pashupatinath Jalahari gold case", ne: "पशुपतिनाथ जलहरी मुद्दा" },
      text: { en: "The CIAA said 1,491.718 grams of gold were missing. On 30 April 2024 the Special Court acquitted all three defendants. The state's appeal is pending.", ne: "अख्तियारले १,४९१.७१८ ग्राम सुन हिनामिना भएको दाबी गरेको थियो। २०८१ वैशाख १८ मा विशेष अदालतले तीनै प्रतिवादीलाई सफाइ दियो। सरकारको पुनरावेदन विचाराधीन छ।" },
      links: [JAL],
    }],
    whyAcquitted: [{
      page: P.jal,
      title: { en: "Pashupatinath Jalahari gold case, Special Court, 30 April 2024", ne: "पशुपतिनाथ जलहरी मुद्दा, विशेष अदालत, २०८१ वैशाख १८" },
      quote: "Selective prosecution जस्तो गरी उही प्रक्रियाका केही व्यक्ति उपर अभियोग लगाइएको देखिन्छ भने केहीको हकमा दाबी लिइएको पाइदैन जुन समानताको सिद्धान्त विपरित र स्वच्छ अनुसन्धानको मान्यताभन्दा विपरित देखिन्छ।",
      en: "In a manner like selective prosecution, some people in the same process appear to have been charged while no claim is found against others, which appears contrary to the principle of equality and to the norms of fair investigation.",
      text: { en: "This was one of several reasons. The court also found that the evidence did not prove the charge.", ne: "यो धेरै कारणमध्ये एक हो। प्रमाणबाट अभियोग पुष्टि नभएको पनि अदालतले ठहर गरेको थियो।" },
      links: [JAL, { href: "https://jawafdehi.org/material/court_order/special.080-cr-0047", en: "Full judgment", ne: "पूर्ण फैसला" }],
    }, {
      page: P.wide,
      title: { en: "Wide-body aircraft purchase, Special Court, 5 December 2024", ne: "वाइडबडी विमान खरिद मुद्दा, विशेष अदालत, २०८१ मंसिर २०" },
      quote: "यसरी एउटै कार्यमा संलग्न कसैलाई अभियोजन नै नगर्ने र कसैलाई अभियोजन गर्नेजस्तो चयनमुखी (selective prosecution) दृष्टिकोण अबलम्बन गरिएको देखिन्छ।",
      en: "It thus appears that a selective approach (selective prosecution) was adopted, in which some of those involved in the same act were not prosecuted at all while others were.",
      text: { en: "The charge was partly upheld in this case.", ne: "यो मुद्दामा अभियोग दाबी आंशिक ठहर भएको थियो।" },
      links: [WIDE, { href: "https://jawafdehi.org/material/court_order/special.080-cr-0145", en: "Full judgment", ne: "पूर्ण फैसला" }],
    }],
    whoConvicted: [{
      page: P.wide,
      title: { en: "Wide-body aircraft purchase", ne: "वाइडबडी विमान खरिद मुद्दा" },
      text: { en: "The court record gives one result for the whole case: “partly upheld” (आंशिक ठहर). It does not say who was convicted and who was cleared.", ne: "अदालती अभिलेखमा पूरै मुद्दाको एउटै नतिजा छ: “आंशिक ठहर”। कसलाई कसुर ठहर भयो र कसले सफाइ पायो भन्ने खुल्दैन।" },
      links: [WIDE],
    }],
    namesMissing: [{
      page: P.wide,
      title: { en: "Wide-body aircraft purchase", ne: "वाइडबडी विमान खरिद मुद्दा" },
      text: { en: "The judgment lists 32 defendants: 24 Nepalis and 8 foreign individuals and companies. The court's page names only the 24 Nepalis (checked December 2026).", ne: "फैसलामा ३२ प्रतिवादी छन्: २४ नेपाली र ८ विदेशी व्यक्ति तथा कम्पनी। अदालतको पेजमा २४ नेपालीको मात्र नाम छ (२०८३ पुसमा जाँचिएको)।" },
      links: [WIDE],
    }],
    oneWay: [{
      page: P.bribe,
      title: { en: "A bribery conviction overturned", ne: "उल्टिएको घुस मुद्दाको कसुर ठहर" },
      text: { en: "The Special Court partly upheld the charge in May 2022. In March 2026 the Supreme Court overturned the conviction of the defendant who had appealed.", ne: "विशेष अदालतले २०७९ जेठमा अभियोग आंशिक ठहर गर्‍यो। २०८२ फागुनमा सर्वोच्च अदालतले पुनरावेदन गर्ने प्रतिवादीको कसुर ठहर उल्टायो।" },
      links: BRIBE,
    }],
    noLink: [{
      page: P.bribe,
      title: { en: "An appeal that does not name its trial", ne: "सुरु मुद्दा नखुलेको पुनरावेदन" },
      text: { en: "Appeal 079-CR-0158 comes from trial 077-CR-0078, but the Supreme Court's page for it never says so. We found the link by reading the full judgment.", ne: "पुनरावेदन 079-CR-0158 मुद्दा 077-CR-0078 बाट आएको हो, तर सर्वोच्च अदालतको पेजमा यो कतै लेखिएको छैन। पूरा फैसला पढेपछि मात्र हामीले थाहा पायौँ।" },
      links: BRIBE,
    }],
    duration: [{
      page: P.trans,
      title: { en: "Electricity transformer purchase", ne: "विद्युत् ट्रान्सफर्मर खरिद मुद्दा" },
      text: { en: "The state's appeal was registered in November 2017 and decided in April 2026, more than eight years later.", ne: "सरकारको पुनरावेदन २०७४ मंसिरमा दर्ता भयो र २०८३ वैशाखमा, आठ वर्षभन्दा बढीपछि, फैसला भयो।" },
      links: [TRANS],
    }],
    hearings: [{
      page: P.trans,
      title: { en: "Electricity transformer purchase", ne: "विद्युत् ट्रान्सफर्मर खरिद मुद्दा" },
      text: { en: "This appeal was listed for hearing 58 times. The bench took it up 16 times.", ne: "यो पुनरावेदन ५८ पटक पेशीमा चढ्यो। इजलासले १६ पटक मात्र हेर्‍यो।" },
      links: [TRANS],
    }],
    neverListed: [{
      page: pg("sunsari-laukahi-school-illegal-gain-080-cr-0113"),
      title: { en: "Appeal over a Sunsari teacher's salary", ne: "सुनसरीका शिक्षकको तलब भत्ता मुद्दाको पुनरावेदन" },
      text: { en: "The government appealed the acquittal on 22 July 2025. When we read the court's page on 2 November 2026, more than 15 months later, it had never been listed for a hearing. The page did not mark its file as destroyed.", ne: "सफाइविरुद्ध सरकारको पुनरावेदन २०८२ साउन ६ मा दर्ता भयो। १५ महिनाभन्दा बढी समयपछि, २०८३ कार्तिक १६ मा हामीले अदालतको पेज हेर्दा यो एक पटक पनि पेशीमा चढेको थिएन। पेजमा मिसिल नष्ट भएको जनाइएको थिएन।" },
      links: [cc("supreme/082-cr-0142", "Court record 082-CR-0142", "अदालती अभिलेख 082-CR-0142")],
    }],
    arson: [{
      page: P.jal,
      title: { en: "File still destroyed: Pashupatinath Jalahari appeal", ne: "मिसिल अझै नष्ट: पशुपतिनाथ जलहरी मुद्दाको पुनरावेदन" },
      quote: "मिसिल नष्ट भएको",
      en: "File destroyed. (The Supreme Court's own page for the appeal, read on 2 November 2026.)",
      links: [JAL_SC],
    }, {
      page: P.trans,
      title: { en: "File rebuilt, then decided: electricity transformer purchase", ne: "मिसिल पुनः प्राप्त भएपछि फैसला भएको: विद्युत् ट्रान्सफर्मर खरिद मुद्दा" },
      quote: "मिसिल नष्ट भइ प्राप्त भएको",
      en: "File destroyed, then recovered. (Same source and date.)",
      links: [TRANS],
    }, {
      title: { en: "What the court says", ne: "अदालतको भनाइ" },
      text: { en: "In September 2026 the court's spokesperson said around 1,200 files, of all types of case, were still to be retrieved. The 865 is our count of corruption appeals alone, from the court's case pages.", ne: "सर्वोच्च अदालतका प्रवक्ताले सन् २०२६ सेप्टेम्बरमा सबै प्रकारका मुद्दाका करिब १,२०० मिसिल प्राप्त हुन बाँकी रहेको बताएका थिए। ८६५ चाहिँ अदालतका मुद्दा पेजबाट हामीले गनेका भ्रष्टाचार पुनरावेदन मात्र हुन्।" },
      links: [{ href: "https://jawafdehi.org/updates/supreme-court-fire-corruption-appeals", en: "Our article on the fire", ne: "आगजनीबारे हाम्रो लेख" }, { href: "https://english.nepalnews.com/s/feature/beyond-the-ashes-how-executive-power-is-undermining-nepals-judiciary/", en: "Nepal News, 9 September 2026", ne: "नेपाल न्युज, ९ सेप्टेम्बर २०२६" }],
    }],
  };
  Object.keys(X).forEach((k) => {
    const f = window.JW.findings.find((x) => x.key === k);
    if (f) f.examples = X[k]; else (window.JW_COPY_ERRORS = window.JW_COPY_ERRORS || []).push(k + ": example for no finding");
  });
})();
