export type BlogArticle = {
  slug: string;
  tag: string;
  date: string;
  title: string;
  desc: string;
  cta: string;
  body: string[];
};

export const blogArticles: Record<"en" | "lv", BlogArticle[]> = {
  en: [
    {
      slug: "local-seo-latvian-business",
      tag: "SEO",
      date: "May 2025",
      title: "Why Your Latvian Business Is Invisible on Google",
      desc: "A practical local-search checklist for service businesses that want to be found by nearby customers.",
      cta: "Read article",
      body: [
        "A good service business can still be hard to find online. Local visibility depends on clear information, relevant pages and consistent signals—not on one secret setting. Start by searching for your main service and city in a private browser window. Note which businesses appear in the map results and what questions their pages answer.",
        "Claim and verify your Google Business Profile, then keep the business name, address, phone number and opening hours accurate. Choose the category that best describes the service you actually provide. Add real photographs and ask satisfied customers for honest reviews; never buy reviews or offer rewards for a particular rating.",
        "On your website, create a useful page for each core service instead of trying to rank one page for every query. Explain who the service is for, what the process involves, which areas you cover and how a customer can get an estimate. Add internal links between related services and make the phone number easy to tap on mobile.",
        "Measure qualified calls and form submissions alongside rankings. Search positions move, but a steady increase in relevant enquiries is a better signal that local SEO is helping the business."
      ]
    },
    {
      slug: "google-ads-practical-guide",
      tag: "Google Ads",
      date: "April 2025",
      title: "Google Ads: What to Check Before Increasing Your Budget",
      desc: "A straightforward way to review search terms, conversion quality and bidding before spending more.",
      cta: "Read article",
      body: [
        "A higher budget does not fix a campaign that is attracting the wrong searches. Before increasing spend, review the actual search terms people used and compare them with the service you sell. Add irrelevant or informational searches as negative keywords where appropriate.",
        "Next, check what the account counts as a conversion. A button click is not always a lead, and a lead is not always a qualified opportunity. Track completed forms, calls that last long enough to matter and—when possible—the later outcome in your sales process. Keep a record of how each conversion is defined.",
        "Review location, language, device and schedule settings against the customers you can serve. For smaller budgets, tightly grouped campaigns and focused landing pages are often easier to learn from than a broad campaign with many unrelated goals.",
        "Increase spend in measured steps. Compare cost per qualified enquiry and the value of those enquiries over a consistent period, accounting for normal delays between a click and a sale. Pause changes that reduce lead quality, even when the dashboard reports more conversions."
      ]
    },
    {
      slug: "seo-or-ppc-first",
      tag: "Strategy",
      date: "March 2025",
      title: "SEO or PPC: Which Should a Small Business Invest In First?",
      desc: "Choose a starting point by looking at urgency, margins, competition and the strength of your website.",
      cta: "Read article",
      body: [
        "There is no universal winner between search engine optimisation and paid search. The right first step depends on how quickly the business needs demand, how much a customer is worth and whether the website can turn visits into enquiries.",
        "Paid search can test demand quickly when people already search for the service. It needs a defined budget, carefully selected keywords and a landing page that answers the query. Treat the first weeks as a measured learning period, not a guarantee of profitable growth.",
        "SEO usually takes longer because useful pages, technical improvements and authority build over time. Its advantage is compounding visibility for relevant searches. Begin with accurate service pages, indexability, local listings and content that answers real customer questions.",
        "Many small companies combine the two: use a controlled PPC test to learn which offers and search terms produce qualified leads, while improving the pages and tracking that support long-term organic visibility. Review both channels against the same business outcome rather than comparing clicks with rankings."
      ]
    },
    {
      slug: "core-web-vitals-guide",
      tag: "Web",
      date: "February 2025",
      title: "Core Web Vitals: A Practical Guide for Business Owners",
      desc: "Understand the loading, responsiveness and layout metrics that point to a better page experience.",
      cta: "Read article",
      body: [
        "Core Web Vitals are measurements of how a page feels to a visitor. Largest Contentful Paint (LCP) looks at how quickly the main content appears, Interaction to Next Paint (INP) measures responsiveness, and Cumulative Layout Shift (CLS) captures unexpected movement while a page loads.",
        "Start with a representative page, not just the homepage. Test a product, service or contact page on mobile and desktop, then compare field data in Google Search Console with a lab test. Field data reflects real visits; a single lab run is useful for diagnosis but can vary with network and device conditions.",
        "Common improvements include compressing and sizing images, reserving space for images and embeds, reducing unnecessary scripts and avoiding long-running JavaScript during interactions. Make changes one at a time and retest so the team can identify which change helped.",
        "A green score is not a substitute for usability. Keep the page easy to read, make the primary action clear and verify that analytics and consent tools still work. Prioritise problems that affect real visitors and business outcomes."
      ]
    },
    {
      slug: "ga4-lead-measurement",
      tag: "Analytics",
      date: "December 3, 2026",
      title: "From Website Click to Qualified Lead: A Better Measurement Plan",
      desc: "Connect campaign activity to enquiries your team can actually use, without counting every click as success.",
      cta: "Read article",
      body: [
        "A useful measurement plan begins with a business question: which marketing activity brings enquiries that can become customers? Start by defining a qualified enquiry with the people who handle sales. It might depend on location, service fit, budget or a completed discovery call.",
        "Track the key actions consistently: completed contact forms, phone calls that meet a chosen duration and booked consultations. Use a confirmation state or server-side event for form completion rather than firing a conversion when someone merely opens the form. Test each event on mobile as well as desktop.",
        "Keep campaign source information attached to the enquiry. Consistent UTM values, a clear naming convention and a CRM field for first-touch and latest-touch source make later analysis more useful. Avoid putting personal information in URLs or analytics parameters.",
        "Finally, compare channel performance using qualified enquiries and downstream outcomes, not only sessions or raw leads. Review data quality before drawing conclusions: duplicated events, missing consent choices and inconsistent call attribution can make a good campaign look weak—or a weak campaign look successful."
      ]
    },
    {
      slug: "reduce-search-ad-waste",
      tag: "Google Ads",
      date: "December 3, 2026",
      title: "Four Ways to Reduce Waste in a Small Search Ads Budget",
      desc: "Use account structure, search-term reviews and lead-quality feedback to make limited budgets more informative.",
      cta: "Read article",
      body: [
        "Small advertising budgets benefit from focus. Begin with the services that have clear demand and enough margin to support acquisition costs. Splitting a limited budget across too many campaigns can leave each one without enough data to guide decisions.",
        "Review search terms regularly. Remove queries that cannot reasonably produce a sale, and make sure match types and negative keywords reflect how customers describe the service. Do not add a negative keyword just because one search produced no lead; look at intent and a meaningful sample first.",
        "Match each ad group to a relevant landing page. The page should make the offer, service area and next step obvious. Check that the page loads well on a phone and that its form asks only for information the team needs to respond.",
        "Share lead-quality feedback with whoever manages the campaigns. A low cost per form is not useful if the submissions are spam or outside the target market. Use a consistent review window and change one major variable at a time so the effect is easier to understand."
      ]
    },
    {
      slug: "90-day-digital-growth-plan",
      tag: "Strategy",
      date: "December 3, 2026",
      title: "What a Realistic 90-Day Digital Growth Plan Should Include",
      desc: "Turn a long list of marketing ideas into a short sequence of measurable, manageable work.",
      cta: "Read article",
      body: [
        "A useful 90-day plan starts with a baseline, not a promise. Record the current traffic sources, qualified enquiries, conversion rates and important technical issues. Agree on one or two outcomes that matter to the business and make sure the team can measure them.",
        "In the first month, fix the foundation: analytics events, mobile usability, indexability and the most important service pages. Choose work by expected impact and effort. Do not spend the whole month changing dashboards while known form or page problems remain.",
        "In the second month, run focused experiments. This might mean testing a landing-page message, improving one high-intent service page or launching a tightly scoped search campaign. Write down the hypothesis, audience, success measure and review date before the test begins.",
        "In the final month, compare results with the baseline and decide what to continue, revise or stop. Some channels need longer than 90 days to show a reliable trend, so report early indicators honestly. A good plan creates a better next decision—it does not guarantee a particular revenue result."
      ]
    },
    {
      slug: "latvian-local-seo-2026",
      tag: "SEO",
      date: "December 3, 2026",
      title: "Local SEO in Latvia: A Checklist for Service Businesses",
      desc: "Practical steps for making local business information consistent and useful across search results.",
      cta: "Read article",
      body: [
        "Local SEO works best when a business makes its real-world service area clear. Keep the name, address, phone number and opening hours consistent on the website and business listings. If the company serves customers at their location rather than a storefront, describe the service area accurately instead of publishing a residential address.",
        "Build pages around services and locations only when the business genuinely serves those places and can provide useful local information. Repeating the same text with a city name swapped in creates little value for customers and can make pages difficult to distinguish.",
        "Ask customers for honest feedback after a completed project. Respond politely to reviews, including critical ones, and never disclose private customer information in a public reply. Add original photos and keep holiday hours current.",
        "Measure local visibility with calls, direction requests and relevant form submissions. Rankings can vary by location and device, so look at trends and enquiry quality rather than relying on one manual search."
      ]
    }
  ],
  lv: [
    {
      slug: "local-seo-latvian-business",
      tag: "SEO",
      date: "Maijs 2025",
      title: "Kāpēc Latvijas uzņēmumu ir grūti atrast Google meklētājā",
      desc: "Praktisks vietējās meklēšanas kontrolsaraksts pakalpojumu uzņēmumiem, kuri vēlas sasniegt tuvumā esošos klientus.",
      cta: "Lasīt rakstu",
      body: [
        "Arī labu pakalpojumu uzņēmumu internetā var būt grūti atrast. Vietējo redzamību nosaka skaidra informācija, noderīgas lapas un konsekventi signāli, nevis viens slepens iestatījums. Sāciet, privātā pārlūka logā meklējot savu galveno pakalpojumu un pilsētu. Piefiksējiet, kuri uzņēmumi parādās kartes rezultātos un uz kādiem jautājumiem atbild viņu lapas.",
        "Pārņemiet un verificējiet Google Business Profile profilu, pēc tam uzturiet precīzu uzņēmuma nosaukumu, adresi, tālruni un darba laiku. Izvēlieties kategoriju, kas vislabāk raksturo patiešām sniegto pakalpojumu. Pievienojiet īstas fotogrāfijas un lūdziet apmierinātiem klientiem godīgas atsauksmes; nepērciet atsauksmes un nepiedāvājiet atlīdzību par noteiktu vērtējumu.",
        "Mājaslapā izveidojiet katram galvenajam pakalpojumam noderīgu lapu, nevis mēģiniet ar vienu lapu ieņemt vietu visiem meklējumiem. Paskaidrojiet, kam pakalpojums paredzēts, kā notiek darbs, kurās teritorijās strādājat un kā saņemt piedāvājumu. Saistiet radniecīgās lapas un nodrošiniet, lai tālruņa numuru mobilajā ierīcē var viegli nospiest.",
        "Līdzās pozīcijām sekojiet kvalitatīviem zvaniem un pieteikumiem. Meklēšanas pozīcijas mainās, bet stabils atbilstošu pieprasījumu pieaugums ir labāks signāls, ka vietējā SEO palīdz uzņēmumam."
      ]
    },
    {
      slug: "google-ads-practical-guide",
      tag: "Google Ads",
      date: "Aprīlis 2025",
      title: "Google Ads: ko pārbaudīt, pirms palielināt budžetu",
      desc: "Vienkāršs veids, kā pirms tēriņu palielināšanas izvērtēt meklēšanas vaicājumus, pieteikumu kvalitāti un solīšanu.",
      cta: "Lasīt rakstu",
      body: [
        "Lielāks budžets neizlabos kampaņu, kas piesaista nepareizus meklējumus. Pirms palielināt tēriņus, apskatiet faktiskos meklēšanas vaicājumus un salīdziniet tos ar pakalpojumu, ko pārdodat. Vajadzības gadījumā pievienojiet neatbilstošus vai tikai informatīvus vaicājumus kā izslēdzamos atslēgvārdus.",
        "Pēc tam pārbaudiet, ko konts uzskata par konversiju. Pogas klikšķis ne vienmēr ir pieteikums, un pieteikums ne vienmēr ir reāla pārdošanas iespēja. Uzskaitiet iesniegtas formas, pietiekami ilgus zvanus un, ja iespējams, arī vēlāko iznākumu pārdošanas procesā. Pierakstiet, kā katra konversija tiek definēta.",
        "Salīdziniet atrašanās vietas, valodas, ierīču un grafika iestatījumus ar klientiem, kurus varat apkalpot. Mazākam budžetam bieži ir vieglāk gūt skaidrus secinājumus no šaurākām kampaņām un mērķlapām nekā no vienas plašas kampaņas ar daudziem nesaistītiem mērķiem.",
        "Palieliniet tēriņus pakāpeniski. Salīdziniet kvalificēta pieteikuma izmaksas un tā vērtību vienādā laika periodā, ņemot vērā laiku no klikšķa līdz pārdošanai. Apturiet izmaiņas, kas samazina pieteikumu kvalitāti, pat ja panelī redzams vairāk konversiju."
      ]
    },
    {
      slug: "seo-or-ppc-first",
      tag: "Stratēģija",
      date: "Marts 2025",
      title: "SEO vai PPC: kurā vispirms ieguldīt mazam uzņēmumam?",
      desc: "Izvēlieties sākuma virzienu, ņemot vērā steidzamību, peļņu, konkurenci un mājaslapas gatavību.",
      cta: "Lasīt rakstu",
      body: [
        "Nav viena risinājuma, kas vienmēr būtu labāks — SEO vai apmaksāta meklēšana. Sākuma izvēle ir atkarīga no tā, cik ātri uzņēmumam vajadzīgi klienti, cik vērtīgs ir viens klients un vai mājaslapa spēj pārvērst apmeklējumus pieteikumos.",
        "Apmaksāta meklēšana var ātri pārbaudīt pieprasījumu, ja cilvēki jau meklē konkrēto pakalpojumu. Tam vajadzīgs skaidrs budžets, rūpīgi izvēlēti atslēgvārdi un mērķlapa, kas atbild uz lietotāja jautājumu. Uztveriet pirmās nedēļas kā kontrolētu mācīšanās periodu, nevis peļņas garantiju.",
        "SEO parasti prasa vairāk laika, jo noderīgas lapas, tehniskie uzlabojumi un uzticamība veidojas pakāpeniski. Sāciet ar precīzām pakalpojumu lapām, indeksējamību, uzņēmuma profilu un saturu, kas atbild uz klientu reāliem jautājumiem.",
        "Daudzi mazie uzņēmumi apvieno abus kanālus: ar ierobežotu PPC testu noskaidro, kuri piedāvājumi un meklējumi sniedz kvalitatīvus pieteikumus, vienlaikus uzlabojot lapas un uzskaiti ilgtermiņa organiskajai redzamībai. Vērtējiet abus kanālus pēc viena biznesa rezultāta, nevis salīdziniet klikšķus ar pozīcijām."
      ]
    },
    {
      slug: "core-web-vitals-guide",
      tag: "Web",
      date: "Februāris 2025",
      title: "Core Web Vitals: praktisks ceļvedis uzņēmumu īpašniekiem",
      desc: "Uzziniet, kā ielādes, reakcijas un izkārtojuma rādītāji raksturo lapas lietošanas pieredzi.",
      cta: "Lasīt rakstu",
      body: [
        "Core Web Vitals ir mērījumi, kas palīdz saprast, kā lapa jūtas apmeklētājam. Largest Contentful Paint (LCP) parāda, cik ātri parādās galvenais saturs, Interaction to Next Paint (INP) mēra reakcijas ātrumu, bet Cumulative Layout Shift (CLS) raksturo negaidītas izkārtojuma izmaiņas ielādes laikā.",
        "Sāciet ar reprezentatīvu lapu, ne tikai sākumlapu. Pārbaudiet pakalpojuma, produkta vai kontaktu lapu telefonā un datorā, pēc tam salīdziniet Google Search Console lauka datus ar laboratorijas testu. Lauka dati atspoguļo reālus apmeklējumus; viens laboratorijas tests palīdz meklēt problēmu, taču rezultāti var atšķirties atkarībā no ierīces un tīkla.",
        "Bieži uzlabojumi ir attēlu saspiešana un pareiza izmēra norādīšana, vietas rezervēšana attēliem un iegultiem elementiem, lieku skriptu samazināšana un ilgstoša JavaScript darba novēršana lietotāja darbību laikā. Veiciet izmaiņas pa vienai un atkārtojiet testu, lai saprastu, kas palīdzēja.",
        "Labs rādītājs neaizstāj ērtu lietošanu. Rūpējieties par salasāmu tekstu, skaidru galveno darbību un pārliecinieties, ka analītika un piekrišanas rīki joprojām darbojas. Vispirms novērsiet problēmas, kas ietekmē reālus apmeklētājus un biznesa rezultātus."
      ]
    },
    {
      slug: "ga4-lead-measurement",
      tag: "Analītika",
      date: "3. decembris 2026",
      title: "No klikšķa līdz kvalificētam pieteikumam: labāka mērīšanas pieeja",
      desc: "Savienojiet mārketinga aktivitātes ar pieteikumiem, kas uzņēmumam ir vērtīgi, nevis katru klikšķi sauciet par panākumu.",
      cta: "Lasīt rakstu",
      body: [
        "Noderīga mērīšanas pieeja sākas ar biznesa jautājumu: kuras mārketinga aktivitātes piesaista pieteikumus, kas var kļūt par klientiem? Kopā ar pārdošanas komandu definējiet kvalificētu pieteikumu. Tas var būt atkarīgs no atrašanās vietas, pakalpojuma atbilstības, budžeta vai notikušas iepazīšanās sarunas.",
        "Konsekventi uzskaitiet svarīgās darbības: iesniegtas kontaktformas, noteikta ilguma tālruņa zvanus un rezervētas konsultācijas. Formas iesniegšanu reģistrējiet pēc tās pabeigšanas, nevis brīdī, kad apmeklētājs tikai atver formu. Pārbaudiet notikumus gan telefonā, gan datorā.",
        "Saglabājiet kampaņas avotu informāciju pie pieteikuma. Vienotas UTM vērtības, skaidri nosaukumi un CRM lauks pirmajam un pēdējam saskares avotam padarīs analīzi noderīgāku. Neievietojiet personas datus URL adresēs vai analītikas parametros.",
        "Visbeidzot, salīdziniet kanālus pēc kvalificētiem pieteikumiem un turpmākajiem rezultātiem, nevis tikai sesijām vai neapstrādātam pieteikumu skaitam. Pirms secinājumiem pārbaudiet datu kvalitāti: dubulti notikumi, trūkstošas piekrišanas izvēles un nekonsekventa zvanu attiecināšana var izkropļot rezultātus."
      ]
    },
    {
      slug: "reduce-search-ad-waste",
      tag: "Google Ads",
      date: "3. decembris 2026",
      title: "Četri veidi, kā samazināt nevajadzīgus Google Ads tēriņus",
      desc: "Izmantojiet konta struktūru, vaicājumu pārbaudes un pieteikumu kvalitāti, lai no neliela budžeta iegūtu vairāk.",
      cta: "Lasīt rakstu",
      body: [
        "Nelielam reklāmas budžetam palīdz fokuss. Sāciet ar pakalpojumiem, kuriem ir skaidrs pieprasījums un pietiekama peļņa, lai segtu klienta piesaistes izmaksas. Sadalot ierobežotu budžetu pārāk daudzās kampaņās, katrai var nepietikt datu lēmumu pieņemšanai.",
        "Regulāri pārskatiet meklēšanas vaicājumus. Izslēdziet vaicājumus, kas nevar radīt pārdošanu, un pārliecinieties, ka atbilstības veidi un izslēdzamie atslēgvārdi atbilst klientu valodai. Nepievienojiet negatīvu atslēgvārdu tikai viena neveiksmīga meklējuma dēļ — vispirms izvērtējiet nodomu un pietiekamu datu apjomu.",
        "Katru reklāmu grupu sasaistiet ar atbilstošu mērķlapu. Lapai skaidri jāparāda piedāvājums, apkalpošanas teritorija un nākamais solis. Pārbaudiet, vai tā ātri ielādējas telefonā un vai forma prasa tikai informāciju, kas komandai nepieciešama, lai atbildētu.",
        "Nododiet pieteikumu kvalitātes informāciju kampaņu pārvaldītājam. Zemas formas iesniegšanas izmaksas neko nenozīmē, ja pieteikumi ir surogātpasts vai nāk no neatbilstošas auditorijas. Vērtējiet vienādu laika periodu un mainiet vienu galveno faktoru reizē."
      ]
    },
    {
      slug: "90-day-digital-growth-plan",
      tag: "Stratēģija",
      date: "3. decembris 2026",
      title: "Kas jāiekļauj reālistiskā 90 dienu digitālās izaugsmes plānā",
      desc: "Pārvērtiet garu mārketinga ideju sarakstu īsā, izmērāmu un paveicamu darbu secībā.",
      cta: "Lasīt rakstu",
      body: [
        "Noderīgs 90 dienu plāns sākas ar esošās situācijas fiksēšanu, nevis solījumu. Pierakstiet pašreizējos apmeklējuma avotus, kvalificētos pieteikumus, konversijas rādītājus un būtiskākās tehniskās problēmas. Vienojieties par vienu vai diviem biznesam svarīgiem rezultātiem un pārliecinieties, ka tos var izmērīt.",
        "Pirmajā mēnesī sakārtojiet pamatus: analītikas notikumus, lietojamību telefonā, indeksējamību un svarīgākās pakalpojumu lapas. Izvēlieties darbus pēc paredzamās ietekmes un ieguldītā laika. Netērējiet visu mēnesi paneļu pārveidošanai, ja zināmas problēmas ar formām vai lapām vēl nav novērstas.",
        "Otrajā mēnesī veiciet mērķētus eksperimentus. Tā var būt mērķlapas vēstījuma pārbaude, vienas svarīgas pakalpojumu lapas uzlabošana vai precīzi ierobežota meklēšanas kampaņa. Pirms sākuma pierakstiet hipotēzi, auditoriju, panākumu kritēriju un pārskatīšanas datumu.",
        "Pēdējā mēnesī salīdziniet rezultātus ar sākotnējo stāvokli un izlemiet, ko turpināt, mainīt vai pārtraukt. Dažiem kanāliem vajadzīgs ilgāks laiks, lai atklātu stabilu tendenci, tāpēc agrīnos rādītājus aprakstiet godīgi. Labs plāns palīdz pieņemt nākamo lēmumu — tas negarantē noteiktus ieņēmumus."
      ]
    },
    {
      slug: "latvian-local-seo-2026",
      tag: "SEO",
      date: "3. decembris 2026",
      title: "Vietējā SEO Latvijā: kontrolsaraksts pakalpojumu uzņēmumiem",
      desc: "Praktiski soļi, lai uzņēmuma informācija meklēšanas rezultātos būtu precīza un noderīga.",
      cta: "Lasīt rakstu",
      body: [
        "Vietējā SEO darbojas labāk, ja uzņēmums skaidri norāda savu reālo apkalpošanas teritoriju. Mājaslapā un uzņēmuma profilos uzturiet vienādu nosaukumu, adresi, tālruni un darba laiku. Ja uzņēmums brauc pie klientiem, nevis pieņem tos birojā, precīzi norādiet apkalpošanas zonas un nepublicējiet privātu dzīvesvietas adresi.",
        "Veidojiet lapas par pakalpojumiem un vietām tikai tad, ja uzņēmums tur patiešām strādā un var sniegt noderīgu informāciju. Viena un tā paša teksta kopēšana, mainot tikai pilsētas nosaukumu, klientam dod mazu vērtību un apgrūtina lapu atšķiršanu.",
        "Pēc pabeigta projekta lūdziet klientiem godīgas atsauksmes. Atbildiet pieklājīgi arī uz kritiku un publiskā atbildē neizpaudiet klienta privāto informāciju. Pievienojiet pašu uzņemtas fotogrāfijas un atjauniniet svētku darba laiku.",
        "Vērtējiet vietējo redzamību pēc zvaniem, norāžu pieprasījumiem un atbilstošiem formas pieteikumiem. Pozīcijas var atšķirties pēc atrašanās vietas un ierīces, tāpēc skatieties tendences un pieteikumu kvalitāti, nevis paļaujieties uz vienu manuālu meklējumu."
      ]
    }
  ]
};
