// Nepali (ne) catalogue for the corruption-accountability dashboard.
//
// ─────────────────────────────────────────────────────────────────────────────
// UNREVIEWED FIRST PASS — NOT CLEARED FOR PUBLICATION
//
// This is a machine-authored translation that has NOT been read by a Nepali
// speaker. It carries the same status as the Nepali copy on the main site's
// research route, which is excluded from publication for exactly this reason.
// The language toggle surfaces it with a visible "unreviewed" marker.
//
// Before this ships without that marker, a Nepali-speaking reviewer needs to go
// through it — with particular attention to:
//   · the legal vocabulary (see below): are these the terms the court and the
//     Commission actually use in their own Nepali, or merely intelligible ones?
//   · register — the English is plain, declarative reporting prose, and the
//     Nepali should be too, not the heavier formal register of a court order;
//   · the caveats, which are the most load-bearing sentences on the site. A
//     caveat that is softened in translation is worse than no caveat.
//
// Terms below are lifted from the court's own records via `corpus_data.py`
// rather than translated, so they match what a reader sees on a cause list:
//   ठहर · आंशिक ठहर · सफाई — the three dispositions (full / partial / acquittal)
//   and the thirteen charge families in that file's `CHARGE_LABELS`.
// Keep it that way: these are quoted vocabulary, not free translation.
//
// Keys with no entry here fall back to the English default at the call site, so
// a partial catalogue degrades to mixed-language rather than to blanks.
// ─────────────────────────────────────────────────────────────────────────────

export const ne: Record<string, string> = {
  // --- chrome ---------------------------------------------------------------
  "research.corruption.site.eyebrow": "जवाफदेही अनुसन्धान",
  "research.corruption.site.title": "भ्रष्टाचारमा जवाफदेही",

  "research.corruption.nav.overview": "सारांश",
  "research.corruption.nav.overviewBlurb": "जवाफदेही कहाँ हराउँछ",
  "research.corruption.nav.outcomes": "फैसला",
  "research.corruption.nav.outcomesBlurb": "अदालतले के निर्णय गर्छ",
  "research.corruption.nav.overTime": "समयक्रम",
  "research.corruption.nav.overTimeBlurb": "मुद्दाको चाप कसरी चल्यो",
  "research.corruption.nav.benches": "इजलास",
  "research.corruption.nav.benchesBlurb": "कसले निर्णय गर्छ, कति छिटो",
  "research.corruption.nav.highlights": "मुख्य निष्कर्ष",
  "research.corruption.nav.report": "प्रतिवेदन",
  "research.corruption.nav.investigation": "अनुसन्धान",
  "research.corruption.nav.prosecution": "अभियोजन",
  "research.corruption.nav.courtOutcomes": "अदालतको फैसला",
  "research.corruption.hl.f6Caption3": "सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्मको मध्यिका समय, २०६४–२०७५ (सन् २००८–२०१८) मा दर्ता भएका पुनरावेदनका लागि, विचाराधीनसमेत गन्दा: आधाले योभन्दा लामो समय लिन्छन्। पूरै मुद्दाको अवधि होइन।",
  "research.corruption.nav.highlightsBlurb": "अनुसन्धानले के भेट्टायो",
  "research.corruption.nav.reportBlurb": "पूरा प्रतिवेदन, चरण-चरण",
  "research.corruption.nav.investigationBlurb": "उजुरीदेखि अभियोगसम्म",
  "research.corruption.nav.prosecutionBlurb": "केमा मुद्दा दायर हुन्छ",
  "research.corruption.nav.courtOutcomesBlurb": "अदालतले के फैसला गर्छ",
  "research.corruption.nav.appeals": "पुनरावेदन",
  "research.corruption.nav.appealsBlurb": "सर्वोच्चमा के टिक्छ",
  "research.corruption.nav.method": "विधि",
  "research.corruption.nav.methodBlurb": "स्रोत, सीमा र प्रमाण",
  "research.corruption.nav.home": "गृहपृष्ठ",
  "research.corruption.doc.title": "जवाफदेहिता कहाँ चुहिन्छ",
  "research.corruption.doc.site": "जवाफदेही इनिशिएटिभ",
  // /highlights "headline findings": the findings' own words come from the home page's data.
  "research.corruption.hf.eyebrow": "मुख्य निष्कर्ष",
  "research.corruption.hf.title": "उजुरीदेखि रकम असुलीसम्म, जवाफदेहिता कहाँ चुहिन्छ",
  "research.corruption.hf.intro":
    "हरेक चरणमा संस्थाहरूकै अभिलेखले के देखाउँछ, सरल भाषामा। हरेक निष्कर्षबाट त्यसको विस्तृत विवरणमा जान सकिन्छ। यी निष्कर्ष मात्र हुन्; यो अनुसन्धानले कुनै सिफारिस गर्दैन।",
  "research.corruption.hf.stage.ciaa": "उजुरी र अनुसन्धान (अख्तियार दुरुपयोग अनुसन्धान आयोग)",
  "research.corruption.hf.stage.trial": "विशेष अदालतमा मुद्दा",
  "research.corruption.hf.stage.appeal": "सर्वोच्च अदालतमा पुनरावेदन",
  "research.corruption.hf.stage.recovery": "रकम असुली",
  "research.corruption.hf.detail": "विस्तृत विवरण",

  // /method tables: rows that come from the data, keyed by the data's own key.
  "research.corruption.method.surplus.Counted in the previous year's report": "अघिल्लो वर्षको प्रतिवेदनमा गनिएको",
  "research.corruption.method.surplus.Omitted, but confirmed by a later report": "छुटेको, तर पछिको प्रतिवेदनले पुष्टि गरेको",
  "research.corruption.method.surplus.Recorded under a different offence label": "फरक कसुरको नाममा दर्ता गरिएको",
  "research.corruption.method.surplus.Still unexplained": "अझै कारण नखुलेको",
  "research.corruption.method.unit.Rs billion": "अर्ब रुपैयाँ",
  "research.corruption.method.unit.percent": "प्रतिशत",
  "research.corruption.method.assumption.funnel_complaints":
    "आ.व. २०८१/८२ मा दर्ता भएका नयाँ उजुरी (तालिका २.२, चालु आ.व. महल; अघिल्लो वर्षबाट सरेका ८,४७२ उजुरी यसमा छैनन्; सो वर्ष जम्मा ३७,०२६ उजुरी लगतमा थिए)",
  "research.corruption.method.assumption.funnel_investigated": "आ.व. २०८१/८२ मा सम्पन्न विस्तृत अनुसन्धान",
  "research.corruption.method.assumption.funnel_filed":
    "आ.व. २०८१/८२ मा विशेष अदालतमा दायर भ्रष्टाचार मुद्दा (भ्रष्टाचारका १३५ र सम्पत्ति शुद्धीकरणका २)",
  "research.corruption.method.assumption.ciaa_complaints_5yr":
    "आ.व. २०७७/७८–२०८१/८२ मा दर्ता भएका नयाँ उजुरी (पाँच वर्षको जम्मा लगत १४८,२३५ मा अघिल्लो वर्षबाट सरेका ४१,१८५ उजुरी दोहोरिएकाले घटाइएको)",
  "research.corruption.method.assumption.ciaa_filed_5yr":
    "आ.व. २०७७/७८–२०८१/८२ मा दायर भ्रष्टाचार मुद्दा (चार्ट ३.२ को जोड: ११३ + १३१ + १६२ + २०१ + १३७)",
  "research.corruption.method.assumption.ciaa_damages_1yr_bn":
    "आ.व. २०८१/८२ मा अख्तियारले दाबी गरेको बिगो (रू. ६,०१८,४७२,६९२)",
  "research.corruption.method.assumption.ciaa_success_rate_pct":
    "आ.व. २०८१/८२ मा अख्तियारको एक वर्षको सफलता दर (३९३ फैसलामध्ये २०७; पूर्ण र आंशिक कसुर ठहर; यो दर वर्षपिच्छे धेरै फरक पर्छ: तालिका ३.१२ अनुसार आ.व. २०६९/७०–२०८१/८२ मा ३३.४३% देखि ८८.२४% सम्म)",
  "research.corruption.method.dataset.cases": "मुद्दा",
  "research.corruption.method.dataset.hearings": "पेशी",
  "research.corruption.method.dataset.entities": "पक्ष (प्रतिवादी र अन्य)",
  "research.corruption.method.dataset.supreme appeals": "सर्वोच्च अदालतका पुनरावेदन",
  "research.corruption.method.dataset.appeal trials": "पुनरावेदन भएका मुद्दा",
  "research.corruption.method.dataset.acquittal appeal status": "सफाइविरुद्ध पुनरावेदनको स्थिति",
  "research.corruption.nav.homeBlurb": "जवाफदेहिता कहाँ चुहिन्छ, एक नजरमा",
  "research.corruption.nav.aria": "प्रतिवेदनका खण्डहरू",
  "research.corruption.loading": "खण्ड लोड हुँदै",
  "research.corruption.fy": "आ.व. {{fy}}",
  "research.corruption.tile.ofDecided": "फैसला भएकामध्ये {{pct}}",

  "research.corruption.footer.snapshot":
    "अदालत दर्ता किताबको स्न्यापसट {{snapshot}} · पृष्ठ तयार भएको {{generated}}। यस साइटको हरेक अंक हातले नभरी प्रकाशित डेटासेटबाट निकालिएको हो।",
  "research.corruption.footer.byline": "जवाफदेही इनिशिएटिभको अनुसन्धान प्रतिवेदन · jawafdehi.org",
  "research.corruption.footer.pack": "पुनरुत्पादनयोग्य डेटा प्याक र नोटबुक:",
  "research.corruption.footer.records": "स्रोत अभिलेख:",
  "research.corruption.footer.licence":
    "© जवाफदेही इनिशिएटिभ। डेटा र पाठ CC BY-NC 4.0 अन्तर्गत। गणना गरिएको",
  "research.corruption.footer.casesNotPeople": "मुद्दाको हो, व्यक्तिको कहिल्यै होइन",
  "research.corruption.footer.licenceEnd": "— अदालतले मुद्दापिच्छे एउटा फैसला राख्छ।",

  "research.corruption.lang.aria": "भाषा",
  "research.corruption.lang.unreviewed": "समीक्षा नगरिएको अनुवाद",
  "research.corruption.lang.unreviewedTitle":
    "यो नेपाली अनुवाद मेसिनबाट तयार भएको पहिलो मस्यौदा हो र कुनै नेपाली भाषी समीक्षकले जाँचेको छैन। अंकहरू भने अदालतकै अभिलेखबाट गणना गरिएका हुन् र भाषा फेरिए पनि उस्तै रहन्छन्।",


  // --- प्रक्रिया चित्र (flowchart) -------------------------------------------
  // One language at a time: the English side reads English and romanises तामेली
  // as "Tameli"; this side is wholly Nepali. Wording follows the कार्यविधि, २०७८.
  "research.corruption.flow.title": "भ्रष्टाचारको उजुरी कुन बाटो हिँड्छ",
  "research.corruption.flow.exit": "तामेली",
  "research.corruption.flow.srIntro":
    "भ्रष्टाचारको उजुरीले लिने बाटो, क्रमैसँग। पहिलो पाँच चरण आयोगमा हुन्छन्; छैटौं र सातौं छुट्टै अदालत हुन्।",
  "research.corruption.flow.srExit": "यस चरणमा उजुरी तामेलीमा राख्न सकिन्छ।",
  "research.corruption.flow.exitMeaning":
    "भनेको उजुरी हाललाई तामेलीमा राखिएको हो। मिसिल र अभिलेख रहिरहन्छ, र पछि थप प्रमाण फेला परेमा सोही बखत कानूनबमोजिम कारबाही हुन्छ। त्यसैले तामेली भनेको मुद्दा सदाका लागि टुङ्गिएको भन्ने होइन।",
  "research.corruption.flow.exitCite":
    "अख्तियार दुरुपयोग अनुसन्धान आयोग ऐन, २०४८ को दफा १९(१३)।",
  "research.corruption.flow.s7Title": "सर्वोच्च अदालत पुनरावेदन",
  "research.corruption.hl.cdTitle": "आयोगमा रहेका सबै उजुरी, आ.व. २०८१/८२",
  "research.corruption.hl.cdTotal": "{{carried}} अघिल्लो वर्षबाट सरेका + {{fresh}} नयाँ दर्ता",
  "research.corruption.hl.cdTameli": "तामेलीमा राखिएका",
  "research.corruption.hl.cdOther": "अन्य कारबाही",
  "research.corruption.hl.cdInv": "विस्तृत अनुसन्धानमा पठाइएका",
  "research.corruption.hl.cdPending": "फर्छ्यौट हुन बाँकी, अर्को वर्षमा सरेका",
  "research.corruption.hl.cdInvTitle": "र सोही वर्ष सम्पन्न भएका {{n}} विस्तृत अनुसन्धानमध्ये",
  "research.corruption.hl.cdTitle2": "फर्छ्यौट भएका करिब {{k}} उजुरीमध्ये एउटा विस्तृत अनुसन्धानमा पठाइन्छ",
  "research.corruption.hl.cdBase": "तलका प्रतिशत वर्षभरि फर्छ्यौट भएका {{disposed}} उजुरीका हुन्; वर्षको अन्त्यमा बाँकी रहेका {{pending}} उजुरी संख्याका रूपमा मात्र देखाइएका छन्।",
  "research.corruption.hl.cdInvTitle2": "{{fy}} मा विस्तृत अनुसन्धानपछि गरिएका {{n}} निर्णयमध्ये चारमा तीन तामेली थिए",
  "research.corruption.hl.cdInvNote": "सो वर्ष {{done}} अनुसन्धान सम्पन्न भए। एउटा अनुसन्धानबाट एकभन्दा बढी निर्णय हुन सक्छन्, त्यसैले निर्णयको संख्या अनुसन्धानभन्दा बढी छ।",
  "research.corruption.hl.cdInvOther": "सुझाव, पठाइएका वा मुलतबीमा राखिएका",
  "research.corruption.hl.cdFiled": "अदालतमा मुद्दा दायर",
  "research.corruption.hl.cdInvTameli": "तामेलीमा राखिएका",
  "research.corruption.hl.cdHeld": "मुलतबीमा राखिएका",
  "research.corruption.hl.cdNote":
    "दुवै खण्ड एउटै आर्थिक वर्ष र एउटै प्रतिवेदनका हुन्, र प्रत्येकलाई आ-आफ्नै जम्माले भाग गरिएको छ। यी एउटै समूहलाई पछ्याएका होइनन्: यस वर्ष सम्पन्न भएका अनुसन्धान प्रायः अघिल्ला वर्षमा सुरु भएका हुन्, त्यसैले यी दुईलाई जोडेर रूपान्तरण दर निकाल्न मिल्दैन।",
  "research.corruption.flow.exitHere": "यहाँ तामेली हुन सक्छ",
  "research.corruption.flow.yes": "हुन्छ",
  "research.corruption.flow.no": "हुँदैन",
  "research.corruption.flow.stands": "फैसला यथावत्",
  "research.corruption.flow.centreTitle": "उजुरीको बाटो",
  "research.corruption.flow.s1Title": "उजुरी दर्ता",
  "research.corruption.flow.s1": "आयोगमा प्राप्त उजुरी दर्ता गरिन्छ।",

  "research.corruption.flow.s2Title": "उजुरी परीक्षण",
  "research.corruption.flow.s2":
    "उजुरी परीक्षण समितिले उजुरीको प्रकृति र आवश्यक कारबाहीबारे मूल्याङ्कन गरी सिफारिस गर्छ। निर्णय आयुक्तबाट हुन्छ।",

  "research.corruption.flow.s3Title": "प्रारम्भिक छानबिन",
  "research.corruption.flow.s3":
    "आवश्यक कागजात, सम्बन्धित निकायको प्रतिक्रिया र उपलब्ध तथ्य जाँच गरिन्छ।",

  "research.corruption.flow.s4Title": "विस्तृत अनुसन्धान",
  "research.corruption.flow.s4":
    "भ्रष्टाचार भएको आधार देखिएमा अनुसन्धान अधिकृत तोकी विस्तृत अनुसन्धान अघि बढाइन्छ।",

  "research.corruption.flow.s5Title": "अभियोजनको निर्णय",
  "research.corruption.flow.s5":
    "अनुसन्धानबाट प्राप्त प्रमाणका आधारमा मुद्दा चलाउने वा नचलाउने निर्णय गरिन्छ।",

  "research.corruption.flow.s6Title": "विशेष अदालत",
  "research.corruption.flow.s6":
    "मुद्दा चलाउने निर्णय भएमा आरोपपत्र विशेष अदालतमा दायर गरिन्छ र अदालतले प्रमाणका आधारमा फैसला गर्छ।",

  "research.corruption.flow.s7":
    "फैसला चित्त नबुझेमा कानुनबमोजिम सर्वोच्च अदालतमा पुनरावेदन गर्न सकिन्छ।",

  // --- Overview -------------------------------------------------------------
  "research.corruption.funnel.stage.investigatedNote":
    "जम्मा {{pct}}% मात्र विस्तृत अनुसन्धानसम्म पुग्छन्",
  "research.corruption.funnel.stage.filedNote":
    "अनुसन्धान भएकामध्ये करिब {{k}} मा १ मा मुद्दा दायर हुन्छ",
  "research.corruption.funnel.stage.convictedNote":
    "दायर मुद्दामध्ये करिब {{pct}}% मा कसुर ठहर हुन्छ",
  "research.corruption.funnel.stage.complaints": "आयोगमा परेका उजुरी",
  "research.corruption.funnel.stage.investigated": "विस्तृत अनुसन्धान भएका उजुरी",
  "research.corruption.funnel.stage.filed": "दायर भएका मुद्दा",
  "research.corruption.funnel.stage.convicted": "कसुर ठहर (अनुमानित)",

  "research.corruption.stage.intake.owner": "अख्तियार दुरुपयोग अनुसन्धान आयोग",
  "research.corruption.stage.intake.title": "प्रारम्भिक छानबिनले नै लगभग सबै कुरा टुंग्याउँछ",
  "research.corruption.stage.intake.body":
    "एकै वर्षमा दर्ता भएका {{complaints}} उजुरीमध्ये {{investigated}} मात्र विस्तृत अनुसन्धानसम्म पुगे — {{pct}}%। यहीँ तामेलीमा गएको उजुरीलाई पछिको कुनै पनि चरणले फर्काउन सक्दैन, र तामेलीका कारण मुद्दापिच्छे सार्वजनिक गरिँदैन।",
  "research.corruption.stage.charging.owner": "अख्तियार दुरुपयोग अनुसन्धान आयोग",
  "research.corruption.stage.charging.title": "जे अभियोग लाग्छ, त्यो समग्र तस्बिर होइन",
  "research.corruption.stage.charging.body":
    "विस्तृत अनुसन्धान भएका करिब {{k}} उजुरीमध्ये १ मा मात्र मुद्दा दायर हुन्छ। दायर हुने अभियोगहरू प्रमाणित गर्न सहज कागजी प्रकृतिका अपराधतिर बढी ढल्किएका छन् — जसले कसुर ठहर दर त बढाउँछ, तर ठूलो स्तरको भ्रष्टाचारबारे खासै केही बताउँदैन।",
  "research.corruption.stage.trial.owner": "विशेष अदालत",
  "research.corruption.stage.trial.title": "अदालतले निर्णय गर्छ — मुद्दापिच्छे एउटा फैसला",
  "research.corruption.stage.trial.body":
    "स्पष्ट फैसला भएका {{decided}} मुद्दामध्ये {{rate}}% पूर्ण वा आंशिक रूपमा कसुर ठहर भए। अदालतले मुद्दापिच्छे एउटै फैसला प्रकाशित गर्छ, प्रतिवादीपिच्छेको छुट्टै नतिजा होइन — त्यसैले यहाँका हरेक दर मुद्दाको गणना हुन्, व्यक्तिको होइन।",
  "research.corruption.stage.appeal.owner": "सर्वोच्च अदालत",
  "research.corruption.stage.appeal.title": "नटिक्ने भाग भनेकै कसुर ठहर हो",
  "research.corruption.stage.appeal.body":
    "पुनरावेदनको फैसला भइसकेका मुद्दामा, कसुर ठहर भएका व्यक्तिले आफ्नो फैसला उल्ट्याउने दर आयोगले सफाइ उल्ट्याउने दरभन्दा धेरै बढी छ। विशेष अदालतको सफाइ लगभग अन्तिम हुन्छ; त्यहाँको कसुर ठहर भने त्यस्तो हुँदैन।",
  "research.corruption.stage.recovery.owner": "कुनै पनि निकायले प्रकाशित गर्दैन",
  "research.corruption.stage.recovery.title": "कति असुल भयो भन्ने कसैले बताउँदैन",
  "research.corruption.stage.recovery.body":
    "आयोगले हरेक वर्ष दाबी गरेको बिगो प्रकाशित गर्छ। तर वास्तवमा कति असुल भयो भन्ने कुनै निकायले प्रकाशित गर्दैन, र अदालतको अभिलेखमा पनि त्यो हुँदैन — त्यसैले जवाफदेहीको अन्तिम चरण नाप्न नै सकिँदैन।",

  "research.corruption.overview.eyebrow": "समस्याको स्वरूप",
  "research.corruption.overview.title":
    "भ्रष्टाचारका अधिकांश उजुरी न्यायाधीशसम्म पुग्नुअघि नै टुंगिन्छन्",
  "research.corruption.overview.lede":
    "नेपालको भ्रष्टाचारविरुद्धको प्रणालीलाई प्रायः अदालतले के गर्‍यो भन्ने आधारमा हेरिन्छ। तर अदालत त्यसको सबैभन्दा सानो हिस्सा हो। एउटै प्रतिवेदन वर्षमा आयोगले {{complaints}} उजुरी दर्ता गर्‍यो र {{filed}} मुद्दा दायर गर्‍यो — अर्थात् निर्णायक छनोट अदालत पुग्नुभन्दा धेरै अघि, कसैले मुद्दापिच्छे देख्नै नसक्ने चरणमा हुन्छ।",
  "research.corruption.tile.complaints": "एक वर्षका उजुरी",
  "research.corruption.tile.complaintsNote": "नयाँ दर्ता, अघिल्लो वर्षको बाँकी नगनी",
  "research.corruption.tile.filed": "दायर भएका मुद्दा",
  "research.corruption.tile.filedNote": "सोही वर्ष, विशेष अदालतमा",
  "research.corruption.tile.corpus": "यस संग्रहका मुद्दा",
  "research.corruption.tile.corpusNote": "फौजदारी दर्ता किताबका {{years}} पूरा आर्थिक वर्ष",
  "research.corruption.tile.conviction": "पूर्ण वा आंशिक कसुर ठहर",
  "research.corruption.tile.convictionNote": "कडा मापदण्ड (पूर्ण कसुर ठहर मात्र) मा {{full}}%",
  "research.corruption.funnel.title": "उजुरीदेखि कसुर ठहरसम्म",
  "research.corruption.funnel.subtitle":
    "आयोगको एक प्रतिवेदन वर्ष, जसको अन्तिम चरण यस संग्रहको कसुर ठहर दरबाट अनुमान गरिएको हो।",
  "research.corruption.funnel.caption":
    "उजुरी, अनुसन्धान र मुद्दा दायरका अंक आयोगकै प्रकाशित तथ्यांक हुन्। कसुर ठहरको पट्टी भने प्रकाशित अंक होइन — यसले दायर मुद्दामा यस संग्रहबाट नापिएको दर लागू गर्छ, जसले {{filed}} मध्ये करिब {{convicted}} देखाउँछ। हरेक चरण मुद्दाको गणना हो, व्यक्तिको होइन।",
  "research.corruption.funnel.source": "आयोगको वार्षिक प्रतिवेदन",
  "research.corruption.funnel.of": "उजुरीको {{pct}}",
  "research.corruption.overview.caveat":
    "यो फनेलको साँघुरो फेद आफैंमा अदालत असफल भएको प्रमाण होइन। अधिकांश क्षति दर्ताकै चरणमा हुन्छ, जहाँ उजुरी विस्तृत अनुसन्धानबिनै तामेलीमा जान्छ। अदालतको आफ्नै प्रदर्शन हेर्न फैसला खण्ड पढ्नुहोस्, जहाँको भाजक वास्तवमै फैसलासम्म पुगेका मुद्दा हुन्।",
  "research.corruption.gaps.eyebrow": "कहाँ भाँचिन्छ",
  "research.corruption.gaps.title": "पाँच चरण, पाँच फरक जिम्मेवार निकाय",
  "research.corruption.gaps.body":
    "तलका हरेक चरणको जिम्मा कुनै न कुनै निकायले लिएको छ। अन्तिम चरणको जिम्मा भने कसैले लिएको छैन — यही कारण यो अनुसन्धानले अंक राख्न नसकेको एक मात्र चरण त्यही हो।",
  "research.corruption.gaps.noData": "प्रकाशित तथ्यांक छैन",
  "research.corruption.gaps.next":
    "यसपछिका खण्डहरूले नाप्न सकिने दुई चरण नाप्छन् —",
  "research.corruption.gaps.nextOutcomes": "अदालतले के निर्णय गर्छ",
  "research.corruption.gaps.nextAnd": "र",
  "research.corruption.gaps.nextAppeals": "पुनरावेदनपछि के बाँकी रहन्छ",
  "research.corruption.gaps.nextEnd": "।",

  // --- Outcomes -------------------------------------------------------------
  "research.corruption.outcome.convicted": "कसुर ठहर",
  "research.corruption.outcome.partial": "आंशिक कसुर ठहर",
  "research.corruption.outcome.acquitted": "सफाइ",
  "research.corruption.outcomes.eyebrow": "अदालतले के निर्णय गर्छ",
  "research.corruption.outcomes.title":
    "कसुर ठहर दर कुन अभियोग लगाइयो भन्नेमा निर्भर छ",
  "research.corruption.outcomes.lede":
    "स्पष्ट फैसला भएका {{decided}} मुद्दामध्ये {{rate}}% पूर्ण वा आंशिक रूपमा कसुर ठहर भए। तर यो मुख्य अंकले बढी तीखो कथा लुकाउँछ: कागजी प्रकृतिको अभियोग लागेका लगभग सबैलाई अदालतले कसुर ठहर गर्छ, तर ठूलो आर्थिक भ्रष्टाचार दण्डित गर्न बनेको यस प्रणालीमा प्रतिवादी हुनेमध्ये भने निकै थोरैलाई मात्र।",
  "research.corruption.tile.full": "पूर्ण कसुर ठहर",
  "research.corruption.tile.partial": "आंशिक कसुर ठहर",
  "research.corruption.tile.acquitted": "सफाइ",
  "research.corruption.tile.ongoing": "फैसला कुरिरहेका",
  "research.corruption.tile.ongoingNote": "दर्ता किताबमा खुला रहेका मुद्दा",
  "research.corruption.donut.title": "फैसला भएका मुद्दा कसरी टुंगिन्छन्",
  "research.corruption.donut.subtitle":
    "अदालतले मुद्दापिच्छे एउटा फैसलालाई कसुर ठहर, आंशिक कसुर ठहर वा सफाइमा वर्गीकरण गर्छ। तीनै वर्ग परस्पर अनन्य हुन्।",
  "research.corruption.donut.caption":
    "मिश्रित इजलासको नतिजा आंशिक कसुर ठहरमा पर्छ — केही प्रतिवादी कसुरदार ठहरिए र अरूले सफाइ पाए, सफाइ, वा केही अभियोगमा मात्र कसुर ठहर। प्रतिवादीपिच्छेको नतिजा कतै प्रकाशित नहुने भएकाले आंशिक कसुर ठहरलाई वास्तवमा कति प्रतिवादी कसुर ठहर भए भन्नेमा छुट्याउन सकिँदैन। त्यसैले यो साइटले पूर्ण कसुर ठहर मात्रको दर र पूर्ण-जोड-आंशिकको दर दुवै देखाउँछ, र कहिल्यै चुपचाप एउटा छान्दैन।",
  "research.corruption.donut.center": "फैसला भएका मुद्दा",
  "research.corruption.byCharge.title": "अभियोगअनुसार कसुर ठहर दर",
  "research.corruption.byCharge.subtitle":
    "अपराधको प्रकारअनुसार फैसला भएका मुद्दा, नतिजाअनुसार विभाजित र पूर्ण कसुर ठहर हुने दरका आधारमा क्रमबद्ध।",
  "research.corruption.byCharge.caption":
    "स्पष्ट फैसला भएका {{clean}} मुद्दामध्ये {{n}} लाई समेट्छ; बाँकीको अभियोग विवरण वर्गीकरण गर्न सकिएन। सम्पत्ति शुद्धीकरण मुख्य संग्रहभित्र नपरे पनि यहाँ छुट्टै पंक्ति पाउँछ, किनभने त्यो फरक ऐनअन्तर्गत चल्छ। हरेक दर मुद्दापिच्छेको हो, प्रतिवादीपिच्छेको होइन।",
  "research.corruption.byCharge.source": "अभियोगपत्र",
  "research.corruption.byCharge.avg": "अदालतको औसत {{pct}}%",
  "research.corruption.byCharge.body":
    "नक्कली प्रमाण पत्रका मुद्दा — कसैले नक्कली प्रमाणपत्र पेस गरेको — {{fakePct}}% अवस्थामा पूर्ण कसुर ठहर हुन्छन्, र यस संग्रहका सम्पूर्ण पूर्ण कसुर ठहरमध्ये करिब {{fakeShare}}% एक्लै यिनले ओगट्छन्। दोस्रो ठूलो अभियोग रिसवतको कसुर ठहर दर {{briberyPct}}% छ। यी दुईलाई हटाइदिने हो भने बाँकी सबै — रकम हिनामिना, हानीनोक्सानी, गैरकानूनी सम्पत्ति, अनियमितता — मात्र {{restPct}}% अवस्थामा पूर्ण कसुर ठहर हुन्छन्।",
  "research.corruption.byCharge.caveat":
    "मुख्य अंकलाई कसरी पढ्ने भन्नेमा सबैभन्दा धेरै फरक पार्ने निष्कर्ष यही हो। कसुर ठहर दर बढ्नुको अर्थ अभियोजन सुध्रिएको पनि हुन सक्छ, वा त्यो वर्ष सजिलो अभियोग बढी लगाइएको पनि। समयक्रम खण्डले यी दुई व्याख्यालाई छुट्याउँछ, पाठकलाई अनुमान गर्न छोड्दैन।",
  "research.corruption.outcomes.derived":
    "अन्य {{n}} मुद्दाको फैसला कजलिस्टमा प्रकाशित नभई अदालतको लिखित फैसलाबाट पढेर निकालिएको हो। यस साइटका हरेक दरले तिनलाई बाहिरै राख्छ, र यो बहिष्करण लुकाइएको छैन — बरु त्यो संख्या यहीं छर्लंग देखाइएको छ।",

  // --- Over time ------------------------------------------------------------
  "research.corruption.overTime.eyebrow": "मुद्दाको चाप कसरी चल्यो",
  "research.corruption.overTime.title": "कसुर ठहर दर बदलियो किनभने अभियोग बदलिए",
  "research.corruption.overTime.lede":
    "एक्लै हेर्दा फैसलाको प्रवृत्तिले अदालत ठहर गर्न अनिच्छुक भएजस्तो देखाउँछ। तर यथार्थ अलि फिका भए पनि उत्तिकै महत्त्वपूर्ण छ: अदालतसम्म आइपुग्ने अभियोगको मिश्रण लगभग सधैं सजिलै ठहर हुने कागजी अपराधबाट टाढिंदै गयो।",
  "research.corruption.rateTrend.title": "फैसला वर्षअनुसार नतिजा दर",
  "research.corruption.rateTrend.subtitle":
    "पूर्ण कसुर ठहर र सफाइका दर, साथै नक्कली प्रमाण पत्रका मुद्दा हटाएर पुनः गणना गरिएको कसुर ठहर दर।",
  "research.corruption.rateTrend.caption":
    "मुद्दा दायर भएको होइन, फैसला सुनाइएको आर्थिक वर्षमा आधारित — त्यसैले एउटै मुद्दा यहाँ र तलका दायर-आधारित चार्टमा फरक पट्टीमा देखिन्छ। धर्के रेखा कागजी नक्कली प्रमाण पत्रका मुद्दा हटाएपछिको दर हो; दुई रेखाबीचको अन्तरले ती मुद्दाले मुख्य अंकलाई कति थामेका थिए भन्ने देखाउँछ।",
  "research.corruption.rateTrend.conv": "पूर्ण कसुर ठहर",
  "research.corruption.rateTrend.acq": "सफाइ",
  "research.corruption.rateTrend.core": "पूर्ण कसुर ठहर, नक्कली प्रमाण पत्र बाहेक",
  "research.corruption.rateTrend.body":
    "{{firstYear}} मा अदालतले फैसला गरेका सबै मुद्दामध्ये {{firstShare}}% नक्कली प्रमाण पत्रका थिए। {{lastYear}} सम्म आउँदा तिनको हिस्सा {{lastShare}}% भयो। सजिलो अभियोग नै दर्ता किताबबाट हराउँदै जाँदा दर घट्नु र अदालत ठहर गर्न अनिच्छुक हुनु एउटै निष्कर्ष होइनन्, र त्यसरी रिपोर्ट गर्नु हुँदैन।",
  "research.corruption.mix.title": "आयोगले वर्षैपिच्छे के अभियोग लगायो",
  "research.corruption.mix.subtitle":
    "हरेक आर्थिक वर्ष दायर भएका मुद्दाको हिस्सा, अपराधको प्रकारअनुसार।",
  "research.corruption.mix.caption":
    "मुद्दा दायर भएको वर्षमा आधारित। यी पंक्तिले {{n}} मुद्दा समेट्छन् — मुख्य संग्रहभन्दा बढी, किनभने वर्गीकरण गर्न नसकिएका मुद्दा हटाइनुको सट्टा 'अन्य' भित्रै राखिएका छन्। सुरुका वर्षमा गैरकानुनी लाभको प्रयोग एकदमै थिएन भन्ने होइन; बरु निकै कम मात्र भएको हो — यी दुई फरक कुरा हुन्।",
  "research.corruption.mix.bribery": "रिसवत / घुस",
  "research.corruption.mix.fake": "नक्कली प्रमाण पत्र",
  "research.corruption.mix.embezzlement": "रकम हिनामिना",
  "research.corruption.mix.benefit": "गैरकानुनी लाभ",
  "research.corruption.mix.loss": "हानीनोक्सानी",
  "research.corruption.mix.other": "अन्य",
  "research.corruption.mix.percent": "दायरको हिस्सा",
  "research.corruption.trend.title": "दायर भएका र फैसला भएका मुद्दा",
  "research.corruption.trend.subtitle":
    "दायर दर्ता भएको वर्षमा आधारित; फैसला सुनाइएको वर्षमा आधारित।",
  "research.corruption.trend.caption":
    "दुई रेखाले फरक-फरक घटना गन्छन्, त्यसैले ती कुनै वर्ष मिल्नैपर्छ भन्ने छैन — एक वर्ष दायर भएको मुद्दाको फैसला प्रायः दुई-तीन वर्षपछि मात्र हुन्छ। {{years}} आर्थिक वर्षका दायर जोड्दा पूरा {{corpus}} मुद्दाको संग्रह बन्छ।",
  "research.corruption.trend.filed": "दायर",
  "research.corruption.trend.decided": "फैसला",
  "research.corruption.month.title": "नेपाली महिनाअनुसार औसत दायर मुद्दा",
  "research.corruption.month.caption":
    "पूरा आर्थिक वर्षहरूको औसत। दायरी {{peak}} मा आर्थिक वर्षको अन्त्यतिर उच्च हुन्छ र {{trough}} मा चाडपर्वको समयमा घट्छ। विचलन यति फराकिलो छ कि कुनै एक वर्ष यो स्वरूपभन्दा बिल्कुलै फरक देखिन सक्छ।",
  "research.corruption.month.mean": "औसत दायरी",
  "research.corruption.month.average": "सबै महिनाको औसत",
  "research.corruption.month.sd": "±१ मा.वि.",
  "research.corruption.overTime.caveat":
    "पछिल्ला आर्थिक वर्ष संरचनागत रूपमै अपूर्ण छन्: भर्खर दायर भएका मुद्दाले फैसलासम्म पुग्न कम समय पाएका छन्, त्यसैले तिनका दर सानो संख्यामा अडेका छन् र पछि बदलिनेछन्। यहाँका हरेक चार्टका अन्तिम पट्टीलाई अस्थायी मान्नुहोस्।",

  // --- Benches --------------------------------------------------------------
  "research.corruption.benches.eyebrow": "कसले निर्णय गर्छ, कति छिटो",
  "research.corruption.benches.title":
    "अदालतको एउटै औसतले देखाउनेभन्दा इजलासहरूबीच धेरै फरक छ",
  "research.corruption.benches.lede":
    "अदालतको समग्र दर {{avg}}% हो। त्यो बनाउने इजलासहरू भने त्यसभन्दा निकै माथिदेखि निकै तलसम्म फैलिएका छन् — यो फैलावट यति फराकिलो छ कि मुद्दा कुन इजलासले हेर्‍यो भन्ने कुरा नै त्यसको नतिजाबारे महत्त्वपूर्ण तथ्य हो।",
  "research.corruption.pipeline.title": "मुद्दाले कति समय लिन्छ, र कति बाँकी छ",
  "research.corruption.pipeline.subtitle":
    "मुद्दा दायर भएको आर्थिक वर्षअनुसार: पट्टीहरू फैसला कुरिरहेका मुद्दा हुन्, रेखा फैसलासम्मको मध्यिका महिना।",
  "research.corruption.pipeline.caption":
    "{{complete}} सम्मका समूह लगभग पूर्ण रूपमा किनारा लागिसकेका छन्, त्यसैले तिनका मध्यिका स्थिर छन्। पछिल्ला समूह अझै खुला छन् र धर्के रेखामा देखाइएका छन्: तिनका मध्यिका सकिइसकेका मुद्दाबाट मात्र निकालिएका हुन्, जसले तिनलाई वास्तविकभन्दा छिटो देखाउँछ।",
  "research.corruption.pipeline.months": "फैसलासम्म मध्यिका महिना",
  "research.corruption.pipeline.backlog": "फैसला कुरिरहेका",
  "research.corruption.pipeline.provisional": "अस्थायी",
  "research.corruption.pipeline.body":
    "किनारा लागेका समूहमा मध्यिका {{fastYear}} मा दायर मुद्दाका लागि करिब {{fast}} महिनादेखि {{slowYear}} का लागि करिब {{slow}} महिनासम्म रह्यो। सबै समूह गरी {{backlog}} मुद्दा अझै पर्खिरहेका छन्।",

  // --- Appeals --------------------------------------------------------------
  "research.corruption.appeals.whoDefendant": "कसुर ठहर भएको व्यक्ति",
  "research.corruption.appeals.whoCommission": "आयोग",
  "research.corruption.appeals.whoCommissionAll": "आयोग (जुनसुकै फैसलाविरुद्ध)",
  "research.corruption.appeals.whoCommissionAcq": "आयोग, सफाइविरुद्ध",
  "research.corruption.appeals.eyebrow": "सर्वोच्चमा के टिक्छ",
  "research.corruption.appeals.title":
    "विशेष अदालतको सफाइ लगभग अन्तिम हुन्छ। त्यहाँको कसुर ठहर भने त्यस्तो हुँदैन।",
  "research.corruption.appeals.lede":
    "विशेष अदालतको फैसला मुद्दाको अन्त्य होइन। यी मुद्दाहरूसँग सर्वोच्च अदालतका {{appeals}} पुनरावेदन जोडिएका छन् — प्रत्येक मुद्दा र पुनरावेदन गर्ने पक्षका लागि एक पटक गनिएको, त्यसैले दुवै पक्षले पुनरावेदन गरेको मुद्दा दुई पटक गनिन्छ। त्यहाँ पुगेपछि दुवै पक्षको नतिजा निकै फरक हुन्छ — अर्थात् सुरु अदालतको कसुर ठहर दरले जवाफदेहिता वास्तवमा भन्दा बढी टिकेको देखाउँछ।",
  "research.corruption.appeals.tileTotal": "पुष्टि भएका पुनरावेदन",
  "research.corruption.appeals.tileTotalNote": "न्यूनतम हो, पूर्ण गणना होइन",
  "research.corruption.appeals.tileDecided": "फैसला भएका पुनरावेदन",
  "research.corruption.appeals.tileDecidedNote": "दर बदल्ने यिनै मात्र हुन्",
  "research.corruption.appeals.tileDefendant": "प्रतिवादीले जितेका पुनरावेदन",
  "research.corruption.appeals.tileDefendantNote": "फैसला भएकामध्ये पूर्ण उल्टो",
  "research.corruption.appeals.tileCommission": "आयोगले जितेका पुनरावेदन",
  "research.corruption.appeals.tileCommissionNote": "फैसला भएकामध्ये पूर्ण उल्टो",
  "research.corruption.appeals.tableTitle": "कसले पुनरावेदन गर्छ, र कसले जित्छ",
  "research.corruption.appeals.tableSubtitle":
    "फैसला भइसकेका पुनरावेदनमध्ये पूर्ण उल्टो हुनेको हिस्सा।",
  "research.corruption.appeals.tableCaption":
    "दिशा महत्त्वपूर्ण छ: पुनरावेदन कसले गर्‍यो भन्नेअनुसार उल्टो हुनुको अर्थ फरक पर्छ। कसुर ठहर भएको व्यक्तिले पुनरावेदन गर्दा उल्टो हुनुको अर्थ ऊ सफाइ पाउनु हो; आयोगले सफाइविरुद्ध पुनरावेदन गर्दा उल्टो हुनुको अर्थ कसुर ठहर हुनु हो। आयोगको पङ्क्तिमा सफाइविरुद्धका र कसुर ठहरविरुद्धका दुवै पुनरावेदन मिसिएका छन्। नतिजा अभिलिखित नभएका पुनरावेदनलाई हारमा नगनी यी दरबाट बाहिरै राखिएको छ। गणना पुनरावेदनको हो — प्रत्येक मुद्दा र पुनरावेदक पक्षका लागि एक — व्यक्तिको होइन।",
  "research.corruption.appeals.colWho": "पुनरावेदक",
  "research.corruption.appeals.colFiled": "पुनरावेदन",
  "research.corruption.appeals.colDecided": "फैसला भएका",
  "research.corruption.appeals.colReversed": "पूर्ण उल्टो",
  "research.corruption.appeals.colRate": "दर",
  "research.corruption.appeals.body":
    "सफाइ र कसुर ठहर दुवैविरुद्धका फैसला भएका {{cDecided}} पुनरावेदनमा आयोगले {{cRev}} पटक पूर्ण उल्टो नतिजा पायो। सफाइविरुद्धका मात्र हेर्दा फैसला भएका {{aDecided}} मध्ये {{aRev}} पूर्ण रूपमा उल्टिए, आंशिक समेत गन्दा {{aRevIncl}}। कसुर ठहर भएका पक्षले फैसला भएका {{dDecided}} मध्ये {{dRev}} पटक। सिधा भाषामा: आयोगले सुरु अदालतमा हार्दा प्रायः त्यहीँ टुंगिन्छ; जित्दा भने फैसला देखिएभन्दा निकै कम सुरक्षित हुन्छ।",
  "research.corruption.appeals.effectTitle": "पुनरावेदन अघि र पछिको कसुर ठहर दर",
  "research.corruption.appeals.effectSubtitle":
    "फैसला भइसकेका पुनरावेदन मात्र लागू गरिएको — बाँकी रहेकामा कुनै अनुमान प्रक्षेपण गरिएको छैन।",
  "research.corruption.appeals.effectCaption":
    "{{lost}} कसुर ठहर पुनरावेदनमा गुमे र {{gained}} सफाइ उल्टिएर कसुर ठहरमा बदलिए — खुद परिवर्तन {{net}} मुद्दा। दुवै पंक्तिले सुरु अदालतकै भाजक प्रयोग गर्छन्, त्यसैले तिनलाई सिधै तुलना गर्न सकिन्छ।",
  "research.corruption.appeals.colMeasure": "मापन",
  "research.corruption.appeals.colTrial": "सुरु अदालतमा",
  "research.corruption.appeals.colAfter": "पुनरावेदन फैसलापछि",
  "research.corruption.appeals.rowIncl": "पूर्ण वा आंशिक कसुर ठहर",
  "research.corruption.appeals.rowFull": "पूर्ण कसुर ठहर",
  "research.corruption.appeals.caveat":
    "यो अन्तिम प्रभावको न्यूनतम हो, टुंगिएको अंक होइन। नक्सांकन गरिएका {{total}} पुनरावेदनमध्ये {{no}} — अर्थात् {{pct}}% — मा अहिलेसम्म कुनै नतिजा अभिलिखित छैन, र माथिका अंकले तिनलाई छोडेका छन्। रिक्त स्थान पनि निष्कर्ष होइन: पुनरावेदन अभिलिखित नहुनुको अर्थ कुनै पुष्टि भएको छैन भन्ने हो, अस्तित्वमै छैन भन्ने होइन।",
  "research.corruption.appeals.mapping":
    "सुरु अदालत र पुनरावेदनका मुद्दा एकअर्कासँग कुनै सम्बन्धबिनै राखिन्छन्, त्यसैले जोडी आफैं बनाउनुपर्‍यो — आयोगकै दर्ता किताबबाट जहाँ दुवै मुद्दा नम्बर छापिएको हुन्छ, सुरु मुद्दाको नाम उल्लेख गर्ने सर्वोच्चका फैसलाबाट, र नभए प्रतिवादीको नाम मिलाएर। यो क्युरेट गरिएको पहिलो संस्करण हो, नमुनामा करिब ९८% शुद्धतामा परीक्षण गरिएको, र यहाँ कुनै अंक प्रकाशित गर्नुअघि हरेक उल्टो नतिजाको दिशा तीन फरक तरिकाले जाँचिएको छ।",

  // --- Method ---------------------------------------------------------------
  "research.corruption.method.eyebrow": "स्रोत, सीमा र प्रमाण",
  "research.corruption.method.title": "यी अंक कसरी तयार भए",
  "research.corruption.method.lede":
    "यस साइटका सबै कुरा दुई लिखित अभिलेखबाट गणना गरिएका हुन्: विशेष अदालतको फौजदारी दर्ता किताब, र आयोगका आफ्नै वार्षिक प्रतिवेदन। एउटा अर्काको प्रतिलिपि होइन, त्यसैले जहाँ दुवै मिल्छन् त्यहाँ अंक दुईपटक पुष्टि हुन्छ, र जहाँ फरक पर्छ त्यो भिन्नता मुद्दापिच्छे जाँच्न सकिन्छ।",
  "research.corruption.method.corpusTitle": "यहाँ मुद्दा भनेको के हो",
  "research.corruption.method.corpusBody":
    "यो संग्रह विशेष अदालतको फौजदारी दर्ता किताबका {{n}} पूरा आर्थिक वर्ष, {{first}} देखि {{last}} सम्मको हो — {{corpus}} मुद्दा। दर्ता किताब आफैं परिभाषा हो: मुद्दा कसले ल्यायो भन्नेमा कुनै छानबिन छैन, किनभने अदालतले यही अवधिको सुरुमै मुद्दा नम्बर प्रणाली बदलेको थियो, जसले दर्ता किताब र आर्थिक वर्षलाई एउटै स्पष्ट सीमा दिन्छ।",
  "research.corruption.method.substantiveBody2":
    "अपराधसम्बन्धी चार्टहरूले सबैले एउटै मुद्दा गन्दैनन्, त्यसैले प्रत्येकले आफ्नो आधार भन्छ। पूरा संग्रहबाट {{ml}} सम्पत्ति शुद्धीकरणका मुद्दा — जुन यहीँ चल्छन् तर फरक ऐनअन्तर्गत — र अभियोग विवरण वर्गीकरण गर्न नसकिएका {{other}} मुद्दा घटाउँदा {{substantive}} रहन्छन्। वर्षअनुसार अभियोगको मिश्रणले {{mix}} मुद्दा गन्छ (सम्पत्ति शुद्धीकरण र निवेदन बाहेक, वर्गीकृत नभएका “अन्य” मा); अभियोगअनुसार कसुर ठहर दरले वर्गीकृत अभियोग भएका फैसला भएका {{chargeDecided}} मुद्दा गन्छ, सम्पत्ति शुद्धीकरणसमेत; प्रतिवादी तालिकाले कम्तीमा एक प्रतिवादी भएका फैसला भएका {{defDecided}} मुद्दा गन्छ; र अभियोजन पृष्ठको मुख्य संख्या {{exMl}} हो, सम्पत्ति शुद्धीकरण बाहेक। दायरी, फैसला र बाँकी मुद्दाको गणनाले भने पूरै {{corpus}} प्रयोग गर्छ, जुन वर्षको करिब {{avg}} नयाँ मुद्दा हुन आउँछ।",
  "research.corruption.method.crossTitle": "दुई अभिलेख एकअर्कासँग जाँच्दा",
  "research.corruption.method.crossBody":
    "{{years}} आर्थिक वर्षमा आयोगको प्रकाशित दायरी जम्मा र अदालतको दर्ता किताब करिब {{pct}}% मिल्छन् — दायर गरिएका {{ciaa}} को तुलनामा दर्ता किताबमा {{register}} मिल्दाजुल्दा मुद्दा भेटिन्छन्। तुलना गर्न आयोगले दायरै नगर्ने प्रकारका {{excluded}} दर्ता मुद्दा हटाउनुपर्छ, जस्तै आयोगविरुद्ध नै परेका निवेदन।",
  "research.corruption.method.crossCase":
    "सबैभन्दा बढी भिन्नता देखिएका {{examined}} वर्षमा तुलना मुद्दापिच्छे गरियो, किनभने दुवै अभिलेखले प्रतिवादीको नाम उल्लेख गर्छन्। आयोगले दायर गरेको भनेका सबै {{listed}} मुद्दा दर्ता किताबमा भेटिए। दर्ता किताबमा थप {{surplus}} मुद्दा छन् जुन आयोगका आफ्नै दायरी तालिकाले कहिल्यै सूचीबद्ध गर्दैनन्, र तीमध्ये अधिकांशको अभिलिखित व्याख्या छ।",
  "research.corruption.method.surplusTitle":
    "प्रतिवेदनले सूचीबद्ध नगरेका मुद्दा दर्ता किताबमा किन छन्",
  "research.corruption.method.surplusSubtitle": "मुद्दापिच्छे जाँचिएका तीन वर्षमा।",
  "research.corruption.method.surplusCaption":
    "{{n}} वास्तवमै अव्याख्यात रहन्छन्। त्यो अवशेषलाई अरू कुनै कारणभित्र मिलाउनुको सट्टा छुट्टै देखाइएको छ — अव्याख्यात अन्तर आफैंमा अभिलेखबारेको एउटा निष्कर्ष हो, र त्यसलाई मिलाइदिनु भनेको लुकाउनु हो।",
  "research.corruption.method.assumptionsTitle": "आयोगका प्रतिवेदनबाट लिइएका अंक",
  "research.corruption.method.assumptionsBody":
    "कति उजुरी प्राप्त भए वा कति अनुसन्धान भए भन्ने अदालतको अभिलेखले बताउन सक्दैन — त्यो आयोगले मात्र प्रकाशित गर्छ। ती अंक यहाँ स्पष्ट निवेशका रूपमा सूचीबद्ध छन्, हरेकसँग त्यो आएको प्रतिवेदनसहित, र अदालतको अभिलेखबाट नापिएका कुराबाट अलग राखिएका छन्।",
  "research.corruption.method.assumptionsFigure": "बाह्य निवेश",
  "research.corruption.method.assumptionsFigureSub":
    "यस साइटमा अदालतको दर्ता किताबबाट नगनिएका सबै कुरा।",
  "research.corruption.method.colValue": "मान",
  "research.corruption.method.colWhat": "के नाप्छ",
  "research.corruption.method.colSource": "स्रोत",
  "research.corruption.method.report": "प्रतिवेदन",
  "research.corruption.method.limitsTitle": "यसले के बताउन सक्दैन",
  "research.corruption.method.limitsCases":
    "हरेक अंकले मुद्दा गन्छ, व्यक्ति होइन। अदालतले मुद्दापिच्छे एउटै फैसला राख्छ, प्रतिवादीपिच्छेको नतिजा छुट्याएर देखाउँदैन — त्यसैले आंशिक कसुर ठहरमा कति प्रतिवादी कसुर ठहर भए भन्ने यस तथ्यांकबाट छुट्याउन सकिँदैन। व्यक्तिपिच्छेको कसुर ठहर दर यसबाट निकाल्न मिल्दैन, र त्यस्तो दाबी गर्ने जुनसुकै रिपोर्टिङ गलत हो।",
  "research.corruption.method.limitsResolution":
    "यो संग्रहमा {{rows}} प्रतिवादी अभिलेख छन्, जसले {{distinct}} छुट्टाछुट्टै नाम समेट्छन्। तीमध्ये {{resolved}} अभिलेख ({{resolvedNames}} छुट्टाछुट्टै नाम) कुनै ज्ञात व्यक्ति वा कार्यालयसँग मिलान गरिएका छन्। मिलान भनेको पहिचान मात्र हो — त्यो व्यक्ति कसुर ठहर भएको भन्ने कथन कहिल्यै होइन।",
  "research.corruption.method.limitsRecovery":
    "भ्रष्टाचारका फैसलाबाट कति असुल भयो भन्ने कुनै पनि निकायले प्रकाशित गर्दैन, र यहाँ प्रयोग गरिएको अदालतको अभिलेखमा त्यस्तो रकम छैन नै — त्यसैले जवाफदेहीको यो अन्तिम चरण शून्य नभई पूर्ण रूपमा अनुपस्थित छ। सर्वोच्च अदालतको वार्षिक प्रतिवेदनले भने हरेक वर्ष सबै जिल्ला अदालतको दण्ड जरिवानाको लगत प्रकाशित गर्छ ({{fy}}: लगतको {{pct}} फर्छ्यौट), तर त्यसले भ्रष्टाचारका मुद्दा छुट्याउँदैन, र “फर्छ्यौट” मा तिरेको रकम मात्र नभई कैद ठेकेर असुल र लगत कट्टा पनि पर्छन्। दर्ताकै चरणमा तामेली गरिएका उजुरी पनि मुद्दापिच्छे प्रकाशित हुँदैनन्।",
  "research.corruption.method.provenanceTitle": "प्रमाण",
  "research.corruption.method.provenanceBody2":
    "यस साइटका हरेक गणना र दर बिल्डकै समयमा प्रकाशित डेटा प्याकबाट उत्पन्न हुन्छन्, त्यसैले पृष्ठ र डेटासेट बाझिन सक्दैनन्; पुनः बिल्ड गर्दा ती अंक डेटालाई नै पछ्याउँछन्। केही विवरण भने पाठमै लेखिएका छन्: नाम लिएर चर्चा गरिएका मुद्दाजस्ता छुट्टाछुट्टै फैसला र आदेशका रकम र मिति, र नियुक्तिका मिति।",
  "research.corruption.method.snapshotTitle": "यो बिल्ड",
  "research.corruption.method.snapshotSub": "यस साइटका अंक केबाट निकालिएका हुन्।",
  "research.corruption.method.generated": "पृष्ठ तयार भएको",
  "research.corruption.method.commit": "डेटा प्याक संस्करण",
  "research.corruption.method.rowsAt": "पंक्ति · {{date}}",
  "research.corruption.method.repo":
    "यस साइटपछाडिको डेटासेट, गणना गर्ने कोड र नोटबुक सार्वजनिक छन्:",
  "research.corruption.method.repoEnd":
    "। अदालतका मूल अभिलेख र आयोगका प्रतिवेदन यहाँ प्रकाशित छन्",
  "research.corruption.method.repoEnd2": "।",

  // --- Reading the chart ----------------------------------------------------
  "research.corruption.reading": "चार्ट कसरी पढ्ने",
  "research.corruption.pipeline.n1Stat": "{{fast}} → {{slow}} महिना",
  "research.corruption.pipeline.n1Title": "पर्खाइ वर्षैपिच्छे उस्तै छैन",
  "research.corruption.pipeline.n1Body":
    "लगभग किनारा लागिसकेका समूहमा मध्यिका {{fastYear}} मा दायर मुद्दाको हकमा करिब {{fast}} महिना थियो भने {{slowYear}} मा दायर मुद्दाको हकमा करिब {{slow}} महिना पुग्यो — मुद्दा कुन बेला आयो भन्ने आधारमा उही अदालतले {{times}} गुणा बढी समय लिएको।",
  "research.corruption.pipeline.n2Stat": "{{year}} देखि",
  "research.corruption.pipeline.n2Title": "पछिल्ला पट्टी सुध्रिने होइन, झन् लम्बिने हुन्",
  "research.corruption.pipeline.n2Body":
    "{{complete}} पछिका समूह अझै खुला छन्, र तिनका मध्यिकाले सकिइसकेका मुद्दा मात्र गन्छन्। ढिलो चल्नेहरू अझै टुंगिएका छैनन्, त्यसैले औसतमा नै परेका छैनन् — यिनै वर्ष वास्तविकभन्दा छिटो देखिन्छन्। त्यसैले यी धर्के रेखामा छन्।",
  "research.corruption.pipeline.n3Title": "अझै फैसला नभएका मुद्दा",
  "research.corruption.pipeline.n3Body":
    "सबै समूह गरी {{backlog}} मुद्दा अझै पर्खिरहेका छन्, र तीमध्ये {{heavy}} {{heavyYear}} मा दायर भएका हुन्। पुराना समूह खाली भइसके; बाँकी रहेका भर्खरका हुन्।",
  "research.corruption.trend.n1Title": "दायरी रेखाले के गन्छ",
  "research.corruption.trend.n1Body":
    "विशेष अदालतमा दर्ता भएको वर्षअनुसार गनिएका मुद्दा। चौध वर्ष जोड्दा संग्रहका पूरै {{filed}} अभियोजन बन्छन्।",
  "research.corruption.trend.n2Title": "फैसला रेखाले के गन्छ",
  "research.corruption.trend.n2Body":
    "मुद्दा जुनसुकै वर्ष आएको भए पनि त्यस वर्ष सुनाइएका फैसला। एक वर्ष दायर भई तीन वर्षपछि फैसला भएको मुद्दा चार्टमा दुई फरक ठाउँमा बस्छ, त्यसैले यी रेखा भेटिनुपर्ने होइन।",
  "research.corruption.trend.n3Stat": "{{lag}} वर्ष",
  "research.corruption.trend.n3Title": "फैसलाको शिखर दायरीभन्दा निकै पछि आउँछ",
  "research.corruption.trend.n3Body":
    "दायरी {{filedYear}} मा {{filed}} पुग्यो; फैसला {{decidedYear}} मा {{decided}}। त्यो दूरी नै थाती मुद्दा बिस्तारै किनारा लाग्दै गएको हो — माथिका मध्यिकाले नाप्ने उही ढिलाइ, पात्रोमा देखिएको।",
  "research.corruption.trend.foot":
    "दायरी दर्ता भएको वर्षमा, फैसला सुनाइएको वर्षमा आधारित।",

  // --- Charge calculation: which method the figure came from -----------------
  "research.corruption.gap.shows": "अभिलेखले के देखाउँछ",
  "research.corruption.gap.open": "खुला प्रश्न",

  // --- Investigation.tsx: two investigation layers, legal citations, handover gap --
  "research.corruption.legal.label": "कानूनले के भन्छ",
  "research.corruption.gap.label": "जहाँ सुराग हराउँछ",
  "research.corruption.gap.question": "खुला प्रश्न",
  "research.corruption.investigation.handoverGapTitle":
    "अख्तियारले अर्को निकायमा पठाएपछि वा सुझाव दिएपछि के हुन्छ?",
  "research.corruption.investigation.handoverGapQuestion":
    "प्राप्त गर्ने निकायले अख्तियारले पठाएको कुरामा कारबाही गर्छ कि गर्दैन?",
  "research.corruption.investigation.handoverGap":
    "{{fy}} मा विस्तृत अनुसन्धानपछिका {{n}} निर्णयमध्ये {{advice}} सम्बन्धित निकायलाई लेखिएको सुझाव थिए र {{referred}} कारबाहीका लागि अन्यत्र पठाइएका थिए — सबै निर्णयको झन्डै दस मा एक। ३५औं वार्षिक प्रतिवेदनले हरेक पठाइएको/सुझाव दिइएको केस अलग-अलग सूचीकृत गर्छ (तालिका २.२७: प्राप्त गर्ने निकाय, एक हरफको सारांश, र अख्तियारले के भन्यो), तर कुन निकायले कति पाए भनेर कहिल्यै जोड्दैन — त्यसैले नेपाल प्रहरीले कति पठाइएका केस पायो, कुनै मन्त्रालयले कति पायो भन्ने एउटै संख्या छैन। त्यसभन्दा बाहिर, अख्तियारको आफ्नै प्रतिवेदनमा वा त्यसले पठाउने निकायहरूको वार्षिक प्रतिवेदनमा, पठाइएको उजुरीमा प्राप्त गर्ने निकायले के गर्‍यो भन्ने कतै पछ्याइँदैन। सुराग अख्तियारबाट केस-दर-केस निस्कन्छ र अन्यत्र कहीं पुनः सुरु हुँदैन।",

  "research.corruption.investigation.layer1Label":
    "तह १ · प्रारम्भिक छानबिन — CIAA ऐन दफा १४",
  "research.corruption.investigation.layer2Label":
    "तह २ · विस्तृत अनुसन्धान — CIAA ऐन दफा २०",

  "research.corruption.legal.s14Layer1":
    "यो तह १, प्रारम्भिक छानबिनको कानूनी आधार हो: उजुरी वा प्रतिवेदन प्राप्त भएपछि आयोगले गोप्य रूपमा प्रारम्भिक छानबिन गर्छ, र यस चरणमै पूर्ण अनुसन्धान अधिकार (दफा १९) प्रयोग गर्न सक्छ। अख्तियार कार्यविधि २०७८ को स्क्रिनिङ समिति (दफा २१) र महाशाखा प्रमुखको पुनरावलोकन (दफा २२) यही काम गर्ने आयोगको आफ्नै आन्तरिक कार्यविधि मात्र हुन् — छुट्टै कानूनी तह होइन।",
  "research.corruption.legal.s20Layer2":
    "यो तह २, विस्तृत अनुसन्धानको कानूनी आधार हो: आयोगले अनुसन्धान अधिकृत — कुनै आयुक्त, आफ्नै कर्मचारी, वा सरकारी/सार्वजनिक संस्थाको कर्मचारी — तोकेर अनुसन्धान गराउँछ र प्रतिवेदन लिन्छ। कार्यविधिको दफा २५ (अनुसन्धान प्रतिवेदनमाथि आयोगको निर्णय) र अख्तियार नियमावली २०५९ को नियम १२ (केस-अनुसार म्याद) यही दोस्रो तहको आन्तरिक कार्यविधि नियाल्छन्।",
  "research.corruption.legal.s19Tameli":
    "यो तामेलीको कानूनी आधार हो, जुन दुवै तहमा प्रयोग गर्न सकिन्छ: संकलित प्रमाणले अभियोग पुष्टि गर्न नसके आयोगले कारणसहित लिखित आदेशद्वारा उजुरी तामेलीमा राख्न सक्छ — तर नयाँ प्रमाण भेटिए जहिले पनि फेरि खोल्न सकिन्छ। उपदफा (१३) ले आयोगलाई आरोपित अधिकारी र उजुरीकर्ता दुवैलाई तामेली निर्णयको जानकारी दिन अनिवार्य गर्छ।",
  "research.corruption.legal.procedureThreePoints":
    "आयोगको आफ्नै आन्तरिक कार्यविधिले ऐनका दुई तहलाई तीन बिन्दुमा कार्यान्वयन गर्छ: प्रारम्भिक छानबिन तहको सुरुवाती स्क्रिनिङमा एकीकृत तामेली सिफारिस (दफा २१(३)(ख)), प्रारम्भिक छानबिनले नै भ्रष्टाचार नभेटेमा कारणसहितको तामेली प्रस्ताव (दफा २२(३)(छ)), र विस्तृत अनुसन्धान तहको प्रतिवेदनपछि तामेली आदेश (दफा २५(ग), जसले सात दिनभित्र जानकारी दिन पनि अनिवार्य गर्छ)। यो कार्यविधि आयोगको आफ्नै नियमनिर्माण अधिकार अन्तर्गतको आन्तरिक प्रक्रिया मात्र हो — यसको आफ्नै दफा १(३) ले यो आयोगलाई मात्र बाँध्ने र अदालतले नहेर्ने विषय भएको भन्छ; यो राजपत्रमा प्रकाशित अधीनस्थ कानून होइन।",
  "research.corruption.legal.tameliNoDeadline":
    "दुवै तहमा निश्चित म्याद छैन। ऐन, कार्यविधि २०७८ वा अख्तियार नियमावली २०५९ — कसैले पनि प्रारम्भिक छानबिन वा विस्तृत अनुसन्धानको बाह्य समय सीमा तोकेको छैन। नियमावली १२(१), (३)–(४) ले बरु विस्तृत अनुसन्धान तहको हरेक अनुसन्धान अधिकृतका लागि केस-अनुसार म्याद तोक्न आयोगलाई भन्छ, जुन अधिकृतले थप्न अनुरोध गर्न सक्छन् — कति पटक वा कति लामो भन्ने कुनै कानूनी सीमा बिना।",

  "research.corruption.tile.filedNoteUnavailable":
    "{{fy}} को सारांशले सम्पन्न अनुसन्धानको छुट्टै संख्या दिँदैन",

  "research.corruption.legal.sc17AppealWindow":
    "विशेष अदालतको फैसला वा अन्तिम आदेशमा चित्त नबुझ्ने पक्षले त्यस भएको ३५ दिनभित्र सर्वोच्च अदालतमा पुनरावेदन गर्न सक्छ, जुन कुनै पक्षको नियन्त्रणबाहिरको परिस्थितिमा एकपटक थप १५ दिनसम्म बढाउन सकिन्छ (दफा ११)।",
  "research.corruption.legal.sc16DisposalTargets":
    "विशेष अदालतले दायर भएको मुद्दा सामान्यतया छ महिनाभित्र, र सर्वोच्च अदालतले पुनरावेदन प्राथमिकताका साथ सामान्यतया तीन महिनाभित्र टुंग्याउनुपर्छ। दुवै \"सामान्यतया\" भन्ने निर्देशनात्मक म्याद हुन्, कडा सीमा होइनन् — र यस पृष्ठमा नापिएको वर्षौंको मध्यिका पर्खाइ दुवै लक्ष्यभन्दा धेरै माथि छ।",
  "research.corruption.legal.nkp11354Gap":
    "सर्वोच्च अदालत आफैंले भन्छ: विशेष अदालतबाट कसुरदार ठहरिएको व्यक्तिले कैदमा बसी वा धरौट/जमानतमा पुनरावेदन गर्न सक्ने नसक्ने बारे न विशेष अदालत ऐन न भ्रष्टाचार निवारण ऐनमा कुनै कार्यविधि छ। सामान्य फौजदारी कार्यविधि संहिताले त्यो खाली ठाउँ भर्छ।",
  "research.corruption.legal.s137CustodyRules":
    "कैदमा बसेरै पुनरावेदन गर्नु ऐच्छिक होइन, अनिवार्य छ यिनका हकमा: जन्मकैद (क); दश वर्षभन्दा बढी (ख); अनुसूची–१ वा २ अन्तर्गत तीन वर्षभन्दा बढी (ग); पुर्पक्षमा थुनामा बसेर कसुरदार ठहरिएको जोसुकै, सजाय जतिसुकै भए पनि (घ) — पुर्पक्ष-थुनापछि चार वर्षको सजाय पाएकोले पनि कैदमै बसेर पुनरावेदन गर्नुपर्छ; र नेपालभित्र स्थायी बसोबास नभएको जोसुकै (ङ)। दफा १३७(२) को थुनाबाहिर पुनरावेदन गर्ने बाटो दश वर्षसम्मको सजायमा मात्र लागू हुन्छ, र त्यो पनि आवेदक पचहत्तर वर्षमाथि भएमा, मेडिकल बोर्डले थुनामा बस्न नसक्ने प्रमाणित गरेमा, वा अदालतको आदेशले पुर्पक्षमा थुनामा नराखिएको भएमा मात्र — त्यसपछि पनि धरौट/जमानतमा छुट्ने कुरा पुनरावेदन सुन्ने अदालतको स्वविवेकमा छ, स्वतः होइन। अरू सबैले दफा १३७(४) अन्तर्गत धरौट/जमानतमा पुनरावेदन गर्ने हक राख्छन्। दफा १३७(६) २०८१ मा संशोधित भयो: पहिले धरौट/जमानत दिन नसके छ महिनापछि छाड्नुपर्ने थियो; संशोधनले यसलाई एक वर्षपछि पुनरावेदन सुन्ने अदालतको स्वविवेकमा छोड्ने (\"सक्नेछ\", अनिवार्य होइन) बनायो।",
  "research.corruption.legal.s137NkpNote":
    "निर्णय नं. ११३५४ (२०८१।०९।२६ मा भएको) ले दफा १३७(६) को पुरानो छ महिने अनिवार्य-छाडाइ व्यवस्था उद्धृत गर्छ; फौजदारी कार्यविधि संहिताको २०८१ को संशोधन (सो निर्णयपछि, २०८१।१२।१८ मा प्रमाणित) ले त्यसलाई माथि उद्धृत एक वर्षे स्वविवेकीय व्यवस्थामा बदलिदियो। आज दश वर्षसम्मको सजाय पाएको कसुरदारले दफा १३७(२) अन्तर्गत निवेदन दिँदा, धरौट/जमानत दिन नसके कुनै निश्चित अवधिपछि स्वतः छाड्ने हक छैन — एक वर्षपछिको स्वविवेकीय सुविधा मात्र छ।",
  "research.corruption.legal.s54Custody":
    "ऐनअन्तर्गत सजाय पाएको व्यक्तिलाई थुनामा राख्नुपर्ने व्यवस्था गर्छ — तर सर्वोच्च अदालतको आफ्नै व्याख्या (निर्णय ११३५४) अनुसार यो फैसला अन्तिम भएपछि मात्र लागू हुन्छ, पुनरावेदन विचाराधीन रहँदा होइन। (यस पटक मूल पाठसँग छुट्टै रूपमा पुनः प्रमाणित गरिएको छैन; माथिको दफा १३७ भने गरिएको छ।)",
  "research.corruption.legal.noCompensation":
    "सजाय भोगिसकेपछि कसुर ठहर पछि उल्टिए पनि नेपाली कानूनमा त्यस व्यक्तिका लागि छुट्टै क्षतिपूर्तिको हक छैन। सबैभन्दा नजिकको व्यवस्था, अपराध पीडित संरक्षण ऐन २०७५ को राहत कोष, अपराधको पीडितलाई क्षतिपूर्ति दिन्छ, गलत थुनामा राखिएको प्रतिवादीलाई होइन। अदालतले क्षतिपूर्ति आदेश दिएका ठाउँमा पनि ती केस-अनुसार निर्देशनात्मक आदेश मात्र भएका छन्, कानूनी हक होइन — र कम्तीमा एउटा दर्ता भएको केसमा त्यस्तो आदेश वास्तवमा भुक्तानी हुन आठ वर्ष लागेको थियो।",
  "research.corruption.legal.s151s161Execution":
    "सर्वोच्च अदालतले कसुर ठहर कायम राखे मिसिल कार्यान्वयनका लागि जिल्ला अदालतमा जान्छ; अदालतमा उपस्थित व्यक्तिलाई तुरुन्तै कारागार चलान गरिन्छ, र अनुपस्थित वा पहिल्यै थुनामा नभएकोलाई पक्राउ गरिन्छ — त्यसैले धरौट/जमानतमा रहेको स्वतन्त्रता प्रतिकूल फैसलापछि टिक्दैन, बाँकी सजाय भएसम्म। पुर्पक्ष-थुना/हिरासतको अवधि सबैभन्दा पहिले सजायमा कट्टा हुन्छ (दफा १६१(१)); यदि त्यो कट्टा नै अन्तिम सजायभन्दा बढी वा बराबर भइसकेको छ भने थप कैद लाग्दैन — बाँकी नै रहँदैन। धरौट/जमानतमा बसेको समय, त्यो थुना नभएकाले, यस्तो कट्टाका लागि गनिदैन।",

  "research.corruption.legal.s3Bribery":
    "मूल घुस कसुर (रिसवत/घुस): कुनै राष्ट्रसेवकले आफ्नो ओहदाको काम गर्न वा नगर्नका लागि रकम, जायजेथा वा कुनै फाइदा लिने, लिन मञ्जुर गर्ने वा खोज्ने — र त्यस्तो दिने वा दिलाउनेलाई — रकमसँगै बढ्दो जरिबाना र कैदको तहगत सजाय हुन्छ, १० करोडभन्दा बढीका लागि १०–१४ वर्षसम्म।",
  "research.corruption.legal.s17Original":
    "हानिनोक्सानी (सार्वजनिक सम्पत्तिको हानि/नोक्सानी) कसुरको पुरानो रूप, २०८१ को संशोधनले प्रतिस्थापन गर्नुअघि: कुनै राष्ट्रसेवकले लापरबाही वा बदनियत गरी सरकारी वा सार्वजनिक संस्थाको सम्पत्ति हिनामिना, नोक्सानी, दुरुपयोग वा निजी प्रयोगमा लगाएमा घुसकै दरमा सजाय हुन्छ, र रकम पनि निजबाट असुल गरिन्छ। यस व्यवस्थामा लापरबाही मात्रै पनि पर्याप्त थियो।",
  "research.corruption.legal.s17Amended":
    "२०८१ को संशोधनपछि लागू भएको हालको दफा १७ माथिको पुरानो व्यवस्थाभन्दा एकातिर साँघुरो, अर्कातिर फराकिलो छ: साँघुरो किनभने लापरबाही अब पर्याप्त छैन — अब बदनियतपूर्वक हिनामिना, दुरुपयोग, नाश, रूपान्तरण वा हस्तान्तरण नै चाहिन्छ, आफू वा अर्कोलाई फाइदा पुर्‍याउने उद्देश्यले; फराकिलो किनभने यसले अब राष्ट्रसेवकको जिम्मामा रहेको निजी सम्पत्तिलाई पनि समेट्छ, सरकारी/सार्वजनिक सम्पत्तिमा मात्र सीमित छैन, र संलग्न सहअपराधीबाट पनि असुली विस्तार गर्छ, अधिकारी आफैंमा मात्र होइन।",
  "research.corruption.legal.bigo":
    "बिगो (प्रमाणित भएको क्षति वा लाभको रकम) ले दफा ३ को तहगत तालिकाअन्तर्गत सजायको तह निर्धारण गर्छ, त्यसैले अख्तियारको अभियोगपत्रले नियमित रूपमा बिगो रकम तोक्छ र दफा ३(१) को कुनै उपखण्ड उद्धृत गर्छ। दफा ४७ ले कसुरसँग सम्बन्धित नगद वा सम्पत्ति जफत गर्ने छुट्टै व्यवस्था गर्छ।",

  // --- Appeals.tsx: full-text timing lag box ---------------------------------
  "research.corruption.fulltext.label": "मापन गरिएको अर्को ढिलाइ: पूर्ण लिखित फैसला",
  "research.corruption.fulltext.body":
    "सर्वोच्च अदालतले फैसला सुनाएपछि, कुन प्रतिवादी कसुर ठहर भए र कुन सफाइ पाए भनी वास्तवमा नाम खुलाउने तर्कसहितको लिखित फैसला (पूर्णपाठ) सोही दिन प्रकाशित हुँदैन। सर्वोच्च अदालतको सार्वजनिक पूर्णपाठ पोर्टलको आफ्नै क्रलले, २०१६ देखि २०२६ सम्मका ७७,५५२ फैसला समेटेर, फैसलादेखि प्रकाशनसम्म प्रकाशित भएका फैसलाहरूमा मध्यिका १५९ दिन देखाउँछ — सामान्यतया तीन देखि नौ महिनासम्मको फैलावट, र उल्लेखनीय अल्पसंख्यकमा २,००० दिनभन्दा बढी पुग्ने पुच्छर। यो प्रकाशित भएकाहरूको मध्यिका हो, हरेक फैसलाको अन्तिम ढिलाइको प्रमाणित तल्लो सीमा होइन: भर्खरै भएको तर अझै अप्रकाशित फैसला सिद्धान्ततः चाँडै पनि प्रकाशित हुन सक्छ, र त्यस्ता धेरै फैसला भए वास्तविक जनसंख्या मध्यिका १५९ दिनभन्दा तल झर्न सक्छ। पोर्टलले फैसला भइसकेको भनेका ७७,५५२ मध्ये एक तिहाइभन्दा बढी (२९,०७९) ले यस जाँचसम्म कुनै प्रकाशित पूर्णपाठ नै राखेका छैनन्, अदालतकै \"अपलोड हुन बाँकी\" झण्डाअनुसार। यो अंक र १५९ दिनको मापन सर्वोच्च अदालतमा मात्र लागू हुन्छ; विशेष अदालतका लागि फैसला र अपलोड मिति दुवै प्रकाशित गर्ने कुनै समान पोर्टल नभएकाले त्यसको आफ्नै प्रकाशन ढिलाइ यहाँ नापिएको छैन।",
  "research.corruption.fulltext.legal":
    "सर्वोच्च अदालतको आफ्नै नियमले लक्ष्य तोक्छ: पूर्ण फैसला मौखिक निर्णयको सात दिनभित्र, वा सार्वजनिक सरोकार वा नयाँ नजिरको मुद्दामा पन्ध्र दिनभित्र सामान्यतया तयार हुनुपर्छ (सर्वोच्च अदालत नियमावली २०७४, नियम ९१); विशेष अदालतको आफ्नै नियमले सामान्य फौजदारी कार्यविधि संहिताको २१ कार्यदिने म्यादतिर औंल्याउँछ (फौजदारी कार्यविधि संहिता २०७४, दफा १३१(५)–(६))। दुवै निर्देशनात्मक लक्ष्य हुन्, उम्कने बाटोसहित — पूर्णपाठ ढिलो हुने भए संक्षिप्त फैसला अनुरोधमा जारी गर्न सकिन्छ। माथि मापन गरिएको सर्वोच्च अदालतको अंकले आफ्नै सात/पन्ध्र दिने लक्ष्य व्यवहारमा महिनौंदेखि वर्षौंसम्म चुक्छ, जसलाई न्यायपालिकाको आफ्नै पाँचौं रणनीतिक योजना (२०८१/८२–२०८५/८६) ले आफैं दीर्घकालीन, अनसुल्झिएको समस्या भनेको छ; विशेष अदालतको आफ्नै २१ दिने लक्ष्यप्रतिको अनुपालन यहाँ नापिएको छैन।",

  // --- Appeals.tsx: review-delay (what happens during the appeal wait) -------
  "research.corruption.reviewDelay.eyebrow": "यसैबीच",
  "research.corruption.reviewDelay.title":
    "पुनरावेदनको वर्षौं लामो पर्खाइमा कसुर ठहरिएको व्यक्तिलाई के हुन्छ",
  "research.corruption.reviewDelay.lede":
    "विशेष अदालतको कसुर ठहर सर्वोच्च अदालतको फैसलासम्म पुग्न तीनदेखि छ वर्ष लाग्छ भने, त्यसबीचमा कसुरदार ठहरिएको व्यक्तिलाई के हुन्छ? न विशेष अदालत ऐन न भ्रष्टाचार निवारण ऐनले यो प्रत्यक्ष सम्बोधन गर्छ — सर्वोच्च अदालत आफैंले यसो भनेको छ — त्यसैले उत्तर सामान्य फौजदारी कार्यविधि संहिताबाट आउँछ।",
  "research.corruption.reviewDelay.analysisLabel": "हाम्रो आफ्नै विश्लेषण — कानून होइन",
  "research.corruption.reviewDelay.analysisBody":
    "वर्षौं लामो पुनरावेदन पर्खाइले कसुरदार ठहरिएको व्यक्तिलाई वास्तविक थुनाका वर्षहरू, वा धरौट/जमानतका बन्देजका वर्षहरू, कुनै पनि अदालतले सुरु फैसला पुनरावलोकन नगर्दै खर्चाउन सक्छ — र अन्ततः सफाइ पाए पनि अहिले त्यसको क्षतिपूर्तिको कुनै कानूनी हक छैन। यही ढिलाइले जनताको हितलाई पनि खर्च गर्छ: नेपालको भ्रष्टाचार-विशिष्ट नियमले फैसला अन्तिम भएपछि निलम्बन, पेरोल र माफी रोक्छ ठीक यसैले कि जनविश्वास दाउमा छ — तर त्योभन्दा अघिका वर्षहरूमा कसुरको प्रश्न नै खुला रहन्छ। दुवै हानिले एउटै समाधानतिर देखाउँछन्: छिटो पुनरावेदन, धरौट-नियममा कुनै पनि दिशामा खुकुलो वा कडाइ होइन।",

  // --- Appeals.tsx: "Others" section (NVC and AG) ----------------------------
  "research.corruption.others.eyebrow": "अख्तियार र अदालतभन्दा बाहिर",
  "research.corruption.others.title": "अन्य: सार्वजनिक अभिलेखले के देखाउँछ, र के देखाउँदैन",
  "research.corruption.others.visibilityLede":
    "पत्रकार वा न्यायाधीशले प्रायः फैसला भएकै दिन कुन व्यक्ति कसुर ठहर भए भन्न सक्छन्। अदालतले अनलाइन प्रकाशित गर्ने मात्र पढ्ने जनताले भने प्रायः त्यही मुद्दालाई उस्तै विस्तृत रूपमा पछ्याउन सक्दैनन्। यो चुहावट गोप्यताको कारण होइन — बरु कुन जानकारी चारवटा छुट्टाछुट्टै, नजोडिएका प्रकाशनमध्ये कुनमा पर्छ भन्ने कुराको हो।",
  "research.corruption.others.visibilityLabel": "हरेक प्रकाशित सूचीले के देखाउँछ",
  "research.corruption.others.visibilityBody":
    "पेशी सूचीले सोही दिन मुद्दा तोकिएको र — फैसला भइसकेपछि — एक शब्दको मुद्दा-स्तरको नतिजा देखाउँछ (जस्तै \"सफाई\"); अदालतमा रहेको पत्रकारले फैसला तुरुन्तै रिपोर्ट गर्ने यही माध्यम हो। मुद्दाको बिस्तृत विवरण पृष्ठले हरेक प्रतिवादीको पूरा नाम र हरेक सुनुवाइका न्यायाधीश थप्छ, त्यो पनि सोही दिन। फैसला भएका मुद्दाको सूचीले यसभन्दा बढी केही थप्दैन। यी तीनमध्ये कुनैले पनि प्रतिवादीपिच्छेको नतिजा कहिल्यै दिँदैन: धेरै प्रतिवादी भएको मुद्दामा, \"कसुर ठहर\" वा \"सफाइ\" पूरै मुद्दामा टाँसिन्छ, हरेक नाममा होइन। पूर्ण लिखित फैसलामा मात्र कुन प्रतिवादी कसुर ठहर भए, अदालतको तर्क, र हरेकले कति तिर्नुपर्छ भन्ने हुन्छ — र, सर्वोच्च अदालतका लागि विशेष गरी, त्यो पूर्णपाठ फैसलाभन्दा मापन गरिएको मध्यिका झन्डै पाँच महिना (माथि हेर्नुहोस्) ढिलो आउँछ; विशेष अदालतको आफ्नै प्रकाशन ढिलाइ यहाँ छुट्टै मापन गरिएको छैन। अदालतको वेबसाइटमा कुनै सदस्यता वा सतर्कता सेवा पनि छैन: विशेष अदालतकै आफ्नो प्रश्नोत्तर (FAQ) ले वादीलाई वेबसाइट फेरि हेर्न, वकिललाई सोध्न, वा पेशी अधिकृतलाई व्यक्तिगत रूपमा सोध्न भन्छ।",
  "research.corruption.others.vigilanceLede":
    "अख्तियार र अदालतसँगै नेपालको भ्रष्टाचार-जवाफदेही प्रणालीमा अरू दुई निकाय पनि छन्। दुवैले आफ्नै वार्षिक प्रतिवेदन प्रकाशित गर्छन्, र दुवैले आफ्नै शब्दमा आफ्नै कमजोरी बताउँछन्।",
  "research.corruption.others.vigilanceLabel": "राष्ट्रिय सतर्कता केन्द्र",
  "research.corruption.others.vigilanceBody":
    "राष्ट्रिय सतर्कता केन्द्र (NVC) भ्रष्टाचार निवारण ऐनको दफा ३७, ३८, ५० र ६४ तथा सुशासन ऐन २०६४ अन्तर्गत काम गर्छ — यसको आफ्नै छुट्टै ऐन छैन, जुन कमजोरी यसले आफ्नै २४औं वार्षिक प्रतिवेदनमा (आ.व. २०८१/८२) बताउँछ: \"केन्द्रसँग आफ्नो काम प्रभावकारी रूपमा सञ्चालन गर्न आफ्नै छुट्टै ऐन छैन।\" आ.व. २०८१/८२ मा यसको अभिलेखमा १,९३६ उजुरी थिए (६०६ सरेका, १,३३० नयाँ) र १,४५२ (७५%) फर्छ्यौट भए। हेलो सरकार उजुरीको ९०% उजुरीकर्ता प्रतिक्रियासहित आ.व. २०८५/८६ सम्म टुंग्याउने आफ्नै दीर्घकालीन लक्ष्यविरुद्ध, यसले हालको दर ४३.२९% रहेको बतायो — लक्ष्यको आधाभन्दा कम। यसको आफ्नै प्रतिवेदनले आफ्नै शब्दमा थप सोह्र कमजोरी सूचीकृत गर्छ: आफ्नै कानून नहुनु, बढ्दो उजुरी संख्याले धान्न नसक्ने केन्द्रीकृत संरचना, अन्य भ्रष्टाचार-विरोधी निकायसँग समन्वय गर्ने कुनै संयन्त्र नहुनु, नेपालको UNCAC सदस्यता भए पनि निजी क्षेत्रको भ्रष्टाचार अझै यसको कानूनी पहुँचबाहिर रहनु, र विशेषज्ञ तथा IT कर्मचारीको अभाव, अरूका साथमा।",
  "research.corruption.others.agLabel": "महान्यायाधिवक्ताको कार्यालय",
  "research.corruption.others.agBody":
    "महान्यायाधिवक्ताको कार्यालय (संविधान धारा १५८–१५९) ले आ.व. २०८०/८१ का लागि ६८,९१७ मुद्दा/रिट/निवेदन फर्छ्यौट ६८.२९% सफलता दरमा, सो वर्ष बहस भएका जम्मा १,३२,५७७ विषयमध्ये, तर सार्वजनिक सारांशले यो अंकलाई कसुरको प्रकारअनुसार छुट्याउँदैन, त्यसैले भ्रष्टाचार-विशिष्ट सफलता दर कुनै प्रकाशित छैन। प्रतिवेदन प्रस्तुतीकरणकै अवसरमा, नेपालका राष्ट्रपतिले सार्वजनिक रूपमा महान्यायाधिवक्तालाई सफलता दर बढाउन र अनुसन्धान तथा अभियोजनलाई \"अझ वैज्ञानिक, प्रभावकारी र तथ्यमा आधारित\" बनाउन जोड दिए — राष्ट्रप्रमुख आफैंले यस अनुसन्धानले अन्यत्र उल्लेख गरेकै कमजोरी औंल्याउन यो अवसर प्रयोग गर्दै।",

  // --- Highlights.tsx: RTI citation next to the tracking finding --------------
  "research.corruption.route.i1Cite":
    "सूचनाको हक सम्बन्धी ऐन २०६४, दफा ७: सार्वजनिक निकायले १५ दिनभित्र जवाफ दिनुपर्छ। दफा ३(३)(ख) ले कुनै अनुसन्धान वा अभियोजनलाई प्रत्यक्ष असर पार्ने सूचना रोक्न दिन्छ — अख्तियारको विचाराधीन मुद्दालाई समेट्न सक्ने एकमात्र छुट — तर अदालतले यसलाई साँघुरो गरी व्याख्या गर्छ: निकायले सामान्य अस्वीकार होइन, निश्चित र तर्कसहितको आधार देखाउनुपर्छ (निर्णय नं. ९५२१, १०४७४)।",


  "research.corruption.gap.gLabel": "जवाफदेहिता ग्याप · बिगो गणना",
  "research.corruption.gap.gCite2": "आयोगको वार्षिक प्रतिवेदन, आ.व. २०७६/७७",
  "research.corruption.gap.gTitle2":
    "सर्वोच्च अदालतले जाँच अवधि विधि लागू गर्‍यो। अख्तियारले गैरकानुनी सम्पत्तिको गणना अझै क्यास फ्लोबाटै किन गर्छ?",
  "research.corruption.gap.gIntro":
    "कर्मचारीको गैरकानुनी सम्पत्ति कुन विधिले गणना गरिन्छ, त्यसले उसको आर्थिक अवस्था कसरी आँकलन हुन्छ भन्नेमा असर पार्छ। जाँच अवधि विधिले पूरै अवधिको आय र व्यय हेर्छ भने क्यास फ्लो विधिले आयले त्यति बेलाको खर्च र सम्पत्ति खरिद धान्यो कि धानेन भनी जाँच्छ। नेपाल सरकार वि. हरेकृष्ण भगत मुद्दामा सर्वोच्च अदालतको फैसलाले अख्तियारले गैरकानुनी सम्पत्तिका मुद्दाको अनुसन्धान र अभियोजन गर्दा अपनाउने विधिबारे प्रश्न उठाउँछ।",

  "research.corruption.calc.step1": "दुई विधि, एउटै आर्थिक विवरण",
  "research.corruption.calc.hypothetical":
    "तलको उदाहरण काल्पनिक हो। उही आय, खर्च र सम्पत्ति खरिदलाई पूरै अवधि एकमुष्ट हेर्दा र वर्षैपिच्छे हेर्दा कसरी फरक नतिजा आउन सक्छ भन्ने यसले देखाउँछ।",
  "research.corruption.calc.factsHeading": "एक कर्मचारीको दुई वर्षको आर्थिक विवरण",
  "research.corruption.calc.colActivity": "आर्थिक कारोबार",
  "research.corruption.calc.year1": "वर्ष १",
  "research.corruption.calc.year2": "वर्ष २",
  "research.corruption.calc.total": "जम्मा",
  "research.corruption.calc.lakh": "रू. {{v}} लाख",
  "research.corruption.calc.income": "वैध आय",
  "research.corruption.calc.living": "जीवन निर्वाह खर्च",
  "research.corruption.calc.property": "खरिद गरिएको सम्पत्ति",

  "research.corruption.calc.m1": "जाँच अवधि विधि",
  "research.corruption.calc.m1Lead": "पूरै अवधिको आर्थिक अवस्था एकमुष्ट आँकलन गर्ने।",
  "research.corruption.calc.colCalc": "गणना",
  "research.corruption.calc.colAmount": "रकम",
  "research.corruption.calc.m1Income": "कुल वैध आय",
  "research.corruption.calc.m1Living": "घटाउने: जीवन निर्वाह खर्च",
  "research.corruption.calc.m1Property": "घटाउने: खरिद गरिएको सम्पत्ति",
  "research.corruption.calc.m1Balance": "समग्र मौज्दात",
  "research.corruption.calc.m1Body":
    "दुवै वर्ष जोड्दा कुल आयले अभिलिखित खर्च र सम्पत्ति खरिद धान्छ। यो गणनाले समग्रमा कुनै न्यूनता देखाउँदैन।",

  "research.corruption.calc.m2": "क्यास फ्लो विधि",
  "research.corruption.calc.m2Lead":
    "आयलाई त्यति बेलाको खर्च र सम्पत्ति खरिदसँग दाँजेर जाँच्ने।",
  "research.corruption.calc.m2Outgoings": "खर्च र सम्पत्ति जम्मा",
  "research.corruption.calc.m2Balance": "वार्षिक मौज्दात",

  "research.corruption.calc.whyHeading": "नतिजा किन फरक देखिन्छ",
  "research.corruption.calc.whyBody":
    "वर्ष १ मा खर्च र सम्पत्ति खरिद त्यस वर्षको आयभन्दा {{short}} ले बढी छ। वर्ष २ मा {{surplus}} बचत देखिन्छ। जाँच अवधिको गणनाले समग्रमा {{balance}} मौज्दात निकाल्छ, तर वर्षैपिच्छेको गणनाले अघिल्लो वर्षको त्यो न्यूनता औंल्याउँछ, जसको स्पष्टीकरण चाहिन्छ।",
  "research.corruption.calc.whyCaveat":
    "यो उदाहरणले सुरुको बचत, ऋण वा अन्य उपलब्ध रकम केही नभएको मानेको छ। क्यास फ्लो गणनामा न्यूनता देखिनुले आफैंमा गैरकानुनी सम्पत्ति आर्जन भएको प्रमाणित गर्दैन। रकमको स्रोत र उपलब्धता तथा लागू हुने कानुनी सिद्धान्त पनि विचार गर्नुपर्छ।",

  "research.corruption.calc.step2": "सर्वोच्च अदालतले के ठहर गर्‍यो?",
  "research.corruption.calc.caseLabel": "सर्वोच्च अदालत · नि.नं. ९४३३ · २०७२",
  "research.corruption.calc.caseName": "नेपाल सरकार वि. हरेकृष्ण भगत",
  "research.corruption.calc.caseCite": "पूरा फैसला पढ्नुहोस्",
  "research.corruption.calc.caseBody1":
    "यस मुद्दाले दुई विधिबीचको भिन्नतालाई सिधै सर्वोच्च अदालतसामु ल्यायो। अख्तियारले मुद्दा क्यास फ्लो विधिबाट दर्ता गरेको थियो भने विशेष अदालतले जाँच अवधिभरको आर्थिक अवस्था आँकलन गरेको थियो।",
  "research.corruption.calc.caseBody2":
    "सर्वोच्च अदालतले जाँच अवधि अपनाएका आफ्ना अघिल्ला फैसलालाई आधार मानेर सोहीअनुसार अघि बढ्यो। कुन विधि बढी व्यावहारिक छ भन्ने मात्रै त्यसको आधार थिएन। अदालतले जाँच अवधिलाई आफ्ना अघिल्ला फैसलाबाट स्थापित सिद्धान्त मान्दै सम्बन्धित अवधिभरको आर्थिक अवस्था आँकलन गर्‍यो।",
  "research.corruption.calc.figuresHeading": "अदालतले विचार गरेका अंक",
  "research.corruption.calc.colMeasure": "आर्थिक विवरण",
  "research.corruption.calc.assets": "आर्जित सम्पत्ति",
  "research.corruption.calc.assetsV": "रू. ७४,५१,४२६",
  "research.corruption.calc.lawful": "वैध आय",
  "research.corruption.calc.lawfulV": "रू. ६८,४७,५३६",
  "research.corruption.calc.diff": "फरक",
  "research.corruption.calc.diffV": "रू. ६,०३,८९०",
  "research.corruption.calc.share": "आर्जित सम्पत्तिको तुलनामा फरकको हिस्सा",
  "research.corruption.calc.caseOutcome":
    "यस्तो परिस्थितिमा १० प्रतिशतभित्रको फरकलाई अमिल्दो वा अस्वाभाविक भन्न नमिल्ने ठहर गर्दै अदालतले सफाइ कायम राख्यो। यो त्यही मुद्दाको आफ्नै फैसला हो, ऐनमा तोकिएको सामान्य सीमा होइन।",

  "research.corruption.calc.step3": "जवाफदेहिता ग्याप",
  "research.corruption.calc.gapLabel": "अख्तियारको अनुसन्धान र अभियोजन",
  "research.corruption.calc.gapQuestion":
    "सर्वोच्च अदालतले जाँच अवधि अपनायो भने अख्तियारले दाबी गरिएको गैरकानुनी सम्पत्ति सुरुमै क्यास फ्लोबाट किन गणना गर्‍यो?",
  "research.corruption.calc.gapBody1":
    "यो प्रश्न मुद्दाको सुरुमै उठ्छ — जति बेला अख्तियारले कर्मचारीको आर्थिक अवस्था अनुसन्धान गर्छ, स्रोत नखुलेको भनिएको सम्पत्ति गणना गर्छ र अभियोगपत्रमा दाबी गर्ने रकम निर्धारण गर्छ।",
  "research.corruption.calc.gapBody2":
    "हरेकृष्ण भगत मुद्दामा सर्वोच्च अदालतले अख्तियारले क्यास फ्लो प्रयोग गरी मुद्दा दायर गरेको र विशेष अदालतले जाँच अवधिभरको आर्थिक अवस्था आँकलन गरेको कुरा उल्लेख गर्‍यो। फैसलाले जाँच अवधि अपनाएका सर्वोच्चका अघिल्ला फैसलालाई आधार बनायो।",
  "research.corruption.calc.chartTotal": "रू. २,५४,६९,८८७",
  "research.corruption.calc.gapBody3":
    "यसपछिको एउटा उदाहरण अख्तियारको आ.व. २०७६/७७ को वार्षिक प्रतिवेदनमा देखिन्छ। दुई प्रतिवादीसम्बन्धी पुनरावेदनमा अख्तियारले २०४६।४७ देखि २०७३।१२।३१ सम्मको क्यास फ्लो तालिका प्रस्तुत गर्‍यो। त्यो तालिकाले {{amount}} स्रोत नखुलेको सम्पत्ति गणना गरेको थियो, जबकि विशेष अदालतले जाँच अवधिलाई समग्रमा आँकलन गरी व्ययभन्दा आय बढी भएको ठहर गरेको थियो।",
  "research.corruption.calc.gapBody4":
    "यी अभिलेखले अख्तियारले सुरुमै गैरकानुनी सम्पत्ति गणना गर्दा र अभियोजन गर्दा अपनाउने विधिबारे प्रश्न उठाउँछन्। सबै मुद्दामा क्यास फ्लो गणना कति पटक प्रयोग हुन्छ, वा त्यस्तो हरेक गणना लागू हुने कानुन र नजिरसँग बाझिन्छ भन्ने चाहिँ यिनले स्थापित गर्दैनन्।",

  "research.corruption.calc.step4": "सार्वजनिक अभिलेखमा के छैन?",
  "research.corruption.calc.missingLead":
    "यो समस्या कति फैलिएको छ भनी आँकलन गर्न मुद्दाको अभिलेखमा निरन्तर यी कुरा खुल्नुपर्छ:",
  "research.corruption.calc.missing1": "अनुसन्धानका क्रममा अख्तियारले प्रयोग गरेको गणना विधि।",
  "research.corruption.calc.missing2": "अभियोगपत्रमा दाबी गरिएको गैरकानुनी सम्पत्तिको रकम।",
  "research.corruption.calc.missing3":
    "विशेष अदालतले त्यो गणना स्वीकार गर्‍यो कि आर्थिक अवस्था फरक ढंगले आँकलन गर्‍यो।",
  "research.corruption.calc.missing4": "गणना स्वीकार वा अस्वीकार गर्नुका अदालतका आधार।",
  "research.corruption.calc.missingEnd":
    "मुद्दैपिच्छे यी विवरण नखुली अख्तियारले सुरुमा गरेको गणना अदालतले अपनाएको दृष्टिकोणसँग कति मेल खान्छ भनी तोक्न कठिन हुन्छ।",
  // --- Highlights: two findings that needed their period attached ------------
  "research.corruption.hl.f3b": "नक्कली प्रमाणपत्रका मुद्दाले कुनै बेला अदालत भरिएको थियो। अहिले त्यस्तो छैन।",
  "research.corruption.hl.f3Stat2": "{{first}} → {{last}}",
  "research.corruption.hl.f3Caption2":
    "{{firstYear}} र {{lastYear}} मा दायर भएका कुल मुद्दामध्ये नक्कली प्रमाणपत्रका मुद्दाको हिस्सा। संख्या पनि घट्यो — {{firstN}} बाट {{lastN}} मुद्दामा।",
  "research.corruption.hl.f3Body2":
    "यस्ता मुद्दा करिब {{conv}} पूर्ण कसुर ठहर हुन्छन् — कुनै पनि अभियोगमध्ये सबैभन्दा उच्च — त्यसैले सुरुका वर्षको उच्च कसुर ठहर दर यिनै मुद्दाका कारण हो। घटाइ सीधा रेखामा भएको होइन: {{bumpFrom}}–{{bumpTo}} मा हिस्सा फेरि बढेर पछि घट्यो। त्यसैले {{first}} लाई एउटा कालखण्डको स्वरूप मान्नुहोस्, पूरै अभिलेखको होइन।",
  "research.corruption.hl.f3Aria":
    "आर्थिक वर्षअनुसार कुल दायर मुद्दामा नक्कली प्रमाणपत्रका मुद्दाको हिस्सा",
  "research.corruption.hl.f3Link2": "वर्षैपिच्छेको अभियोग मिश्रण",

  "research.corruption.hl.f3c2": "समग्र मध्यिकाले देखाउनेभन्दा छिटो फैसला आउन थालेको छ",
  "research.corruption.hl.f3cStat2": "{{slow}} → {{fast}} महिना",
  "research.corruption.hl.f3cCaption2":
    "सबैभन्दा ढिलो वर्ष {{slowYear}} मा दायर मुद्दा र {{fastYear}} मा दायर मुद्दाको दायरीदेखि फैसलासम्मको मध्यिका समय — {{fastYear}} भनेको लगभग सबै मुद्दा किनारा लागिसकेको पछिल्लो वर्ष हो।",
  "research.corruption.hl.f3cBody2":
    "फैसला भएका सबै {{m}} मुद्दामा मध्यिका {{med}} महिना हो। त्यो अंकले चौधै वर्ष एकसाथ समेट्छ, त्यसैले यसले अभिलेख देखाउँछ, अदालतको हालको गति होइन। पछिल्ला दुई वर्ष धर्के रेखामा छन् किनभने ती अझै खुला छन्: तिनका मध्यिकाले सकिइसकेका मुद्दा मात्र गन्छन्, र ढिलो चल्नेहरू टुंगिँदै जाँदा ती बढ्नेछन्।",
  "research.corruption.hl.f3cAria":
    "मुद्दा दायर भएको आर्थिक वर्षअनुसार फैसलासम्मको मध्यिका महिना",
  "research.corruption.hl.durMonths": "{{v}} म.",
  "research.corruption.hl.durMedian": "सबै वर्षको मध्यिका {{m}} म.",
  // --- The complaint's route, and the Supreme Court delay --------------------
  "research.corruption.flow.s8Title": "सर्वोच्च अदालतको फैसला",
  "research.corruption.route.open": "यो चरणको अनुसन्धान हेर्नुहोस्",
  "research.corruption.route.close": "यो चरणको अनुसन्धान लुकाउनुहोस्",
  "research.corruption.route.finding": "अभिलेखले के देखाउँछ",
  "research.corruption.route.gap": "अभिलेखले जवाफ दिन नसक्ने कुरा",
  "research.corruption.route.srIntro":
    "भ्रष्टाचारको उजुरीले लिने बाटो, क्रमैसँग। पहिलो देखि पाँचौं चरण आयोगअन्तर्गत पर्छन्; छैठौंदेखि आठौं अदालत हुन्। हरेक उजुरी हरेक चरणसम्म पुग्दैन: परीक्षणपछि, प्रारम्भिक छानबिनपछि वा अनुसन्धान प्रतिवेदनमा आयोगले निर्णय गर्दा उजुरी तामेलीमा जान सक्छ, र पुनरावेदन नपरेको फैसला त्यसै कायम रहन्छ। अनुसन्धान भएका चरणमा त्यो खोल्ने बटन छ।",

  "research.corruption.route.i1Title": "जम्मा संख्या प्रकाशित हुन्छ। एउटा उजुरी हुँदैन।",
  "research.corruption.route.i1Body":
    "{{fy}} मा आयोगको अभिलेखमा जम्मा {{all}} उजुरी थिए — {{carried}} अघिल्लो वर्षबाट सरेका र {{fresh}} नयाँ दर्ता भएका। प्रकाशित हुने भनेको वार्षिक जम्मा हो: कुनै एक उजुरी कहाँ पुग्यो भन्ने देखाउने सार्वजनिक अभिलेख छैन।",
  "research.corruption.route.i1Link": "आयोगको वार्षिक प्रतिवेदन, {{fy}}",

  "research.corruption.route.i2Title": "धेरै उजुरी तामेलीमै टुंगिन्छन्",
  "research.corruption.route.i2Body":
    "{{fy}} मा आयोगले किनारा लगाएका उजुरीमध्ये {{pct}} तामेलीमा राखिए। प्रतिवेदनले वार्षिक संख्या दिन्छ, कुनै एक मुद्दाको कारण कहिल्यै दिँदैन — त्यसैले उजुरी किन पन्छियो भन्ने बाहिरबाट जाँच्न मिल्दैन।",
  "research.corruption.route.i2Link": "वर्षैपिच्छे तामेली",

  "research.corruption.route.i4Title": "अनुसन्धान भनेको के हो, र के होइन",
  "research.corruption.route.i4Body":
    "स्टिङ अपरेसनसम्बन्धी फैसलामा सर्वोच्च अदालतले अनुसन्धानलाई जे भयो त्यसको प्रमाण संकलन गर्ने काम भन्यो — नभएको कुरा सिर्जना गर्ने होइन। चार वर्षपछि त्यही विधि ऐनमै फेरि लेखियो।",
  "research.corruption.route.i4Link": "स्टिङ अपरेसनको फैसला",

  "research.corruption.route.i5Title": "कसलाई अभियोग लाग्यो र कसलाई लागेन भनी अदालतले सोध्यो",
  "research.corruption.route.i5Body":
    "पशुपतिनाथको जलहरी मुद्दामा विशेष अदालतले छनौटपूर्ण अभियोजनको प्रश्न उठायो — अभियोगपत्रले कसलाई समेट्यो र कसलाई छाड्यो। त्यो प्रश्न मुद्दैपिच्छे सोध्न दिने कुनै प्रकाशित अभिलेख छैन।",
  "research.corruption.route.i5Link": "जलहरी मुद्दामा छनौटपूर्ण अभियोजन",

  "research.corruption.route.i6Title": "अभियोगले नै फैसला निर्धारण गर्छ",
  "research.corruption.route.i6Body":
    "फैसला भएका {{d}} मुद्दामध्ये {{rate}} पूर्ण वा आंशिक कसुर ठहर भए। तर दर कसुरअनुसार फरक पर्छ: नक्कली प्रमाणपत्रका अभियोग करिब {{top}} पूर्ण कसुर ठहर हुन्छन्, अरू सबै मिलाउँदा त्यो अंक निकै तल झर्छ।",
  "research.corruption.route.i6Link": "अदालतले के निर्णय गर्छ",

  "research.corruption.route.i7Title": "दुवै पक्षको अवस्था उस्तै छैन",
  "research.corruption.route.i7Body":
    "कसुर ठहर भएका व्यक्तिका फैसला भइसकेका पुनरावेदनमध्ये {{dp}} सफल भए। आयोगका {{cp}}। यसको तुलनामा, खोजिएका सबै पुनरावेदनमध्ये {{untraced}} को कुनै नतिजा नै अभिलिखित छैन।",
  "research.corruption.route.i7Link": "पुनरावेदनको अभिलेख",

  "research.corruption.route.s8Figure": "{{y}} वर्ष",
  "research.corruption.route.s8FigureLabel":
    "पुनरावेदन दर्तादेखि फैसलासम्मको सामान्य प्रतीक्षा",
  "research.corruption.route.i8Title": "एक तिहाइभन्दा बढी पुनरावेदनमा छ वर्षभन्दा बढी लाग्छ",
  "research.corruption.route.i8Body":
    "{{from}} देखि {{to}} सम्म सर्वोच्च अदालतमा दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमा मध्यिका प्रतीक्षा {{median}} वर्ष रह्यो; {{over}} मा छ वर्षभन्दा बढी लाग्यो, र {{slowest}} मा दर्ता भएकाको मध्यिका {{slowestYears}} वर्ष पुग्यो। पछिल्ला वर्ष छाडिएका छन् किनभने तिनका थोरै पुनरावेदनमा मात्र फैसला भएको छ — अनि दर्ता भएका {{all}} मध्ये {{open}} मा कुनै फैसला नै अभिलिखित छैन, त्यसैले वास्तविक प्रतीक्षा यसभन्दा लामो मात्र हुन सक्छ।",
  "research.corruption.route.i8Link": "सर्वोच्च अदालतका मुद्दा अभिलेख",
  // --- Route redesign: phases, named indicators, the screening split ---------
  "research.corruption.route.pCiaa": "आयोगमा",
  "research.corruption.route.pSpecial": "विशेष अदालत",
  "research.corruption.route.pSupreme": "सर्वोच्च अदालत",
  "research.corruption.flow.s6Title2": "सुनुवाइ र फैसला",
  "research.corruption.flow.s7Title2": "पुनरावेदन दर्ता",

  "research.corruption.route.i1Title2": "उजुरीकर्ताले आफ्नो उजुरीको के भयो भनी थाहा पाउन सक्छन्?",
  "research.corruption.route.i1Body2":
    "आयोगले अनलाइन, फोन र इमेलबाट उजुरी लिन्छ, र {{fy}} मा त्यसको अभिलेखमा {{all}} उजुरी थिए। उजुरीकर्ताले आफ्नो उजुरीको के भयो भनी हेर्न सक्ने पृष्ठ आयोगको वेबसाइटमा छैन: प्रकाशित हुने भनेको वार्षिक जम्मा हो। सोध्न चाहनेहरूका लागि एउटै उपाय छ — सूचनाको हक अन्तर्गत निवेदन दिने — जुन सामान्य कानुनी हक मात्र हो, उजुरी पछ्याउने सुविधा होइन। निजी रूपमा उजुरीकर्तालाई केही जानकारी दिइन्छ कि दिइँदैन भन्ने प्रकाशित अभिलेखले टुंग्याउँदैन।",

  "research.corruption.route.i2Title2": "कुन आधारमा उजुरी तामेलीमा जान्छ र कुन आधारमा अगाडि?",
  "research.corruption.route.i2Body3":
    "तामेली भनेको खारेजी होइन: फाइल राखिन्छ र प्रमाण आएमा विषय पुनः उठाउन सकिन्छ। तर प्रतिवेदनले यी वार्षिक संख्या मात्र प्रकाशित गर्छ — कुनै एक मुद्दाको कारण कहिल्यै होइन — त्यसैले यी निर्णय एकनासले लागू भएका छन् कि छैनन् भनी बाहिरबाट मूल्यांकन गर्न मिल्दैन।",
  "research.corruption.route.splitTameli2": "तामेलीमा राखिए",
  "research.corruption.route.splitOther2": "अन्य कारबाही",
  "research.corruption.route.splitOn2": "विस्तृत अनुसन्धानमा",
  "research.corruption.route.splitCaption2":
    "{{fy}} मा विस्तृत अनुसन्धानअघि नै आयोगले किनारा लगाएका {{n}} उजुरीमध्ये। ३५औं प्रतिवेदनको तालिका २.१४, जसले परीक्षण र प्रारम्भिक छानबिनलाई छुट्याउँदैन।",

  "research.corruption.route.i4Title2": "अपराधको प्रमाण संकलन गर्ने, कि प्रमाण सिर्जना गर्ने",
  "research.corruption.route.i4Body2":
    "अनुसन्धान भनेको भइसकेको आचरणको प्रमाण जुटाउने काम हो। स्टिङमा घुसको रकम आयोग आफैंले उपलब्ध गराएको थियो, त्यसैले अभिलिखित भएको कसुर आफ्नै अपरेसनले खडा गरेको थियो। २०७८।०१।०८ मा सर्वोच्च अदालतले आयोगले अपनाएको नियम बदर गर्दै अनुसन्धानलाई वास्तवमा के भयो भन्ने खोज्ने काम भन्यो — नभएको कुरा बनाउने होइन। त्यसपछि दफा ६२(घ) ले स्टिङ अपरेसनलाई ऐनमै राखेको छ। त्यसले अधिकार कहाँ लेखिएको हो भन्ने टुंग्याउँछ; राज्यले नै कसुरको परिस्थिति सिर्जना गर्ने कुरामा अदालतले उठाएको आपत्तिको जवाफ दिन्छ कि दिँदैन भन्ने छुट्टै प्रश्न हो।",

  "research.corruption.route.i5Title2": "कसैलाई अभियोग लाग्ने र कसैलाई नलाग्ने किन?",
  "research.corruption.route.i5Body2":
    "अभियोजनको निर्णय भनेको हरेक व्यक्तिविरुद्धको प्रमाण तौलेर अभियोगपत्रमा कसको नाम राख्ने भन्ने छनोट हो। फरक व्यक्तिको फरक नतिजा आउनु आफैंमा छनौटपूर्ण अभियोजन होइन — तिनीहरूविरुद्धको प्रमाण नै फरक हुन सक्छ। प्रश्न त्यो तर्क जाँच्न सकिन्छ कि सकिँदैन भन्ने हो, र पशुपतिनाथको जलहरी मुद्दामा विशेष अदालत आफैंले अभियोगपत्रले कसलाई समेट्यो र कसलाई छाड्यो भन्ने उठायो। त्यो प्रश्न मुद्दैपिच्छे सोध्न दिने कुनै प्रकाशित अभिलेख छैन।",

  "research.corruption.route.i6Title2": "दुई होइन, तीन नतिजा",
  "research.corruption.route.i6Body2":
    "स्पष्ट फैसला भएका {{d}} मुद्दामध्ये {{full}} पूर्ण कसुर ठहर भए, {{part}} आंशिक — केही प्रतिवादी कसुरदार ठहरिए र केहीले सफाइ पाए, वा केही अभियोगमा मात्र कसुर ठहर — र {{acq}} सफाइमा टुंगिए। एउटै कसुर ठहर दर भन्दा त्यो बीचको पत्र लुक्छ, र सफाइ आफैंमा अनुसन्धान असफल भएको प्रमाण होइन।",

  "research.corruption.route.i7Title2": "दुवै पक्षको अवस्था उस्तै छैन",
  "research.corruption.route.i7Body2":
    "कसुर ठहर भएका व्यक्तिका फैसला भइसकेका पुनरावेदनमध्ये {{dp}} सफल भए; आयोगका {{cp}}। यसको विपरीत, खोजिएका हरेक पुनरावेदनमध्ये {{untraced}} को कुनै नतिजा नै अभिलिखित छैन, त्यसैले यो तुलना पछ्याउन सकिने आधा अभिलेखमा मात्र अडेको छ।",

  "research.corruption.route.i8Title2":
    "पुनरावेदन दर्तादेखि फैसलासम्म मध्यिका {{median}} वर्ष",
  "research.corruption.route.i8Body2":
    "{{from}} देखि {{to}} सम्म सर्वोच्च अदालतमा दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा {{median}} वर्षभन्दा बढी लाग्यो र {{over}} मा छ वर्षभन्दा बढी। पछिल्ला वर्ष छाडिएका छन् किनभने तिनका थोरै पुनरावेदनमा मात्र फैसला भएको छ, र दर्ता भएका {{all}} मध्ये {{open}} मा कुनै फैसला नै अभिलिखित छैन — त्यसैले वास्तविक प्रतीक्षा यसभन्दा लामो मात्र हुन सक्छ।",

  // --- Highlight 07 and the appeal-duration section --------------------------
  "research.corruption.hl.f6": "विशेष अदालतमा जित्नु नै अन्त्य होइन। पुनरावेदनमा वर्षौं लाग्छ।",
  "research.corruption.hl.f6Stat": "{{v}} वर्ष",
  "research.corruption.hl.f6Caption":
    "सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्मको मध्यिका समय — पूरै मुद्दाको अवधि होइन।",
  "research.corruption.hl.f6Body":
    "{{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा {{median}} वर्षभन्दा बढी लाग्यो र {{over}} मा छ वर्षभन्दा बढी। यो अंक न्यूनतम हो: दर्ता भएका {{all}} पुनरावेदनमध्ये {{open}} मा कुनै फैसला नै अभिलिखित छैन, र अझै विचाराधीन पुनरावेदन परिभाषाले नै ढिलो हो।",
  "research.corruption.hl.f6Band": "{{from}}–{{to}} वर्ष",
  "research.corruption.hl.f6BandOpen": "{{from}} वर्ष+",
  "research.corruption.hl.f6SpreadCaption":
    "फैसला भएका {{n}} पुनरावेदनमध्ये कति समय लाग्यो। प्रतीक्षा मध्यिकाको वरिपरि जम्मा भएको छैन: सबैभन्दा ठूला दुई समूह सबैभन्दा छिटो र छ–आठ वर्षको पत्र हुन्।",
  "research.corruption.hl.f6Src": "सर्वोच्च अदालतका मुद्दा अभिलेख",
  "research.corruption.hl.f6Link": "पुनरावेदनमा कति समय लाग्छ",

  "research.corruption.delay.eyebrow": "अन्तिम चरणमा कति समय लाग्छ",
  "research.corruption.delay.title": "पुनरावेदन फैसला हुन मध्यिका {{median}} वर्ष लाग्छ",
  "research.corruption.delay.lede":
    "सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्म नापिएको — उजुरीदेखि होइन, सुनुवाइदेखि पनि होइन। {{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा {{median}} वर्षभन्दा बढी लाग्यो।",
  "research.corruption.delay.tileMedian": "{{v}} वर्ष",
  "research.corruption.delay.tileMedianLabel": "मध्यिका प्रतीक्षा",
  "research.corruption.delay.tileMedianNote": "आधा पुनरावेदनमा यसभन्दा बढी लाग्यो",
  "research.corruption.delay.tileOverLabel": "छ वर्षभन्दा बढी लागेका",
  "research.corruption.delay.tileOverNote": "फैसला भएका {{n}} पुनरावेदनमध्ये",
  "research.corruption.delay.tileOpenLabel": "कुनै फैसला अभिलिखित छैन",
  "research.corruption.delay.tileOpenNote": "दर्ता भएका {{all}} पुनरावेदनमध्ये",
  "research.corruption.delay.caveat":
    "यहाँका हरेक अंक वास्तविक प्रतीक्षाको अनुमान नभई न्यूनतम हुन्। दर्ता भएका पुनरावेदनमध्ये मुस्किलले आधामा मात्र फैसला अभिलिखित छ, र अझै विचाराधीन पुनरावेदन परिभाषाले नै ढिलो हो — त्यसैले तिनलाई छाड्दा मध्यिका तल झर्छ। {{to}} पछिका दर्ता वर्ष पनि त्यही कारणले छाडिएका छन्: तिनका यति थोरै पुनरावेदनमा फैसला भएको छ कि मध्यिकाको अर्थ रहँदैन। नापिएकामध्ये सबैभन्दा ढिलो {{slowest}} को दर्ता थियो, {{slowestYears}} वर्ष।",
  // --- Rewritten stage copy, in-text links and the appeal-wait trend ---------
  "research.corruption.route.i1Body4":
    "आयोग अनलाइन, फोन र इमेलबाट उजुरी लिन्छ। {{fy}} मा त्यसको अभिलेखमा {{all}} उजुरी थिए। तर उजुरी दिने व्यक्तिले आफ्नो उजुरीको के भयो भनी उजुरी-अनुगमन प्रणालीमार्फत सार्वजनिक रूपमा हेर्न सक्दैन। आयोगले हरेक वर्ष प्राप्त उजुरीको कुल संख्या प्रकाशित गर्छ, छुट्टाछुट्टै उजुरीको अवस्था होइन। जानकारी खोज्नेले सूचनाको हक अन्तर्गत निवेदन दिन सक्छन्, तर त्यो सामान्य कानुनी प्रक्रिया हो, उजुरी पछ्याउने उपाय होइन। उजुरीकर्ताले अन्य कुनै माध्यमबाट जानकारी पाउँछन् कि पाउँदैनन् भन्ने सार्वजनिक अभिलेखले देखाउँदैन।",

  "research.corruption.route.i4BodyA":
    "अनुसन्धान भनेको के भयो भन्ने पत्ता लगाउने काम हो, कसुरको परिस्थिति सिर्जना गर्ने होइन। स्टिङ अपरेसनमा घुसको रकम आयोग आफैंले उपलब्ध गरायो। यसले एउटा आधारभूत प्रश्न उठायो: पहिले नै भइसकेको कसुर उदाङ्गो पारिएको थियो, कि कसुर अभिलिखित हुने परिस्थिति नै बनाइएको थियो?",
  "research.corruption.route.i4BodyB":
    "२०७८।०१।०८ मा सर्वोच्च अदालतले आयोगले अपनाएको नियम बदर गर्‍यो। अदालतले अनुसन्धानले वास्तवमा के भयो भन्ने स्थापित गर्नुपर्छ, अन्यथा नहुने घटना सिर्जना गर्नु हुँदैन भन्ने स्पष्ट पार्‍यो। त्यसपछि दफा ६२(घ) ले स्टिङ अपरेसनलाई ऐनमै ल्याएको छ। तर अधिकारलाई कानुनमा राख्दैमा अदालतको फैसलाले उठाएको गहिरो प्रश्न आफैं टुंगिँदैन: ",
  "research.corruption.route.i4Inline":
    "के राज्यले कसुरको परिस्थिति सिर्जना गरेर त्यसैका आधारमा कसैलाई अभियोग लगाउन सक्छ?",

  "research.corruption.route.i5BodyA":
    "आयोगले भ्रष्टाचारको मुद्दा अनुसन्धान गर्दा हरेक व्यक्तिविरुद्धको प्रमाणका आधारमा कसलाई अभियोग लगाउने भन्ने निर्णय गर्नुपर्छ। कहिलेकाहीँ एउटै मुद्दामा संलग्न कोहीलाई अभियोग लाग्छ, कोहीलाई लाग्दैन। त्यति हुँदैमा त्यो छनौटपूर्ण अभियोजन हुँदैन, किनभने हरेक व्यक्तिविरुद्धको प्रमाण फरक हुन सक्छ। चासोको विषय भनेको कसैलाई अभियोग लगाउने र कसैलाई छाड्ने स्पष्ट आधार छ कि छैन, र ती आधार जाँच्न सकिन्छ कि सकिँदैन भन्ने हो। ",
  "research.corruption.route.i5Case": "पशुपतिनाथ जलहरी मुद्दामा",
  "research.corruption.route.i5BodyB":
    " विशेष अदालत आफैंले अभियोगपत्रमा कसको नाम राखियो र कसलाई छाडियो भनी प्रश्न उठायो। तर यो प्रवृत्ति भ्रष्टाचारका मुद्दाभरि जाँचेर उस्तै निर्णय एकनासले भइरहेका छन् कि छैनन् भनी हेर्न दिने कुनै सार्वजनिक अभिलेख छैन।",

  "research.corruption.route.i6Gap":
    "फैसला अभिलिखित हुन्छ; रकम हुँदैन। आयोगले मुद्दा दायर गर्दा बिगो तोक्छ र अदालतले त्यो फिर्ता गराउने आदेश दिन सक्छ, तर कुन अदालतले दाबीको कति अंश कायम गर्‍यो भन्ने कुनै प्रकाशित अभिलेखले भन्दैन — त्यसैले अभियोगपत्रको अंकलाई वास्तवमा स्थापित भएको कुरासँग दाँज्न मिल्दैन। ",
  "research.corruption.route.i6GapLink": "दाबी गरिएका रकमको के हुन्छ",

  "research.corruption.route.i7Title3": "पुनरावेदनका दुई फरक कथा",
  "research.corruption.route.i7Body3":
    "कसुर ठहर भएका व्यक्तिले पुनरावेदन गर्दा, फैसला भइसकेका तिनका पुनरावेदनमध्ये {{dp}} सफल भएका छन्। आयोगले पुनरावेदन गर्दा त्यो अंक जम्मा {{cp}} छ। तर एउटा महत्त्वपूर्ण सीमा छ: खोजिएका सबै पुनरावेदनमध्ये {{untraced}} को कुनै नतिजा अभिलिखित छैन। त्यसैले यी अंकले नतिजा थाहा भएका पुनरावेदनमा के भयो भन्ने देखाउँछन्, पूरा चित्र होइन।",

  "research.corruption.route.i8Title3":
    "सामान्यतया सर्वोच्च अदालतको पुनरावेदन फैसला हुन {{median}} वर्ष लाग्यो",
  "research.corruption.route.i8BodyA":
    "{{from}} देखि {{to}} सम्म सर्वोच्च अदालतमा दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो, र {{over}} मा छ वर्षभन्दा बढी। औसत {{mean}} वर्ष हो, त्यसैले जसरी हेरे पनि अंक उस्तै रहन्छ।",
  "research.corruption.route.i8BodyB":
    "प्रतीक्षा घट्दै होइन, बढ्दै गएको छ। {{eFrom}}–{{eTo}} मा फैसला भएका पुनरावेदनले मध्यिका {{eMed}} वर्ष कुरेका थिए; {{rFrom}}–{{rTo}} मा फैसला भएकाले {{rMed}} वर्ष। यसले अहिले किनारा लाग्दै गरेका पुनरावेदन कति पुराना हुन् भन्ने नाप्छ, आज दर्ता हुने पुनरावेदनलाई कति लाग्छ भन्ने होइन।",
  "research.corruption.route.i8Gap":
    "पछिल्ला दर्ता वर्ष छाडिएका छन् किनभने तिनका यति थोरै पुनरावेदनमा फैसला भएको छ कि प्रतीक्षा अवधि भरपर्दो गरी नाप्न सकिँदैन। अनि दर्ता भएका {{all}} पुनरावेदनमध्ये {{open}} को कुनै फैसला अभिलिखित छैन — त्यसैले यी अंकले फैसला भएका पुनरावेदनमा कति समय लाग्यो भन्ने देखाउँछन्, पूरा चित्र होइन।",

  "research.corruption.delay.lede2":
    "सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्म नापिएको — उजुरीदेखि होइन, सुनुवाइदेखि पनि होइन। {{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो, र {{over}} मा छ वर्षभन्दा बढी। औसत {{mean}} वर्ष हो, त्यसैले जसरी हेरे पनि अंक उस्तै रहन्छ।",
  "research.corruption.delay.trend":
    "प्रतीक्षा घट्दै होइन, बढ्दै गएको छ। {{eFrom}}–{{eTo}} मा फैसला भएका पुनरावेदनले मध्यिका {{eMed}} वर्ष कुरेका थिए; {{rFrom}}–{{rTo}} मा फैसला भएकाले {{rMed}} वर्ष। दर्ता वर्षमा नभई फैसला वर्षमा आधारित — अझै बाँकी रहेका पुनरावेदनले नकाट्ने एक मात्र झ्याल यही हो, किनभने फैसला मिति भएको हरेक पुनरावेदनको अवधि ज्ञात छ। यसले अहिले किनारा लाग्दै गरेका पुनरावेदन कति पुराना हुन् भन्ने नाप्छ, आज दर्ता हुनेलाई कति लाग्छ भन्ने होइन।",

  "research.corruption.hl.f6Caption2":
    "फैसला भएका आधा पुनरावेदनमा कम्तीमा यति समय लाग्यो — सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्म, पूरै मुद्दाको अवधि होइन।",
  "research.corruption.hl.f6Body2":
    "{{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो र {{over}} मा छ वर्षभन्दा बढी; औसत {{mean}} वर्ष। अनि प्रतीक्षा बढ्दै छ: {{rFrom}}–{{rTo}} मा फैसला भएका पुनरावेदनले मध्यिका {{rMed}} वर्ष कुरेका थिए भने {{eFrom}}–{{eTo}} मा फैसला भएकाले {{eMed}} वर्ष। यी अंक न्यूनतम हुन् — दर्ता भएका {{all}} पुनरावेदनमध्ये {{open}} को कुनै फैसला अभिलिखित छैन।",
  // --- Screening/preliminary split and the Special Court outcomes, reworded ---
  "research.corruption.route.i2Title3":
    "आयोगले कुन उजुरीको अनुसन्धान गर्ने र कुनको नगर्ने भनी किन निर्णय गर्छ?",
  "research.corruption.route.i2Body4":
    "प्रतिवेदनले संख्या मात्र दिन्छ, कुन निर्णयको कारण के हो भन्ने दिँदैन। एउटा उजुरी विस्तृत अनुसन्धानमा पठाइयो र अर्को किन पठाइएन भन्ने यसले बताउँदैन। ती कारणबिना उस्तै प्रकृतिका उजुरीलाई एकनासले व्यवहार गरियो कि गरिएन भनी आयोगबाहिरका कसैले आँकलन गर्न कठिन हुन्छ।",
  "research.corruption.route.splitTameli3": "तामेलीमा राखिए: {{n}} उजुरी",
  "research.corruption.route.splitOther3": "अन्य कारबाही भयो: {{n}} उजुरी",
  "research.corruption.route.splitOn3": "विस्तृत अनुसन्धानमा पठाइए: {{n}} उजुरी",
  "research.corruption.route.splitCaption3":
    "{{fy}} मा विस्तृत अनुसन्धानअघि नै आयोगले हेरेका {{n}} उजुरीमध्ये झन्डै दस मा छ वटा तामेलीमा राखिए भने सय मा करिब तीन वटा मात्र विस्तृत अनुसन्धानमा पुगे। यी अंक आयोगको ३५औं वार्षिक प्रतिवेदनको तालिका २.१४ बाट लिइएका हुन्, जसले सुरुको परीक्षण र प्रारम्भिक छानबिनलाई छुट्याउँदैन।",

  "research.corruption.route.i6BodyA":
    "स्पष्ट फैसला भएका {{d}} मुद्दामध्ये {{full}} पूर्ण कसुर ठहर, {{part}} आंशिक कसुर ठहर र {{acq}} सफाइमा टुंगिए। आंशिक कसुर ठहर भनेको अदालतले कुनै अभियोगमा ठहर गरी अरूमा नगरेको, वा एउटै मुद्दामा केही प्रतिवादीलाई ठहर गरी केहीलाई सफाइ दिएको हो।",
  "research.corruption.route.i6BodyB":
    "एउटै कसुर ठहर दरले यी भिन्नता समेट्दैन। अनुसन्धान कसरी भयो भन्ने पूरा कथा पनि यसले भन्दैन। सफाइको अर्थ अदालतले प्रतिवादीलाई कसुर ठहर गरेन भन्ने हो, तर त्यसले अनुसन्धान नै त्रुटिपूर्ण थियो भन्ने स्वतः जनाउँदैन।",
  "research.corruption.route.i6Gap2":
    "फैसला अभिलिखित हुन्छ; रकम हुँदैन। आयोगले मुद्दा दायर गर्दा बिगो तोक्छ र अदालतले त्यो फिर्ता गराउने आदेश दिन सक्छ, तर कुन अदालतले दाबीको कति अंश कायम गर्‍यो भन्ने कुनै प्रकाशित अभिलेखले भन्दैन — त्यसैले अभियोगपत्रको अंकलाई वास्तवमा स्थापित भएको कुरासँग दाँज्न मिल्दैन।",
  // --- In-text cross-references and linked case names ------------------------
  "research.corruption.investigation.closeA2":
    "प्रतिवेदनले यी निर्णय एक-एक उजुरीसम्म गन्छ, तर गन्ने तालिकाले कुनै पनि एउटा निर्णयको कारण दिँदैन। कतिलाई पुनः उठाइयो भन्ने पनि भन्दैन, र नयाँ प्रमाण आएमा तामेली उल्ट्याउन सकिन्छ — त्यसैले पुनः उठाइएका फाइलको गणनाले यी फाइल थन्क्याइएका हुन् कि सफा गरिएका भन्ने देखाउँथ्यो। कुनै प्रतिवेदनले त्यो प्रकाशित गरेको छैन। बरु अदालतसम्म पुगेको चाहिँ ",
  "research.corruption.investigation.closeA2Ref": "साँघुरिँदै र बदलिँदै गएको अभियोगको समूह हो",
  "research.corruption.investigation.closeA2End": "।",

  "research.corruption.byCharge.body3":
    "नक्कली प्रमाणपत्रका मुद्दाले डेटासेटका सबै पूर्ण कसुर ठहरमध्ये करिब {{fakeShare}} ओगट्छन्। अरू सबै कसुर मिलाउँदा — रकम हिनामिना, हानिनोक्सानी, गैरकानुनी सम्पत्ति र अनियमितता समेत — पूर्ण कसुर ठहर दर {{restPct}} मा झर्छ। ती मुद्दा दायरीको कति हिस्सा थिए भन्ने ",
  "research.corruption.byCharge.body3Ref": "अवधिभर उल्लेख्य रूपमा बदलियो",
  "research.corruption.byCharge.body3End": "।",

  "research.corruption.gap.bEstablishesA": "",
  "research.corruption.gap.bCaseName": "पशुपति जलहरी मुद्दामा",
  "research.corruption.gap.bEstablishesB":
    " विशेष अदालतले छनौटपूर्ण अभियोजनबारे चासो उठाउँदै उस्तै जिम्मेवार मानिएका अरूलाई छाडेर केही व्यक्तिमाथि मात्र किन अभियोग लगाइयो भनी प्रश्न गर्‍यो। अदालतको यस टिप्पणीले अख्तियारका अभियोजन निर्णय एकनासका छन् कि छैनन् भन्ने प्रश्न नै उठायो। तर सफाइलाई छनौटपूर्ण अभियोजनकै कारण मात्र भन्न भने मिल्दैन।",

  "research.corruption.delay.trend2":
    "प्रतीक्षा घट्दै होइन, बढ्दै गएको छ। {{eFrom}}–{{eTo}} मा फैसला भएका पुनरावेदनले मध्यिका {{eMed}} वर्ष कुरेका थिए; {{rFrom}}–{{rTo}} मा फैसला भएकाले {{rMed}} वर्ष। दर्ता वर्षमा नभई फैसला वर्षमा आधारित — अझै बाँकी रहेका पुनरावेदनले नकाट्ने एक मात्र झ्याल यही हो, किनभने फैसला मिति भएको हरेक पुनरावेदनको अवधि ज्ञात छ। यसले अहिले किनारा लाग्दै गरेका पुनरावेदन कति पुराना हुन् भन्ने नाप्छ, आज दर्ता हुनेलाई कति लाग्छ भन्ने होइन। यसअघिको चरण भने उल्टो दिशामा गएको छ: विशेष अदालतको फैसलासम्मको समय घट्दै आएको छ।",
  "research.corruption.delay.trendRef": "विशेष अदालतको गति",
  // --- Masthead and the About Jawafdehi section ------------------------------
  "research.corruption.site.logoAlt": "जवाफदेही",
  "research.corruption.site.eyebrow2": "अनुसन्धान",
  "research.corruption.site.title2":
    "नेपालको जवाफदेहिता प्रणाली कसरी चल्छ, र कहाँ चुहिन्छ",
  "research.corruption.about.label2": "जवाफदेहीबारे",
  "research.corruption.about.heading2":
    "नेपालका भ्रष्टाचार मुद्दाको खुला अभिलेख, र तिनलाई हेर्ने प्रणाली वास्तवमा कसरी चल्छ भन्ने",
  "research.corruption.about.a1":
    "जवाफदेही एउटा खुला डेटा पोर्टल हो, जसले नेपालका भ्रष्टाचार मुद्दा सबैका लागि खोज्न र बुझ्न सजिलो बनाउँछ। छरिएर रहेका सूचनालाई एकै ठाउँमा ल्याउँछ, र सयौं पृष्ठका अदालती कागजात पढिरहनु नपर्ने गरी के भयो भन्ने बुझ्न सघाउने सरल मुद्दा सारांश राख्छ। नेपालको २०८२ को जेन-जी आन्दोलनको भावनामा आधारित भई जवाफदेहीले जवाफदेहिता आम नागरिकका लागि थप पहुँचयोग्य बनाउन खोज्छ।",
  "research.corruption.about.a2":
    "छुट्टाछुट्टै मुद्दा अभिलेख गर्नुभन्दा पर गएर जवाफदेहीले ठूलो तस्बिर पनि हेर्छ। यस अनुसन्धानमार्फत हामी अख्तियार, सर्वोच्च अदालत र अन्य स्रोतका १४ वर्षका अभिलेख अध्ययन गरेर नेपालको जवाफदेहिता प्रणालीका ग्याप फेला पार्न र पुष्टि गर्न खोज्छौं। भ्रष्टाचारका उजुरी प्रणालीभित्र कसरी अघि बढ्छन्, मुद्दा किनारा लाग्न कति समय लाग्छ, र उपलब्ध अभिलेखले जवाफदेहिताको प्रक्रियाका बलिया पक्ष र ग्याप के देखाउँछन् भन्ने हेर्छौं। जहाँ सूचना छैन, त्यहाँ अनुमान गर्नुको सट्टा त्यही अभाव औंल्याउँछौं।",
  "research.corruption.about.a3":
    "यो काममा फरक-फरक क्षेत्रका मानिस जोडिएका छन् — कानुनका विज्ञ, कानुनका विद्यार्थी, प्रविधिकर्मी, सफ्टवेयर इन्जिनियर, अवकाशप्राप्त कर्मचारी र पत्रकार। हाम्रो उद्देश्य सार्वजनिक अभिलेखलाई पहुँच, बुझाइ र जाँचका लागि सहज बनाउनु हो, जसले गर्दा जोसुकैले प्रमाण हेरेर आफ्नै निष्कर्ष निकाल्न सकून्।",
  "research.corruption.about.a4":
    "यस पृष्ठका हरेक अंक पुनः गणना गर्न सकिन्छ। डेटासेट, हरेक अंक निकाल्ने कोड र कुन स्रोतले के पुष्टि गर्छ र के गर्दैन भन्ने टिप्पणी प्रकाशित छन्, त्यसैले अंकमाथि शंका गर्ने पाठकले विश्वासमा मात्र भर पर्नु पर्दैन।",
  "research.corruption.about.pack": "यस पृष्ठको डेटा र कोड",
  "research.corruption.about.fYears": "{{n}} वर्ष",
  "research.corruption.about.fYearsLabel2": "विशेष अदालतका अभिलेख, {{from}} देखि {{to}}, {{ciaaTo}} सम्मका अख्तियारका वार्षिक प्रतिवेदनसँगै",
  "research.corruption.about.fCases2": "दायरीदेखि फैसलासम्म पछ्याइएका अभियोजन",
  "research.corruption.about.fAppeals2": "सर्वोच्च अदालतमा दर्ता भ्रष्टाचार पुनरावेदन; फैसला भएका {{m}} को लागेको समय नापिएको",
  "research.corruption.about.fOpen": "खुला",
  "research.corruption.about.fOpenLabel2": "हरेक अंक प्रकाशित डेटा र कोडबाट गणना गरिएको; पुनरावेदनको जोडा भने समग्र रूपमा मात्र प्रकाशित",
  // --- Masthead, About links, the oval, and Tameli at first use --------------
  "research.corruption.hl.title2": "भ्रष्टाचारको उजुरी कसरी अघि बढ्छ, र कहाँ रोकिन्छ",

  "research.corruption.about.b1a": "जवाफदेही एउटा ",
  "research.corruption.about.b1Portal": "खुला डेटा पोर्टल",
  "research.corruption.about.b1b":
    " हो, जसले नेपालका भ्रष्टाचार मुद्दा सबैका लागि खोज्न र बुझ्न सजिलो बनाउँछ। छरिएर रहेका सूचनालाई एकै ठाउँमा ल्याउँछ, र ",
  "research.corruption.about.b1Cases": "सरल मुद्दा सारांश",
  "research.corruption.about.b1c":
    " राख्छ, जसले सयौं पृष्ठका अदालती कागजात पढिरहनु नपर्ने गरी के भयो भन्ने बुझ्न सघाउँछ। नेपालको २०८२ को जेन-जी आन्दोलनको भावनामा आधारित भई जवाफदेहीले जवाफदेहिता आम नागरिकका लागि थप पहुँचयोग्य बनाउन खोज्छ।",
  "research.corruption.about.b2a":
    "छुट्टाछुट्टै मुद्दा अभिलेख गर्नुभन्दा पर गएर जवाफदेहीले ठूलो तस्बिर पनि हेर्छ। यस अनुसन्धानमार्फत हामी ",
  "research.corruption.about.b2Ciaa": "अख्तियारका वार्षिक प्रतिवेदन",
  "research.corruption.about.b2b": ", ",
  "research.corruption.about.b2Court": "सर्वोच्च र विशेष अदालतका अभिलेख",
  "research.corruption.about.b2c":
    " र अन्य स्रोतसँगै विशेष अदालतका १४ वर्षका मुद्दा अध्ययन गरेर नेपालको जवाफदेहिता प्रणालीका ग्याप फेला पार्न र पुष्टि गर्न खोज्छौं। भ्रष्टाचारका उजुरी प्रणालीभित्र कसरी अघि बढ्छन्, मुद्दा किनारा लाग्न कति समय लाग्छ, र उपलब्ध अभिलेखले जवाफदेहिताका बलिया पक्ष र ग्याप के देखाउँछन् भन्ने हेर्छौं। जहाँ सूचना छैन, त्यहाँ अनुमान गर्नुको सट्टा त्यही अभाव औंल्याउँछौं — र यस पृष्ठका हरेक अंक ",
  "research.corruption.about.b2Pack": "प्रकाशित डेटा र कोडबाट पुनः गणना गर्न सकिन्छ",
  "research.corruption.about.b2d": "।",

  "research.corruption.route.pCiaa2": "अख्तियार",
  "research.corruption.flow.s1Title2": "कसैले उजुरी दिन्छ",
  "research.corruption.flow.tameliCite": "अख्तियार ऐन २०४८, दफा १९(१३)।",

  "research.corruption.route.i1Title3": "उजुरी भित्र जान्छ, र केही बाहिर आउँदैन",
  "research.corruption.route.i1Link2": "उजुरी दर्ता भएपछि के हुन्छ",
  "research.corruption.route.i4Title3":
    "आयोगले आफैं घुसको रकम दियो, अनि त्यसैमा अभियोग लगायो",
  "research.corruption.route.i5Title3":
    "कसैलाई अभियोग र कसैलाई किन होइन भनी अदालतले सोध्यो, अभिलेखले जवाफ दिन सक्दैन",
  "research.corruption.route.i5Gap":
    "यहाँसम्म निकै थोरै मात्र बाँच्छ। {{fy}} मा आयोगको अभिलेखमा रहेका {{all}} उजुरीमध्ये {{filed}} अदालतमा दायर भए — {{pct}}। त्यही वर्ष सकिएका अनुसन्धान मात्र गन्दा पनि {{share}} मा अभियोगपत्र बन्यो। बाँकी अघि नै रोकिन्छन्, र धेरैजसोको कारण प्रकाशित हुँदैन।",
  "research.corruption.route.i5GapPct": "{{v}}%",
  "research.corruption.route.i6Gap3":
    "आयोगले दायर गरेका धेरैजसो मुद्दा जित्दैन। फैसला भएका मध्ये {{acq}} सफाइमा टुंगिन्छन् र {{less}} पूर्ण कसुर ठहरभन्दा कम हुन्छन् — त्यो पनि अभियोग आफैं छानेको, प्रमाण आफैं जुटाएको र संवैधानिक आयोगको अधिकार भएको निकायबाट। मुद्दा किन असफल भयो भन्ने कुनै प्रकाशित अभिलेख छैन, त्यसैले यो प्रवृत्तिलाई त्यसका निर्णयसँग जोडेर पढ्न मिल्दैन। रकम पनि हराएको छ: मुद्दा दायर गर्दा बिगो तोकिन्छ, तर त्यसको कति अंश अदालतले कायम गर्‍यो भन्ने कतै अभिलिखित हुँदैन।",
  "research.corruption.route.i7Body4":
    "आयोगले हारलाई चुपचाप स्वीकार गर्दैन: आफूविरुद्धका सफाइमध्ये {{share}}, अर्थात् जम्मा {{n}} मा पुनरावेदन गर्‍यो। तीमध्ये फैसला भइसकेका {{decided}} मा {{won}} को नतिजा बदलियो। उल्टो दिशाबाट, कसुर ठहर भएका व्यक्तिका फैसला भइसकेका पुनरावेदनमध्ये {{dp}} सफल हुन्छन्। यी दुवै अंकमा एउटै सीमा लागू हुन्छ: खोजिएका हरेक पुनरावेदनमध्ये {{untraced}} को कुनै नतिजा अभिलिखित छैन, त्यसैले यो पछ्याउन सकिने आधा अभिलेखमा मात्र अडेको छ।",
  // --- Stage labels as full sentences ----------------------------------------
  "research.corruption.flow.s1Title3": "भ्रष्टाचारको उजुरी दर्ता हुन्छ",
  "research.corruption.flow.s2Title2": "अख्तियारले उजुरीको परीक्षण गर्छ",
  "research.corruption.flow.s3Title2": "अख्तियारले प्रारम्भिक छानबिन गर्छ",
  "research.corruption.flow.s4Title2": "तह २ · विस्तृत अनुसन्धान — अख्तियारले विस्तृत अनुसन्धान गर्छ",
  "research.corruption.flow.s5Title2": "अख्तियारले अभियोजन गर्ने कि नगर्ने निर्णय गर्छ",
  "research.corruption.flow.s6Title3": "विशेष अदालतले सुनुवाइ गरी फैसला सुनाउँछ",
  "research.corruption.flow.s7Title3": "कुनै एक पक्षले सर्वोच्च अदालतमा पुनरावेदन गर्छ",
  "research.corruption.flow.s8Title2": "सर्वोच्च अदालतले पुनरावेदनको फैसला गर्छ",
  // --- Stage tags and the headlines they open --------------------------------
  "research.corruption.route.i1Title4":
    "उजुरीकर्ताले उजुरी दर्ता गर्न र सन्दर्भ नम्बरबाट खोज्न सक्छन्, तर त्यसको नतिजा देख्न सक्दैनन्",
  "research.corruption.route.i4Title4":
    "अख्तियारका स्टिङ अपरेसनबारे जारी विवाद",
  "research.corruption.route.i5Title4":
    "छनौटपूर्ण अभियोजन: कसैलाई अभियोग र कसैलाई किन छुट?",
  "research.corruption.route.i6Title4":
    "राज्यको व्यापक अधिकार, तर मुद्दा कति बलिया?",
  "research.corruption.route.i6BodyC":
    "अख्तियारसँग संवैधानिक अधिकार, अनुसन्धानका शक्ति र राज्यका स्रोत छन्। तर स्पष्ट फैसला भएका {{d}} मुद्दामध्ये जम्मा {{full}} मा मात्र पूर्ण कसुर ठहर भयो। अर्को {{part}} मा आंशिक कसुर ठहर भयो भने {{acq}} सफाइमा टुंगियो। त्यसैले आधाभन्दा बढीमा पूर्ण कसुर ठहर भएन।",
  "research.corruption.route.i6BodyD":
    "यी अंकले आयोगले अदालतमा लैजाने मुद्दा कति बलिया छन् भन्ने महत्त्वपूर्ण प्रश्न उठाउँछन्। अनुसन्धान गर्ने, प्रमाण जुटाउने र अभियोजन गर्ने अधिकार भएको संवैधानिक निकायका मुद्दा ठोस प्रमाणमा आधारित हुनुपर्छ। हरेक सफाइ कमजोर अनुसन्धानकै कारण भएको हो भन्ने यी अंकले प्रमाणित गर्दैनन्। तर फैसला भएका आधाभन्दा बढी मुद्दामा पूर्ण कसुर ठहर नहुँदा त्यसका कारण गम्भीर रूपमा जाँचिनुपर्छ। मुद्दा किन सफाइ वा आंशिक कसुर ठहरमा टुंगियो भन्ने अभिलेखबिना समस्या अनुसन्धानमा छ, लगाइएको अभियोगमा छ कि अन्यत्र छ भन्ने जनताले थाहा पाउन सक्दैनन्।",
  "research.corruption.route.i6BodyE":
    "यसको असर अदालतभित्रै सीमित हुँदैन। भ्रष्टाचारको आरोप लागेको व्यक्तिले वर्षौं कानुनी प्रक्रिया, आर्थिक भार र प्रतिष्ठामा क्षति भोग्नुपर्ने हुन सक्छ। सफाइ पाएपछि पनि आरोपित भएको सामाजिक कलङ्क रहिरहन सक्छ। राज्यले भ्रष्टाचारको अनुसन्धान र अभियोजन गर्न सक्नैपर्छ, तर त्यो अधिकारसँगै राम्ररी आधार भएका मुद्दा मात्र ल्याउने जिम्मेवारी पनि आउँछ। त्यो जिम्मेवारी पूरा भइरहेको छ कि छैन भनी जनताले जाँच्न पाउनुपर्छ।",
  "research.corruption.route.i6Gap5":
    "{{fy}} मा आयोगले {{fresh}} नयाँ उजुरी दर्ता भएको वर्षमा {{filed}} मुद्दा अदालतमा दायर गर्‍यो — एउटै वर्षको अनुपात {{pct}}। यो उजुरीमध्ये कति मुद्दा बने भन्ने हिस्सा होइन, किनभने ती मुद्दा प्रायः अघिल्ला वर्षका उजुरीबाट आएका हुन्। अदालतले फैसला गरेका मुद्दामध्ये {{less}} पूर्ण कसुर ठहरमा टुंगिएनन्। हरेक उजुरी अभियोजनमा पुग्नुपर्छ भन्ने होइन, र सफाइले आयोगले मुद्दा ल्याउनु गलत थियो भन्ने प्रमाणित गर्दैन। तर निकै थोरै उजुरी मुद्दा बन्छन्, र बनेकामध्ये आधाभन्दा बढी पूर्ण कसुर ठहरमा पुग्दैनन्। हरेक फैसलाले अदालतको कारण दिन्छ, तर मुद्दाहरूभरि कारण संकलन गर्ने कुनै प्रकाशित अभिलेख छैन — न उजुरी किन छाडियो, न मुद्दा किन असफल भयो — त्यसैले भ्रष्टाचार अभियोजन कहाँ कमजोर भइरहेको छ भनेर छुट्याउन सकिँदैन।",
  "research.corruption.route.i7Title5":
    "अख्तियारका पुनरावेदनले सफाइ विरलै उल्ट्याउँछन्, व्यक्तिले भने कसुर ठहर बढी उल्ट्याउँछन्",
  // --- The intro, the branch conditions, and Tameli where the word appears ---
  "research.corruption.flow.cScreen": "अगाडि नबढाइएमा",
  "research.corruption.flow.cGrounds": "आधार नभेटिएमा",
  "research.corruption.flow.cProsecute": "अख्तियारले अभियोजन नगर्ने निर्णय गरेमा",
  "research.corruption.flow.cAppeal": "कुनै पक्षले पनि पुनरावेदन नगरेमा",

  "research.corruption.flow.tameliDef2":
    "भनेको उजुरीलाई हाललाई थाती राख्नु हो। फाइल राखिन्छ, र नयाँ प्रमाण आएमा उजुरी फेरि हेर्न सकिन्छ। त्यसैले तामेलीको अर्थ विषय सदाका लागि बन्द भयो भन्ने होइन।",
  "research.corruption.flow.tameliLost2":
    "समस्या के भने त्यसपछि के हुन्छ भन्ने मानिसले देख्न पाउँदैनन्। अख्तियारले छुट्टाछुट्टै तामेली निर्णयका कारण पनि प्रकाशित गर्दैन, कति उजुरी पछि पुनः खोलिए भन्ने पनि गर्दैन। उजुरी तामेलीमा गएपछि त्यो फेरि हेरियो कि हेरिएन, वा त्यसको के भयो भन्ने आयोगबाहिरका मानिसले थाहा पाउने स्पष्ट बाटो हुँदैन।",
  // --- Reworded intro, Tameli headline and the ring's centre -----------------
  "research.corruption.hl.intro2":
    "यस अनुसन्धानले भ्रष्टाचारका मुद्दालाई नेपालको जवाफदेहिता प्रणालीभरि पछ्याउँछ — अख्तियारको अनुसन्धानदेखि विशेष अदालतको फैसला र सर्वोच्च अदालतमा हुने पुनरावेदनसम्म। हरेक चरणका अभिलेख एकै ठाउँमा ल्याएर मुद्दा कसरी हेरिन्छन्, कसरी टुंगिन्छन्, कति समय लाग्छ र सार्वजनिक अभिलेखमा कहाँ महत्त्वपूर्ण ग्याप बाँकी छन् भन्ने यसले जाँच्छ।",
  "research.corruption.route.i2Title6":
    "फर्छ्यौट भएका दस मा छ उजुरी तामेलीमा राखिन्छन्, र प्रतिवेदनको तालिकाले कुनै एउटाको पनि कारण दिँदैन",
  "research.corruption.route.ovalCentre2": "उजुरीको यात्रा",
  "research.corruption.route.ovalHint2":
    "कुनै चरण छान्नुहोस् — अभिलेखले के देखाउँछन् र के देखाउँदैनन्, त्यो खुल्छ।",

  // --- Report pages: strings that had no Nepali yet (2026-11-10) -----------
  "research.corruption.report.eyebrow": "प्रतिवेदन",
  "research.corruption.report.title": "जवाफदेहिता कहाँ चुहिन्छ",
  "research.corruption.report.lede": "अख्तियारमा परेको उजुरीदेखि अदालतले फिर्ता गर्न आदेश दिएको रकमसम्म, चरणगत रूपमा लेखिएका पूरा निष्कर्ष। हरेक निष्कर्षले के नापियो, कुन अभिलेखबाट नापियो र त्यसले के स्थापित गर्न सक्दैन भन्ने बताउँछ। यसमा निष्कर्ष मात्र छन्: यो प्रतिवेदनले कुनै सिफारिस गर्दैन।",
  "research.corruption.report.toc": "विषयसूची",
  "research.corruption.hl.defConvicted": "अभियोग पूर्ण रूपमा कसुर ठहर हुन्छ। यो मुद्दाको गणना हो, व्यक्तिको होइन।",
  "research.corruption.hl.partial": "आंशिक कसुर ठहर",
  "research.corruption.hl.defPartial": "आंशिक रूपमा कसुर ठहर: केही प्रतिवादीलाई कसुर ठहर र अरूलाई सफाइ, वा केही अभियोगमा मात्र कसुर ठहर। यीमध्ये कुन भन्ने अभिलेखले बताउँदैन।",
  "research.corruption.hl.defAcquitted": "प्रतिवादीले सफाइ पाउँछन्। सफाइ आफैंमा अनुसन्धान असफल भएको प्रमाण होइन।",
  "research.corruption.flow.s23Title": "तह १ · प्रारम्भिक छानबिन — अख्तियारले उजुरीको स्क्रिनिङ र प्रारम्भिक छानबिन गर्छ",
  "research.corruption.route.splitCaption5": "आयोगले स्क्रिनिङ र प्रारम्भिक छानबिनलाई एउटै चरणका रूपमा प्रतिवेदन गर्ने भएकाले यहाँ पनि तिनलाई एउटै चरणमा देखाइएको छ। अख्तियारको ३६औं वार्षिक प्रतिवेदनको प्रेस विज्ञप्ति ({{fy}}) ले विस्तृत अनुसन्धानअघि नै फर्छ्यौट भएका सबै उजुरी एकैसाथ गन्छ, र कुन उजुरी स्क्रिनिङमै र कुन प्रारम्भिक छानबिनपछि टुंगिए भन्ने छुट्याउँदैन। {{fy}} मा यसरी फर्छ्यौट गरिएका {{n}} उजुरीमध्ये झन्डै दस मा छ तामेलीमा राखिए, भने सय मा करिब दुई मात्र विस्तृत अनुसन्धानमा पुगे।",
  "research.corruption.route.i2Body5": "अख्तियारको प्रतिवेदनले थप अनुसन्धान नगरी कति उजुरी टुंग्याइए भन्ने देखाउँछ, तर हरेक उजुरी किन टुंग्याइयो भन्ने देखाउँदैन। कतिपय उजुरीमा प्रमाण नहुन सक्छ, कतिपय अख्तियारको कानुनी अधिकारक्षेत्रबाहिर पर्न सक्छन्, वा कतिपयको स्पष्ट आधार नहुन सक्छ। तर कुन उजुरीमा कुन कारण लागू भयो भन्ने जनताले देख्न सक्दैनन्। यसले गर्दा अख्तियारले कानुन पालना गर्‍यो कि गरेन र उस्तै प्रकृतिका उजुरीलाई एकै किसिमले व्यवहार गर्‍यो कि गरेन भनी थाहा पाउन कठिन हुन्छ।",
  "research.corruption.route.i2Reopen": "तामेलीमा राखिएका कति उजुरी पछि फेरि अघि बढाइए भन्ने पनि आयोगले प्रकाशित गर्दैन। उजुरी तामेलीमा गएपछि त्यो फेरि कहिल्यै हेरियो कि हेरिएन भनी आयोगबाहिरका मानिसले थाहा पाउने स्पष्ट बाटो छैन।",
  "research.corruption.route.i2Link2": "हरेक वर्ष कति उजुरी तामेलीमा राखिए, हेर्नुहोस्",
  "research.corruption.investigation.tameliDefInline": "तामेली भनेको आयोगले उजुरी सदाका लागि टुंग्याउनुको साटो अहिलेलाई थाँती राख्नु हो: मिसिल सुरक्षित राखिन्छ, र नयाँ प्रमाण भेटिए पुनः अघि बढाउन सकिन्छ।",
  "research.corruption.investigation.tileTameli2": "स्क्रिनिङमै तामेलीमा परेका",
  "research.corruption.investigation.tileTameliNote2": "{{fy}} मा फर्छ्यौट भएका {{disposed}} उजुरीमध्ये {{pct}}",
  "research.corruption.route.i4BodyB1": "२०७८।०१।०८ मा ",
  "research.corruption.route.i4Ruling": "सर्वोच्च अदालतले आयोगले आधार मानेको नियम बदर गर्‍यो",
  "research.corruption.route.i4BodyB2": "। अनुसन्धानले वास्तवमा के भयो भन्ने स्थापित गर्नुपर्छ, अन्यथा नहुने घटना सिर्जना गर्नु हुँदैन भन्ने अदालतले स्पष्ट पार्‍यो। त्यसपछि दफा ६२(घ) ले स्टिङ अपरेसनलाई ऐनमै ल्याएको छ। तर अधिकारलाई कानुनमा राख्दैमा अदालतको फैसलाले उठाएको गहिरो प्रश्न आफैं टुंगिँदैन: के राज्यले कसुरको परिस्थिति सिर्जना गरेर त्यसैका आधारमा कसैलाई अभियोग लगाउन सक्छ?",
  "research.corruption.route.i4Link2": "फैसलापछि घुसका मुद्दाको के भयो, हेर्नुहोस्",
  "research.corruption.route.i5BodyB2": " विशेष अदालत आफैंले केही व्यक्तिको नाम अभियोगपत्रमा राखिनु र अरूलाई छाडिनुको कारणबारे प्रश्न उठायो। ",
  "research.corruption.route.i5Analysis": "त्यस फैसलाको हाम्रो विश्लेषणले",
  "research.corruption.route.i5BodyC": " कसलाई अभियोग लाग्यो र कसलाई लागेन भन्ने देखाउँछ। तर भ्रष्टाचारका मुद्दाभरि यो प्रवृत्ति जाँचेर उस्तै निर्णय एकनासले भइरहेका छन् कि छैनन् भनी हेर्न दिने कुनै सार्वजनिक अभिलेख छैन।",
  "research.corruption.route.i5Link2": "अख्तियारले कस्ता अभियोग लगाउँछ, हेर्नुहोस्",
  "research.corruption.route.i6Link2": "अदालतका फैसला र कसुर ठहर दर हेर्नुहोस्",
  "research.corruption.route.i7Title6": "अख्तियारले धेरैजसो सफाइमा पुनरावेदन गर्छ, तर नतिजा विरलै बदलिन्छ।",
  "research.corruption.route.i7BodyA3": "मूल्यांकन गर्न पुग्ने पुराना {{judgeable}} सफाइमध्ये {{share}} मा अख्तियारले पुनरावेदन गर्‍यो। तर पुनरावेदनको फैसला भइसकेका सफाइका {{decided}} मुद्दामध्ये {{won}} मा मात्र पूर्ण वा आंशिक रूपमा फैसला बदलियो, अर्थात् {{pctWon}}। यसको तुलनामा, कसुरदार ठहरिएका व्यक्तिले पुनरावेदन गरेका र फैसला भइसकेका मुद्दामध्ये {{dp}} मा कसुर ठहर पूर्ण वा आंशिक रूपमा बदलियो। दुवै अंकले मुद्दा गन्छन्, व्यक्ति होइन।",
  "research.corruption.route.i7BodyB": "पुनरावेदन लागतविहीन हुँदैन। अख्तियारलाई मुद्दा पछ्याउन समय र सार्वजनिक स्रोत लाग्छ, र सर्वोच्च अदालतलाई सुनुवाइ गर्न समय लाग्छ। सम्बन्धित व्यक्तिले पनि मुद्दा टुंगिन लामो समय पर्खनुपर्ने हुन सक्छ। अदालतले गल्ती गर्‍यो भन्ने लागेमा अख्तियारले सफाइलाई चुनौती दिन सक्नैपर्छ। तर फैसला भइसकेका {{decided}} पुनरावेदनमध्ये {{won}} मा मात्र फैसला बदलिएको अवस्थामा, यी पुनरावेदन पर्याप्त बलियो आधारमा गरिएका छन् कि छैनन्, र सार्वजनिक स्रोतको प्रभावकारी उपयोग भइरहेको छ कि छैन भनी प्रश्न गर्नु उचित हुन्छ।",
  "research.corruption.route.i7Gap": "यी अंकको एउटा महत्त्वपूर्ण सीमा छ: उपलब्ध अभिलेखमा {{untraced}} पुनरावेदनको नतिजा हामीले पत्ता लगाउन सकेनौं। त्यसैले यी निष्कर्ष नतिजा थाहा भएका पुनरावेदनमा मात्र लागू हुन्छन्।",
  "research.corruption.route.i7Link2": "अख्तियारले सफाइलाई चुनौती दिँदा के हुन्छ, हेर्नुहोस्",
  "research.corruption.route.i8Title4": "भ्रष्टाचारका पुनरावेदन टुंगिन वर्षौं लाग्न सक्छ।",
  "research.corruption.route.i8BodyA3": "{{from}} देखि {{to}} सम्म सर्वोच्च अदालतमा दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो, र {{over6}} मा छ वर्षभन्दा बढी लाग्यो। अझै पर्खिरहेका पुनरावेदनसमेत गन्दा मध्यिका प्रतीक्षा करिब {{km}} वर्ष हुन्छ। कसुरदार ठहरिएका व्यक्तिले गरेका पुनरावेदन सबैभन्दा लामो पर्खन्छन्: करिब {{person}} वर्ष।",
  "research.corruption.route.i8BodyB2": "पछिल्ला वर्षमा प्रतीक्षा झन् लामो भएको छ। {{eFrom}} देखि {{eTo}} सम्म फैसला भएका पुनरावेदनले मध्यिका {{eMed}} वर्ष पर्खेका थिए, भने {{rFrom}} देखि {{rTo}} सम्म फैसला भएकाले {{rMed}} वर्ष पर्खेका थिए। यसको अर्थ पछिल्लो समय फैसला भएका पुनरावेदनले फैसलाका लागि पहिल्यै धेरै लामो समय पर्खिसकेका थिए भन्ने हो। हरेक नयाँ पुनरावेदनमा त्यत्तिकै समय लाग्छ भन्ने यसको अर्थ होइन।",
  "research.corruption.route.i8Gap2": "यी अंकले फैसला भइसकेका पुनरावेदन मात्र समेट्छन्। दर्ता भएका {{all}} पुनरावेदनमध्ये {{open}} को कुनै फैसला अभिलिखित छैन। पछिल्ला दर्ता वर्षलाई पनि प्रतीक्षा अवधिको तुलनाबाट हटाइएको छ, किनभने ती वर्षका यति थोरै पुनरावेदनमा फैसला भएको छ कि भरपर्दो चित्र बन्दैन। त्यसैले विचाराधीनसमेत सबै पुनरावेदनको वास्तविक प्रतीक्षा अवधि फरक हुन सक्छ।",
  "research.corruption.route.i8Link2": "सर्वोच्च अदालतमा पुनरावेदन टुंगिन कति समय लाग्छ, हेर्नुहोस्",
  "research.corruption.hl.f1Stat": "{{lastFy}} मा विस्तृत अनुसन्धान भएका उजुरीमा अख्तियारले गरेका निर्णयमध्ये तामेली थिए, जबकि {{peakFy}} मा {{peakPct}} थिए।",
  "research.corruption.hl.f1": "धेरैजसो उजुरी अदालतसम्म पुग्नुभन्दा धेरै अघि नै छाडिन्छन्।",
  "research.corruption.hl.f1Year": "आर्थिक वर्ष",
  "research.corruption.hl.f1Inv": "अनुसन्धान भएका",
  "research.corruption.hl.f1Court": "मुद्दा दायर",
  "research.corruption.hl.f1Hold": "तामेली",
  "research.corruption.hl.f1Decisions": "सबै निर्णय",
  "research.corruption.hl.f1Share2": "तामेली, निर्णयको %",
  "research.corruption.hl.f1Src": "अख्तियारका वार्षिक प्रतिवेदन",
  "research.corruption.hl.f1Link": "वर्षैपिच्छेको शृङ्खला",
  "research.corruption.hl.f2Stat": "फैसला भएका {{d}} मुद्दामध्ये पूर्ण वा आंशिक कसुर ठहरमा टुंगिए। पूर्ण कसुर ठहर मात्र: {{full}}।",
  "research.corruption.hl.f2": "भ्रष्टाचारका कति मुद्दा कसुर ठहरमा टुंगिन्छन्?",
  "research.corruption.hl.decidedTotal": "फैसला भएका मुद्दा",
  "research.corruption.hl.f2Src": "विशेष अदालतको दर्ता किताब",
  "research.corruption.hl.f2Link": "फैसलाको पूरा विवरण",
  "research.corruption.hl.f3Src": "अभियोगपत्र",
  "research.corruption.hl.f3cSrc": "विशेष अदालतको दर्ता किताब",
  "research.corruption.hl.f3cLink": "वर्षअनुसार गति र बाँकी मुद्दा",
  "research.corruption.hl.f4Stat3": "मुद्दामा कसुरदार ठहरिएका व्यक्तिको पुनरावेदनमा कसुर ठहर पूर्ण रूपमा उल्टियो। यी मुद्दा हुन्, व्यक्ति होइनन्। सफाइविरुद्धका पुनरावेदनमा अख्तियारले {{c}} सफाइ पूर्ण रूपमा उल्ट्यायो; आंशिक रूपमा उल्टिएकासमेत गन्दा {{cp}}।",
  "research.corruption.hl.f4": "सफाइभन्दा कसुर ठहर उल्टिन धेरै सजिलो छ।",
  "research.corruption.hl.f4Body3": "कसुरदार ठहरिएका व्यक्तिको पुनरावेदनमा फैसला भइसकेका {{dd}} मुद्दामध्ये {{d}} ({{dpct}}) मा फैसला पूर्ण रूपमा उल्टियो। अख्तियारको पुनरावेदनमा फैसला भइसकेका {{cd}} सफाइमध्ये {{c}} ({{cpct}}) मा उल्टियो; आंशिक रूपमा उल्टिएकासमेत गन्दा {{cp}} ({{cppct}})। हरेक गणना मुद्दाको हो, व्यक्तिको होइन। सरल भाषामा भन्दा, पुनरावेदनमा सफाइभन्दा कसुर ठहर उल्टिने सम्भावना धेरै बढी थियो। अभिलेखमा एउटा अभाव पनि छ: दर्ता भएका {{all}} पुनरावेदनमध्ये {{pct}} को अन्तिम नतिजा अझै आएको छैन।",
  "research.corruption.hl.f4Src": "सर्वोच्च अदालतका अभिलेख",
  "research.corruption.hl.f4Link": "पुनरावेदनको अभिलेख",
  "research.corruption.hl.f5Stat": "प्रकाशित छैन",
  "research.corruption.hl.f5Caption2": "अख्तियारले २०८१/८२ का अभियोगपत्रमा रू. {{bn}} अर्ब बिगो दाबी गर्‍यो। यो आरोप हो, लिइएको प्रमाणित रकम होइन। भ्रष्टाचारका फैसलाबाट कति रकम असुल हुन्छ भन्ने कुनै पनि निकायले प्रकाशित गर्दैन।",
  "research.corruption.hl.f5b": "भ्रष्टाचारका फैसलाबाट कति रकम असुल भयो भन्ने कसैले प्रकाशित गर्दैन।",
  "research.corruption.hl.f5Body2": "अख्तियारले मुद्दा दायर गर्दा आफूले दाबी गरेको रकम उल्लेख गर्छ, र अदालतले त्यो फिर्ता गर्न आदेश दिन सक्छ। सर्वोच्च अदालतको वार्षिक प्रतिवेदनले हरेक वर्ष सबै जिल्ला अदालतको दण्ड-जरिवाना लगत प्रकाशित गर्छ: {{fy}} मा रू. {{ledger}} अर्बको लगतमध्ये रू. {{disposed}} अर्ब फर्छ्यौट भएको अभिलिखित छ ({{pct}})। तर त्यो लगतले सबै प्रकारका मुद्दा समेट्छ र भ्रष्टाचारलाई छुट्याउँदैन, र “फर्छ्यौट” मा तिरेको रकम मात्र नभई रकमको सट्टा कैद भुक्तान र लगत कट्टा पनि पर्छन्। भ्रष्टाचारका फैसलाको अंक न अख्तियारले, न अदालतले, न कोषले प्रकाशित गर्छ। खाली ठाउँको अर्थ अज्ञात हो, शून्य होइन।",
  "research.corruption.hl.f5Src2": "अख्तियारको वार्षिक प्रतिवेदन; सर्वोच्च अदालतको वार्षिक प्रतिवेदन (सबै प्रकारका मुद्दाको जरिवाना लगत)",
  "research.corruption.hl.f5Link": "असुलीको अभाव",
  "research.corruption.hl.f6Body3": "{{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो र {{over}} मा छ वर्षभन्दा बढी लाग्यो। अझै पर्खिरहेका पुनरावेदनसमेत गन्दा मध्यिका प्रतीक्षा करिब {{km}} वर्ष हुन्छ। प्रतीक्षा बढ्दै पनि छ: {{rFrom}}–{{rTo}} मा फैसला भएका पुनरावेदनले मध्यिका {{rMed}} वर्ष पर्खेका थिए, भने {{eFrom}}–{{eTo}} मा फैसला भएकाले {{eMed}} वर्ष। यी अंक न्यूनतम हुन्: दर्ता भएका {{all}} पुनरावेदनमध्ये {{open}} को कुनै फैसला अभिलिखित छैन।",
  "research.corruption.investigation.eyebrow": "उजुरीदेखि अभियोगसम्म",
  "research.corruption.investigation.title": "भ्रष्टाचारका उजुरी अदालत पुग्नुअघि कहाँ रोकिन्छन्",
  "research.corruption.investigation.lede": "{{fy}} मा आयोगको अभिलेखमा भ्रष्टाचारका {{total}} उजुरी थिए, र तीमध्ये {{sent}} उजुरी विस्तृत अनुसन्धानमा पठाइए। बाँकी उजुरीको र अनुसन्धान गरिएका उजुरीको के भयो भन्ने यो पृष्ठले पछ्याउँछ। उजुरी दुई छुट्टाछुट्टै बिन्दुमा रोकिन्छन्, आइपुगेको केही समयमै र फेरि विस्तृत अनुसन्धानपछि। हरेक बिन्दुमा कति रोकिन्छन् र किन रोकिन्छन् भन्नेबारे प्रकाशित अभिलेखले के भन्छ भन्ने यसले हेर्छ।",
  "research.corruption.investigation.tileInvestigated": "विस्तृत अनुसन्धानमा पठाइएका",
  "research.corruption.investigation.tileInvestigatedNote2": "सो वर्ष फर्छ्यौट भएका {{disposed}} उजुरीको {{pct}}",
  "research.corruption.investigation.tileTameli": "अनुसन्धानपछि तामेलीमा राखिएका",
  "research.corruption.investigation.tileTameliNote": "विस्तृत अनुसन्धानपछि गरिएका निर्णयको {{pct}}, {{fy}}",
  "research.corruption.hl.cdTameliSplit": "{{alone}} सिधै, {{advice}} सम्बन्धित निकायलाई सुझावसहित",
  "research.corruption.investigation.tameliEyebrow": "अनुसन्धानपछि",
  "research.corruption.investigation.tameliTitle": "तामेलीका निर्णय बढ्दै जाँदा मुद्दा दायर तीव्र रूपमा घट्यो।",
  "research.corruption.investigation.tameliBody": "विस्तृत अनुसन्धानपछि आयोगले अदालतमा मुद्दा दायर गर्ने, सम्बन्धित निकायलाई कारबाहीको सिफारिस गर्ने, निकायलाई लेखी पठाउने वा उजुरी तामेलीमा राख्ने निर्णय गर्छ। तामेलीको निर्णयले उजुरीलाई अभिलेखमा राख्छ, तर नयाँ प्रमाण वा सूचना नआएसम्म थप कारबाही रोक्छ।",
  "research.corruption.investigation.tameliCounts": "{{peakFy}} मा आयोगले {{peakFiled}} उजुरीमा मुद्दा चलाउने र {{peakTameli}} उजुरी तामेलीमा राख्ने निर्णय गर्‍यो। {{lastFy}} सम्म आइपुग्दा मुद्दा चलाउने निर्णय घटेर {{lastFiled}} मा झरे, भने तामेलीका निर्णय बढेर {{lastTameli}} पुगे।",
  "research.corruption.investigation.tameliStep": "यो परिवर्तन छिटो भयो। {{peakFy}} र {{afterFy}} बीच तामेलीमा टुंगिएका निर्णयको हिस्सा {{peakPct}} बाट बढेर {{afterPct}} पुग्यो। त्यसपछिका वर्षमा पनि यो उच्च नै रह्यो।",
  "research.corruption.investigation.tameliLeadership": "सार्वजनिक अभिलेखका दुई घटना यही अवधिमा पर्छन्। {{vacancyBs}} भदौदेखि करिब पाँच महिना प्रमुख आयुक्तको पद रिक्त रह्यो, र त्यसपछि नयाँ प्रमुख आयुक्त नियुक्त भए। २०७३ मा लोकमानसिंह कार्की हटाइएपछि नियुक्त भएका पहिलो पूर्णकालीन प्रमुख आयुक्त उनी नै थिए। आयोगका निर्णय किन बदलिए भन्ने उपलब्ध प्रतिवेदनले बताउँदैनन्, र समय मिल्दैमा नेतृत्व परिवर्तनले नै यो परिवर्तन ल्यायो भन्ने स्थापित हुँदैन।",
  "research.corruption.investigation.chartTitle": "अनुसन्धान भएका हरेक उजुरीमा आयोगले के गर्ने निर्णय गर्‍यो, वर्षअनुसार",
  "research.corruption.investigation.seriesTameli": "तामेलीमा राखिएका",
  "research.corruption.investigation.seriesFiled": "मुद्दा दायर",
  "research.corruption.investigation.seriesShare": "तामेलीको हिस्सा",
  "research.corruption.investigation.chartLinkTitle": "{{fy}} को वार्षिक प्रतिवेदन खोल्नुहोस्",
  "research.corruption.investigation.closeHeadline2": "फर्छ्यौट भएका दस मा छ उजुरी तामेलीमा टुंगिन्छन्, र प्रकाशित तालिकाले तीमध्ये कुनैको पनि कारण दिँदैन।",
  "research.corruption.investigation.closeStat2": "{{fy}} मा आयोगले फर्छ्यौट गरेका {{disposed}} उजुरीमध्ये (अभिलेखमा {{total}} उजुरी थिए, वर्षको अन्त्यमा {{pending}} बाँकी थिए) {{alone}} तामेलीमा राखिए र थप {{advice}} सम्बन्धित निकायलाई सुझावसहित तामेलीमा राखिए। विस्तृत अनुसन्धानपछि यो हिस्सा झन् बढी थियो: अनुसन्धान भएका उजुरीमा गरिएका निर्णयमध्ये {{after}} तामेली थिए।",
  "research.corruption.investigation.closeQLabel": "खुला प्रश्न",
  "research.corruption.investigation.closeQ": "यति धेरै उजुरी तामेलीमा राख्नुको आधार के थियो?",
  "research.corruption.investigation.closeA1": "तामेली आफैंमा असफलता होइन। आफ्नो अधिकारक्षेत्रबाहिर परेका, प्रयोग गर्न मिल्ने प्रमाण नभएका, वा अघि बढाउने आधार नभएका उजुरी आयोगले टुंग्याउन सक्नुपर्छ। तर यीमध्ये कति यस्ता थिए भन्ने अंकले बताउन सक्दैनन्, किनभने प्रकाशित अभिलेख ठ्याक्कै त्यहीँ रोकिन्छ जहाँबाट औचित्य सुरु हुनुपर्थ्यो।",
  "research.corruption.gap.sLabel": "जवाफदेहिता ग्याप · अनुसन्धान विधि",
  "research.corruption.gap.sTitle": "सर्वोच्च अदालतले स्टिङ अपरेसनको आधार रहेको नियम बदर गर्‍यो। त्यसपछि संसद्ले त्यसलाई ऐनमै लेख्यो।",
  "research.corruption.gap.sStat": "{{a}} → {{b}}",
  "research.corruption.gap.sStatCaption2": "अदालतमा दायर भएका घुसका मुद्दा, {{peakFy}} र {{afterFy}} को तुलना। गिरावट फैसलाअघि नै सुरु भएको थियो: {{rulingFy}} मा दायर भएका घुसका {{filed}} मुद्दामध्ये {{before}} फैसलाअघि र {{after}} फैसलापछि दर्ता भएका थिए।",
  "research.corruption.gap.sEstablishes": "२०७८।०१।०८ मा सर्वोच्च अदालतको संवैधानिक इजलासले अख्तियार दुरुपयोग अनुसन्धान आयोग नियमावली, २०५९ को नियम ३० लाई अमान्य र बदर घोषित गर्‍यो। अख्तियारले नै उपलब्ध गराएको घुस रकमबाट स्टिङ अपरेसन चलाउन आयोगले आधार मानेको प्रावधान यही थियो। आयोगले यो फैसला आफ्नै वार्षिक प्रतिवेदनमा उल्लेख गरेको छ, र आफ्नो सफलता दर घट्नुको कारण यसैलाई मानेको छ: आ.व. २०७८/७९ सम्म हरेक वर्ष आयोगका मुद्दामध्ये पूर्ण वा आंशिक कसुर ठहरमा टुंगिने हिस्सा ५०% भन्दा माथि थियो।",
  "research.corruption.gap.sEstablishes3": "स्टिङबाट आउने अभियोग घुसको थियो। घुसका मुद्दा दायर {{peakFy}} मा {{a}} बाट घटेर {{afterFy}} मा {{b}} र त्यसको अर्को वर्ष {{c}} मा झर्‍यो। यो यस संग्रहका कुनै पनि अभियोगमध्ये संख्याका हिसाबले सबैभन्दा ठूलो गिरावट हो, यद्यपि सोही वर्ष नक्कली प्रमाणपत्रका मुद्दा दायर अनुपातका हिसाबले झन् धेरै घट्यो, {{fa}} बाट {{fb}} मा। त्यसपछि दफा ६२(घ) ले स्टिङ अपरेसनलाई ऐनमै राखेको छ।",
  "research.corruption.gap.sCite": "पूरा विश्लेषण पढ्नुहोस्",
  "research.corruption.gap.sQuestion": "स्टिङ अपरेसनलाई ऐनमा राख्दैमा सर्वोच्च अदालतले वास्तवमा उठाएको आपत्तिको जवाफ मिल्छ?",
  "research.corruption.gap.sBody": "अदालतले प्रावधान गलत कानुनी साधनमा राखिएको मात्र ठहर गरेन। अदालतले अनुसन्धानलाई वास्तवमा के भयो भन्ने खोजका रूपमा व्याख्या गर्‍यो, र अनुसन्धानकर्ताको काम त्यसको प्रमाण संकलन गर्नु हो, नभएको कुरा सिर्जना गरी त्यसलाई प्रमाण बनाउनु होइन भन्यो। त्यो आपत्ति राज्यले कसुरको परिस्थिति खडा गर्नेमाथिको सीमाबारे हो, “स्टिङ” शब्द वा प्रविधिबारे होइन।",
  "research.corruption.gap.sBody2": "दफा ६२(घ) ले अदालतले नियम ३० मा देखाएको त्रुटि, अर्थात् नियमावलीले त्यो अधिकार बोक्न नसक्ने कुरा, सम्बोधन गर्छ। यसले गहिरो आपत्तिको जवाफ दिन्छ कि दिँदैन भन्ने छुट्टै प्रश्न हो, र त्यो अब आयोगले आफ्नै रकम प्रयोग गर्न पाउँछ कि पाउँदैन भन्नेमा मात्र सीमित छैन। प्रश्न यो हो: अनुसन्धानका क्रममा कसुरको परिस्थिति सिर्जना गर्ने रकम राज्यले उपलब्ध गराउन पाउने अधिकार व्यवस्थापिकाले दिन सक्छ कि सक्दैन? अदालतलाई यो प्रश्न सोधिएको थिएन, र अदालतले यसको जवाफ दिएको छैन।",
  "research.corruption.prosecution.eyebrow": "उजुरीदेखि अदालतसम्म",
  "research.corruption.prosecution.title": "कुन उजुरी अदालतमा मुद्दा बन्छन्?",
  "research.corruption.prosecution.lede2": "आर्थिक वर्ष {{fy}} मा आयोगले {{fresh}} नयाँ उजुरी दर्ता गर्‍यो (अघिल्लो वर्षबाट सरेकासमेत अभिलेखमा {{total}}) र अदालतमा {{filed}} मुद्दा दायर गर्‍यो। ती मुद्दा प्रायः अघिल्ला वर्षका उजुरीको अनुसन्धानबाट आएका हुन्, त्यसैले {{pct}} भनेको सोही वर्षका नयाँ उजुरी र मुद्दाबीचको अनुपात हो, मुद्दा बनेका उजुरीको हिस्सा होइन। यस खण्डले दायर भएका मुद्दाका प्रकार, समयसँगै मुद्दा दायरको ढाँचा कसरी बदलियो, र आयोगले दाबी गरेको रकम जाँच्छ।",
  "research.corruption.prosecution.tileCorpus": "दायर भएका भ्रष्टाचार मुद्दा",
  "research.corruption.prosecution.tileRate": "वार्षिक औसत दायर मुद्दा",
  "research.corruption.prosecution.tileRateNote2": "{{years}} वर्षको अवधिभर, सम्पत्ति शुद्धीकरणका मुद्दा बाहेक।",
  "research.corruption.prosecution.tileBigo": "दाबी गरिएको कुल रकम",
  "research.corruption.prosecution.tileBigoNote": "आयोगले कुल रकम प्रतिवेदन गरेका {{n}} आर्थिक वर्षभर।",
  "research.corruption.mix.title2": "कसुरको प्रकारअनुसार दायर मुद्दा, वर्षअनुसार",
  "research.corruption.note.shows": "अंकले के देखाउँछन्",
  "research.corruption.prosecution.mixStat": "{{first}} → {{last}}",
  "research.corruption.prosecution.mixStatCaption": "दायर मुद्दामध्ये नक्कली प्रमाणपत्रसम्बन्धी मुद्दाको हिस्सा, {{firstFy}} मा {{first}} बाट घटेर {{lastFy}} मा {{last}}।",
  "research.corruption.prosecution.mixBody": "यस अवधिमा अन्य कसुरका मुद्दाको हिस्सा पनि बदलियो। अदालतमा दायर हुने मुद्दाको मिश्रण समयसँगै कसरी बदलियो भन्ने अंकले देखाउँछन्, तर यी परिवर्तन केले ल्यायो भन्ने स्थापित गर्दैनन्।",
  "research.corruption.size.eyebrow": "मुद्दा कसरी फरक छन्",
  "research.corruption.size.title": "कसुरको प्रकारअनुसार औसत प्रतिवादी संख्या",
  "research.corruption.size.body2": "एउटै मुद्दामा कति प्रतिवादीको नाम सँगै आउँछ भन्नेमा मुद्दा फरक हुन्छन्। यो चार्टले फैसला भएको प्रति मुद्दा औसत प्रतिवादी अभिलेख (अभियोगपत्रका प्रविष्टि, प्रमाणित व्यक्ति होइनन्) लाई अभियोग पूर्ण रूपमा कसुर ठहर भएका मुद्दाको हिस्सासँग तुलना गर्छ।",
  "research.corruption.size.chartTitle": "प्रति मुद्दा प्रतिवादी, र अभियोग कति पटक कसुर ठहर हुन्छ",
  "research.corruption.size.chartSubtitle": "विशेष अदालतमा फैसला भएका मुद्दा",
  "research.corruption.size.colOffence": "कसुर",
  "research.corruption.size.colAverage": "औसत प्रतिवादी",
  "research.corruption.size.colAverageUnit2": "प्रति मुद्दा प्रतिवादी (अभियोगपत्रका अभिलेख)",
  "research.corruption.size.colConviction": "पूर्ण कसुर ठहर",
  "research.corruption.size.colConvictionUnit": "फैसला भएका मुद्दाको %",
  "research.corruption.size.wordCases": "मुद्दा",
  "research.corruption.size.wordDefendants": "प्रतिवादी",
  "research.corruption.size.noteStat": "{{top}} → {{bottom}}",
  "research.corruption.size.noteCaption2": "पूर्ण कसुर ठहर दर, प्रति मुद्दा सबैभन्दा धेरै प्रतिवादी अभिलेख भएको कसुर ({{topAvg}}) देखि सबैभन्दा कम भएको कसुर ({{bottomAvg}}) सम्म।",
  "research.corruption.size.note1": "कम प्रतिवादी हुने कसुरमा पूर्ण कसुर ठहर दर बढी हुने प्रवृत्ति देखिन्छ। यी दुई मापन सँगसँगै घटबढ हुन्छन् भन्ने अंकले देखाउँछन्, तर किन भन्ने व्याख्या गर्दैनन्, न त एउटाले अर्कोलाई निम्त्याउँछ भन्ने स्थापित गर्छन्।",
  "research.corruption.month.stat": "{{v}} मुद्दा",
  "research.corruption.month.statCaption": "नेपालको आर्थिक वर्षको अन्तिम महिना {{peak}} मा दायर औसत मुद्दा; बाँकी एघार महिनामा प्रति महिना {{otherMean}}।",
  "research.corruption.month.body": "नेपालको आर्थिक वर्षको अन्तिम महिना {{peak}} मा आयोगले औसत {{peakMean}} मुद्दा दायर गर्छ, जबकि बाँकी एघार महिनामा प्रति महिना {{otherMean}} मात्र। यो वर्षका बाँकी महिनाको मासिक औसतभन्दा झन्डै {{morePct}} बढी हो। आर्थिक वर्षको अन्त्यमा मुद्दा दायर स्पष्ट रूपमा केन्द्रित हुने अंकले देखाउँछन्, तर यस्तो किन हुन्छ, वा यो अनुसन्धानको समयसीमा, संस्थागत म्याद वा अन्य कारणसँग जोडिएको छ कि छैन भन्ने उपलब्ध तथ्यांकले स्थापित गर्दैन।",
  "research.corruption.gap.bLabel": "जवाफदेहिता ग्याप · अभियोजनका निर्णय",
  "research.corruption.gap.bTitle": "पशुपतिनाथ जलहरी मुद्दाले छनौटपूर्ण अभियोजनबारे गम्भीर प्रश्न उठायो।",
  "research.corruption.gap.bCite": "पूरा विश्लेषण पढ्नुहोस्",
  "research.corruption.gap.bCiteCase": "मुद्दाको पूरा सारांश पढ्नुहोस्",
  "research.corruption.gap.bQuestion": "उस्तै जिम्मेवार हुन सक्ने अरूलाई मुद्दाबाट छाडेर अख्तियारले केही व्यक्तिमाथि मात्र किन अभियोजन गर्छ?",
  "research.corruption.gap.bBody": "के यो अनुसन्धानको कमी, हरेक व्यक्तिविरुद्ध संकलित प्रमाणको भिन्नता, वा कसमाथि अभियोजन गर्ने भन्ने निर्णयको परिणाम हो, जसलाई नजिकबाट जाँच्नुपर्छ? उपलब्ध अभिलेखले यीमध्ये कुन व्याख्या लागू हुन्छ भन्ने स्थापित गर्दैन।",
  "research.corruption.gap.bBody2": "तर अदालत आफैंले छनौटपूर्ण अभियोजनबारे चिन्ता उठाउँदा केही व्यक्तिलाई समेट्ने र अरूलाई छाड्ने कारणको स्पष्ट जाँच हुनुपर्छ। यी निर्णय तुलना गर्न दिने अभिलेखबिना अभियोजनमा देखिने भिन्नता प्रमाणको भिन्नताबाट आएको हो कि उस्तै अवस्थाका व्यक्तिमाथि असमान व्यवहारबाट, भनी निर्धारण गर्न कठिन हुन्छ।",
  "research.corruption.gap.jLabel": "जवाफदेहिता ग्याप · आर्थिक दाबी",
  "research.corruption.gap.jTitle": "आयोगले रू. {{bn}} अर्ब दाबी गर्‍यो। अदालतले कति कायम गर्‍यो?",
  "research.corruption.gap.jEstablishes": "वार्षिक प्रतिवेदनले कुल रकम दिएका {{n}} आर्थिक वर्षमा आयोगले रू. {{bn}} अर्ब बिगो दाबी गर्‍यो। बिगो भनेको आयोगले अभियोगपत्रमा हानि वा गैरकानुनी लाभका रूपमा आरोप लगाएको रकम हो।",
  "research.corruption.gap.jEstablishes2": "{{all}} वर्षको अवधिका अरू तीन प्रतिवेदनले वार्षिक कुल रकम दिँदैनन्, र {{missingFy}} को प्रतिवेदन अझै प्रकाशित भएको छैन। वार्षिक दाबी रू. {{lo}} अर्बदेखि रू. {{hi}} अर्बसम्म थियो, र थोरै ठूला मुद्दाले नै वर्षैपिच्छेको उतारचढावको ठूलो हिस्सा निर्धारण गरेको हुन सक्छ।",
  "research.corruption.gap.jQuestion": "आयोगले दाबी गरेको रकममध्ये अन्ततः अदालतले कति कायम गर्छ?",
  "research.corruption.gap.jBody": "मुद्दाको दर्ता किताबले दाबी गरिएको रकम र अदालतले कायम गरेको रकम व्यवस्थित रूपमा सँगै अभिलेख गर्दैन। फैसलाले मात्र पनि मुद्दाहरूभरि यी रकम तुलना गर्ने एकनासको आधार दिँदैन।",
  "research.corruption.gap.jBody2": "पूरै पढिएको एउटा फैसलाले यो भिन्नता किन महत्त्वपूर्ण छ भन्ने देखाउँछ: आयोगले १,४९१.७१८ ग्राम सुन हराएको आरोप लगाएको थियो, तर फिर्ता भएको धातु, मिसिएका अन्य धातु र प्राकृतिक क्षय हिसाब गरेपछि त्यसको सानो अंश मात्र स्पष्टीकरणविहीन रहेको अदालतले ठहर गर्‍यो। एउटै मुद्दामा अदालतको ठहर मूल दाबीभन्दा कति धेरै फरक हुन सक्छ भन्ने यसले देखाउँछ, तर यस्ता भिन्नता कति सामान्य छन् भन्ने देखाउँदैन।",
  "research.corruption.gap.jBody3": "दाबी गरिएको र कायम भएको रकमका मुद्दागत तुलनायोग्य अंकबिना समग्र भिन्नता नाप्न सकिँदैन। दुवै अभिलेख गरिएमा आयोगका आर्थिक दाबीको कति अंश न्यायिक परीक्षणमा टिक्छ भनी मूल्यांकन गर्न सम्भव हुन्छ।",
  "research.corruption.gap.kLabel": "जवाफदेहिता ग्याप · मुद्दा दायरको ढाँचा",
  "research.corruption.gap.kTitle": "आयोगले अरू कुनै पनि महिनाभन्दा {{peak}} मा बढी मुद्दा दायर गर्छ। कारण अझै स्पष्ट छैन।",
  "research.corruption.gap.kStat": "{{v}} मुद्दा",
  "research.corruption.gap.kEstablishes": "नेपालको आर्थिक वर्षको अन्तिम महिना {{peak}} मा आयोगले औसत {{peakMean}} मुद्दा दायर गर्‍यो, जबकि बाँकी एघार महिनामा प्रति महिना {{otherMean}}। यो झन्डै {{morePct}} बढी हो। यो ढाँचा {{years}} पूरा आर्थिक वर्षमा आधारित छ, यद्यपि मुद्दा दायरको संख्या वर्षैपिच्छे निकै फरक पर्छ।",
  "research.corruption.gap.kQuestion": "आर्थिक वर्षको अन्तिम महिनामा किन यति धेरै मुद्दा दायर हुन्छन्?",
  "research.corruption.gap.kBody": "मुद्दा कहिले अदालत पुग्छन् भन्ने अंकले देखाउँछन्, तर समय केले निर्धारण गर्छ भन्ने देखाउँदैनन्। यो केन्द्रीकरण अनुसन्धानको तालिका, प्रशासनिक म्याद वा अन्य कारणको परिणाम हुन सक्छ, तर यीमध्ये कुनैले यो ढाँचाको व्याख्या गर्छ कि गर्दैन, र गर्छ भने कुनले, भन्ने प्रकाशित अभिलेखले स्थापित गर्दैन।",
  "research.corruption.gap.kBody2": "आयोगका वार्षिक प्रतिवेदनले वर्षको अन्त्यमा हुने यो वृद्धिको व्याख्या गर्दैनन्। अनुसन्धान कहिले सकियो र अभियोजनका निर्णय कहिले भए भन्ने तथ्यांकले यो केन्द्रीकरण सम्पन्न अनुसन्धानको समयको परिणाम हो कि मुद्दा अदालत लैजाने समयको ढाँचा हो भनी स्थापित गर्न मद्दत गर्छ।",
  "research.corruption.outcomes.lede3": "स्पष्ट फैसला भएका {{decided}} मुद्दामध्ये {{rate}} मा पूर्ण वा आंशिक कसुर ठहर भयो, भने {{full}} मा पूर्ण कसुर ठहर भयो। तर यी समग्र अंकले कसुरहरूबीचको ठूलो भिन्नता लुकाउँछन्। नक्कली प्रमाणपत्रका अभियोग {{top}} मुद्दामा पूर्ण रूपमा कसुर ठहर हुन्छन्, भने {{lowName}}का अभियोग {{low}} मा मात्र; नक्कली प्रमाणपत्र र घुसबाहेकका सबै कसुर मिलाउँदा करिब {{rest}} मा पूर्ण कसुर ठहर हुन्छ। एउटै कसुर ठहर दरले यी भिन्नता देखाउँदैन।",
  "research.corruption.byCharge.title2": "कसुर ठहर अभियोगमा भर पर्छ",
  "research.corruption.byCharge.keyLabel": "निष्कर्ष",
  "research.corruption.byCharge.keyFake": "नक्कली प्रमाणपत्रका मुद्दा पूर्ण रूपमा कसुर ठहर, जुन कुनै पनि अभियोगमध्ये सबैभन्दा उच्च हो",
  "research.corruption.byCharge.keyBribery2": "घुसका मुद्दा पूर्ण रूपमा कसुर ठहर, जुन फैसला भएका {{n}} मुद्दासहित सबैभन्दा ठूलो वर्ग र दोस्रो उच्च दर हो",
  "research.corruption.byCharge.keyRest": "बाँकी सबै कसुर मिलाउँदा",
  "research.corruption.pace.eyebrow": "गति र बाँकी मुद्दा",
  "research.corruption.pace.title": "मुद्दामा कति समय लाग्छ, र अझै के पर्खिरहेको छ",
  "research.corruption.gap.cLabel": "जवाफदेहिता ग्याप · अदालतको फैसला",
  "research.corruption.gap.cTitle": "आरोप लगाइएको रकम र अदालतमा स्थापित रकम सधैं एउटै हुँदैन।",
  "research.corruption.gap.cEstablishes": "पशुपतिनाथ जलहरी मुद्दा (080-CR-0047) मा आयोगले १,४९१.७१८ ग्राम सुन हराएको आरोप लगाएको थियो। अभियोगपत्रमा आरोप लगाइएको रकम र अदालतले प्रमाणका आधारमा स्थापित गरेको रकमलाई किन छुट्याउनुपर्छ भन्ने यो मुद्दाले देखाउँछ। आरोप न्यायिक ठहर होइन, र दाबी गरिएको रकमलाई स्वतः अदालतमा प्रमाणित रकम मान्न मिल्दैन।",
  "research.corruption.gap.cQuestion": "आयोगले आरोप लगाएको रकम र अदालतले कायम गरेको रकम कति पटक फरक पर्छ?",
  "research.corruption.gap.cBody": "यो एउटा मुद्दा हो, व्यापक अभिलेखको मापन होइन। आरोप लगाइएको रकम र अदालतमा स्थापित रकमलाई किन छुट्टाछुट्टै पछ्याउनुपर्छ भन्ने यसले देखाउँछ, तर भ्रष्टाचारका मुद्दाहरूभरि यी कति पटक वा कति फरक पर्छन् भन्ने देखाउन सक्दैन।",
  "research.corruption.gap.cBody2b": "आयोगले आ.व. २०८१/८२ मा रू. {{bn}} अर्ब बिगो दाबी गरेको प्रतिवेदन गर्‍यो। भ्रष्टाचारका मुद्दामा अदालतले कायम गरेको रकमको तुलनायोग्य कुल अंक कुनै प्रकाशित स्रोतले दिँदैन: सर्वोच्च अदालतको वार्षिक प्रतिवेदनमा जिल्ला अदालतका सबै प्रकारका मुद्दाको जरिवाना लगत हुन्छ, भ्रष्टाचारका फैसलामा कायम बिगो होइन। दुवैका मिल्दा अंकबिना यो भिन्नता मुद्दाहरू वा वर्षहरूभरि नाप्न सकिँदैन। हरेक मुद्दामा दाबी गरिएको र कायम भएको दुवै रकम अभिलेख गरिएमा त्यो तुलना सम्भव हुन्छ।",
  "research.corruption.gap.fLabel": "जवाफदेहिता ग्याप · अभिलेख",
  "research.corruption.gap.fTitle": "प्रतिवादी अभिलेखको संख्या अभियोजन गरिएका व्यक्तिको संख्या होइन।",
  "research.corruption.gap.fEstablishes": "यस संग्रहमा {{distinct}} छुट्टाछुट्टै नाममा {{rows}} प्रतिवादी अभिलेख छन्। तीमध्ये {{resolvedNames}} छुट्टाछुट्टै नाम (नामको {{npct}}) समेटिएका {{resolved}} अभिलेख ({{rpct}}) मात्र कुनै ज्ञात व्यक्ति वा कार्यालयसँग जोडिएका छन्। यी गणनामा सरकारी वादीलाई प्रतिवादीतर्फ दर्ता गरिएका {{inst}} अभिलेख पनि पर्छन्; अभियोजन पृष्ठले तिनलाई हटाएर {{accused}} अभिलेख गन्छ।",
  "research.corruption.gap.fQuestion": "कति व्यक्तिमाथि एकभन्दा बढी मुद्दामा अभियोजन भएको छ?",
  "research.corruption.gap.fBody": "यो संग्रहले प्रतिवादी अभिलेख गन्छ, प्रमाणित व्यक्ति होइन। एउटै व्यक्ति धेरै मुद्दामा देखिन सक्छ, भने फरक व्यक्तिको नाम एउटै हुन सक्छ। अभियोगपत्र र फैसलामा नामको हिज्जे पनि फरक हुन सक्छ। भरपर्दो पहिचानबिना अभिलेख गाभ्दा फरक व्यक्तिलाई गल्तीले एउटै मान्न सकिन्छ, वा एउटै व्यक्तिलाई एकभन्दा बढी पटक गन्न सकिन्छ।",
  "research.corruption.gap.fBody2": "यही कारण यो संग्रहले हाल दोहोरिएका प्रतिवादी पहिचान गर्दैन। नाम मिल्दैमा पहिचान स्थापित हुँदैन, र कुनै मुद्दामा कसैको पहिचान हुनुको अर्थ त्यो व्यक्ति कसुरदार ठहरियो भन्ने होइन।",
  "research.corruption.gap.fNeededLabel": "के चाहिन्छ। ",
  "research.corruption.gap.fNeeded": "अभियोगपत्र, फैसला र वार्षिक प्रतिवेदनभरि अभिलेख गरिने, हरेक व्यक्ति वा कार्यालयको भरपर्दो र एकनासको पहिचान संकेत। यसले नामको समानतामा मात्र भर नपरी एउटै व्यक्ति धेरै मुद्दामा कहिले देखिन्छ भन्ने स्थापित गर्न मद्दत गर्छ।",
  "research.corruption.gap.fCite": "समेटिएको दायरा र तथ्यांकको गुणस्तर",
  "research.corruption.appeals.stakeDefendant": "जितेमा सफाइ पाइन्छ",
  "research.corruption.appeals.stakeCommission": "जितेमा सफाइ कसुर ठहरमा बदलिन्छ",
  "research.corruption.appeals.whoDefendantConv": "कसुरदार ठहरिएका व्यक्ति, कसुर ठहरविरुद्ध",
  "research.corruption.appeals.whoCommissionConv": "आयोग, कसुर ठहरविरुद्ध (थप कडा नतिजाका लागि)",
  "research.corruption.appeals.lede2": "विशेष अदालतको फैसला मुद्दाको अन्त्य होइन। विशेष अदालतका भ्रष्टाचार मुद्दाबाट सर्वोच्च अदालतमा {{appeals}} पुनरावेदन आएका छन्। सह-प्रतिवादीले छुट्टाछुट्टै पुनरावेदन दर्ता गर्ने भएकाले तलका दरले मुद्दा गन्छन्, पुनरावेदन वा व्यक्ति होइन। त्यहाँ पुगेपछि दुई पक्षको नतिजा निकै फरक हुन्छ, अर्थात् विशेष अदालतको कसुर ठहर दरले वास्तवमा कति जवाफदेहिता टिक्छ भन्ने कुरा बढाइचढाइ देखाउँछ।",
  "research.corruption.appeals.tileTotal2": "दर्ता भएका पुनरावेदन",
  "research.corruption.appeals.tileTotalNote2": "विशेष अदालतका भ्रष्टाचार मुद्दाबाट",
  "research.corruption.appeals.tileDecided2": "पुनरावेदनको फैसला भएका मुद्दा",
  "research.corruption.appeals.tileDefendant2": "उल्टिएका कसुर ठहर",
  "research.corruption.appeals.tileDefendantNote2": "पूर्ण रूपमा, कसुरदार ठहरिएकाले पुनरावेदन गरेका र फैसला भएका मुद्दामध्ये",
  "research.corruption.appeals.tileCommission2": "उल्टिएका सफाइ",
  "research.corruption.appeals.tileCommissionNote2": "पूर्ण रूपमा, आयोगले पुनरावेदन गरेका र फैसला भएका मुद्दामध्ये",
  "research.corruption.appeals.tracingTitle2": "तलका हरेक दर यस आधारमा पढ्नुहोस्: यी पुनरावेदनमध्ये {{pct}} को अन्तिम नतिजा अझै आएको छैन।",
  "research.corruption.appeals.tracingBody2": "यहाँ प्रयोग गरिएका अभिलेखमा ({{censor}} मा लिइएको) दर्ता भएका {{total}} पुनरावेदनमध्ये {{no}} को कुनै अन्तिम नतिजा छैन, त्यसैले तलका हरेक दर अन्तिम नतिजा भएका पुनरावेदनका मुद्दामा मात्र निकालिएका छन्। धेरैजसो अझै विचाराधीन छन्; कतिपयको फैसला भइसकेको तर नतिजा अभिलेखसम्म नआइपुगेको हुन सक्छ। ठूलो इजलासमा पठाइएका र स्थगित भएकालाई नतिजा मानिएको छैन।",
  "research.corruption.appeals.asymTitle": "हरेक पक्षले गरेका सबै पुनरावेदन, र ती कहाँसम्म पुगे",
  "research.corruption.appeals.asymSubtitle2": "हरेक पट्टी अभिलेखमा पुनरावेदन भएका एक पक्षका मुद्दा हुन्, फैसला भएका मात्र होइनन्। धर्का भएको भाग अभिलेख रोकिने अंश हो।",
  "research.corruption.appeals.asymCaption2": "पूर्ण रूपमा उल्टिनुको अर्थ दुई पङ्क्तिमा ठीक उल्टो हुन्छ, र यिनलाई छुट्याउनुको कारण यही हो: कसुरदार ठहरिएको व्यक्तिले जित्दा उसले सफाइ पाउँछ, र आयोगले जित्दा सफाइ कसुर ठहरमा बदलिन्छ। तलका दर फैसला भएका मुद्दामा मात्र निकालिएका छन्। गणना मुद्दाको हो, कहिल्यै व्यक्तिको होइन।",
  "research.corruption.appeals.won": "सफल, कुल",
  "research.corruption.appeals.ofDecidedTrials": "फैसला भएका {{decided}} मुद्दामध्ये {{won}} पूर्ण रूपमा उल्टिए",
  "research.corruption.appeals.untraced2": "माथि नगनिएका: दर्ता भएका {{total}} पुनरावेदनमध्ये {{missing}} ({{pct}}) को अन्तिम नतिजा अझै आएको छैन।",
  "research.corruption.appeals.tableSubtitle2": "पुनरावेदनको फैसला भइसकेका मुद्दामध्ये पूर्ण रूपमा उल्टिएकाको हिस्सा।",
  "research.corruption.appeals.tableCaption2": "दिशा महत्त्वपूर्ण छ: पुनरावेदन कसले गर्‍यो भन्नेअनुसार उल्टिनुको अर्थ उल्टो हुन्छ। कसुरदार ठहरिएको व्यक्तिले पुनरावेदन गर्दा उल्टिनुको अर्थ सफाइ हो; आयोगले सफाइविरुद्ध पुनरावेदन गर्दा उल्टिनुको अर्थ कसुर ठहर हो। कसुर ठहरविरुद्ध आयोगका पुनरावेदनले थप कडा नतिजा खोज्छन्, र तिनलाई छुट्टै देखाइएको छ। मुद्दाको फैसला भइसकेका पुनरावेदनमध्ये कम्तीमा एउटा पूर्ण रूपमा उल्टिएमा त्यो मुद्दा उल्टिएको गनिन्छ। अन्तिम नतिजा नभएका मुद्दालाई हारमा नगनी बाहिरै राखिएको छ। गणना मुद्दाको हो, व्यक्तिको होइन।",
  "research.corruption.appeals.colTrials": "पुनरावेदन परेका मुद्दा",
  "research.corruption.appeals.body2": "सफाइविरुद्ध आयोगको पुनरावेदनमा फैसला भइसकेका {{aDecided}} मुद्दामध्ये {{aRev}} पूर्ण रूपमा उल्टिए, आंशिक रूपमा उल्टिएकासमेत गन्दा {{aRevIncl}}। कसुरदार ठहरिएका व्यक्तिले पुनरावेदनको फैसला भइसकेका {{dDecided}} मुद्दामध्ये {{dRev}} मा पूर्ण रूपमा फैसला उल्ट्याए। करिब ५ मा १ सफाइ त सर्वोच्च अदालत पुग्दै पुग्दैन: मूल्यांकन गर्न पुग्ने पुराना {{judgeable}} सफाइमध्ये {{noAppeal}} ({{noPct}}) मा सरकारी पुनरावेदन भेटिएन। सिधा भाषामा: आयोग विशेष अदालतमा हार्दा प्रायः त्यहीँ टुंगिन्छ; जित्दा भने फैसला देखिएभन्दा निकै कम सुरक्षित हुन्छ।",
  "research.corruption.delay.lede3": "सर्वोच्च अदालतमा पुनरावेदन दर्ता भएको दिनदेखि फैसला भएको दिनसम्म नापिएको, उजुरीदेखि होइन, विशेष अदालतको सुनुवाइदेखि पनि होइन। {{from}} देखि {{to}} सम्म दर्ता भई फैसला भइसकेका {{n}} भ्रष्टाचार पुनरावेदनमध्ये आधामा कम्तीमा {{median}} वर्ष लाग्यो, र {{over}} मा छ वर्षभन्दा बढी। अझै विचाराधीन पुनरावेदनसमेत गन्दा मध्यिका करिब {{km}} वर्ष हुन्छ। कसुरदार ठहरिएको व्यक्तिको पुनरावेदनमा बढी समय लाग्छ, मध्यिका {{person}} वर्ष; आयोगको पुनरावेदनमा {{gov}}।",
  "research.corruption.delay.caveat2": "फैसला भएका मात्र गनेर निकालिएको मध्यिका न्यूनतम हो: अझै विचाराधीन पुनरावेदन परिभाषाले नै ढिलो हो। कप्लान-मायर मध्यिका {{km}} वर्षले विचाराधीन पुनरावेदनलाई पनि गन्छ, ती उही उमेरका फैसला भएका पुनरावेदनजस्तै चल्छन् भन्ने मानेर। {{to}} पछिका दर्ता वर्ष हटाइएका छन्, किनभने तिनका निकै थोरै पुनरावेदनमा फैसला भएको छ। गणना पुनरावेदनको मिसिलको हो, र सह-प्रतिवादीले छुट्टाछुट्टै पुनरावेदन दर्ता गर्छन्: २०६९/७० मा दर्ता भएको वन कटानसम्बन्धी एउटा मुद्दाबाट दर्ता भएका {{dockets}} मिसिलको एकै दिन फैसला भयो; त्यसलाई हटाउँदा मध्यिका {{without}} वर्ष हुन्छ।",
  "research.corruption.appealDecisions.eyebrow": "पुनरावेदन हुनुअघि",
  "research.corruption.appealDecisions.title": "हारेको मुद्दामा पुनरावेदन गर्ने कि नगर्ने भन्ने आयोगले नै निर्णय गर्छ, र प्रायः नगर्ने निर्णय गर्छ।",
  "research.corruption.appealDecisions.body": "माथिका सबै अंकले दर्ता भएका पुनरावेदन गन्छन्। तर आयोगको आफ्नै बैठकले पुनरावेदन गर्ने निर्णय गरेमा मात्र फैसला सर्वोच्च अदालत पुग्छ, र त्यो बैठकले दुवै निर्णय अभिलेख गर्छ। वार्षिक प्रतिवेदनमा निर्णय तालिका छापिएका {{years}} आर्थिक वर्षमा आयोगले {{yes}} पटक पुनरावेदन गर्ने र {{no}} पटक पुनरावेदन नगर्ने निर्णय गर्‍यो, अर्थात् आफूले गरेका निर्णयमध्ये {{noPct}} मा पुनरावेदन नगर्ने।",
  "research.corruption.appealDecisions.chartTitle": "पुनरावेदन गर्ने कि नगर्ने भन्नेमा आयोगका आफ्नै निर्णय, आर्थिक वर्षअनुसार",
  "research.corruption.appealDecisions.chartSubtitle": "आयोगको बैठकमा अभिलेख भएका निर्णय। रेखामाथि: पुनरावेदन गर्ने। रेखातल: पुनरावेदन नगर्ने।",
  "research.corruption.appealDecisions.chartCaption": "निर्णय भनेको पुनरावेदन दर्ता होइन, र निर्णय भएको वर्ष फैसला सुनाइएको वर्ष होइन, त्यसैले यी गणनालाई माथिका सर्वोच्च अदालतका अंकले कहिल्यै भाग गरिएको छैन र यिनबाट कुनै सफलता दर निकालिएको छैन। पुनरावेदन नगर्ने कुनै पनि निर्णयको कारण प्रतिवेदनले छाप्दैन, न मुद्दा नम्बर छाप्छ, त्यसैले पुनरावेदन नगरिएको निर्णयलाई सम्बन्धित फैसलासम्म पछ्याउन सकिँदैन।",
  "research.corruption.appealDecisions.yes": "पुनरावेदन गर्ने निर्णय",
  "research.corruption.appealDecisions.no": "पुनरावेदन नगर्ने निर्णय",
  "research.corruption.appealDecisions.body2": "दुई शृङ्खला एकअर्काबाट स्वतन्त्र रूपमा घटबढ हुन्छन्। पुनरावेदन गर्ने निर्णय कुनै वर्ष {{min}} र कुनै वर्ष {{max}} सम्म पुग्छन्, भने पुनरावेदन नगर्ने निर्णय {{minNo}} देखि {{maxNo}} बीच, अलि कम घटबढ हुन्छन्। पाठकले सजिलै निकाल्न सकिने निष्कर्षबाट जोगिनुपर्छ: कुनै वर्ष पुनरावेदनयोग्य कति फैसला थिए भन्ने प्रतिवेदनले बताउँदैनन्, त्यसैले पुनरावेदनको संख्या कम हुनुको अर्थ आयोगले कम मुद्दा हार्‍यो, बढी पुनरावेदन नगर्ने निर्णय गर्‍यो, वा केवल कम बैठक बस्यो भन्ने हुन सक्छ।",
  "research.corruption.appealDecisions.unknownTitle": "यसलाई बुझ्न के चाहिन्छ",
  "research.corruption.appealDecisions.unknownBody": "हरेक वर्ष पुनरावेदनयोग्य फैसलाको संख्या, जसले यी गणनालाई दरमा बदल्छ, र पुनरावेदन नगर्ने हरेक निर्णयसँग अभिलेख गरिएको कारण। कुनै पनि वार्षिक प्रतिवेदनमा यी दुवै छैनन्। यिनबिना प्रमाणले समर्थन गर्ने सबैभन्दा स्पष्ट कथन यही हो: पुनरावेदन नगर्नु विरलै हुने होइन, सामान्य नतिजा हो।",
  "research.corruption.gap.dLabel": "जवाफदेहिता ग्याप · पुनरावेदन",
  "research.corruption.gap.dTitle2": "दर्ता भएका झन्डै आधा पुनरावेदनको अन्तिम नतिजा अझै आएको छैन।",
  "research.corruption.gap.dQuestion": "नतिजा अभिलिखित नभएका पुनरावेदनको के भयो?",
  "research.corruption.gap.dEstablishes2": "दर्ता भएका {{total}} पुनरावेदनमध्ये {{no}}, अर्थात् {{pct}}, को यहाँ प्रयोग गरिएका अभिलेखमा कुनै अन्तिम नतिजा छैन। धेरैजसो अझै विचाराधीन छन्; तीमध्ये केहीको नतिजा सर्वोच्च अदालतका अभिलेखमा हुन सक्छ।",
  "research.corruption.gap.dBody": "यो ग्यापको केही भाग इजलासबाट नभई अभिलेख राख्ने तरिकाबाट आएको हो। विशेष अदालत र पुनरावेदनका मुद्दा एउटै तालिकामा कुनै सम्बन्धबिना राखिन्छन्, त्यसैले जोडी आयोगको दर्ता किताब, सुरु मुद्दाको नाम उल्लेख गर्ने फैसला, र दुवै नभए प्रतिवादीको नाम मिलाएर फेरि बनाइयो। टुंगो नलागेका सबैलाई अज्ञात गनिएको छ, कहिल्यै पुनरावेदन नगरिएको मुद्दा वा हारका रूपमा होइन।",
  "research.corruption.gap.traceTitle": "दोषी ठहरिएकाले गरेको पुनरावेदन सर्वसाधारणले ट्र्याक गर्न सक्दैनन्",
  "research.corruption.gap.traceQuestion": "सर्वोच्चले यो भ्रष्टाचार मुद्दाको फैसला सदर गर्‍यो कि उल्टाइदियो?",
  "research.corruption.gap.traceShows": "दोषी ठहरिएका व्यक्तिले सर्वोच्च अदालतमा पुनरावेदन गर्न पाउँछन्, र धेरैले गर्छन् पनि। तर सर्वोच्चको वेबसाइटमा पुनरावेदनको मुद्दा विवरण पानामा त्यो कुन मुद्दाको हो भनेर लेखिँदैन। मूल मुद्दासँग मिलाउन सकेका {{checked}} पुनरावेदन हामीले जाँच्यौँ। एउटामा पनि मूल मुद्दाको नम्बर छैन।",
  "research.corruption.gap.traceBody": "हरेक व्यक्तिले छुट्टै पुनरावेदन गर्छन्, त्यसैले एउटै मुद्दाबाट दर्जनौँ पुनरावेदन बन्न सक्छन्। वन फँडानीको एउटा मुद्दा (069-CR-0025) का ८७ पुनरावेदन छन्। अख्तियारले आफ्ना पुनरावेदनको सूची निकाल्छ, तर दोषी ठहरिएकाले गरेका पुनरावेदनको सूची कसैले निकाल्दैन। उदाहरण: पुनरावेदन 079-CR-0158 ले सन् २०२६ मार्चमा मुद्दा 077-CR-0078 को कसुर ठहर उल्टाइदियो, तर त्यो पुनरावेदनको पानामा 077-CR-0078 कतै लेखिएको छैन। हामीले पूरा फैसला पढेपछि मात्र यो थाहा पायौँ।",
  "research.corruption.gap.traceNeeded": "हरेक पुनरावेदनको पानामा मूल मुद्दाको नम्बर देखिनुपर्छ।",
  "research.corruption.gap.dNeeded": "अदालतको प्रणालीमा विशेष अदालतको मुद्दा र त्यसको पुनरावेदनबीचको सम्बन्ध। त्यसबिना हरेक जोडी हातैले फेरि बनाउनुपर्छ, र समेटिएको दायरा पूर्ण छ भनी कहिल्यै प्रमाणित गर्न सकिँदैन।",
  "research.corruption.gap.eLabel": "जवाफदेहिता ग्याप · असुली",
  "research.corruption.gap.eTitle": "रकममा पुगेपछि अभिलेख सिधै रोकिन्छ।",
  "research.corruption.gap.eQuestion": "अदालतले फिर्ता गर्न आदेश दिएको रकममध्ये कति वास्तवमा असुल हुन्छ?",
  "research.corruption.gap.eEstablishes2": "आयोगले आफूले दाबी गरेको रकम प्रकाशित गर्छ: आ.व. २०८१/८२ मा रू. {{bn}} अर्ब। सर्वोच्च अदालतको वार्षिक प्रतिवेदनले हरेक वर्ष सबै प्रकारका मुद्दाको जिल्ला अदालतको जरिवाना लगत प्रकाशित गर्छ: {{fy}} मा रू. {{ledger}} अर्बको लगतमध्ये रू. {{disposed}} अर्ब फर्छ्यौट भएको अभिलिखित छ ({{pct}})। तर भ्रष्टाचारका मुद्दाको मात्र अंक प्रकाशित गर्दैन। भ्रष्टाचारका फैसलाबाट कति असुल हुन्छ भन्ने कुनै निकायले प्रकाशित गर्दैन, र यहाँ प्रयोग गरिएको अदालतको अभिलेखमा कुनै रकम छैन।",
  "research.corruption.gap.eBody2": "अरू हरेक चरणमा भ्रष्टाचारका मुद्दाबारे विशेष रूपमा केही प्रकाशित गर्ने कुनै न कुनै निकाय छ। यस चरणमा भने सबै प्रकारका मुद्दाको लगत मात्र छ, जसले भ्रष्टाचारलाई अरू मुद्दाबाट छुट्याउँदैन, र जसको “फर्छ्यौट” महलमा तिरेको रकमका साथै रकमको सट्टा कैद भुक्तान र लगत कट्टा पनि गनिन्छन्। बिगोसम्बन्धी ठहर कानुनी निर्धारण हो; भ्रष्टाचारको मुद्दामा त्यसपछि एक रुपैयाँ पनि असुल भयो कि भएन भन्ने कुनै प्रकाशित स्रोतले बताउँदैन। खाली ठाउँलाई शून्य नभई अनुपलब्ध भनेर पढ्नुहोस्।",
  "research.corruption.gap.eCite": "अख्तियारका वार्षिक प्रतिवेदन",
  "research.corruption.gap.eCiteSc": "सर्वोच्च अदालतको वार्षिक प्रतिवेदन, {{fy}}, अनुसूची ६५(क)",
  "research.corruption.gap.eNeeded": "मुद्दा नम्बरसँग जोडिएको प्रकाशित असुली लगत। त्यस्तो लगत नबनेसम्म जवाफदेहिताको अन्तिम चरण नाप्नै सकिँदैन।",
  "research.corruption.method.disposalsTitle": "अनुसन्धानपछि तामेलीको शृङ्खला",
  "research.corruption.method.disposalsBody": "अनुसन्धान खण्डको तामेली शृङ्खला हरेक वार्षिक प्रतिवेदनको निर्णय तालिकाबाट डेटा प्याकको एउटा स्क्रिप्टले निकालेको हो, हातले फेरि टाइप गरिएको होइन, त्यसैले यसलाई फेरि निकाल्न र लेखापरीक्षण गर्न सकिन्छ। हरेक आर्थिक वर्षको एक पङ्क्ति छ, र हरेकमा तालिका नम्बर र त्यो आएको प्रतिवेदन उल्लेख छ, त्यसैले कुनै पनि हिस्सा एउटै तालिकामा छेउछाउ छापिएका दुई अंकसँग जाँच्न सकिन्छ। चार्टमै हरेक आर्थिक वर्ष आफ्नै प्रतिवेदनसँग जोडिएको छ।",
  "research.corruption.method.disposalsLimits": "यो शृङ्खला आ.व. २०७३/७४ देखि आ.व. २०८१/८२ सम्मको हो। हरेक पङ्क्ति सो तालिकाकै छापिएको जम्मा वा प्रतिवेदनले पाठमा उल्लेख गरेको मुद्दा दायर संख्यासँग जाँचिएको छ, र यी दुईमध्ये कुनैसँग नमिल्ने शृङ्खला स्क्रिप्टले लेख्दैन। आ.व. २०६९/७० देखि २०७१/७२ सम्म हटाइएका छन्, किनभने ती प्रतिवेदनले उही निर्णयलाई फरक पङ्क्ति शीर्षकसहित विषयगत क्रस-ट्याबका रूपमा प्रस्तुत गर्छन्, जुन उही मापन होइन; आ.व. २०७२/७३ आफ्नै प्रतिवेदनमा छैन, र त्यसलाई समेटेको भनिएको अर्को वर्षको प्रतिवेदनको अनुसूचीले बरु आ.व. २०७३/७४ कै जम्मा दोहोर्‍याउँछ। 'मुद्दा दायर' महलले मुद्दा चलाउने निर्णय गन्छ, जुन अदालतको दर्ता किताबमा देखिने मुद्दाभन्दा फरक एकाइ हो; यी दुईको अन्तर कहिल्यै निकालिएको छैन।",
  "research.corruption.method.colFy": "आर्थिक वर्ष",
  "research.corruption.method.colTameli": "तामेली",
  "research.corruption.method.colTotal": "सबै निर्णय",
  "research.corruption.method.colShare": "हिस्सा",
  "research.corruption.method.colFigure": "तालिका",

  // The privacy note (/privacy), round 15. NEPALI.md "Round 15".
  "research.corruption.privacy.eyebrow": "गोपनीयता",
  "research.corruption.footer.terms": "प्रयोगका सर्त",
  "research.corruption.privacy.title": "यो साइटले के सङ्कलन गर्छ",
  "research.corruption.privacy.lede":
    "यसमा विज्ञापन, लगइन वा फारम छैनन्। पाना हेराइ र क्लिक गन्न हामी Google Analytics प्रयोग गर्छौं, त्यसैले तपाईंको IP ठेगाना र ब्राउजरको विवरण Google ले पाउँछ। यसबाहेक हामी कुनै कुरा बेच्दैनौं वा अरूलाई दिँदैनौं। फन्टसहित साइटका आफ्नै फाइल जवाफदेहीकै सर्भरबाट आउँछन्।",
  "research.corruption.privacy.storedTitle": "तपाईंको ब्राउजरमा के राखिन्छ",
  "research.corruption.privacy.stored":
    "तपाईंकै ब्राउजरको भण्डारणमा तीनवटा साना सेटिङ राखिन्छन्, जुन हामीलाई कहिल्यै पठाइँदैन: तपाईंले रोजेको भाषा (English वा नेपाली), गृहपृष्ठमा रोजेको दृश्य (फनेल वा पाइपलाइन), र तपाईंले कुनै कार्ड थिचिसक्नुभएको छ कि छैन (संकेत फेरि नदेखाउन)। दोहोरिएका भ्रमण छुट्याउन Google Analytics ले पनि आफ्नै कुकी (_ga) राख्छ। यो साइटको ब्राउजर डाटा मेटाउँदा यी हट्छन्।",
  "research.corruption.privacy.hostTitle": "होस्टिङ",
  "research.corruption.privacy.host":
    "यो साइट Cloudflare मार्फत सञ्चालन हुन्छ। अरू वेब होस्टजस्तै, पाना पुर्‍याउन र साइटलाई आक्रमणबाट जोगाउन Cloudflare ले तपाईंको IP ठेगाना र ब्राउजरको विवरण प्रयोग गर्छ। कुनै पाना लोड हुन नसकेमा तपाईंको ब्राउजरले Cloudflare लाई छोटो त्रुटि विवरण पठाउन सक्छ। सर्भरमा हाम्रो कुनै कोड चल्दैन, र Google Analytics बाहेक हामी आफ्नो तर्फबाट कुनै लग राख्दैनौं।",
  "research.corruption.privacy.peopleTitle": "अभिलेखमा रहेका व्यक्ति",
  "research.corruption.privacy.people":
    "यो साइटले मुद्दा गन्छ, व्यक्ति होइन। यसले कुनै प्रतिवादी, उजुरीकर्ता, साक्षी वा न्यायाधीशको नाम लिँदैन।",
  "research.corruption.privacy.links":
    "स्रोतका लिंकले अरू साइटका सार्वजनिक कागजातमा लैजान्छन्: अख्तियार, सर्वोच्च अदालत, नेपाल कानून पत्रिका र jawafdehi.org। ती खोल्दा ती साइटको आफ्नै गोपनीयता नीति लागू हुन्छ।",
  "research.corruption.privacy.contactTitle": "पूरा नीति र सम्पर्क",
  "research.corruption.privacy.contact":
    "यो साइट जवाफदेही इनिशिएटिभको गोपनीयता नीतिअन्तर्गत पर्छ। प्रश्न वा अनुरोध भए हामीलाई लेख्नुहोस्।",
};
