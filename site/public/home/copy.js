/* Option 7: reader-facing copy on top of shared/findings.js.
   - `src`: each finding's source as a reader can follow it (the research data names
     internal working files; those stay in findings.js, never on the page).
   - `caveat`: bilingual, in plain words.
   - Copy fixes: one Nepali term for "full investigation" (विस्तृत अनुसन्धान, as the
     funnel uses), "सन्" on Gregorian years in Nepali, and no jargon ("median", "sting").
   Every fix names the exact text it replaces and fails loudly if that text has changed,
   so a data correction upstream can't be silently overwritten. No figure is typed here. */
(function () {
  const JW = window.JW, F = (k) => JW.findings.find((f) => f.key === k);
  const bad = [];
  function fix(key, path, from, to) {
    const parts = path.split("."), last = parts.pop();
    const o = parts.reduce((a, p) => a[p], F(key));
    // Already fixed upstream (the site's data carries the same correction): the new text is
    // there, or, for a deletion, the old text is gone.
    if (typeof o[last] === "string" && !o[last].includes(from) && (to ? o[last].includes(to) : true)) return;
    if (typeof o[last] !== "string" || !o[last].includes(from)) { bad.push(`${key}.${path}: "${from}"`); return; }
    o[last] = o[last].split(from).join(to);
  }

  const SRC = {
    tracking: ["ciaa.gov.np, live-checked 3 December 2026: the complaint form, the reference-number tracker, and a search for any outcome page", "ciaa.gov.np, सन् २०२६ डिसेम्बर ३ मा प्रत्यक्ष जाँच: उजुरी फारम, सन्दर्भ नम्बर ट्र्याकर, र नतिजा देखाउने कुनै पेजको खोजी"],
    shelved: ["CIAA 36th annual report (2082/83), page 34 (table 2.16) and page 428 (annex 3(क))", "अख्तियारको ३६औँ वार्षिक प्रतिवेदन (२०८२/८३), पृष्ठ ३४ (तालिका २.१६) र पृष्ठ ४२८ (अनुसूची ३(क))"],
    fewerInvestigated: ["CIAA annual reports, 2073/74 to 2082/83; for the share decided, the 36th report, page 36; for the protest damage, page 329", "अख्तियारका वार्षिक प्रतिवेदन, २०७३/७४ देखि २०८२/८३; फर्छ्यौट दरबारे ३६औँ प्रतिवेदन, पृष्ठ ३६; प्रदर्शनको क्षतिबारे पृष्ठ ३२९"],
    backlog: ["CIAA 36th annual report (2082/83), page 33 (table 2.15) and page 434 (annex)", "अख्तियारको ३६औँ वार्षिक प्रतिवेदन (२०८२/८३), पृष्ठ ३३ (तालिका २.१५) र पृष्ठ ४३४ (अनुसूची)"],
    afterInvestigation: ["CIAA annual reports, 2073/74 to 2082/83", "अख्तियारका वार्षिक प्रतिवेदन, २०७३/७४ देखि २०८२/८३"],
    lossRate: ["Special Court case records (downloaded 8 October 2026); CIAA 35th annual report, table 3.12", "विशेष अदालतका मुद्दाका अभिलेख (८ अक्टोबर २०२६ मा लिइएको); अख्तियारको ३५औँ वार्षिक प्रतिवेदन, तालिका ३.१२"],
    whoConvicted: ["Special Court case pages on its website (cases filed 2069/70–2082/83, verdicts to 8 October 2026), checked on 7 November 2026", "विशेष अदालतको वेबसाइटका मुद्दा पेज (२०६९/७० देखि २०८२/८३ सम्म दायर, सन् २०२६ अक्टोबर ८ सम्मका फैसला), सन् २०२६ नोभेम्बर ७ मा जाँच गरिएको"],
    namesMissing: ["Special Court judgments compared with the case pages on the court's website, read on 7 November 2026", "विशेष अदालतका फैसला र अदालतकै वेबसाइटका मुद्दा पेजको तुलना, २०८३ कार्तिक २१ मा हेरिएको"],
    whyAcquitted: ["Special Court acquittal judgments (a sample of 42, of which 31 could be used, and every judgment that mentions selective charging)", "विशेष अदालतका सफाइ फैसला (४२ को नमुना, जसमध्ये ३१ प्रयोग गर्न सकियो, र छानेर मुद्दा चलाएको उल्लेख भएका सबै फैसला)"],
    notAppealed: ["Special Court and Supreme Court case records; CIAA annual reports", "विशेष अदालत र सर्वोच्च अदालतका मुद्दाका अभिलेख; अख्तियारका वार्षिक प्रतिवेदन"],
    defAppeals: ["CIAA 36th annual report (2082/83), pages 150–172 and 303–304; Supreme Court case records linked to their trials (3 November 2026)", "अख्तियारको ३६औँ वार्षिक प्रतिवेदन (२०८२/८३), पृष्ठ १५०–१७२ र ३०३–३०४; सुरु मुद्दासँग जोडिएका सर्वोच्च अदालतका अभिलेख (२०८३ कार्तिक १७)"],
    noLink: ["Supreme Court and Special Court case records and the CIAA's case register, linked by hand (3 November 2026)", "सर्वोच्च अदालत र विशेष अदालतका मुद्दाका अभिलेख र अख्तियारको मुद्दा दर्ता, हातैले जोडिएको (३ नोभेम्बर २०२६)"],
    oneWay: ["Supreme Court case records, each appeal linked to its trial (as of 3 November 2026)", "सर्वोच्च अदालतका मुद्दाका अभिलेख, हरेक पुनरावेदन सम्बन्धित मुद्दासँग जोडिएको (३ नोभेम्बर २०२६ सम्म)"],
    whyLost: ["Supreme Court judgments that fully overturned a conviction: 16 drawn at random from 146 with a judgment text (decided 2075–2083 BS), and every appeal judgment that cites the 2021 ruling", "दोषी ठहर पूरै उल्टाएका सर्वोच्च अदालतका फैसला: फैसलाको पाठ भएका १४६ मध्ये गोलाप्रथाबाट छानिएका १६ (२०७५–२०८३ मा फैसला भएका), र सन् २०२१ को फैसला उद्धृत गर्ने सबै पुनरावेदन फैसला"],
    duration: ["Supreme Court case records, appeals registered 2064–2075 BS (2008–2018), as of 2 November 2026", "सर्वोच्च अदालतका मुद्दाका अभिलेख, २०६४–२०७५ (सन् २००८–२०१८) मा दर्ता भएका पुनरावेदन, सन् २०२६ नोभेम्बर २ सम्म"],
    hearings: ["Supreme Court case pages for corruption appeals, read on 2–3 November 2026", "भ्रष्टाचार पुनरावेदनका सर्वोच्च अदालतका मुद्दा पेज, २–३ नोभेम्बर २०२६ मा हेरिएको"],
    neverListed: ["Supreme Court case pages for pending corruption appeals, November 2026", "विचाराधीन भ्रष्टाचार पुनरावेदनका सर्वोच्च अदालतका मुद्दा पेज, नोभेम्बर २०२६"],
    arson: ["Supreme Court case pages, read on 1–2 November 2026; for all cases, court figures reported in the press and the Supreme Court statement of July 2026", "सर्वोच्च अदालतका मुद्दा पेज, १–२ नोभेम्बर २०२६ मा हेरिएको; सबै मुद्दाका लागि समाचारमा आएका अदालतका तथ्यांक र सर्वोच्च अदालतको २०८३ असारको विज्ञप्ति"],
    decisionsFell: ["Jawafdehi's count from the registration and decision dates on the Supreme Court's case pages, corruption appeals only, up to 2 November 2026", "सर्वोच्च अदालतका मुद्दा पेजमा रहेका दर्ता र फैसला मितिबाट जवाफदेहीले गरेको गणना, भ्रष्टाचार पुनरावेदन मात्र, २०८३ कार्तिक १६ सम्म"],
    recovery: ["Special Court press release, 17 July 2026, section 8, and annual report 2082/83, page 10; Supreme Court annual reports 2080/81 and 2081/82, appendix 65(क) (series from 2075/76)", "विशेष अदालतको प्रेस विज्ञप्ति, २०८३ साउन १, बुँदा ८, र वार्षिक प्रतिवेदन २०८२/८३, पृष्ठ १०; सर्वोच्च अदालतका वार्षिक प्रतिवेदन २०८०/८१ र २०८१/८२, अनुसूची ६५(क) (२०७५/७६ देखिको शृङ्खला)"],
    referred: ["CIAA 36th annual report (2082/83), page 428, annex 3(क); the same annex in the reports for 2078/79 to 2081/82. Ministries: CIAA reports for 2079/80 (page 451), 2076/77 (page xv) and 2075/76 (page xi); Home Ministry report 2079/80, page 21; Forest Ministry reports 2076/77, page 113, and 2075/76, page 49", "अख्तियारको ३६औँ वार्षिक प्रतिवेदन (२०८२/८३), पृष्ठ ४२८, अनुसूची ३(क); २०७८/७९ देखि २०८१/८२ सम्मका प्रतिवेदनको सोही अनुसूची। मन्त्रालयबारे: अख्तियारका २०७९/८० (पृष्ठ ४५१), २०७६/७७ (पृष्ठ xv) र २०७५/७६ (पृष्ठ xi) का प्रतिवेदन; गृह मन्त्रालयको २०७९/८० को प्रतिवेदन, पृष्ठ २१; वन मन्त्रालयका २०७६/७७ (पृष्ठ ११३) र २०७५/७६ (पृष्ठ ४९) का प्रतिवेदन"],
  };
  const CAVEAT = {
    afterInvestigation: ["A share of decisions, not of investigations: the CIAA made 874 decisions on the 787 full investigations it finished in 2082/83. Counted by investigation, 585 of 787 (74%) were shelved.", "यो निर्णयको अनुपात हो, अनुसन्धानको होइन: २०८२/८३ मा सम्पन्न ७८७ विस्तृत अनुसन्धानमा अख्तियारले ८७४ निर्णय गर्‍यो। अनुसन्धानका हिसाबले ७८७ मध्ये ५८५ (७४%) तामेलीमा राखिए।"],
    lossRate: ["Counts cases, not people. Years are Nepali fiscal years. The amount claimed (बिगो) is a minimum, read from the judgments.", "मुद्दा गनिएको हो, व्यक्ति होइन। वर्ष नेपाली आर्थिक वर्ष हुन्। बिगो न्यूनतम रकम हो, फैसलाबाट पढिएको।"],
    whoConvicted: ["Counts defendant entries in the court record, not identified people.", "अदालतको अभिलेखमा प्रतिवादीका प्रविष्टि गनिएको हो, पहिचान भएका व्यक्ति होइन।"],
    whyAcquitted: ["These readings of court judgments were made with AI software and have not yet been checked by a lawyer. They may contain errors; the judgment itself is the authority. A sample: 42 judgments drawn, 31 could be used. Not a national rate.", "अदालतका फैसलाको यो पढाइ एआई सफ्टवेयरको सहायताले गरिएको हो; कानुन व्यवसायीले अझै जाँच गरेका छैनन्। यसमा त्रुटि हुन सक्छ; आधिकारिक स्रोत फैसला नै हो। नमुना: ४२ फैसला लिइयो, ३१ प्रयोग गर्न सकियो। राष्ट्रिय दर होइन।"],
    whyLost: ["These readings of court judgments were made with AI software and have not yet been checked by a lawyer. They may contain errors; the judgment itself is the authority. 16 judgments drawn at random from 146: a sample, not a national rate.", "अदालतका फैसलाको यो पढाइ एआई सफ्टवेयरको सहायताले गरिएको हो; कानुन व्यवसायीले अझै जाँच गरेका छैनन्। यसमा त्रुटि हुन सक्छ; आधिकारिक स्रोत फैसला नै हो। १४६ मध्ये गोलाप्रथाबाट छानिएका १६ फैसला: नमुना मात्र, राष्ट्रिय दर होइन।"],
    decisionsFell: ["“More than half” compares with the 33% just before the fire. Compared with the 21% in the period before that, the fall is smaller. The figures show that decisions fell after the fire, not that the fire was the only cause.", "“आधाभन्दा बढी” भनेको आगजनीठीक अघिको ३३% सँगको तुलना हो। त्यसअघिको २१% सँग तुलना गर्दा गिरावट कम छ। आगजनीपछि फैसला घटेको यी अंकले देखाउँछन्, तर आगजनी नै एक मात्र कारण हो भन्ने देखाउँदैनन्।"],
    fewerInvestigated: ["This does not prove that scrutiny became weaker. Many more complaints now arrive, and some may be weak or duplicates. It is also not a steady ten-year decline: the share was 2.6% in 2073/74.", "यसले छानबिन कमजोर भएको प्रमाणित गर्दैन। उजुरी धेरै बढेका छन्, र तीमध्ये कति कमजोर वा दोहोरिएका हुन सक्छन्। यो दस वर्षदेखिको लगातार गिरावट पनि होइन: २०७३/७४ मा यो हिस्सा २.६% थियो।"],
    arson: ["The court's pages may be out of date. Of the 865 appeals marked “file destroyed”, 127 had been listed after the fire. In 102 of them the court ordered the file to be obtained. The other 25 were listed without such an order, so some files may have been rebuilt without the page being updated.", "अदालतका पेज अद्यावधिक नभएका हुन सक्छन्। “मिसिल नष्ट” जनाइएका ८६५ पुनरावेदनमध्ये १२७ आगजनीपछि पेशीमा चढेका थिए। तीमध्ये १०२ मा अदालतले मिसिल प्राप्त गर्ने आदेश दियो। बाँकी २५ त्यस्तो आदेशविनै पेशीमा चढे। त्यसैले केही मिसिल पुनर्निर्माण भइसकेर पनि पेजमा नजनाइएको हुन सक्छ।"],
    referred: ["This does not mean nothing was done. Many of these complaints may have been outside the CIAA's remit, and some ministries publish partial figures. We did not check every ministry.", "यसको अर्थ केही कारबाही भएन भन्ने होइन। धेरै उजुरी अख्तियारको क्षेत्राधिकारबाहिरका हुन सक्छन्, र केही मन्त्रालयले आंशिक तथ्यांक प्रकाशित गर्छन्। हामीले सबै मन्त्रालय जाँचेका छैनौँ।"],
    defAppeals: ["We checked the 2082/83 annual report, not everything the CIAA has published. Most of the overturned convictions were in bribery cases decided before a 2021 ruling on bribe money supplied by the CIAA.", "हामीले २०८२/८३ को वार्षिक प्रतिवेदन जाँचेका हौँ, अख्तियारका सबै प्रकाशन होइन। उल्टिएका धेरैजसो कसुर ठहर घुस मुद्दाका हुन्। ती कसुर ठहर, अख्तियारले उपलब्ध गराएको घुस रकमसम्बन्धी सन् २०२१ को फैसलाअघि नै भएका थिए।"],
    namesMissing: ["Only judgments that open with a countable list of defendants could be checked, so other omissions may exist. The wide-body case above is one we found separately.", "सुरुमै प्रतिवादीको गन्न मिल्ने सूची भएका फैसला मात्र जाँच्न सकियो, त्यसैले नाम छुटेका अरू मुद्दा पनि हुन सक्छन्। माथिको वाइडबडी मुद्दा हामीले छुट्टै भेटेका हौँ।"],
  };
  JW.findings.forEach((f) => {
    const s = SRC[f.key];
    if (!s) bad.push(`${f.key}: no reader-facing source`);
    f.src = s ? { en: s[0], ne: s[1] } : { en: "", ne: "" };
    const c = CAVEAT[f.key];
    if (f.caveat && !c) bad.push(`${f.key}: caveat not rewritten`);
    f.caveat = c ? { en: c[0], ne: c[1] } : "";
  });

  // One Nepali term for a full investigation, as on the funnel.
  fix("afterInvestigation", "headline.ne", "पूर्ण अनुसन्धानपछि", "विस्तृत अनुसन्धानपछि");
  fix("afterInvestigation", "short.ne", "पूर्ण अनुसन्धानपछिको", "विस्तृत अनुसन्धानपछिको");
  fix("afterInvestigation", "big.label.ne", "पूर्ण अनुसन्धानपछिका", "विस्तृत अनुसन्धानपछिका");
  fix("afterInvestigation", "tag.ne", "पूर्ण अनुसन्धानपछि", "विस्तृत अनुसन्धानपछि");
  fix("lossRate", "headline.ne", "पूर्ण अनुसन्धानपछि पनि", "विस्तृत अनुसन्धानपछि पनि");

  // Plain words.
  fix("lossRate", "short.en", "it rose from 1 in 4 to 1 in 2 of verdicts.", "the share rose from 1 in 4 verdicts to 1 in 2.");
  fix("lossRate", "short.ne", "यो ४ मा १ बाट २ मा १ पुग्यो।", "यो अनुपात ४ मा १ फैसलाबाट २ मा १ पुग्यो।");
  fix("lossRate", "explain", "when the sting-money ruling cleared", "when the 2021 ruling on bribe money supplied by the CIAA cleared");
  fix("lossRate", "explain", "a median 1.5 years", "a typical 1.5 years");
  fix("whyAcquitted", "short.en", "Selective charging relied on in 12 judgments.", "In 12 judgments the court relied partly on selective charging.");
  fix("whyAcquitted", "short.ne", "छानेर मुद्दा चलाएको आधार १२ फैसलामा।", "१२ फैसलामा अदालतले आंशिक रूपमा छानीछानी मुद्दा चलाएको आधार लियो।");
  fix("whyAcquitted", "viz.parts.3.en", "Sting-money ruling", "2021 ruling on bribe money supplied by the CIAA");
  fix("whyAcquitted", "viz.parts.3.ne", "स्टिङ रकमसम्बन्धी फैसला", "अख्तियारले दिएको घुस रकमसम्बन्धी सन् २०२१ को फैसला");
  fix("whyLost", "viz.foot.en", "Cites the 2021 sting ruling → overturned: 84%", "Where the appeal judgment cites the 2021 ruling, 84% of convictions were overturned");
  fix("whyLost", "viz.foot.ne", "२०२१ को स्टिङ फैसला उद्धृत → उल्टियो: ८४%", "पुनरावेदनको फैसलाले सन् २०२१ को फैसला उद्धृत गरेकामा ८४% ठहर उल्टिए");
  fix("neverListed", "short.en", "they have waited a median of 16 months.", "a typical one has waited about 16 months.");
  fix("neverListed", "short.ne", "औसत (मध्यिका) १६ महिनादेखि पर्खिरहेका।", "सामान्यतया करिब १६ महिनादेखि पर्खिरहेका छन्।");
  fix("neverListed", "explain", "They have waited a median of about 16 months", "A typical one has waited about 16 months");
  fix("hearings", "short.en", "77% of 27,855 listings ended without a hearing", "For corruption appeals registered since 2070 BS (2013), 77% of 27,855 scheduled hearings ended without the appeal being heard");
  fix("hearings", "short.ne", "२७,८५५ पेशीमध्ये ७७% मा सुनुवाइ भएन", "२०७० साल (सन् २०१३) यता दर्ता भएका भ्रष्टाचार पुनरावेदनका २७,८५५ पेशीमध्ये ७७% मा सुनुवाइ भएन");
  fix("hearings", "explain", "The next date was typically about two months later.", "The next hearing date was typically about two months later.");

  // Gregorian years are marked "सन्" in Nepali, so they can't be read as Bikram Sambat.
  fix("duration", "short.ne", "२००८–२०१८ मा दर्ता", "सन् २००८–२०१८ मा दर्ता");
  fix("duration", "big.label.ne", "२००८–२०१८ मा दर्ता", "सन् २००८–२०१८ मा दर्ता");


  // More plain-language fixes from the word-by-word pass (round 2).
  fix("oneWay", "big.label.en", "when the convicted appeal ·", "when the convicted person appeals ·");
  fix("duration", "viz.en", "Decided appeals by years taken; red: over six", "Decided appeals, by years taken to decide. Red: over six years.");
  fix("duration", "viz.ne", "फैसला भएका पुनरावेदन, लागेको वर्षअनुसार; रातो: छ वर्षभन्दा बढी", "फैसला भएका पुनरावेदन, फैसला हुन लागेको वर्षअनुसार। रातो: छ वर्षभन्दा बढी।");
  F("duration").viz.unit_en = F("duration").viz.unit_ne = ""; // now said in the caption
  // Standard spelling: फर्छ्यौट (फछ्र्यौट is an old font-conversion form).
  fix("recovery", "big.label.ne", "फछ्र्यौट", "फर्छ्यौट");
  fix("recovery", "short.ne", "फछ्र्यौट", "फर्छ्यौट");
  // Curly quotes in English running text.
  JW.findings.forEach((f) => { f.explain = f.explain.replace(/"([^"]+)"/g, "“$1”"); });


  // Card lines (round 3). Each card reads as one phrase: the big number, then what it counts,
  // so no number stands alone without its unit. The figure itself still comes from the data:
  // `v` is checked against the data's own value before the line is replaced.
  const CARD = {
    tracking: { v: ["None", "छैन"], from: "0", tag: ["We found no page that shows a complaint's final outcome", "उजुरीको अन्तिम नतिजा देखाउने पेज हामीले भेटेनौँ"] },
    shelved: { tag: ["of the complaints the CIAA decided that year were closed without a full investigation, with no reason given", "सो वर्ष अख्तियारले निर्णय गरेका उजुरी विस्तृत अनुसन्धान नगरी, कारण नखुलाई तामेलीमा"] },
    fewerInvestigated: { tag: ["of decided complaints were sent for detailed investigation (2082/83)", "उजुरी मात्र विस्तृत अनुसन्धानमा पठाइए (२०८२/८३)"] },
    backlog: { tag: ["complaints still waiting; nobody says for how long", "उजुरी अझै पर्खिरहेका; कति समयदेखि, कसैले भन्दैन"] },
    afterInvestigation: { tag: ["of the CIAA's decisions after a full investigation closed the case (2082/83)", "विस्तृत अनुसन्धानपछिका अख्तियारका निर्णयमा मुद्दा तामेली (२०८२/८३)"] },
    lossRate: { tag: ["of CIAA cases the Special Court decided: everyone acquitted", "विशेष अदालतले फैसला गरेका अख्तियारका मुद्दामा सबैलाई सफाइ"] },
    whoConvicted: { x: [/of ([\d,]+) /, /\(([०-९,]+) (?:अभियुक्त)?मध्ये\)/], tag: ["defendant records (of {x}) where the court's website does not say who was convicted", "प्रतिवादी अभिलेख ({x} मध्ये): अदालतको वेबसाइटले को दोषी ठहरियो भन्दैन"] },
    namesMissing: { tag: ["trials where the court's page leaves out at least one defendant", "मुद्दामा अदालतको पेजमा कम्तीमा एक प्रतिवादीको नाम छैन"] },
    whyAcquitted: { tag: ["judgments we read (sample of 42): the evidence did not prove the charge", "हामीले पढेका फैसलामा (४२ को नमुना): प्रमाणले अभियोग पुष्टि गरेन"] },
    oneWay: { v: ["41%", "४१%"], from: "41% · 1%", x: [/· ([\d.]+%)$/, /· ([०-९.]+%)$/], xf: "value", tag: ["of convictions are overturned when the convicted person appeals, against {x} of acquittals when the government appeals", "दोषीले पुनरावेदन गर्दा ठहर उल्टिन्छ; सरकारले पुनरावेदन गर्दा सफाइ {x} मात्र उल्टिन्छ"] },
    whyLost: { tag: ["overturned convictions we read (a sample): the Supreme Court pointed to the investigation", "हामीले पढेका उल्टिएका ठहरमा (नमुना): सर्वोच्चले अनुसन्धानलाई औँल्यायो"] },
    notAppealed: { x: [/\(([\d,]+ of [\d,]+)\)/, /\(([०-९,]+ मध्ये [०-९,]+)\)/], tag: ["of acquittals ({x}) have no government appeal on record", "सफाइ ({x}) मा सरकारी पुनरावेदन अभिलेखमा छैन"] },
    duration: { tag: ["half of Supreme Court appeals take longer than this to be decided", "सर्वोच्च अदालतमा आधा पुनरावेदनको फैसला हुन योभन्दा बढी समय लाग्छ"] },
    hearings: { tag: ["of scheduled hearings ended without the appeal being heard", "तोकिएका पेशीमा पुनरावेदनको सुनुवाइ नै भएन"] },
    neverListed: { tag: ["pending appeals never once listed for a hearing", "विचाराधीन पुनरावेदन एक पटक पनि पेशीमा नचढेका"] },
    arson: { tag: ["pending Supreme Court appeals whose case file is still missing after the 2025 arson", "सर्वोच्चका विचाराधीन पुनरावेदन जसको मिसिल २०८२ भदौ २४ को आगजनीपछि अझै फेला परेको छैन"] },
    decisionsFell: { tag: ["of pending corruption appeals decided since the fire, down from 33% in the 14 months before it", "विचाराधीन भ्रष्टाचार पुनरावेदनको मात्र फैसला आगजनीयता; त्यसअघिका १४ महिनामा ३३%"] },
    defAppeals: { tag: ["of cases where convicted defendants' appeals were decided: conviction overturned", "मुद्दामा प्रतिवादीको पुनरावेदनपछि कसुर ठहर उल्टियो"] },
    noLink: { x: [/of ([\d,]+) /, /\(([०-९,]+) मध्ये\)/], tag: ["appeals (of {x}) that cannot be traced to their trial", "पुनरावेदन ({x} मध्ये) कुन मुद्दाको हो, जोड्न सकिएन"] },
    recovery: { tag: ["No full account of what is recovered", "असुलीको पूरा हिसाब भेटिँदैन"] },
    referred: { tag: ["complaints sent to other bodies in 2082/83, with no results in the report", "उजुरी २०८२/८३ मा अरू निकायमा पठाइए, नतिजा प्रतिवेदनमा छैन"] },
  };
  JW.findings.forEach((f) => {
    const c = CARD[f.key];
    if (!c) { bad.push(`${f.key}: no card line`); return; }
    if (c.v) {
      if (f.big.value.en !== c.from) bad.push(`${f.key}: card value "${c.from}" no longer matches the data`);
      f.card = { en: c.v[0], ne: c.v[1] };
    }
    // {x}: a number taken from the data's own label (never typed here); fails loudly if absent.
    const take = (re, text) => { const m = re && text.match(re); if (!m) bad.push(`${f.key}: card number not found in its label`); return m ? m[1] : "?"; };
    f.tag = c.x
      ? { en: c.tag[0].replace("{x}", take(c.x[0], f.big[c.xf || "label"].en)), ne: c.tag[1].replace("{x}", take(c.x[1], f.big[c.xf || "label"].ne)) }
      : { en: c.tag[0], ne: c.tag[1] };
  });
  // Units, from the figure audit (FIGURES.md, round 3).
  // 3,038 / 8,846 count defendant records, not identified people (someone charged twice counts twice).
  fix("whoConvicted", "short.en", "people prosecuted", "defendant records");
  fix("whoConvicted", "short.ne", "अभियुक्त", "प्रतिवादी अभिलेख");
  fix("whoConvicted", "big.label.en", "of 8,846 people prosecuted are in cases", "of 8,846 defendant records are in cases");
  fix("whoConvicted", "big.label.ne", "जना (८,८४६ अभियुक्तमध्ये)", "प्रतिवादी अभिलेख (८,८४६ मध्ये)");
  fix("whoConvicted", "explain", "people prosecuted", "defendant records");
  fix("whoConvicted", "explain", "(about 1 in 3).", "(about 1 in 3). A person charged in two cases counts twice.");
  // 31 judgments are the usable part of a sample of 42; some of them also convicted others.
  fix("whyAcquitted", "short.en", "Of 31 acquittals read:", "Of 31 judgments with acquittals that we read (from a sample of 42):");
  fix("whyAcquitted", "short.ne", "पढिएका ३१ सफाइमा:", "पढिएका सफाइसहितका ३१ फैसलामा (४२ को नमुनाबाट):");
  fix("whyAcquitted", "big.label.en", "acquittal judgments we read said", "judgments with acquittals that we read (a sample) said");
  fix("whyAcquitted", "big.label.ne", "हामीले पढेका सफाइ फैसलामा", "हामीले पढेका सफाइसहितका फैसलामा (नमुना)");
  fix("whyAcquitted", "explain", "In the 31 acquittal judgments we read,", "In 31 judgments with acquittals that we read (from a sample of 42; the other 11 could not be used),");
  // The 16 readings say where the Supreme Court placed the failure; they do not show the trial judge made no mistake.
  fix("whyLost", "headline.en", ", not on a trial judge's mistake", "");
  fix("whyLost", "headline.ne", ", तल्लो अदालतका न्यायाधीशको गल्तीले होइन", "");

  // Figure audit (FIGURES.md): "without any investigation" overstates; screening is a kind of inquiry.
  fix("shelved", "big.label.en", "closed without any investigation", "closed without a full investigation");
  fix("shelved", "big.label.ne", "कुनै अनुसन्धान नगरी", "विस्तृत अनुसन्धान नगरी");
  fix("shelved", "headline.en", "closed before any investigation", "closed before a full investigation");
  fix("shelved", "headline.ne", "कुनै अनुसन्धानै नगरी", "विस्तृत अनुसन्धान नगरी");
  fix("shelved", "short.en", "with no investigation;", "without a full investigation;");
  fix("shelved", "short.ne", "अनुसन्धान नगरी तामेलीमा", "विस्तृत अनुसन्धान नगरी तामेलीमा");
  fix("shelved", "explain", "without investigating them,", "without a full investigation,");
  fix("afterInvestigation", "explain", "The change came in one year and has not reversed. No reason is published for any of these closures.", "The change came within two years and has not reversed. No case-by-case reason is published for these closures.");

  // Board review, 11:25 PT (facts). Numbers stay the data's own; only words change.
  const num = (x, ne) => (ne ? Number(x).toLocaleString("en-IN").replace(/[0-9]/g, (d) => "०१२३४५६७८९"[d]) : Number(x).toLocaleString("en-US"));
  const decided = F("shelved").viz.total; // complaints the CIAA decided that year (screening table)
  const SH = F("shelved").viz.parts, shN = SH[0].v, toInv = SH[2].v, FY = JW.funnel.values.fy;
  const neFy = num(0, 1) && FY.replace(/[0-9]/g, (d) => "०१२३४५६७८९"[d]);
  // 1–2. "6 in 10" is of the complaints decided, not of the new ones.
  fix("shelved", "short.en", `${num(shN)} complaints closed in ${FY}`, `${num(shN)} of the ${num(decided)} complaints decided in ${FY} were`);
  fix("shelved", "short.en", `only ${num(toInv)} went on to a full one.`, `only ${num(toInv)} were sent on for one.`);
  fix("shelved", "short.ne", `${neFy} मा ${num(shN, 1)} उजुरी`, `${neFy} मा निर्णय भएका ${num(decided, 1)} उजुरीमध्ये ${num(shN, 1)}`);
  fix("shelved", "big.label.en", `complaints closed without a full investigation in ${FY}.`, `of the complaints the CIAA decided in ${FY} were closed without a full investigation.`);
  fix("shelved", "big.label.ne", `उजुरी ${neFy} मा`, `${neFy} मा अख्तियारले निर्णय गरेका उजुरी`);
  fix("shelved", "explain", "of those it dealt with)", `of the ${num(decided)} complaints it decided that year)`);
  // The funnel's full-investigation stage counts what this card calls "sent on" only when the report gives
  // no count of completed investigations; otherwise the card says the two counts differ.
  if (JW.funnel.stages.find((s) => s.key === "investigated").count !== toInv) fix("shelved", "explain", "so nobody outside the CIAA can tell why.", `so nobody outside the CIAA can tell why. The funnel above shows ${num(JW.funnel.stages.find((s) => s.key === "investigated").count)} instead: full investigations completed that year, a different count from the ${num(toInv)} sent on.`);
  // Backlog: the 36th report's summary gives the count; the promise to clear "old complaints"
  // was in the 35th report's text, so the card says only what both show.
  // 3. "1 in 4 to 1 in 2" with the unusual year said in the same line.
  fix("lossRate", "short.en", "the share rose from 1 in 4 verdicts to 1 in 2.", "the share was about 1 in 4 before 2077/78 and about 1 in 2 since (about 4 in 10 leaving out the unusual year 2078/79).");
  fix("lossRate", "short.ne", "यो अनुपात ४ मा १ फैसलाबाट २ मा १ पुग्यो।", "यो अनुपात २०७७/७८ अघि करिब ४ मा १ थियो, त्यसयता करिब २ मा १ छ (असामान्य वर्ष २०७८/७९ छाडेर करिब १० मा ४)।");
  fix("lossRate", "viz.sub.en", "1 in 2 in 2077/78–2081/82", "1 in 2 in 2077/78–2081/82 (about 4 in 10 leaving out 2078/79)");
  fix("lossRate", "viz.sub.ne", "२०७७/७८–२०८१/८२ मा २ मा १", "२०७७/७८–२०८१/८२ मा २ मा १ (२०७८/७९ छाडेर करिब १० मा ४)");
  // 5–6. Arson: the date of the data, and the periods behind 33% and 15%.
  // 7. Recovery: by amount, which years, which courts left out.
  fix("recovery", "short.en", "about 1 in 9 of it is cleared in a year.", "in 2080/81 and 2081/82, outside one or two courts, about 1 in 9 rupees of it was disposed of in a year.");
  fix("recovery", "short.ne", "त्यसको करिब ९ मा १ भाग वर्षमा फर्छ्यौट हुन्छ।", "२०८०/८१ र २०८१/८२ मा, एक-दुई अदालत बाहेक, त्यसको करिब ९ मा १ रुपैयाँ वर्षमा फर्छ्यौट भयो।");
  fix("recovery", "big.label.en", "of the courts' fine ledger (all kinds of case) is cleared in a year.", "of the rupees in the courts' fine ledger (all kinds of case) were disposed of in a year (2080/81–2081/82).");
  fix("recovery", "big.label.ne", "अदालतको दण्ड-जरिवाना लगत (सबै मुद्दा) वर्षमा फर्छ्यौट हुन्छ।", "अदालतको दण्ड-जरिवाना लगतको रकम (सबै मुद्दा) वर्षमा फर्छ्यौट भयो (२०८०/८१–२०८१/८२)।");
  fix("recovery", "explain", "Outside one or two courts, about 1 in 9 of that ledger is disposed of in a year.", "In 2080/81 and 2081/82, about 1 in 9 rupees of that ledger was disposed of in a year, down from about 1 in 6 before. That leaves out the Kathmandu District Court, where Special Court fines are recorded, and in 2081/82 Syangja: their one-off disposals made up most of the national total.");
  // 8. Tracking: see data layer (headline-findings.json / home_build_data.py) for the
  //    live-portal correction made 2026-12-03; no copy.js patch needed any more.
  // 9. whoConvicted: the period, and what the "public page" is.
  fix("whoConvicted", "short.en", "the court's public page", "the court's website");
  fix("whoConvicted", "short.ne", "अदालतको सार्वजनिक पेजले", "अदालतको वेबसाइटले");
  fix("whoConvicted", "big.label.en", "where the public page does not say", "where the court's website does not say");
  fix("whoConvicted", "big.label.ne", "जहाँ सार्वजनिक पेजले", "जहाँ अदालतको वेबसाइटले");
  fix("whoConvicted", "explain", "The court's public case page gives", "For CIAA cases filed from 2069/70 to 2082/83 and decided by 8 October 2026, the court's case page on its website gives");
  // 10. One calendar: BS, with AD in brackets where the data are in AD.
  fix("duration", "short.en", "registered 2008–2018", "registered 2064–2075 BS (2008–2018)");
  fix("duration", "short.ne", "सन् २००८–२०१८ मा दर्ता", "२०६४–२०७५ (सन् २००८–२०१८) मा दर्ता");
  fix("duration", "big.label.en", "typical wait for a Supreme Court appeal (registered 2008–2018, counting those still open)", "Half of the appeals registered in 2064–2075 BS (2008–2018) took longer than this to be decided. Appeals still waiting are counted too.");
  fix("duration", "big.label.ne", "सर्वोच्चमा पुनरावेदनको सामान्य पर्खाइ (सन् २००८–२०१८ मा दर्ता, बाँकी समेत गन्दा)", "२०६४–२०७५ (सन् २००८–२०१८) मा दर्ता भएका आधा पुनरावेदनको फैसला हुन योभन्दा बढी समय लाग्यो। फैसला हुन बाँकी पुनरावेदन पनि यसमा गनिएका छन्।");
  fix("duration", "explain", "registered 2008–2018", "registered 2064–2075 BS (2008–2018)");
  // Nepali terms (11:25 items 14–16, 18, 24); English to match where the meaning was off.
  fix("neverListed", "short.en", "a typical one has waited about 16 months.", "half have waited about 16 months or more.");
  fix("neverListed", "short.ne", "सामान्यतया करिब १६ महिनादेखि पर्खिरहेका छन्।", "आधाभन्दा बढी करिब १६ महिना वा बढीदेखि पर्खिरहेका छन्।");
  fix("neverListed", "explain", "A typical one has waited about 16 months", "Half have waited about 16 months or more");
  fix("neverListed", "headline.en", "730 open appeals", "730 pending appeals");
  fix("neverListed", "big.label.en", "open appeals have never", "pending appeals have never");
  fix("neverListed", "short.en", "730 of 1,890 open appeals", "730 of 1,890 pending appeals");
  fix("notAppealed", "short.en", "acquittals old enough to judge", "acquittals old enough for an appeal to have been filed");
  fix("notAppealed", "explain", "acquittals old enough to judge", "acquittals old enough for an appeal to have been filed");
  fix("notAppealed", "short.ne", "हेर्न मिल्ने १,०१० सफाइमध्ये", "पुनरावेदन गर्ने समय नाघिसकेका १,०१० सफाइमध्ये");
  fix("notAppealed", "viz.parts.1.en", "Appealed (or weak link)", "Appealed (or linked on weaker evidence)");
  fix("notAppealed", "viz.parts.1.ne", "पुनरावेदन भएको (वा कमजोर लिंक)", "पुनरावेदन भएको (वा कमजोर आधारमा जोडिएको)");
  fix("hearings", "headline.ne", "तोकिएका ४ मध्ये करिब ३ पेशी हुँदैनन्", "पेशी तोकिएका ४ मध्ये करिब ३ पटक सुनुवाइ हुँदैन");
  fix("whyAcquitted", "short.en", "Of 31 judgments with acquittals that we read (from a sample of 42):", "Of 31 judgments with acquittals that we read (from a random sample of 42):");

  // "Pending", not "open", for appeals not yet decided (one word everywhere).
  fix("neverListed", "explain", "appeals still open", "appeals still pending");
  // The CIAA's own success rate: five years, so it is not read against a single year's figure.
  fix("lossRate", "explain", "(50% won in those five years) but counts a partial conviction as a win.", "(50% won over those five years, 2077/78–2081/82) but counts a partial conviction as a win. Its latest single-year figure is 51.92% (81 of 156 verdicts, 2082/83, from the 36th report's summary).");
  // The drawer for "tracking" says the same as its card.
  fix("tracking", "big.label.en", "ways to see a complaint's final outcome on the CIAA website", "pages found on the CIAA website that show a complaint's final outcome");
  fix("tracking", "big.label.ne", "अख्तियारको वेबसाइटमा उजुरीको अन्तिम नतिजा हेर्ने उपाय", "अख्तियारको वेबसाइटमा उजुरीको अन्तिम नतिजा देखाउने भेटिएका पेज");

  // One Nepali term for each thing, in every Nepali string (11:25 items 12–14, 17, 23).
  const NE_FIXES = [ [ "निर्णयमा मुद्दा तामेली", "निर्णयमध्ये तामेली" ], [ "मा कम्तीमा एक जना दोषी ठहरिए।", "मा कम्तीमा एक प्रतिवादी दोषी ठहरियो।" ], [ "मुद्दामा कम्तीमा एक जना दोषी ठहर", "मुद्दामा कम्तीमा एक प्रतिवादी दोषी ठहर" ], [ "(२,६४९ मध्ये १,६१४) मा ठहर हुन्छ।", "(२,६४९ मध्ये १,६१४) मा कम्तीमा एक प्रतिवादी दोषी ठहरिन्छ।" ], [ "अदालतको वेबसाइटले को दोषी ठहरियो भन्दैन", "अदालतको वेबसाइटले कसलाई दोषी ठहर गरियो भनेर देखाउँदैन" ], [ "सर्वोच्चले अनुसन्धानलाई", "सर्वोच्च अदालतले अनुसन्धानलाई" ], [ "सर्वोच्चमा पुनरावेदनको", "सर्वोच्च अदालतमा पुनरावेदनको" ], [ "आधाभन्दा बढीमा योभन्दा लामो", "आधामा योभन्दा लामो" ], [ "आधाभन्दा बढीले योभन्दा लामो पर्खन्छन्", "आधाले योभन्दा लामो पर्खन्छन्" ], [ "आधाभन्दा बढी करिब १६ महिना वा बढीदेखि", "आधा करिब १६ महिना वा सोभन्दा बढी समयदेखि" ], [ "कहिल्यै पेशीमा चढेनन्;", "कहिल्यै पेशीमा चढेका छैनन्;" ], [ "दोषीले पुनरावेदन गर्दा ठहर उल्टिन्छ; सरकारले पुनरावेदन गर्दा सफाइ १% मात्र उल्टिन्छ", "दोषीले पुनरावेदन गर्दा ठहर पूरै उल्टिन्छ; सरकारले पुनरावेदन गर्दा सफाइ १% मा मात्र उल्टिन्छ" ], [ "पुनरावेदन एकतर्फी: दोषी ठहर प्रायः उल्टिन्छ,", "पुनरावेदनको नतिजा एकतर्फी: दोषी ठहर धेरै उल्टिन्छन्," ], [ "उल्टिएका ठहर प्रायः अनुसन्धान र प्रमाणका कारण असफल हुन्छन्", "उल्टिएका दोषी ठहरमा प्रायः अनुसन्धान र प्रमाणकै कमजोरी कारण देखिन्छ" ], [ "पुनरावेदनको फैसलाले सन् २०२१ को फैसला उद्धृत गरेकामा ८४% ठहर उल्टिए", "पुनरावेदनको फैसलामा सन् २०२१ को फैसला उद्धृत भएका मुद्दामध्ये ८४% मा ठहर उल्टियो" ], [ "सफाइ (१,०१० मध्ये २१९) मा सरकारी पुनरावेदन अभिलेखमा छैन", "सफाइमा (१,०१० मध्ये २१९) सरकारी पुनरावेदन अभिलेखमा भेटिएन" ], [ "पुनरावेदन (४,४३० मध्ये) कुन मुद्दाको हो, जोड्न सकिएन", "पुनरावेदन (४,४३० मध्ये) विशेष अदालतको कुन मुद्दाबाट आएको हो, जोड्न सकिएन" ], [ "प्रायः अभियोग पुष्टि भएन वा अपराध नै होइन भन्छ; कहिलेकाहीँ अख्तियारले छानीछानी मुद्दा चलायो भन्छ", "प्रायः अभियोग पुष्टि नभएको वा कसुर नै नभएको भन्छ; कहिलेकाहीँ अख्तियारले छानीछानी मुद्दा चलाएको भन्छ" ], [ "कसुर नै होइन ११", "कसुर नै नभएको ११" ], [ "१२ फैसलामा अदालतले आंशिक रूपमा छानीछानी मुद्दा चलाएको आधार लियो।", "छानीछानी मुद्दा चलाएको उल्लेख भएका सबै फैसला पढ्दा १२ मा अदालतले त्यसलाई पनि सफाइको एउटा आधार बनायो।" ], [ "तल्लो अदालतलाई दोष: ०", "सुनुवाइ प्रक्रियालाई दोष: ०" ], [ "व्यक्तिगत फैसला नदेखिने", "प्रतिवादीगत नतिजा नदेखिने" ], [ "मुद्दाबाटै फैसला स्पष्ट", "मुद्दाको नतिजाबाटै स्पष्ट" ], [ "बिगो न्यूनतम रकम हो, फैसलाबाट पढिएको।", "बिगो फैसलाबाट पढिएको न्यूनतम रकम हो।" ], [ "तोकिएका पेशीमा पुनरावेदनको सुनुवाइ नै भएन", "पेशी तोकिएका पटकमध्ये पुनरावेदनको सुनुवाइ नै भएन" ], [ "तोकिएका २७,८५५ पेशीमध्ये इजलासले पुनरावेदन नहेरी सकिए", "पेशी तोकिएका २७,८५५ पटकमध्ये इजलासले पुनरावेदन नहेरिकनै पेशी सकियो" ], [ "तोकिएका २७,८५५ पेशीमध्ये ७७% मा पुनरावेदनको सुनुवाइ भएन; तीमध्ये ४ मा ३ मा कारण अदालतकै तर्फबाट थियो।", "पेशी तोकिएका २७,८५५ पटकमध्ये ७७% मा पुनरावेदनको सुनुवाइ भएन; तीमध्ये ४ मा ३ पटक कारण अदालतकै तर्फको थियो।" ], [ "सन् २०२५ सेप्टेम्बरको आगजनीपछि", "२०८२ भदौ २४ को आगजनीपछि" ], [ "र फैसला आधाभन्दा बढीले घटेको छ", "र फैसला हुने दर आधाभन्दा बढीले घटेको छ" ], [ "पुनरावेदन, सर्वोच्चमा २०८२", "पुनरावेदन, सर्वोच्च अदालतमा २०८२" ], [ "पुनरावेदनको मिसिल अझै नष्ट;", "पुनरावेदनको मिसिल नष्ट भई अझै फेला परेको छैन;" ], [ "सर्वोच्चका विचाराधीन पुनरावेदन जसको", "सर्वोच्च अदालतमा विचाराधीन पुनरावेदन, जसको" ], [ "र अख्तियारको मुद्दा दर्ता, हातैले", "र अख्तियारको मुद्दा दर्ता अभिलेख, हातैले" ], [ "मात्र सर्वोच्च अदालतपछि पनि कायम रहने ठहरमा पुग्छन्।", "मा मात्र सर्वोच्च अदालतपछि पनि दोषी ठहर कायम रहन्छ।" ], [ "पुनरावेदन नभएका सबै ठहर पनि कायम रहन्छन् भने", "पुनरावेदन नभएका सबै ठहर कायम रहन्छन् भनी मान्ने हो भने" ], [ "त्यसले हामीबाट लुकाएको कुरा", "त्यस कमीका कारण हामीले हेर्न नसकेको कुरा" ], [ "सीमाका रूपमा उल्लेख छ।", "सीमाका रूपमा उल्लेख गरिएको छ।" ], [ "अदालत लगिएका मुद्दा", "दायर गरिएका मुद्दा" ], [ "अख्तियारले विशेष अदालतमा लगेका मुद्दा", "अख्तियारले विशेष अदालतमा दायर गरेका मुद्दा" ], [ "अख्तियारले अदालत लगेका करिब १० मा ४ मुद्दा पूर्ण सफाइमा टुंगिन्छन्, विस्तृत अनुसन्धानपछि पनि", "विस्तृत अनुसन्धानपछि अख्तियारले दायर गरेका करिब १० मा ४ मुद्दामा सबै प्रतिवादीले सफाइ पाउँछन्" ], [ "कुन प्रतिवादी दोषी ठहरिए र कुन सफाइ पाए", "कुन प्रतिवादी दोषी ठहरिए र कसले सफाइ पाए" ], [ "भ्रष्टाचारका फैसलाबाट कति रकम फिर्ता आयो", "भ्रष्टाचारका फैसलाबाट कति रकम असुल भयो" ], [ "अदालतको दण्ड-जरिवाना लगतको रकम (सबै मुद्दा) वर्षमा फर्छ्यौट भयो", "अदालतको दण्ड-जरिवाना लगतको रकम (सबै प्रकारका मुद्दा) मध्ये वर्षमा फर्छ्यौट भएको अंश" ], [ "एक-दुई अदालत बाहेक", "एक-दुई अदालतबाहेक" ], [ "सन् २०२६ नोभेम्बर ७ र १० मा", "२०८३ कार्तिक २१ र २४ मा" ], [ "(सन् २०२६ नोभेम्बर १० मा", "(२०८३ कार्तिक २४ मा" ], [ "सन् २०२६ अक्टोबर ८ सम्मका", "२०८३ असोज २२ सम्मका" ], [ "सन् २०२६ नोभेम्बर ७ मा जाँच", "२०८३ कार्तिक २१ मा जाँच" ], [ "(८ अक्टोबर २०२६ मा लिइएको)", "(२०८३ असोज २२ मा लिइएको)" ], [ "(३ नोभेम्बर २०२६ सम्म)", "(२०८३ कार्तिक १७ सम्म)" ], [ "(३ नोभेम्बर २०२६)", "(२०८३ कार्तिक १७)" ], [ "१–२ नोभेम्बर २०२६ मा", "२०८३ कार्तिक १५–१६ मा" ], [ "२–३ नोभेम्बर २०२६ मा", "२०८३ कार्तिक १६–१७ मा" ], [ "पेज, नोभेम्बर २०२६", "पेज, कार्तिक २०८३" ], [ "सन् २०२६ नोभेम्बर २ सम्म", "२०८३ कार्तिक १६ सम्म" ], [ "आगजनीदेखि सन् २०२६ नोभेम्बरसम्म", "आगजनीदेखि २०८३ कार्तिकसम्म" ] ]; // from test/ne-fixes.json (NEPALI.md §2)
  const NE_TERMS = [
    [/खुला पुनरावेदन/g, "विचाराधीन पुनरावेदन"], [/पूर्ण अनुसन्धान/g, "विस्तृत अनुसन्धान"], [/अभियुक्त/g, "प्रतिवादी"], [/फछ्र्यौट/g, "फर्छ्यौट"],
    [/अख्तियारले (?:नै )?दिएको घुस रकम/g, "अख्तियारले नै उपलब्ध गराएको घुस रकम"], [/सार्वजनिक (?:मुद्दा )?पेज/g, "अदालतको वेबसाइटको मुद्दा पेज"],
  ];
  const walkNe = (o, isNe) => {
    if (!o || typeof o !== "object") return;
    for (const k of Object.keys(o)) {
      const v = o[k], ne = isNe || k === "ne" || /_ne$/.test(k);
      if (typeof v === "string" && ne) o[k] = NE_FIXES.reduce((x, [a, b]) => x.split(a).join(b), NE_TERMS.reduce((x, [a, b]) => x.replace(a, b), v));
      else if (typeof v === "object") walkNe(v, ne && k !== "en");
    }
  };
  // The CIAA's own terms for its stages (35th report, table 2.14).
  JW.stages.forEach((st) => { st.ne = st.ne.replace("छानबिन र प्रारम्भिक अनुसन्धान", "स्क्रिनिङ र प्रारम्भिक छानबिन").replace("मुद्दा चलाउने निर्णय", "मुद्दा दायर गर्ने निर्णय"); });
  JW.findings.forEach((f) => walkNe(f, false));
  // Round 6 (test/ne-fixes2.json): board decisions (कसुर ठहर, प्रति १०,०००), purna biram, headline rewrites.
  const NE_FIXES2 = [["कसलाई दोषी ठहर गरियो भनेर देखाउँदैन", "कसलाई कसुर ठहर भयो भनेर देखाउँदैन।"], ["दोषी ठहर पूरै उल्टाएका", "कसुर ठहर पूरै उल्टाएका"], ["सुनुवाइ प्रक्रियालाई दोष: ०", "विशेष अदालतको कारबाहीमा त्रुटि: ०"], ["उजुरीको के भयो भनेर पछ्याउन सक्दैन", "उजुरीको के भयो भनेर पछ्याउन सक्दैन।"], ["धेरैजसो उजुरी विस्तृत अनुसन्धान नगरी तामेलीमा राखिन्छन्, र कारण खुलाइँदैन", "धेरैजसो उजुरी विस्तृत अनुसन्धान नगरी, कारण नखुलाई तामेलीमा राखिन्छन्।"], ["विस्तृत अनुसन्धानपछि पनि अख्तियारले अहिले धेरैजसो मुद्दा चलाउनुको सट्टा तामेलीमा राख्छ", "अख्तियारले अहिले विस्तृत अनुसन्धान गरेका धेरैजसो मुद्दा पनि दायर नगरी तामेलीमा राख्छ।"], ["विस्तृत अनुसन्धानपछि अख्तियारले दायर गरेका करिब १० मा ४ मुद्दामा सबै प्रतिवादीले सफाइ पाउँछन्", "अख्तियारले विस्तृत अनुसन्धान गरी विशेष अदालतमा दायर गरेका मुद्दामध्ये करिब १० मा ४ मा सबै प्रतिवादीले सफाइ पाउँछन्।"], ["कुन प्रतिवादी दोषी ठहरिए र कसले सफाइ पाए, जनताले हेर्न सक्दैनन्", "कुन प्रतिवादीलाई कसुर ठहर भयो र कसले सफाइ पायो भन्ने जनताले हेर्न सक्दैनन्।"], ["मुद्दा चलाएको भन्छ", "मुद्दा चलाएको पनि भन्छ।"], ["प्रायः अभियोग पुष्टि नभएको वा कसुर नै नभएको भन्छ;", "प्रायः अभियोग पुष्टि नभएको वा कसुर नै नभएको भन्छ।"], ["सरकारले पुनरावेदन नै गर्दैन, र कारण सार्वजनिक गरिँदैन", "सरकारले पुनरावेदन नै गर्दैन। कारण सार्वजनिक गरिँदैन।"], ["पुनरावेदनको नतिजा एकतर्फी: दोषी ठहर धेरै उल्टिन्छन्, सफाइ लगभग कहिल्यै उल्टिँदैन", "पुनरावेदनको नतिजा एकतर्फी छ: कसुर ठहर धेरै उल्टिन्छन्, सफाइ लगभग कहिल्यै उल्टिँदैन।"], ["उल्टिएका दोषी ठहरमा प्रायः अनुसन्धान र प्रमाणकै कमजोरी कारण देखिन्छ", "उल्टिएका कसुर ठहरमा प्रायः अनुसन्धान र प्रमाणकै कमजोरी कारण देखिन्छ।"], ["पुनरावेदनमा करिब चार वर्ष लाग्छ, र चारमा एकभन्दा बढीमा छ वर्षभन्दा बढी", "पुनरावेदनको फैसला हुन करिब चार वर्ष लाग्छ। चारमध्ये एकभन्दा बढीमा छ वर्षभन्दा बढी लाग्छ।"], ["सुनुवाइ हुँदैन, प्रायः अदालतकै कारणले", "सुनुवाइ हुँदैन। प्रायः कारण अदालतकै हुन्छ।"], ["७३० विचाराधीन पुनरावेदन एक पटक पनि पेशीमा चढेका छैनन्", "७३० विचाराधीन पुनरावेदन एक पटक पनि पेशीमा चढेका छैनन्।"], ["पुनरावेदनको मिसिल छैन, र फैसला हुने दर आधाभन्दा बढीले घटेको छ", "पुनरावेदनको मिसिल छैन। फैसला हुने दर आधाभन्दा बढीले घटेको छ।"], ["विशेष अदालतदेखि पुनरावेदनसम्म पछ्याउन सक्दैनन्", "विशेष अदालतदेखि पुनरावेदनसम्म पछ्याउन सक्दैनन्।"], ["कति रकम असुल भयो, कसैले प्रकाशित गर्दैन", "कति रकम असुल भयो भन्ने कसैले प्रकाशित गर्दैन"], ["सार्वजनिक रूपमा हेर्ने कुनै उपाय छैन", "सार्वजनिक रूपमा हेर्ने कुनै उपाय छैन।"], ["कति समयदेखि, कसैले भन्दैन", "कति समयदेखि भन्ने कसैले बताउँदैन।"], ["(४२ को नमुना): प्रमाणले अभियोग पुष्टि गरेन", "(४२ को नमुना): प्रमाणले अभियोग पुष्टि गरेन।"], ["पुष्टि गरेन भनियो", "पुष्टि गरेन भनियो।"], ["सरकारी पुनरावेदन अभिलेखमा भेटिएन", "सरकारी पुनरावेदन अभिलेखमा भेटिएन।"], ["कुन मुद्दाबाट आएको हो, जोड्न सकिएन", "कुन मुद्दाबाट आएको हो भनेर जोड्न सकिएन।"], ["सफाइ १% मा मात्र उल्टिन्छ", "सफाइ १% मा मात्र उल्टिन्छ।"], ["सर्वोच्च अदालतले अनुसन्धानलाई औँल्यायो", "सर्वोच्च अदालतले अनुसन्धानलाई औँल्यायो।"], ["पटकमध्ये पुनरावेदनको सुनुवाइ नै भएन", "पटकमध्ये पुनरावेदनको सुनुवाइ नै भएन।"], ["असुली कति भयो, कसैले प्रकाशित गर्दैन", "असुली कति भयो भन्ने कसैले प्रकाशित गर्दैन।"], ["२०७६/७७ मा १६% थियो", "२०७६/७७ मा १६% थियो।"], ["अख्तियारका मुद्दामा सबै प्रतिवादीले सफाइ पाए", "अख्तियारका मुद्दामा सबै प्रतिवादीले सफाइ पाए।"], ["मुद्दामध्ये ८४% मा ठहर उल्टियो", "मुद्दामध्ये ८४% मा कसुर ठहर उल्टियो।"], ["विचाराधीनसमेत गन्दा)", "विचाराधीनसमेत गन्दा)।"], ["नहेरिकनै पेशी सकियो", "नहेरिकनै पेशी सकियो।"], ["(१,८९० को ३९%)", "(१,८९० को ३९%)।"], ["कुनै पनि मुद्दासँग जोड्न सकिएन, हातैले खोज्दा पनि", "हातैले खोज्दा पनि कुनै मुद्दासँग जोड्न सकिएन।"]];
  // Chart labels the pairs could not reach (their rendered text includes the count).
  [["lossRate", 1, "कम्तीमा एक दोषी", "कम्तीमा एकलाई कसुर ठहर"], ["hearings", 0, "नहेरिएका", "सुनुवाइ नभएका"], ["hearings", 1, "हेरिएका", "सुनुवाइ भएका"]].forEach(([k, i, a, b]) => {
    const part = F(k).viz.parts[i]; if (part.ne === a) part.ne = b; else if (part.ne !== b) bad.push(`${k}.viz.parts.${i}.ne: "${a}"`);
  });
  const EN_FIXES2 = [["Trial court blamed: 0", "Fault in the Special Court's own proceedings: 0"], ["About 4 in 10 cases the CIAA takes to court end in full acquittal, after a full investigation", "In about 4 in 10 cases the CIAA files in the Special Court after a full investigation, every defendant is acquitted"]];
  const walk2 = (o, isNe) => { if (!o || typeof o !== "object") return; for (const k of Object.keys(o)) { const v = o[k], ne = isNe || k === "ne" || /_ne$/.test(k);
    if (typeof v === "string") o[k] = (ne ? NE_FIXES2 : EN_FIXES2).reduce((x, [a, b]) => x.split(a).join(b), v); else if (typeof v === "object") walk2(v, ne && k !== "en"); } };
  JW.findings.forEach((f) => walk2(f, false)); JW.stages.forEach((st) => walk2(st, false));
  // Round 7 (test/ne-fixes3.json): उजुरी before filing, कसुर ठहर भएका प्रतिवादी, कसुर ठहर.
  const NE_FIXES3 = [["अख्तियारले अहिले विस्तृत अनुसन्धान गरेका धेरैजसो मुद्दा पनि दायर नगरी तामेलीमा राख्छ।", "विस्तृत अनुसन्धान सकिएका धेरैजसो उजुरी पनि अख्तियारले मुद्दा दायर नगरी तामेलीमा राख्छ।"], ["निर्णयमध्ये मुद्दा तामेली", "निर्णयमध्ये उजुरी तामेली"], ["१६% मा मुद्दा तामेलीमा", "१६% मा उजुरी तामेलीमा"], ["तामेलीमा राखिएका मुद्दाको मुद्दागत कारण", "तामेलीमा राखिएका उजुरीको उजुरीगत कारण"], ["२३० मुद्दामा ठहर पूरै", "२३० मुद्दामा कसुर ठहर पूरै"], ["दोषीले पुनरावेदन गर्दा ठहर उल्टियो", "कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा कसुर ठहर उल्टियो"], ["दोषीको पुनरावेदन: ठहर उल्टियो", "कसुर ठहर भएका प्रतिवादीको पुनरावेदन: कसुर ठहर उल्टियो"], ["दोषीले पुनरावेदन गर्दा ठहर पूरै उल्टिन्छ", "कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा कसुर ठहर पूरै उल्टिन्छ"], ["पढिएका १६ उल्टिएका ठहरमा", "पढिएका १६ उल्टिएका कसुर ठहरमा"], ["पढेका उल्टिएका ठहरमा सर्वोच्च", "पढेका उल्टिएका कसुर ठहरमा सर्वोच्च"], ["पढेका उल्टिएका ठहरमा (नमुना)", "पढेका उल्टिएका कसुर ठहरमा (नमुना)"], ["मुद्दामा कम्तीमा एक जना दोषी ठहर", "मुद्दामा कम्तीमा एक प्रतिवादीलाई कसुर ठहर"], ["एक जना दोषी ठहरिए", "एक जना प्रतिवादी कसुरदार ठहरिए"], ["१,६१४) मा ठहर हुन्छ", "१,६१४) मा कसुर ठहर हुन्छ"], ["दोषीले पुनरावेदन गर्दा ५९%", "कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा ५९%"], ["३३७) मा ठहर कायम रहन्छ", "३३७) मा कसुर ठहर कायम रहन्छ"], ["कायम रहने ठहरमा पुग्छन्", "कायम रहने कसुर ठहरमा पुग्छन्"], ["सर्वोच्च अदालत: दोषीले पुनरावेदन गर्दा फैसला", "सर्वोच्च अदालत: कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा फैसला"], ["(५९%) मा ठहर कायम रह्यो", "(५९%) मा कसुर ठहर कायम रह्यो"], ["नभएका सबै ठहर पनि", "नभएका सबै कसुर ठहर पनि"], ["ठहर पुनरावेदनपछि पनि कायम", "कसुर ठहर पुनरावेदनपछि पनि कायम"], ["ठहरमा पुनरावेदन अभिलेखमा छ), अन्त", "कसुर ठहरमा पुनरावेदन अभिलेखमा छ), अन्त"]];
  const walk3 = (o, isNe) => { if (!o || typeof o !== "object") return; for (const k of Object.keys(o)) { const v = o[k], ne = isNe || k === "ne" || /_ne$/.test(k);
    if (typeof v === "string" && ne) o[k] = NE_FIXES3.reduce((x, [a, b]) => x.split(a).join(b), v); else if (typeof v === "object") walk3(v, ne && k !== "en"); } };
  JW.findings.forEach((f) => walk3(f, false)); JW.stages.forEach((st) => walk3(st, false));
  // Julius, 13:20 PT: one word for recovery (असुली), and the officials' register (सर्वसाधारण).
  const NE_FIXES4 = [["जनताले", "सर्वसाधारणले"]];
  const walk4 = (o, isNe) => { if (!o || typeof o !== "object") return; for (const k of Object.keys(o)) { const v = o[k], ne = isNe || k === "ne" || /_ne$/.test(k);
    if (typeof v === "string" && ne) o[k] = NE_FIXES4.reduce((x, [a, b]) => x.split(a).join(b), v); else if (typeof v === "object") walk4(v, ne && k !== "en"); } };
  JW.findings.forEach((f) => walk4(f, false));
  // Every Nepali headline is a sentence and ends in । (the recovery one could not be reached by a pair).
  JW.findings.forEach((f) => { if (!/[।?]$/.test(f.headline.ne)) f.headline.ne += "।"; });
  JW.stages.forEach((st) => walkNe(st, false));

  if (bad.length) { console.error("copy.js: text no longer matches the data:\n" + bad.join("\n")); window.JW_COPY_ERRORS = bad; }
})();
