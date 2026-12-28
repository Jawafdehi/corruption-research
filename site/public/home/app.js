/* Option 7: the funnel (main view) and the leaking pipe (second view). Same findings, same
   gap cards, same evidence drawer.

   The funnel is driven by native scrolling only. Everything on screen is a pure function of
   the scroll position: draw(P) reads window.scrollY, works out P (how far down the funnel
   the reader is), and sets the whole stage from P alone. No state is carried from one frame
   to the next, so fling scrolls, momentum, overscroll bounce and jumping straight to the end
   all land in the right place. Every count, rate and label comes from window.JW. */
(function () {
  const U = JWUI, { JW, t, tx, N, dev, dev2, esc, byKey, LOGO } = U;
  const F = JW.funnel, S = F.stages, V = F.values, LAST = S.length - 1;
  const qs = new URLSearchParams(location.search);
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const AT = qs.get("at");
  const num = (s) => Number(String(s).replace(/,/g, ""));
  const inN = (s) => (U.lang === "ne" ? String(s).replace(/(\d+) in (\d+)/, (m, a, b) => `${dev(b)} मा ${dev(a)}`) : s);
  // Fill {key} from the funnel's computed values, with Nepali digits in Nepali.
  const fill = (s) => s.replace(/\{(\w+)\}/g, (m, k) => {
    if (k === "nLeaks") return N(JW.findings.length);
    if (k === "toInv") return N(byKey("shelved").viz.parts.find((p) => p.tone === "on").v);
    const v = V[k]; if (v == null) throw new Error("no value " + k);
    if (/ in /.test(v)) return inN(v);
    if (/%$/.test(v)) return dev2(v);
    if (/^[\d,]+$/.test(v)) return N(num(v));
    return dev2(v);
  });
  const T = (o) => fill(t(o));
  // Analytics: how far readers get. Each event once per page view (a language switch redraws
  // the page but is not a new view).
  const once = new Set();
  const track1 = (id, name, props) => { if (once.has(id)) return; once.add(id); U.track(name, props); };
  // Reaching step i counts every step up to it (a fast scroll can pass a step between two
  // frames), so "how far readers get" never has a gap. keyOf(j) names step j's stage, as a
  // funnel stage key or a pipe stop key; either way the event carries the funnel's stage key
  // and step 1-7 (U.aStage), so the two views report the same steps.
  const stepSeen = (view, i, n, keyOf) => {
    const v = view === "pipe" ? "pipeline" : "funnel";
    for (let j = 0; j <= i; j++) {
      const s = U.aStage(keyOf(j));
      track1(`step:${view}:${s}`, "funnel_step", { step: s + 1, stage: S[s].key, view: v, lang: U.lang });
    }
    if (i === n - 1) track1(`done:${view}`, "funnel_complete", { view: v, lang: U.lang });
  };

  const C = {
    q: { en: "Of the corruption cases the CIAA takes to court, how many end in a conviction that stands to the end?", ne: "अख्तियारले अदालतमा लगेका भ्रष्टाचार मुद्दामध्ये कतिमा अन्तिमसम्म कसुर ठहर कायम रहन्छ?" },
    sub: { en: "Below, we follow a corruption case through seven stages and show where it leaks.", ne: "तल हामी भ्रष्टाचार मुद्दाका सात चरण र ती कहाँ चुहिन्छन् भन्ने देखाउँछौँ।" },
    // The main message in one sentence, from the funnel's data; then the period of the court data.
    gist: { en: "In {fy} the CIAA filed {filed} corruption cases in court. We estimate that only about {supreme} ({endPct}) will end in a conviction that stands to the end.",
      ne: "आ.व. {fy} मा अख्तियारले {filed} भ्रष्टाचार मुद्दा अदालतमा दायर गर्‍यो। तीमध्ये करिब {supreme} ({endPct}) मा मात्र अन्तिमसम्म कसुर ठहर कायम रहने हाम्रो अनुमान छ।" },
    period: { en: "A case takes years to finish, so this is an estimate based on {courtYears} years of past court results.",
      ne: "मुद्दा टुंगिन वर्षौँ लाग्छ। त्यसैले यो विगत {courtYears} वर्षका अदालती नतिजामा आधारित अनुमान हो।" },
    est: { en: "Our estimate", ne: "हाम्रो अनुमान" },
    figSrc: { en: "How this figure was counted", ne: "यो अंक कसरी निकालियो" },
    leaks: { en: "Where it leaks at this stage", ne: "यस चरणमा कहाँ चुहिन्छ" },
    hint: { en: "Tap any card for the evidence", ne: "प्रमाण हेर्न कुनै पनि कार्डमा थिच्नुहोस्।" },
    ciaa: { en: "CIAA", ne: "अख्तियार" },
    courts: { en: "Courts", ne: "अदालत" },
    endEyebrow: { en: "Where it ends", ne: "अन्त्यमा" },
    estLine: { en: "This assumes every conviction is appealed. If the convictions nobody appealed also stand, it is about {endHi} cases ({endHiPct}).",
      ne: "यसमा सबै कसुर ठहरमा पुनरावेदन हुन्छ भनी मानिएको छ। पुनरावेदन नभएका कसुर ठहर पनि कायम रहन्छन् भनी मान्दा यो करिब {endHi} मुद्दा ({endHiPct}) हुन्छ।" },
    squares: { en: "The squares show the {complaints} complaints of {fy} in proportion. Tap or point at a square to see what happened to it. “No court case” is our subtraction: {investigated} sent − {filed} cases filed.", ne: "वर्गहरूले {fy} का {complaints} उजुरीलाई अनुपातमा देखाउँछन्। के भयो भनेर हेर्न कुनै वर्गमा थिच्नुहोस्। “मुद्दा दायर नभएका” हाम्रो हिसाब हो: पठाइएका {investigated} − दायर मुद्दा {filed}।" },
    stands: { en: "End in a conviction that stands", ne: "सर्वोच्च अदालतसम्म कसुर ठहर कायम" },
    // Where the year's complaints drop out (F.split, from the funnel's chain): real counts.
    split: {
      waiting: { en: "Still waiting at the end of the year", ne: "वर्षको अन्त्यमा फर्छ्यौट हुन बाँकी" },
      shelved: { en: "Shelved (तामेली) at screening and basic investigation", ne: "स्क्रिनिङ र प्रारम्भिक छानबिनमै तामेली" },
      referred: { en: "Sent to another body for action", ne: "कारबाहीका लागि अन्य निकायमा पठाइएका" },
      merged: { en: "Merged with other complaints", ne: "अन्य उजुरीमा एकीकरण गरिएका" },
      noCase: { en: "Sent for detailed investigation, no court case", ne: "विस्तृत अनुसन्धानमा पठाइएका, मुद्दा दायर नभएका" },
      trial: { en: "Lost at the Special Court trial: every defendant acquitted", ne: "विशेष अदालतमा सबै प्रतिवादीले सफाइ पाएका" },
      overturned: { en: "Conviction overturned on appeal", ne: "पुनरावेदनमा कसुर ठहर उल्टिएका" },
      stands: { en: "Conviction that stands", ne: "अन्तिम फैसलामा कसुर ठहर कायम" },
    },
    tipOf: { en: "{n} of {complaints} complaints", ne: "{complaints} उजुरीमध्ये {n}" },
    replay: { en: "Play again", ne: "फेरि हेर्नुहोस्" },
    estMark: { en: "≈ marks our estimates.", ne: "≈ चिन्हले हाम्रो अनुमान जनाउँछ।" },
    endLine: { en: "About {supreme} of the {filed} cases the CIAA filed in {fy} will end in a conviction that still stands after the Supreme Court, by our estimate.",
      ne: "अख्तियारले {fy} मा दायर गरेका {filed} मुद्दामध्ये करिब {supreme} मा मात्र सर्वोच्च अदालतपछि पनि कसुर ठहर कायम रहने हाम्रो अनुमान छ।" },
    money: { en: "And the money lost to corruption: how much comes back? We found no full account of how much is recovered from corruption judgments.", ne: "भ्रष्टाचारबाट हिनामिना भएको रकम कति फिर्ता भयो? भ्रष्टाचारका फैसलाबाट जम्मा कति रकम असुल भयो भन्ने पूरा हिसाब भेटिँदैन।" },
    how: { en: "How we counted", ne: "हामीले कसरी गन्यौँ" },
    all: { en: "All {nLeaks} leaks, with evidence", ne: "सबै {nLeaks} चुहावट, प्रमाणसहित" },
    allNote: { en: "Gravity is our judgement: how large each gap is and how sure we are. It starts from the report's ranking.",
      ne: "गम्भीरता हाम्रो आफ्नै मूल्यांकन हो। प्रतिवेदनको क्रमबाट सुरु गरी, कमी कति ठूलो छ र हामी कत्तिको निश्चित छौँ भन्ने हेरेर यो तय गरिएको हो।" },
    ranked: { en: "The ranked list", ne: "क्रमबद्ध सूची" },
    tier: [{ en: "Highest", ne: "सबैभन्दा गम्भीर" }, { en: "High", ne: "गम्भीर" }, { en: "Medium", ne: "मध्यम" }],
    method: [
      { en: "No public record follows a complaint all the way from the CIAA to the Supreme Court. That is itself one of the gaps. So we take the CIAA's figures for one year and apply the rates measured in court to the cases it filed.",
        ne: "कुनै उजुरीलाई अख्तियारदेखि सर्वोच्च अदालतसम्म पछ्याउने सार्वजनिक अभिलेख छैन। यो आफैँमा एउटा कमी हो। त्यसैले हामीले अख्तियारको एक वर्षको तथ्यांक लिएर त्यस वर्ष दायर भएका मुद्दामा अदालतका विगतका दर लागू गरेका छौँ।" },
      { en: "{complaints} total complaints ({newComplaints} new, {carriedIn} carried over), {screened} complaints decided at screening, {investigated} complaints sent on for full investigation and {filed} cases filed in court are the figures that the Commission for the Investigation of Abuse of Authority (the CIAA) itself gives for {fy}, in its 36th annual report. They count different events in the same year; they do not follow one group of complaints.",
        ne: "जम्मा {complaints} उजुरी ({newComplaints} नयाँ, {carriedIn} अघिल्लो वर्षबाट सरेका), स्क्रिनिङमा निर्णय भएका {screened} उजुरी, विस्तृत अनुसन्धानका लागि पठाइएका {investigated} उजुरी र अदालतमा दायर {filed} मुद्दा अख्तियार दुरुपयोग अनुसन्धान आयोग (अख्तियार) कै ३६औँ वार्षिक प्रतिवेदनमा दिइएका {fy} का तथ्यांक हुन्। यी एउटै वर्षका अलग-अलग गणना हुन्; एउटै समूहका उजुरीलाई सुरुदेखि अन्त्यसम्म पछ्याएको होइन।" },
      { en: "Special Court: {lrConv} of {lrDec} decided CIAA cases ({convRate}) ended with at least one person convicted. Supreme Court: when a convicted person appealed, the conviction was not fully overturned in {apStand} of the {apDec} cases whose appeal has been decided ({standRate}). Both rates come from court records of cases filed since {courtFrom} ({courtYears} years); the Supreme Court rate counts only the convictions whose appeal has been decided.",
        ne: "विशेष अदालत: फैसला भएका अख्तियारका {lrDec} मुद्दामध्ये {lrConv} ({convRate}) मा कम्तीमा एक प्रतिवादीलाई कसुर ठहर भयो। सर्वोच्च अदालत: कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा पुनरावेदनको फैसला भएका {apDec} मुद्दामध्ये {apStand} ({standRate}) मा कसुर ठहर पूरै उल्टिएन। दुवै दर {courtFrom} देखि दायर भएका मुद्दाका ({courtYears} वर्षका) अदालती अभिलेखबाट लिइएका हुन्; सर्वोच्च अदालतको दरमा पुनरावेदनको फैसला भएका कसुर ठहर मात्र गनिएका छन्।" },
      { en: "So the funnel does not follow one group of complaints to the end. We give a percentage only for cases filed in court, because many complaints are sent to another body, merged or still waiting, and those are not failures. The court stages count cases, not people. If every conviction that nobody appealed also stands (about {appealedShare} convictions have an appeal on record), the end figure is about {endHi} cases ({endHiPct}) instead of {supreme} ({endPct}).",
        ne: "त्यसैले फनेलले उजुरीको एउटै समूहलाई अन्त्यसम्म पछ्याउँदैन। प्रतिशत हामीले अदालतमा दायर मुद्दाको मात्र दिएका छौँ, किनभने धेरै उजुरी अन्य निकायमा पठाइएका, एकीकरण गरिएका वा फर्छ्यौट हुन बाँकी छन्; ती असफल भएका होइनन्। अदालतका चरणले मुद्दा गन्छन्, व्यक्ति होइन। पुनरावेदन नभएका सबै कसुर ठहर कायम रहन्छन् भनी मान्ने हो भने (करिब {appealedShare} कसुर ठहरमा पुनरावेदन अभिलेखमा छ), अन्तिम अंक {supreme} ({endPct}) को सट्टा करिब {endHi} मुद्दा ({endHiPct}) हुन्छ।" },
    ],
    latest: { en: "CIAA figures are for {fy}, from its 36th annual report. A figure from an earlier report says so.",
      ne: "अख्तियारका तथ्यांक {fy} का हुन्, ३६औँ वार्षिक प्रतिवेदनबाट। अघिल्ला प्रतिवेदनका अंक भए सोही ठाउँमा उल्लेख छ।" },
    src: { en: "Sources: CIAA 36th annual report ({fy}) and 35th annual report ({fyOld}); Special Court and Supreme Court case records.", ne: "स्रोत: अख्तियारको ३६औँ वार्षिक प्रतिवेदन ({fy}) र ३५औँ वार्षिक प्रतिवेदन ({fyOld}); विशेष अदालत र सर्वोच्च अदालतका मुद्दाका अभिलेख।" },
  };

  // Each funnel stage, in the reader's words. Numbers are {placeholders} from the data.
  const STAGE = {
    complaints: {
      name: { en: "Complaints", ne: "उजुरी" },
      label: { en: "total complaints at the CIAA in {fy}", ne: "{fy} मा अख्तियारमा रहेका जम्मा उजुरी" },
      note: { en: "{newComplaints} new and {carriedIn} carried over from the year before.", ne: "{newComplaints} नयाँ र {carriedIn} अघिल्लो वर्षबाट सरेका।" },
      how: { en: "All complaints on the CIAA's books in fiscal year {fy}: {newComplaints} registered that year and {carriedIn} carried over from the year before.",
        ne: "आर्थिक वर्ष {fy} मा अख्तियारमा रहेका सबै उजुरी: सो वर्ष दर्ता भएका {newComplaints} र अघिल्लो वर्षबाट सरेका {carriedIn}।" },
      src: { en: "CIAA 36th annual report ({fy}), page 35 (table 2.17)", ne: "अख्तियारको ३६औँ वार्षिक प्रतिवेदन ({fy}), पृष्ठ ३५ (तालिका २.१७)" },
      href: "https://research.jawafdehi.org/report#complaints",
    },
    screening: {
      name: { en: "Screening", ne: "स्क्रिनिङ" },
      label: { en: "complaints the CIAA decided at screening and preliminary inquiry in {fy}", ne: "{fy} मा अख्तियारले स्क्रिनिङ र प्रारम्भिक छानबिनबाट निर्णय गरेका उजुरी" },
      note: { en: "Another {waiting} were still waiting at the end of the year.", ne: "वर्षको अन्त्यमा थप {waiting} उजुरी निर्णय हुन बाँकी थिए।" },
      how: { en: "Complaints the CIAA decided in {fy} at screening and preliminary inquiry, before any full investigation. Some were carried over from the year before: of the {onBooks} on its books, it decided {screened}, and {waiting} were still waiting at the end of the year.",
        ne: "विस्तृत अनुसन्धानअघि, स्क्रिनिङ र प्रारम्भिक छानबिनबाट {fy} मा अख्तियारले निर्णय गरेका उजुरी। यीमध्ये केही अघिल्लो वर्षबाट सरेका हुन्: जम्मा {onBooks} उजुरीमध्ये {screened} मा निर्णय भयो र वर्षको अन्त्यमा {waiting} बाँकी थिए।" },
      src: { en: "CIAA 36th annual report ({fy}), page 34 (table 2.16) and page 428 (annex 3(क))", ne: "अख्तियारको ३६औँ वार्षिक प्रतिवेदन ({fy}), पृष्ठ ३४ (तालिका २.१६) र पृष्ठ ४२८ (अनुसूची ३(क))" },
      href: "https://research.jawafdehi.org/report#investigation",
    },
    investigated: {
      name: { en: "Sent for full investigation", ne: "विस्तृत अनुसन्धानमा पठाइएका" },
      label: { en: "complaints the CIAA sent on for full investigation that year", ne: "सो वर्ष अख्तियारले विस्तृत अनुसन्धानका लागि पठाएका उजुरी" },
      note: { en: "Most complaints are closed at screening (\"तामेली\" — put aside, not closed for good) or sent elsewhere.", ne: "धेरैजसो उजुरी स्क्रिनिङ र प्रारम्भिक छानबिनमै तामेलीमा राखिन्छन् (थाँती राखिने हो, सदाका लागि बन्द हुने होइन) वा अन्यत्र पठाइन्छन्।" },
      how: { en: "Complaints the CIAA sent on for a full investigation during {fy}, from its 36th annual report. The CIAA finished 787 full investigations that year. That is a different group, because some of them began in an earlier year.",
        ne: "{fy} मा अख्तियारले विस्तृत अनुसन्धानका लागि पठाएका उजुरी, ३६औँ वार्षिक प्रतिवेदनबाट। सो वर्ष अख्तियारले ७८७ विस्तृत अनुसन्धान सम्पन्न गर्‍यो। ती फरक समूह हुन्, किनभने तीमध्ये केही अघिल्ला वर्षमा सुरु भएका थिए।" },
      src: { en: "CIAA 36th annual report ({fy}), page 34 (table 2.16) and page 428 (annex 3(क))", ne: "अख्तियारको ३६औँ वार्षिक प्रतिवेदन ({fy}), पृष्ठ ३४ (तालिका २.१६) र पृष्ठ ४२८ (अनुसूची ३(क))" },
      href: "https://research.jawafdehi.org/report#investigation",
    },
    charged: {
      name: { en: "Decision to charge", ne: "मुद्दा दायर गर्ने निर्णय" },
      label: { en: "cases the CIAA filed at the Special Court", ne: "अख्तियारले विशेष अदालतमा दायर गरेका मुद्दा" },
      note: { en: "The CIAA's own figures end here. The next two stages are our estimates.", ne: "अख्तियारको आफ्नै तथ्यांक यहीँ सकिन्छ। त्यसपछिका दुई चरण हाम्रो अनुमान हुन्।" },
      how: { en: "Cases the CIAA filed at the Special Court in {fy} after a full investigation, from its 36th annual report. The CIAA finished 787 full investigations that year: 585 were shelved, 175 went to court, and 27 were put on hold or ended with advice only.",
        ne: "विस्तृत अनुसन्धानपछि {fy} मा अख्तियारले विशेष अदालतमा दायर गरेका मुद्दा, ३६औँ वार्षिक प्रतिवेदनबाट। सो वर्ष अख्तियारले ७८७ विस्तृत अनुसन्धान सम्पन्न गर्‍यो: ५८५ तामेलीमा राखिए, १७५ मा मुद्दा दायर भयो, र २७ मुलतबीमा राखिए वा सुझावमा मात्र टुंगिए।" },
      src: { en: "CIAA 36th annual report ({fy}), pages 36–37 (table 2.18)", ne: "अख्तियारको ३६औँ वार्षिक प्रतिवेदन ({fy}), पृष्ठ ३६–३७ (तालिका २.१८)" },
      href: "https://research.jawafdehi.org/report#investigation",
    },
    special: {
      name: { en: "Special Court", ne: "विशेष अदालत" },
      label: { en: "of the {filed} cases taken to court this year are estimated to end with at least one person convicted", ne: "यस वर्ष दायर {filed} मुद्दामध्ये कम्तीमा एक प्रतिवादीलाई कसुर ठहर हुने अनुमानित मुद्दा" },
      note: { en: "{convRate} of decided CIAA cases ({lrConv} of {lrDec}) end with at least one conviction.", ne: "फैसला भएका अख्तियारका मुद्दामध्ये {convRate} ({lrDec} मध्ये {lrConv}) मा कम्तीमा एक प्रतिवादीलाई कसुर ठहर हुन्छ।" },
      how: { en: "Our estimate. In the Special Court's record, {lrConv} of {lrDec} decided CIAA cases ({convRate}) ended with at least one person convicted. Applied to the {filed} cases filed in {fy}, that gives about {special}. It counts cases, not people.",
        ne: "हाम्रो अनुमान। विशेष अदालतको अभिलेखमा फैसला भएका अख्तियारका {lrDec} मुद्दामध्ये {lrConv} ({convRate}) मा कम्तीमा एक प्रतिवादीलाई कसुर ठहर भयो। {fy} मा दायर {filed} मुद्दामा यो दर लागू गर्दा करिब {special} हुन्छ। यसले मुद्दा गन्छ, व्यक्ति होइन।" },
      src: { en: "Special Court case records (downloaded 8 October 2026)", ne: "विशेष अदालतका मुद्दाका अभिलेख (२०८३ असोज २२ मा लिइएको)" },
      href: "https://research.jawafdehi.org/report#trial",
    },
    supreme: {
      name: { en: "Supreme Court", ne: "सर्वोच्च अदालत" },
      label: { en: "of the ≈{special} cases with a conviction are estimated to keep it after a Supreme Court appeal", ne: "कसुर ठहर भएका ≈{special} मुद्दामध्ये सर्वोच्च अदालतमा पुनरावेदनपछि पनि कसुर ठहर कायम रहने अनुमानित मुद्दा" },
      note: { en: "When a convicted person appeals, the conviction is not fully overturned in {standRate} of cases whose appeal has been decided ({apStand} of {apDec}).", ne: "कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा पुनरावेदनको फैसला भएका मुद्दामध्ये {standRate} ({apDec} मध्ये {apStand}) मा कसुर ठहर पूरै उल्टिँदैन।" },
      how: { en: "Our estimate. When a convicted person appealed, the Supreme Court did not fully overturn the conviction in {apStand} of the {apDec} cases whose appeal has been decided ({standRate}); in {apPartial} of these it overturned part of it. Applied to the estimated ≈{special} convictions, that gives about {supreme}. This treats every conviction as appealed; about {appealedShare} convictions have an appeal on record. If every conviction that nobody appealed also stands, the end figure is about {endHi} cases ({endHiPct} of those filed) instead of {supreme} ({endPct}).",
        ne: "हाम्रो अनुमान। कसुर ठहर भएका प्रतिवादीले पुनरावेदन गर्दा पुनरावेदनको फैसला भएका {apDec} मुद्दामध्ये {apStand} ({standRate}) मा सर्वोच्च अदालतले कसुर ठहर पूरै उल्टाएन; तीमध्ये {apPartial} मा कसुर ठहरको केही अंश उल्टियो। अनुमानित करिब {special} कसुर ठहरमा यो दर लागू गर्दा करिब {supreme} हुन्छ। यसमा सबै कसुर ठहरमा पुनरावेदन भएको मानिएको छ; करिब {appealedShare} कसुर ठहरमा पुनरावेदन अभिलेखमा छ। पुनरावेदन नभएका सबै कसुर ठहर कायम रहन्छन् भनी मान्ने हो भने अन्तिम अंक {supreme} ({endPct}) को सट्टा करिब {endHi} मुद्दा (दायर मुद्दाको {endHiPct}) हुन्छ।" },
      src: { en: "Supreme Court case records, each appeal linked to its trial (as of 3 November 2026)", ne: "सर्वोच्च अदालतका मुद्दाका अभिलेख, हरेक पुनरावेदन सम्बन्धित मुद्दासँग जोडिएको (२०८३ कार्तिक १७ सम्म)" },
      href: "https://research.jawafdehi.org/appeals#appeal-asymmetry",
    },
    recovery: {
      name: { en: "Money recovered", ne: "रकम असुली" },
      label: { en: "We found no full account of how much money is recovered from corruption judgments.", ne: "भ्रष्टाचारका फैसलाबाट जम्मा कति रकम असुल भयो भन्ने पूरा हिसाब भेटिँदैन।" },
      note: { en: "", ne: "" },
    },
  };
  // The report's ranking of the leaks (report/02-ranked-leaks.md: size × how sure we are).
  // Each finding takes the rank of the ranked leak it supports; findings the ranking does not
  // cover come last. The same order runs inside each stage and in "All the leaks".
  const RANK = { afterInvestigation: 1, oneWay: 2, whyLost: 2, notAppealed: 10, duration: 4, hearings: 4, neverListed: 4, shelved: 5, recovery: 6, lossRate: 8, whyAcquitted: 8, whoConvicted: 9, namesMissing: 11 };
  // The kind of each gap: its colour, and the order inside each institution's column.
  const KIND = {
    lost: { c: "var(--leak)", t: { en: "case dropped or lost", ne: "तामेली भएको वा हारिएको मुद्दा" }, keys: ["shelved", "fewerInvestigated", "afterInvestigation", "lossRate", "whyAcquitted", "oneWay", "whyLost", "notAppealed"] },
    info: { c: "#0b7285", t: { en: "information not public", ne: "जानकारी सार्वजनिक नभएको" }, keys: ["backlog", "referred", "whoConvicted", "defAppeals", "recovery"] },
    tech: { c: "#3f7d3a", t: { en: "technical: website or records", ne: "प्राविधिक: वेबसाइट वा अभिलेख" }, keys: ["tracking", "namesMissing", "noLink"] },
    delay: { c: "#a85a00", t: { en: "delay", ne: "ढिलाइ" }, keys: ["duration", "hearings", "neverListed", "arson", "decisionsFell"] },
  };
  const KINDS = Object.values(KIND), kindOrder = KINDS.flatMap((x) => x.keys);
  const kindC = (k) => ` style="--gc:${KINDS.find((x) => x.keys.includes(k)).c}"`; // throws if a gap has no kind
  const rankOf = (k) => RANK[k] || 99;
  const byRank = (a, b) => rankOf(a) - rankOf(b) || JW.findings.findIndex((f) => f.key === a) - JW.findings.findIndex((f) => f.key === b);
  // Gravity: 1 highest, 2 high, 3 medium. Our judgement, starting from the report's ranking.
  const GRAVITY = { afterInvestigation: 1, oneWay: 1, duration: 1, shelved: 1,
    whyLost: 2, hearings: 2, neverListed: 2, recovery: 2, lossRate: 2, whyAcquitted: 2, whoConvicted: 2, arson: 2, decisionsFell: 2, fewerInvestigated: 2, referred: 2,
    notAppealed: 3, namesMissing: 3, tracking: 3, backlog: 3, defAppeals: 3, noLink: 3 };
  const tierOf = (k) => { if (!GRAVITY[k]) throw new Error("no gravity " + k); return GRAVITY[k]; };
  S.forEach((st) => st.gaps.sort(byRank));
  const approx = (st) => (st.est ? "≈" : "");
  const countTxt = (st) => (st.count == null ? "?" : approx(st) + N(st.count));

  /* ---------- markup ---------- */
  const handSVG = `<span class="hand" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="#0e1f3b" stroke="#fff" stroke-width="1.2" paint-order="stroke" d="M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z"/></svg></span>`;
  // A card leads with the gap, as a plain sentence; the figure is its evidence, underneath,
  // with its unit and base.
  const card = (k, first, tier, line) => {
    const f = byKey(k), v = f.pill || t(f.card || f.big.value);
    const ev = evHTML(f) || (f.pill ? esc(t(f.tag)) : `<b class="v num">${esc(v)}${f.big.unit.en ? ` ${esc(t(f.big.unit))}` : ""}</b> ${esc(t(f.tag))}`);
    return `<button type="button" class="card${tier ? " t" + tier : ""}"${kindC(k)} data-open="${k}"><span class="hl">${esc(t(f.headline))}</span><span class="ev">${line ? esc(line) : ev}</span><span class="ft"><span class="go">${esc(tx("evidence"))} →</span></span>${first ? handSVG : ""}</button>`;
  };
  // The evidence as one full sentence (evidence.js), its figure in bold.
  const evHTML = (f) => { if (!f.ev) return ""; const sn = t({ en: f.ev.en, ne: f.ev.ne }), fg = U.lang === "ne" ? f.ev.fig_ne : f.ev.fig_en; return fg ? esc(sn).replace(esc(fg), `<b class="v num">${esc(fg)}</b>`) : esc(sn); };
  // Tier 3: one line each, opens the drawer.
  const row3 = (k) => { const f = byKey(k), v = f.pill || t(f.card || f.big.value); return `<button type="button" class="row3"${kindC(k)} data-open="${k}"><span class="hl">${esc(t(f.headline))}</span> <span class="ev">${evHTML(f) || `<b class="num">${esc(v)}${f.big.unit.en && !f.pill ? " " + esc(t(f.big.unit)) : ""}</b> ${esc(t(f.tag))}`}</span> <span class="go">→</span></button>`; };
  const cm = (x) => esc(x).replace(/[,.]/g, (c) => `<span class="cm">${c}</span>`);
  const instDot = (st) => `<i class="dot ${st.inst}"></i>`;
  // The eyebrow names who holds the case, so it never repeats the stage name below it.
  const WHO = { ciaa: { en: "CIAA", ne: "अख्तियार" }, special: { en: "Courts", ne: "अदालत" }, supreme: { en: "Courts", ne: "अदालत" }, none: { en: "After the verdict", ne: "फैसलापछि" } };
  const eyebrowTxt = (st) => t(WHO[st.inst]);
  // A grid part's real count.
  const partTxt = (x) => (x.est ? "≈" : "") + N(x.count);
  // The Funnel | Pipeline switch opens the middle part; it sticks while the reader is in it.
  let gapsOpen = false;
  const gapsTxt = () => esc(t(gapsOpen ? { en: "Hide gaps", ne: "कमीहरू लुकाउनुहोस्" } : { en: "Show gaps", ne: "कमीहरू देखाउनुहोस्" }));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-gaps]"); if (!b) return;
    // Bands change height: keep the one being read where it is.
    const top = document.getElementById("switch").getBoundingClientRect().bottom, band = [...document.querySelectorAll(".bd-inst")].find((x) => x.getBoundingClientRect().bottom > top + 40), was = band && band.getBoundingClientRect().top;
    gapsOpen = !gapsOpen; document.getElementById("board").classList.toggle("open", gapsOpen);
    b.setAttribute("aria-expanded", gapsOpen); b.innerHTML = gapsTxt();
    if (band) window.scrollBy({ top: band.getBoundingClientRect().top - was, behavior: "instant" });
  });
  const switchHTML = () => `<div class="switch" id="switch"><div class="swin"><span class="swl" id="swl">${esc(tx("viewLabel"))}</span><span data-viewtoggle></span>${mode === "board" ? `<button type="button" class="gapbtn" data-gaps aria-controls="board" aria-expanded="${gapsOpen}">${gapsTxt()}</button>` : ""}</div></div>`;

  // Bold the gist's two figures (the cases that stand, and their share of the complaints).
  const gistHTML = () => { let h = esc(T(C.gist)); [T({ en: "{supreme}", ne: "{supreme}" }), T({ en: "{endPct}", ne: "{endPct}" })].forEach((x) => { h = h.replace(esc(x), `<b>${esc(x)}</b>`); }); return h; };
  // Screening and the preliminary inquiry: where the complaints decided that year went.
  const SC = {
    closed: { en: "closed (तामेली)", ne: "तामेली" },
    advice: { en: "closed with advice", ne: "सुझावसहित तामेली" },
    other: { en: "other action", ne: "अन्य कारबाही" },
    sent: { en: "sent for full investigation", ne: "विस्तृत अनुसन्धानमा" },
  };
  const screenHTML = () => `<div class="screen"><ul>${F.screening.parts.map((x) => `<li><b class="num">${N(x.count)}</b> ${esc(t(SC[x.key]))}</li>`).join("")}</ul></div>`;
  function introHTML() {
    return `<section class="intro" id="intro"><div class="in">
      <h1>${esc(t(C.q))}</h1>
      <p class="gist">${gistHTML()}</p>
      <p class="period">${esc(T(C.period))} <a href="#how">${esc(t(C.how))}</a></p>
      <p class="sub">${esc(t(C.sub))}</p>
    </div></section>`;
  }

  /* ---------- the funnel board ----------
     One band per institution: the funnel on the left, what leaves at each step beside it,
     and that institution's gaps on the right. Counts come from F.board; ≈ ones are estimates. */
  const G = F.board;
  // The line under each gap's title on the board. The title is the finding's own headline; no line where it would only repeat it.
  const GAP = {
    tracking: { en: "", ne: "" },
    backlog: { en: "8,019 complaints were undecided at the end of 2082/83. The CIAA decided 4,128 older complaints that year.", ne: "आ.व. २०८२/८३ को अन्त्यमा अख्तियारमा ८,०१९ उजुरी फर्छ्यौट गर्न बाँकी थिए। सो वर्ष अघिल्ला वर्षका ४,१२८ उजुरी फर्छ्यौट भए।" },
    shelved: { en: "In 2082/83, 18,833 complaints (57.4% of those decided) were shelved before a detailed investigation.", ne: "२०८२/८३ मा १८,८३३ उजुरी (फर्छ्यौट भएकामध्ये ५७.४%) विस्तृत अनुसन्धानअघि नै तामेलीमा राखिए।" },
    fewerInvestigated: { en: "6.0% of decided complaints were sent in 2079/80, but only 2.2% in 2082/83. The Gen Z protests may explain part of the last drop.", ne: "२०७९/८० मा फर्छ्यौट भएका उजुरीमध्ये ६.०% पठाइएका थिए, २०८२/८३ मा २.२% मात्र। पछिल्लो वर्षको गिरावटमा जेनजी प्रदर्शनको पनि असर हुन सक्छ।" },
    afterInvestigation: { en: "585 of the 787 investigations finished were shelved.", ne: "सम्पन्न ७८७ अनुसन्धानमध्ये ५८५ तामेलीमा राखिए।" },
    lossRate: { en: "39% of decided CIAA cases ended with no conviction.", ne: "फैसला भएका अख्तियारका ३९% मुद्दामा कसैलाई कसुर ठहर भएन।" },
    whyAcquitted: { en: "In 13 of the 31 acquittal judgments we read, the charge was not proved.", ne: "हामीले पढेका सफाइका ३१ फैसलामध्ये १३ मा अभियोग पुष्टि भएन।" },
    whoConvicted: { en: "Missing for 3,038 of 8,846 defendant records.", ne: "८,८४६ प्रतिवादी अभिलेखमध्ये ३,०३८ मा यो खुल्दैन।" },
    namesMissing: { en: "In 24 of the 1,015 trials we checked, 147 defendants are missing from the court's page.", ne: "हामीले जाँचेका १,०१५ मुद्दामध्ये २४ मा १४७ प्रतिवादीको नाम अदालतको पेजमा छैन।" },
    notAppealed: { en: "219 of 1,010 have no government appeal on record.", ne: "१,०१० सफाइमध्ये २१९ मा सरकारी पुनरावेदन अभिलेखमा छैन।" },
    defAppeals: { en: "The CIAA's 2082/83 report does not give the results of defendants' appeals, or how far overturned convictions lower its success rate.", ne: "अख्तियारको २०८२/८३ को प्रतिवेदनमा प्रतिवादीको पुनरावेदनको नतिजा छैन। कसुर ठहर उल्टिँदा आयोगको सफलता दर कति घट्छ भन्ने पनि त्यसमा छैन।" },
    noLink: { en: "726 of 4,430 could not be linked.", ne: "४,४३० पुनरावेदनमध्ये ७२६ लाई सुरु मुद्दासँग जोड्न सकिएन।" },
    oneWay: { en: "When the Supreme Court overturns a verdict, it is almost always in the defendant's favour: 230 of 567 appealed convictions were overturned, but only 4 of 420 acquittals.", ne: "सर्वोच्चले फैसला उल्टाउँदा लगभग सधैँ प्रतिवादीकै पक्षमा उल्टाएको छ: पुनरावेदन परेका ५६७ कसुर ठहरमध्ये २३० उल्टिए, ४२० सफाइमध्ये ४ मात्र।" },
    whyLost: { en: "In 7 of the 16 overturned convictions we read, the court pointed to a weak investigation.", ne: "हामीले पढेका उल्टिएका १६ कसुर ठहरमध्ये ७ मा अदालतले कमजोर अनुसन्धान औँल्यायो।" },
    duration: { en: "From registration at the Special Court to the end of the appeal, a corruption case takes a median of 5.2 years.", ne: "भ्रष्टाचार मुद्दा विशेष अदालतमा दर्ता भएदेखि पुनरावेदनको फैसलासम्म टुंगिन सामान्यतया (median) ५.२ वर्ष लाग्छ।" },
    hearings: { en: "77% of scheduled hearings ended without the appeal being heard.", ne: "तोकिएका ७७% पेशीमा सुनुवाइ नै भएन।" },
    neverListed: { en: "That is out of 1,890 pending appeals.", ne: "जम्मा विचाराधीन पुनरावेदन १,८९० छन्।" },
    arson: { en: "Files were destroyed in 1,490 appeals that are still pending; 625 have been rebuilt.", ne: "विचाराधीन १,४९० पुनरावेदनका मिसिल नष्ट भएका थिए; ६२५ को पुनर्निर्माण भइसक्यो।" },
    decisionsFell: { en: "15% of pending appeals were decided from the fire to November 2026, against 33% in the 14 months before it.", ne: "आगजनीदेखि २०८३ कार्तिकसम्म विचाराधीन पुनरावेदनमध्ये १५% को फैसला भयो; त्यसअघिका १४ महिनामा ३३% को भएको थियो।" },
    recovery: { en: "The Special Court says about Rs 1.57 crore was recovered and about Rs 4.93 arba is still to be collected. That is one court's summary.", ne: "विशेष अदालतका अनुसार करिब १.५७ करोड रुपैयाँ असुल भयो, करिब ४.९३ अर्ब उठ्न बाँकी छ। यो एउटा अदालतको मात्र हिसाब हो।" },
    referred: { en: "That is 23.0% of the complaints decided. We found no figures on how many bodies replied or what was done.", ne: "यो फर्छ्यौट भएका उजुरीको २३.०% हो। कतिले जवाफ दिए र के कारबाही भयो भन्ने तथ्यांक हामीले भेटेनौँ।" },
  };
  // Check: every finding has board wording, and every figure in it is in that finding's own data.
  JW.findings.forEach((f) => {
    const bad = (m) => { console.error("board: " + m); (window.JW_COPY_ERRORS = window.JW_COPY_ERRORS || []).push("board: " + m); };
    if (!GAP[f.key]) return bad(f.key + " has no wording");
    const own = JSON.stringify(f).replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).match(/\d[\d,.]*\d|\d/g) || [];
    Object.values(GAP[f.key]).forEach((x) => (x.replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).match(/\d[\d,.]*\d|\d/g) || []).forEach((n) => { if (!own.includes(n)) bad(`${f.key}: ${n} is not in the finding`); }));
  });
  const L2 = (en, ne) => ({ en, ne });
  const LEGEND = [
    [L2("Numbers", "संख्या"), [["var(--ciaa)", L2("moves on", "अघि बढेका")], ["var(--leak)", L2("stops here", "यहीँ रोकिएका")], ["#8495ac", L2("waiting or handled another way", "बाँकी वा अन्य कारबाही")], [null, L2("our estimate", "हाम्रो अनुमान")]]],
    [L2("Gaps", "कमीहरू"), Object.values(KIND).map((x) => [x.c, x.t])],
  ];
  const legendHTML = () => `<div class="bd-key">${LEGEND.map(([h, xs]) => `<p><b>${esc(t(h))}</b>${xs.map(([c, l]) => `<span>${c ? `<i style="background:${c}"></i>` : "<em>≈</em>"}${esc(t(l))}</span>`).join("")}</p>`).join("")}</div>`;
  const EST = L2("our estimate", "हाम्रो अनुमान");
  const nn = (o) => esc(t(o).replace(/\{(\w+)\}/g, (_, k) => N(G[k])));
  const pctOf = (a, b) => `${N(Math.round((a / b) * 100))}%`;
  // box: [width %, count, est, label, note, extra html, stage index]; step: [from %, to %, name, exits, stage index]
  const box = (w, n, est, label, note, extra, st) => `<div class="bd-row"${st != null ? ` data-st="${st}"` : ""}><div class="bd-l"><div class="bd-box num${est ? " bd-est" : ""}" style="width:${w}%">${n == null ? "?" : (est ? "≈" : "") + N(n)}</div></div><div class="bd-t"><b>${nn(label)}${extra || ""}</b>${note ? `<span>${nn(note)}</span>` : ""}</div></div>`;
  const step = (a, b, name, exits, st, extra) => `<div class="bd-row bd-step"${st != null ? ` data-st="${st}"` : ""}><div class="bd-l"><div class="bd-trap" style="clip-path:polygon(${50 - a / 2}% 0,${50 + a / 2}% 0,${50 + b / 2}% 100%,${50 - b / 2}% 100%)"></div>${name ? `<span class="bd-sn">${nn(name)}</span>` : ""}</div><div class="bd-ex">${exits.map(([c, k, label, note, est]) => `<div class="bd-x ${c}"><b class="num">${est ? "≈" : ""}${N(G[k])}</b><div>${nn(label)}${note ? `<span>${nn(note)}</span>` : ""}</div></div>`).join("")}${extra || ""}</div></div>`;
  const TIP = L2("These are investigations finished this year. At least {min} began in an earlier year, so they are not the same group as the {to_investigation}.", "यी यस वर्ष सम्पन्न भएका अनुसन्धान हुन्। कम्तीमा {min} वटा अघिल्ला वर्षमा सुरु भएका थिए, त्यसैले यी ती {to_investigation} उजुरीकै समूह होइनन्।");
  // How a court estimate is made: past results beside this year's cases. rows: [label, past count, this year, 1 if this year is an actual count, class]
  const calcTable = (past, rows, note) => {
    const all = rows[0][1];
    return `<div class="bd-calc"><table><thead><tr><td></td><th scope="col">${esc(t(past))}</th><th scope="col">${esc(t(L2(`${V.fy} estimate`, `${dev2(V.fy)} को अनुमान`)))}</th></tr></thead><tbody>${rows.map(([l, a, b, real, c], i) =>
      `<tr${c ? ` class="${c}"` : ""}><th scope="row">${esc(t(l))}</th><td>${N(a)}${i ? ` (${pctOf(a, all)})` : ""}</td><td>${real ? "" : "≈"}${N(b)}</td></tr>`).join("")}</tbody></table><p>${esc(t(note))}</p></div>`;
  };
  const trialTable = () => { const dec = num(V.lrDec), conv = num(V.lrConv); return calcTable(L2("Past cases", "विगतका मुद्दा"), [
    [L2("Cases", "मुद्दा"), dec, G.inv_filed, 1],
    [L2("Everyone acquitted", "सबैलाई सफाइ"), dec - conv, G.acquitted, 0, "r"],
    [L2("At least one convicted", "कम्तीमा एक जनालाई कसुर ठहर"), conv, G.special],
  ], L2(`Past cases: CIAA cases filed since ${V.courtFrom} that the Special Court has decided. We applied the same shares to the ${N(G.inv_filed)} cases filed this year.`,
    `विगतका मुद्दा: ${dev2(V.courtFrom)} देखि दायर भई विशेष अदालतले फैसला गरिसकेका अख्तियारका मुद्दा। यही अनुपात यस वर्ष दायर ${N(G.inv_filed)} मुद्दामा लगाइएको हो।`)); };
  const appealTable = () => { const dec = num(V.apDec), stand = num(V.apStand); return calcTable(L2("Past appeals", "विगतका पुनरावेदन"), [
    [L2("Convictions appealed", "पुनरावेदन परेका कसुर ठहर"), dec, G.special],
    [L2("Overturned", "उल्टिएका"), dec - stand, G.overturned, 0, "r"],
    [L2("Still stand", "कायम रहेका"), stand, G.supreme],
  ], L2(`Past appeals: cases filed since ${V.courtFrom} where a convicted defendant's appeal has been decided. We applied the same shares to this year's ≈${N(G.special)}, assuming all are appealed. “Still stand” includes ${V.apPartial} that were partly overturned.`,
    `विगतका पुनरावेदन: ${dev2(V.courtFrom)} देखि दायर भएका र प्रतिवादीको पुनरावेदनमा फैसला भइसकेका मुद्दा। सबैमा पुनरावेदन पर्छ भनी मानेर यही अनुपात यस वर्षका ≈${N(G.special)} मा लगाइएको हो। “कायम रहेका” मा आंशिक उल्टिएका ${dev2(V.apPartial)} पनि पर्छन्।`)); };
  // The figures of each of the seven stages, by JW.stages key. The funnel and the pipeline both draw these.
  const stageFigs = () => {
    const tip = ` <details class="bd-tip"><summary aria-label="${esc(t(L2("About this number", "यो संख्याबारे")))}">i</summary><span>${nn({ en: TIP.en.replace("{min}", N(G.investigations_completed - G.to_investigation)), ne: TIP.ne.replace("{min}", N(G.investigations_completed - G.to_investigation)) })}</span></details>`;
    return {
      complaint: box(100, G.total_complaints, 0, L2(`total complaints in ${V.fy}`, `${dev2(V.fy)} का जम्मा उजुरी`), L2("{registered_new} new + {carried_in} carried over from last year", "{registered_new} नयाँ + {carried_in} अघिल्लो वर्षबाट सरेका"), "", 0),
      screening: step(100, 88, null, [["g", "backlog_end", L2("still waiting", "फर्छ्यौट हुन बाँकी"), L2("moved to the next year", "अर्को वर्षमा सरेका")]])
        + box(88, G.disposed, 0, L2("complaints decided (फर्छ्यौट)", "फर्छ्यौट भएका उजुरी"), L2(`${pctOf(G.disposed, G.total_complaints)} of the total`, `जम्माको ${pctOf(G.disposed, G.total_complaints)}`))
        + step(88, 52, L2("Screening and Basic Investigation", "स्क्रिनिङ र प्रारम्भिक छानबिन"), [
          ["r", "shelved", L2("shelved (तामेली)", "तामेली"), L2("{closed} shelved + {advice} shelved with advice", "{closed} तामेली + {advice} सुझावसहित तामेली")],
          ["g", "other_referred", L2("sent to another body for action", "कारबाहीका लागि अन्य निकायमा पठाइएका"), L2("the CIAA counts these as तामेली too", "अख्तियारले यिनलाई पनि तामेलीमै गन्छ")],
          ["g", "other_merged", L2("merged with other complaints (एकीकरण)", "अन्य उजुरीमा एकीकरण गरिएका")],
          ["n", "to_investigation", L2("sent for detailed investigation", "विस्तृत अनुसन्धानमा पठाइएका"), L2(`${(G.to_investigation / G.disposed * 100).toFixed(1)}% of complaints decided`, `फर्छ्यौट भएकाको ${dev2((G.to_investigation / G.disposed * 100).toFixed(1))}%`)],
        ], 1),
      charge: box(52, G.investigations_completed, 0, L2("detailed investigations finished", "सम्पन्न विस्तृत अनुसन्धान"), null, tip, 2)
        + step(52, 40, L2("Commission decision", "आयोगको निर्णय"), [
          ["r", "after_inv_closed", L2("shelved (तामेली)", "तामेली"), L2("{after_inv_closed_with_advice} of them with advice", "तीमध्ये {after_inv_closed_with_advice} सुझावसहित")],
          ["g", "parked", L2("on hold or advice only", "मुलतबी वा सुझाव मात्र"), L2("{after_inv_hold} on hold + {after_inv_advice_only} advice only", "{after_inv_hold} मुलतबी + {after_inv_advice_only} सुझाव मात्र")],
        ]),
      trial: box(40, G.inv_filed, 0, L2("cases filed in the Special Court", "विशेष अदालतमा दायर मुद्दा"), L2(`${pctOf(G.inv_filed, G.investigations_completed)} of investigations finished`, `सम्पन्न अनुसन्धानको ${pctOf(G.inv_filed, G.investigations_completed)}`), "", 3)
        + step(40, 34, L2("Trial", "सुनुवाइ"), [["r", "acquitted", L2("everyone acquitted", "सबै प्रतिवादीलाई सफाइ"), EST, 1]], 4, trialTable()),
      lodged: box(34, G.special, 1, L2("convictions that can go to appeal", "पुनरावेदन लाग्न सक्ने कसुर ठहर"), L2(`our estimate: ${V.convRate} of the {inv_filed} cases filed`, `हाम्रो अनुमान: दायर {inv_filed} मुद्दाको ${dev2(V.convRate)}`)),
      decided: step(34, 30, L2("Appeal", "पुनरावेदन"), [["r", "overturned", L2("conviction overturned", "कसुर ठहर उल्टिएका"), EST, 1]], 5, appealTable())
        // the combined rate, of cases filed: conviction rate × share that stands on appeal
        + box(30, G.supreme, 1, L2("convictions that stand", "कायम रहने कसुर ठहर"), L2(`our estimate: ${V.endPct} of the {inv_filed} cases filed. ${V.convRate} end in a conviction, and ${V.standRate} of those stand after appeal (${V.convRate} × ${V.standRate} = ${V.endPct}).`,
          `हाम्रो अनुमान: दायर {inv_filed} मुद्दाको ${dev2(V.endPct)}। ${dev2(V.convRate)} मा कसुर ठहर हुन्छ, र तीमध्ये ${dev2(V.standRate)} पुनरावेदनपछि पनि कायम रहन्छ (${dev2(V.convRate)} × ${dev2(V.standRate)} = ${dev2(V.endPct)})।`)),
      recovery: box(30, null, 1, L2("money recovered", "असुल भएको रकम"), L2("no full account", "पूरा हिसाब भेटिँदैन"), "", 6),
    };
  };
  function boardHTML() {
    const g = stageFigs();
    const gaps = (keys) => `<aside class="bd-gaps"><h3>${esc(t(L2("Gaps", "कमीहरू")))}</h3>${[...keys].sort((a, b) => kindOrder.indexOf(a) - kindOrder.indexOf(b)).map((k) => `<button type="button" class="bd-gap"${kindC(k)} data-open="${k}"><b>${esc(t(byKey(k).headline))}</b>${t(GAP[k]) ? `<span>${esc(t(GAP[k]))}</span>` : ""}</button>`).join("")}</aside>`;
    const band = (cls, name, body, keys) => `<section class="bd-inst ${cls}"><h2><span>${esc(t(name))}</span></h2><div class="bd-body">${body}</div>${gaps(keys)}</section>`;
    return `<div class="board${gapsOpen ? " open" : ""}" id="board">${legendHTML()}${
      band("ci", L2("CIAA (अख्तियार)", "अख्तियार"), g.complaint + g.screening + g.charge, ["tracking", "backlog", "referred", "shelved", "fewerInvestigated", "afterInvestigation"])}${
      band("sp", L2("Special Court", "विशेष अदालत"), g.trial, ["lossRate", "whyAcquitted", "whoConvicted", "namesMissing"])}${
      band("su", L2("Supreme Court", "सर्वोच्च अदालत"), g.lodged + g.decided, ["notAppealed", "noLink", "oneWay", "whyLost", "duration", "hearings", "neverListed", "arson", "decisionsFell", "defAppeals"])}${
      band("re", L2("Recovery", "असुली"), g.recovery, ["recovery"])}</div>`;
  }

  // The full list, narrowed by gravity, stage and category.
  const LK = { g: "", s: "", c: "" };
  const leakPick = () => { const sel = (id, name, opts) => `<label>${esc(t(name))}<select data-lk="${id}"><option value="">${esc(t(L2("All", "सबै")))}</option>${opts.map(([v, l]) => `<option value="${v}"${LK[id] === String(v) ? " selected" : ""}>${esc(t(l))}</option>`).join("")}</select></label>`;
    return `<div class="lk">${sel("g", L2("Gravity", "गम्भीरता"), C.tier.map((x, i) => [i + 1, x]))}${sel("s", L2("Stage", "चरण"), JW.stages.map((x) => [x.key, x]))}${sel("c", L2("Category", "प्रकार"), Object.entries(KIND).map(([k, x]) => [k, x.t]))}<span role="status" id="lk-n">${leakCount()}</span></div>`; };
  const leakKeys = () => JW.findings.filter((f) => (!LK.g || tierOf(f.key) === +LK.g) && (!LK.s || f.stage === LK.s) && (!LK.c || KIND[LK.c].keys.includes(f.key))).map((f) => f.key).sort(byRank);
  const leakCount = () => { const n = N(leakKeys().length), all = N(JW.findings.length); return esc(t(L2(`Showing ${n} of ${all}`, `${all} मध्ये ${n} देखाइएको`))); };
  const leakList = () => [1, 2, 3].map((tr) => { const ks = leakKeys().filter((k) => tierOf(k) === tr); return ks.length ? `<h3 class="tierh">${esc(t(C.tier[tr - 1]))}</h3><div class="g tier${tr}">${ks.map((k) => (tr === 3 ? row3(k) : card(k, false, tr))).join("")}</div>` : ""; }).join("")
    || `<p>${esc(t(L2("No gap matches these choices.", "यो छनोटमा कुनै कमी छैन।")))}</p>`;
  document.addEventListener("change", (e) => { const id = e.target.dataset && e.target.dataset.lk; if (!id) return;
    LK[id] = e.target.value; document.getElementById("lk-out").innerHTML = leakList(); document.getElementById("lk-n").innerHTML = leakCount(); });

  // Three main recommendations; the full list, from the same data, is /recommendations.
  const recURL = (key) => `${window.JW_BASE || "/"}recommendations?lang=${U.lang}${key ? "#" + key : ""}`;
  const recsHTML = () => `<section class="recs" id="policy"><h2>${esc(t(L2("Policy recommendations", "नीतिगत सुझाव")))}</h2>
        <p class="rlede">${esc(t(L2("The gaps above are findings. These are Jawafdehi's proposals. The aim is not more court cases. It is that the reason for each decision, and its result, can be checked.", "माथिका कमी अनुसन्धानका निष्कर्ष हुन्। यी चाहिँ जवाफदेहीका प्रस्ताव हुन्। धेरै मुद्दा चलाउनुपर्छ भन्ने हाम्रो भनाइ होइन। हरेक निर्णयको कारण र नतिजा जाँच्न मिल्नुपर्छ भन्ने हो।")))}</p>
        <div class="rmain">${JW.recs.map((r) => `<article class="rc"><h3>${esc(t(r.title))}</h3><p>${esc(t(r.body))}</p>${r.link ? `<p><a href="${esc(r.link.href)}" target="_blank" rel="noopener">${esc(t(r.link))}</a></p>` : ""}<p><a href="${recURL(r.key)}">${esc(t(L2("Read this recommendation", "यो सुझाव पढ्नुहोस्")))} →</a></p></article>`).join("")}</div>
        <p class="rall"><a class="btn" href="${recURL()}">${esc(t(L2("All recommendations, by who would act", "कुन निकायले के गर्ने: सबै सुझाव")))} →</a></p>
      </section>`;

  function endHTML() {
    return `<section class="end" id="end"><div class="in">
      <div class="grid2">
        <div><div class="dotsw"><canvas id="dots" width="560" height="560" role="img" aria-label="${esc(T(C.endLine) + " " + F.split.map((x) => `${t(C.split[x.key])}: ${partTxt(x)}`).join(", "))}"></canvas><div class="dtip" id="dtip" role="status" hidden></div></div>
          <ol class="legend split" id="split">${F.split.map((x) => `<li data-k="${x.key}"><i style="background:${SPLITC[x.key]}"></i><span>${esc(t(C.split[x.key]))}</span> <b class="num">${partTxt(x)}</b></li>`).join("")}</ol>
          <p class="dnote">${esc(T(C.squares))} ${esc(t(C.estMark))}</p>
          <button type="button" class="btn replay" id="replay" hidden>${esc(t(C.replay))}</button></div>
        <div>
          <p class="eyebrow">${esc(t(C.endEyebrow))}</p>
          <p class="bigp num">≈${cm(t(F.end.pct))}</p>
          <p class="endline">${esc(T(C.endLine))}</p>
          <p class="estline">${esc(T(C.estLine))}</p>
          <div class="money"><p>${esc(t(C.money))}</p><button type="button" class="btn" data-open="recovery">${esc(tx("evidence"))} →</button></div>
        </div>
      </div>
      <div class="method" id="how"><h2>${esc(t(C.how))}</h2>${C.method.map((p) => `<p>${esc(T(p))}</p>`).join("")}<p class="src">${esc(T(C.src))}</p><p class="src">${esc(T(C.latest))}</p></div>
      <div class="allg" id="leaks"><h2>${esc(T(C.all))}</h2><p class="allnote">${esc(T(C.allNote))} ${U.reportLink("https://research.jawafdehi.org/report#ranked-leaks", esc(t(C.ranked))).replace('class="btn"', 'class="tl"')}</p>${leakPick()}<div id="lk-out">${leakList()}</div></div>
      ${recsHTML()}
    </div></section>`;
  }

  /* ---------- pipe view (option 1) ---------- */
  const LEAD = { complaint: "tracking", screening: "shelved", charge: "afterInvestigation", trial: "lossRate", lodged: "noLink", decided: "oneWay", recovery: "recovery" };
  const P = {
    head: { en: "The seven stages of a corruption case", ne: "भ्रष्टाचार मुद्दाका सात चरण" },
    sub: { en: "A corruption case in Nepal passes through seven stages, from the complaint to getting the money back. At each one, accountability leaks. Here is where, with the evidence.",
      ne: "नेपालमा भ्रष्टाचारको मुद्दा उजुरीदेखि रकम असुलीसम्म सात चरण पार गर्छ। हरेक चरणमा जवाफदेहिता चुहिन्छ। कहाँ चुहिन्छ, प्रमाणसहित यहाँ छ।" },
    hint: { en: "Each card is a gap. Tap one to see the evidence.", ne: "हरेक कार्ड एउटा कमी हो। प्रमाण हेर्न कुनै एकमा थिच्नुहोस्।" },
    end: { en: "The pipe ends open: we found no full account of how much money is recovered.", ne: "पाइपको अन्त्य खुला छ: जम्मा कति रकम असुल भयो भन्ने पूरा हिसाब भेटिँदैन।" },
    ic: { en: "CIAA", ne: "अख्तियार" }, is: { en: "Special Court", ne: "विशेष अदालत" }, iu: { en: "Supreme Court", ne: "सर्वोच्च अदालत" }, in: { en: "No full account", ne: "पूरा हिसाब भेटिँदैन" },
    more: { en: "Also at this stage", ne: "यस चरणमा थप" },
  };
  function pipeHTML() {
    const figs = stageFigs();
    return `<section class="hero"><h2>${esc(t(P.head))}</h2><p>${esc(t(P.sub))}</p><p class="hint">${esc(t(P.hint))}</p></section><div class="pkey">${legendHTML()}</div>
    <section class="route" aria-label="${esc(tx("title"))}">
      <div class="inst" aria-hidden="true"><span class="c">${esc(t(P.ic))}</span><span class="s">${esc(t(P.is))}</span><span class="u">${esc(t(P.iu))}</span><span class="n">${esc(t(P.in))}</span></div>
      <ol class="stops">${JW.stages.map((s, si) => {
        // The same card as in the funnel for every finding (damo, 10 November: "Years of
        // waiting" did not match the others): the stage's lead first, then the rest by rank.
        const ks = [LEAD[s.key], ...JW.findings.filter((f) => f.stage === s.key && f.key !== LEAD[s.key]).map((f) => f.key).sort(byRank)];
        return `<li class="stop" data-inst="${s.inst}">
          <span class="joint" aria-hidden="true">${N(s.n)}</span>
          <div class="sh"><p class="who">${esc(t(JW.institutions[s.inst]))}</p>
          <h2 class="name"><span class="sr">${esc(tx("stage"))} ${N(s.n)}: </span>${esc(t(s))}</h2></div>
          <div><div class="bd-body pfig">${figs[s.key]}</div>
          <div class="pcards">${ks.map((k, j) => card(k, si === 0 && j === 0, 0, t(GAP[k]))).join("")}</div></div>
        </li>`;
      }).join("")}</ol>
      <div class="pend"><span class="tap" aria-hidden="true">?</span><p>${esc(t(P.end))}</p></div>
    </section>`;
  }

  /* ---------- stage drawers: the source of each funnel figure ---------- */
  S.forEach((st, i) => {
    if (st.count == null) return;
    U.extra["stage-" + st.key] = () => {
      const sc = STAGE[st.key];
      return {
        eyebrow: esc(eyebrowTxt(st)),
        html: `${st.est ? `<span class="est">${esc(t(C.est))}</span>` : ""}
          <h2 id="jw-d-h">${esc(t(sc.name))}</h2>
          <div class="big num navy">${esc(countTxt(st))}</div>
          <p class="lbl">${esc(T(sc.label))}</p>
          <section><h3>${esc(tx("howCounted"))}</h3><p>${esc(T(sc.how))}</p>${st.key === "screening" ? screenHTML() : ""}</section>
          <section><h3>${esc(tx("source"))}</h3><p class="src">${esc(T(sc.src))}</p>
            <div class="acts">${U.reportLink(sc.href, esc(tx("readMore")))}</div></section>`,
      };
    };
  });

  let mode = "";
  window.JW7 = { tierOf: (k) => tierOf(k) };

  /* ---------- the 10,000 squares ----------
     Filled in reading order by where each complaint drops out: first the ones still
     waiting, then each later exit, and last (bottom right) the ones that end in a
     conviction that stands. The animation drains them stage by stage over about 14 seconds and
     names each part as its squares settle; with reduced motion, the final state at once. */
  const SPLITC = { waiting: "#dcdee2", referred: "#a3a8b0", merged: "#c0c4ca", shelved: "#b5242c", noCase: "#e0868b", trial: "#8a1a21", overturned: "#4f0c11", stands: "#1769d2" };
  const ALLC = "#5d6b82";
  const SPLIT0 = []; F.split.reduce((a, x) => { SPLIT0.push(a); return a + x.per10k; }, 0);
  const catAt = (i) => { for (let j = F.split.length - 1; j >= 0; j--) if (i >= SPLIT0[j]) return j; return 0; };
  const DUR = [2200, 1800, 1600, 3000, 1500, 1200, 1200]; // ms per draining part, every part but the last
  let dotsIO, dotsRun = 0, dotsW = 0, dotsBusy = false;
  function dots(animate, onResize) {
    const cv = document.getElementById("dots"); if (!cv) return;
    if (onResize && (dotsBusy || Math.round(cv.getBoundingClientRect().width) === dotsW)) return;
    dotsW = Math.round(cv.getBoundingClientRect().width);
    const run = ++dotsRun; // a newer call (resize, replay, language) stops an older animation
    const css = cv.getBoundingClientRect().width || 560, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = cv.height = Math.round(css * dpr);
    const g = cv.getContext("2d"), c = cv.width / 100, sq = Math.max(1, c * 0.74);
    const cell = (i, col) => { g.fillStyle = col; g.fillRect((i % 100) * c, Math.floor(i / 100) * c, sq, sq); };
    const legend = [...document.querySelectorAll("#split li")], rp = document.getElementById("replay");
    const reveal = (n) => legend.forEach((li, j) => { li.classList.toggle("on", j < n); li.classList.toggle("now", j === n - 1 && n < legend.length); });
    const box = () => { // a frame round the squares that stand, with their count
      const keep = SPLIT0[SPLIT0.length - 1], x0 = (keep % 100) * c, y0 = Math.floor(keep / 100) * c, pad = 3 * dpr, r = cv.width;
      g.strokeStyle = SPLITC.stands; g.lineWidth = 2 * dpr;
      g.strokeRect(x0 - pad, y0 - pad, r - x0 + pad - dpr, r - y0 + pad - dpr);
      const lab = "≈" + N(F.split[F.split.length - 1].count), fs = Math.round(15 * dpr);
      g.font = `700 ${fs}px "IBM Plex Mono", "Noto Sans Devanagari", monospace`;
      const tw = g.measureText(lab).width + 12 * dpr, bx = r - tw - 1, by = y0 - pad - fs - 12 * dpr;
      g.fillStyle = SPLITC.stands; g.fillRect(bx, by, tw, fs + 10 * dpr);
      g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(lab, bx + 6 * dpr, by + (fs + 10 * dpr) / 2);
    };
    const final = () => {
      g.clearRect(0, 0, cv.width, cv.height);
      for (let i = 0; i < 10000; i++) cell(i, SPLITC[F.split[catAt(i)].key]);
      box(); reveal(legend.length);
      if (rp) rp.hidden = RM.matches;
    };
    if (!animate) { dotsBusy = false; final(); return; }
    dotsBusy = true;
    if (rp) rp.hidden = true;
    g.clearRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 10000; i++) cell(i, ALLC);
    reveal(0);
    let part = 0, done = SPLIT0[0], t0 = performance.now();
    (function step(now) {
      if (run !== dotsRun) return;
      if (part >= DUR.length) { dotsBusy = false; final(); track1("grid", "grid_seen", { animated: true, lang: U.lang }); return; }
      const a = SPLIT0[part], b = a + F.split[part].per10k, p = Math.min(1, (now - t0) / DUR[part]);
      // the first three quarters of each part drain its squares; the rest holds, with its label shown
      const upto = a + Math.floor((b - a) * (1 - Math.pow(1 - Math.min(1, p / 0.75), 2)));
      for (let i = done; i < upto; i++) cell(i, SPLITC[F.split[part].key]);
      done = upto;
      if (p >= 0.75) reveal(part + 1);
      if (p >= 1) { part++; done = SPLIT0[part] ?? 10000; t0 = now; }
      requestAnimationFrame(step);
    })(t0);
  }
  // One tooltip at a time, inside the screen; it closes on a tap elsewhere, on Esc, or when
  // the pointer leaves the grid.
  function wireTip() {
    const cv = document.getElementById("dots"), tip = document.getElementById("dtip"), wrap = cv && cv.parentElement;
    if (!cv || !tip) return;
    const hide = () => { tip.hidden = true; };
    const showAt = (ev) => {
      const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
      if (x < 0 || y < 0 || x >= r.width || y >= r.height) return hide();
      const i = Math.floor(y / (r.height / 100)) * 100 + Math.floor(x / (r.width / 100)), x2 = F.split[catAt(i)];
      tip.innerHTML = `<i style="background:${SPLITC[x2.key]}"></i><span><b>${esc(t(C.split[x2.key]))}</b>: ${esc(fill(t(C.tipOf).replace("{n}", partTxt(x2))))}</span>`;
      tip.hidden = false;
      track1("tip:" + x2.key, "tooltip", { part: x2.key, lang: U.lang });
      const wr = wrap.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, vw = document.documentElement.clientWidth;
      let left = x - tw / 2, top = y - th - 12;
      left = Math.max(-wr.left + 8, Math.min(left, vw - wr.left - tw - 8));
      if (top + wr.top < 64) top = y + 16;
      tip.style.left = `${left}px`; tip.style.top = `${top}px`;
    };
    cv.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") showAt(e); });
    cv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hide(); });
    cv.addEventListener("click", (e) => { e.stopPropagation(); showAt(e); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".dotsw")) hide(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
    window.addEventListener("scroll", hide, { passive: true });
    document.getElementById("replay")?.addEventListener("click", () => dots(true));
  }

  /* ---------- render ---------- */
  function render() {
    const main = document.getElementById("main");
    document.body.dataset.page = U.view;
    dotsIO && dotsIO.disconnect();
    // Same top and bottom for both views; only the middle part changes.
    mode = U.view === "pipe" ? "pipe" : "board";
    main.innerHTML = introHTML() + `<div class="mid" id="mid" role="region" aria-labelledby="swl">${switchHTML()}${mode === "pipe" ? pipeHTML() : boardHTML()}</div>` + endHTML();
    document.getElementById("bar").style.transform = "scaleX(0)";
    wireTip();
    watch();
    dots(false);
    endDots();
  }
  // Analytics watchers for the parts of the page that do not move with the funnel: the pipe's
  // and the one-page version's stages, the end, the grid (when it does not drain) and the leaks.
  let watchIO = [];
  function watch() {
    watchIO.forEach((o) => o.disconnect()); watchIO = [];
    track1("view0", "view_initial", { view: U.view === "pipe" ? "pipeline" : "funnel", mode, lang: U.lang });
    const io = (nodes, fn, opt) => { const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); fn(e.target); } }), opt); nodes.forEach((n) => n && o.observe(n)); watchIO.push(o); };
    const half = { rootMargin: "0px 0px -50% 0px" };
    if (mode === "pipe") { const li = [...document.querySelectorAll(".route .stop")]; io(li, (n) => { const i = li.indexOf(n); stepSeen("pipe", i, li.length, (j) => JW.stages[j].key); }, half); }
    if (mode === "board") { const st = [...document.querySelectorAll(".board [data-st]")]; io(st, (n) => stepSeen("funnel", +n.dataset.st, S.length, (j) => S[j].key), half); }
    io([document.getElementById("end")], () => track1("end", "funnel_beyond", { view: U.view === "pipe" ? "pipeline" : "funnel", lang: U.lang }), { rootMargin: "0px 0px -25% 0px" });
    io([document.getElementById("leaks")], () => track1("leaks", "leaks_seen", { lang: U.lang }), half);
    if (RM.matches) io([document.getElementById("dots")], () => track1("grid", "grid_seen", { animated: false, lang: U.lang }), { threshold: 0.6 });
  }
  // The 10,000 squares drain once when they come into view (never with reduced motion).
  function endDots() {
    if (RM.matches) return;
    let done = false;
    dotsIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !done) { done = true; dots(true); dotsIO.disconnect(); } }), { threshold: 0.6 });
    dotsIO.observe(document.getElementById("dots"));
  }

  // ?at=<step> (or intro / switch / end / method / leaks): scroll there on load, for
  // screenshots and links.
  function goAt() {
    if (AT == null || AT === "intro") return;
    const head = document.querySelector(".top").offsetHeight;
    const to = (id) => { const n = document.getElementById(id); if (n) window.scrollTo(0, n.getBoundingClientRect().top + window.scrollY - (id === "mid" ? head : head + 8)); };
    if (AT === "switch") return to("mid");
    if (["end", "method", "leaks"].includes(AT)) return to(AT === "method" ? "how" : AT);
    const n = document.querySelector(`.board [data-st="${Math.floor(parseFloat(AT)) || 0}"]`);
    if (n) window.scrollTo(0, n.getBoundingClientRect().top + window.scrollY - head - document.getElementById("switch").offsetHeight - 8);
  }

  let rz;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => dots(false, true), 120); });
  // The tap hint shows until the reader opens any evidence, then never again.
  const TAP = "jw7-tapped";
  const markTapped = () => { document.body.classList.add("tapped"); try { localStorage.setItem(TAP, "1"); } catch (e) {} };
  if (localStorage.getItem(TAP) === "1" && !qs.has("hint")) document.body.classList.add("tapped");
  document.addEventListener("jw:opened", markTapped);
  U.onRender(render);
  // Honour ?at= once the fonts are in, so the page no longer shifts.
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    dots(false, true); goAt();
  });
})();
