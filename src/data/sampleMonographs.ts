import { type Monograph } from '../types/monograph';

/**
 * Curated SAMPLE records for Prototype Stage 1.
 * Every record is explicitly marked isSampleData: true and
 * verificationStatus: 'sample-pending-review'.
 * Classical texts are cited by established canonical title only—no fabricated
 * volume/page numbers or invented journal DOIs are included.
 */
export const SAMPLE_MONOGRAPHS: Monograph[] = [
  {
    id: 'kalonji-nigella-sativa',
    accessionCode: 'MUF-S001',
    englishName: 'Black Seed (Fennel Flower)',
    urduName: 'کلونجی',
    urduTransliteration: 'Kalonji',
    arabicName: 'حبة البركة / الشونيز',
    arabicTransliteration: 'Habbat al-Barakah / al-Shuniz',
    persianName: 'سیاہ دانہ (Siyah Danah)',
    scientificName: 'Nigella sativa L.',
    family: 'Ranunculaceae',
    category: 'seeds-fruits',
    partUsed: 'Dried ripe seed and cold-pressed fixed/volatile oil',
    pansarNames: ['Kalonji', 'Mangrela', 'Kala Dana (note: distinct from Ipomoea seeds)', 'Siyah Dana'],
    synonyms: ['Black Cumin', 'Shuniz', 'Habbat al-Sawda', 'Roman Coriander'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 2° · Dry 2° (Darja Doom)',
    mizajAdviaNotes:
      'Classical sources classify Shuniz as warming and drying in the second degree (some authors note third degree in hot temperaments).',
    afal: [
      'Carminative (Kasir-e-Riyah)',
      'Digestive stimulant (Hazim)',
      'Expectorant / resolves phlegm (Munaffis-e-Balgham)',
      'Diuretic (Mudir-e-Bawl)',
      'Emmenagogue (Mudir-e-Haiz)',
      'Deobstruent (Mufattih-e-Sudad)',
    ],
    istemalat: [
      'Traditional use for flatulence, sluggish digestion, and cold-phlegmatic coughs',
      'Historically used externally as a paste or oil for localized joint discomfort and skin conditions',
      'Classical compound ingredient in respiratory and digestive formulations',
    ],
    miqdarKhorak:
      'Classical textual reference only: 1–3 g whole/powdered seed; confirm individualized dosing with a qualified practitioner.',
    islah: 'Roasting lightly or soaking in vinegar is described in selected classical texts to temper pungency.',
    musleh: 'Kateera (tragacanth gum), vinegar (Sirka), or cold-moist mucilages for hot temperaments.',
    badal: 'Aniseed (Anisoon) or Ajwain in selected carminative contexts.',
    muzirAsrat: 'Excessive intake in hot-tempered (Safrawi) individuals may cause mucosal irritation, headache, or excess heat.',
    contraindications:
      'High medicinal doses are generally avoided during pregnancy (traditional emmenagogue caution). Stop before elective surgery due to theoretical antiplatelet/glycemic effects.',
    evidenceLevel: 'established',
    constituents: ['Thymoquinone', 'Thymohydroquinone', 'p-Cymene', 'Carvacrol', 'Linoleic acid', 'Oleic acid', 'Nigellicine'],
    pharmacology:
      'Preclinical and human studies primarily investigate thymoquinone-rich fractions for antioxidant, anti-inflammatory, bronchodilatory, and metabolic modulation.',
    clinicalSummary:
      'Multiple small-to-moderate randomized trials and meta-analyses suggest modest adjunctive benefits for glycemic parameters, lipid profiles, and allergic rhinitis. Heterogeneity in extract standardization remains a major limitation.',
    safetyEvidence:
      'Culinary amounts are generally well tolerated. Concentrated oils occasionally cause mild dyspepsia or contact dermatitis; liver/kidney safety of high chronic doses requires clinical monitoring.',
    drugInteractions: [
      'Antidiabetic agents (additive blood-glucose lowering)',
      'Antihypertensive medications (possible additive effect)',
      'Anticoagulants / antiplatelets (theoretical bleeding risk)',
      'CYP2D6 / CYP3A4 substrates (potential metabolic interaction at high doses)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (Book II, entry on Shuniz) — exact edition & page pending verification',
      'Ibn al-Baytar — Kitab al-Jami’ li-Mufradat al-Adwiya wa’l-Aghdhiya — exact edition pending verification',
      'Hakim Muhammad Husayn Shirazi — Makhzan al-Advia — page citation pending verification',
    ],
    scientificReferences: [
      'Peer-reviewed systematic reviews on Nigella sativa in metabolic and allergic conditions — specific PubMed IDs/DOIs to be attached during Stage 2 audit',
      'WHO / pharmacopoeial quality monographs pending exact citation verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    imageUrl: '/src/assets/images/herb_kalonji_1798431402467.jpg',
    summary:
      'Matte charcoal-black triangular seeds prized across Unani classical formularies for digestive, respiratory, and warming actions, now widely studied for thymoquinone.',
    ownerId: 'system-sample',
  },
  {
    id: 'mulethi-glycyrrhiza-glabra',
    accessionCode: 'MUF-S002',
    englishName: 'Licorice Root',
    urduName: 'ملیٹھی',
    urduTransliteration: 'Mulethi',
    arabicName: 'عرق السوس',
    arabicTransliteration: 'Irq al-Sus',
    persianName: 'شیرین بیان (Shirin Bayan)',
    scientificName: 'Glycyrrhiza glabra L.',
    family: 'Fabaceae',
    category: 'roots',
    partUsed: 'Dried peeled or unpeeled root and stolon (Rubb-us-Sus is the dried aqueous extract)',
    pansarNames: ['Mulethi', 'Asl-us-Sus', 'Yashtimadhu (regional trade)', 'Sweet Wood'],
    synonyms: ['Asl-us-Sus', 'Liquorice', 'Shirin Bayan', 'Rubb-us-Sus (extract)'],
    mizajKey: 'hot-moist',
    mizajLabel: 'Hot & Moist (Garm Tar)',
    mizajDegree: 'Hot 1° · Moist 1° (near balanced)',
    mizajAdviaNotes:
      'Generally classified in the first degree of warmth and moisture, giving it a soothing, demulcent temperament suitable for dry mucosal irritation.',
    afal: [
      'Demulcent / soothing (Mulattif / Mulaiyin)',
      'Expectorant (Munaffis-e-Balgham)',
      'Voice clearing (Musaffi-e-Sawt)',
      'Mild anti-inflammatory (Muhallil)',
      'Diuretic in classical descriptions',
    ],
    istemalat: [
      'Classical mainstay for hoarseness, dry cough, and pharyngeal irritation',
      'Used in compound syrups (Sharbat) for respiratory comfort',
      'Historically applied in digestive soothing preparations',
    ],
    miqdarKhorak:
      'Classical textual reference only: 3–7 g dried root decoction/powder. Prolonged daily intake of non-deglycyrrhizinated root carries modern safety limits.',
    islah: 'Peeling outer bark and preparing aqueous extract (Rubb-us-Sus) reduces earthiness and bitterness.',
    musleh: 'Kateera (tragacanth gum) and Unnab (jujube) in respiratory mixes; Unani authors note Gul-e-Surkh to offset heaviness on the spleen.',
    badal: 'Unnab (Ziziphus jujuba) or Sapistan for mild soothing throat action.',
    muzirAsrat: 'Classical texts note potential harm to the spleen (Tihal) and kidney congestion with excessive use.',
    contraindications:
      'Hypertension, hypokalemia, congestive heart failure, chronic kidney disease, liver cirrhosis, and pregnancy. Glycyrrhizin inhibits 11β-HSD2 causing sodium retention and potassium loss.',
    evidenceLevel: 'established',
    constituents: ['Glycyrrhizin (glycyrrhizic acid)', 'Glabridin', 'Liquiritin', 'Isoliquiritigenin', 'Flavonoids', 'Polysaccharides'],
    pharmacology:
      'Well-characterized demulcent, expectorant, and corticosteroid-sparing (mineralocorticoid-like) activity driven by glycyrrhizin metabolites (glycyrrhetinic acid).',
    clinicalSummary:
      'Recognized in European herbal pharmacopoeias for traditional upper respiratory soothing and mild dyspepsia relief. Deglycyrrhizinated (DGL) forms remove blood-pressure risks while retaining selected mucosal effects.',
    safetyEvidence:
      'Strong clinical documentation of pseudoaldosteronism (hypertension, edema, hypokalemia, arrhythmias) from chronic or high-dose glycyrrhizin intake.',
    drugInteractions: [
      'Thiazide / loop diuretics (severe hypokalemia risk)',
      'Digoxin and cardiac glycosides (toxicity heightened by low potassium)',
      'Antihypertensives (opposes blood-pressure lowering)',
      'Corticosteroids (additive mineralocorticoid effect)',
      'Warfarin (potential interaction reported)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Asl-us-Sus) — exact page pending verification',
      'Hakim Muhammad Husayn Shirazi — Makhzan al-Advia — page pending verification',
      'National Formulary of Unani Medicine (NFUM) — monograph verification pending',
    ],
    scientificReferences: [
      'European Medicines Agency (EMA) Herbal Monograph on Glycyrrhiza glabra L., radix — exact version/URL pending audit',
      'Glycyrrhizin mineralocorticoid safety reviews — specific DOI pending verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    imageUrl: '/src/assets/images/herb_mulethi_1798431402335.jpg',
    summary:
      'Sweet fibrous rootstock foundational to Unani respiratory syrups; well-studied glycyrrhizin pharmacology demands strict blood-pressure and potassium cautions.',
    ownerId: 'system-sample',
  },
  {
    id: 'sana-makki-senna',
    accessionCode: 'MUF-S003',
    englishName: 'Alexandrian Senna',
    urduName: 'سنا مکی',
    urduTransliteration: 'Sana Makki',
    arabicName: 'السنا المكي',
    arabicTransliteration: 'al-Sana al-Makki',
    persianName: 'سنا (Sana)',
    scientificName: 'Senna alexandrina Mill.',
    family: 'Fabaceae',
    category: 'leaves-flowers',
    partUsed: 'Dried leaflets and flattened pods (legumes)',
    pansarNames: ['Sana Makki', 'Sana Hindi (trade variant)', 'Berg-e-Sana'],
    synonyms: ['Cassia angustifolia', 'Cassia acutifolia', 'Tinnevelly Senna'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 1° · Dry 1°',
    mizajAdviaNotes:
      'Warming and drying in the first degree; classical physicians note its affinity for evacuating bile (Safra), black bile (Sawda), and thick phlegm.',
    afal: [
      'Purgative / cathartic (Mushil-e-Akhlat-e-Salasa)',
      'Blood purifier in classical terminology (Musaffi-e-Dam)',
      'Resolvent for phlegmatic obstructions (Munaffis)',
    ],
    istemalat: [
      'Traditional short-term evacuation for constipation and heavy humoral states',
      'Classical ingredient in Itrifal and Joshanda preparations (not for daily chronic use)',
    ],
    miqdarKhorak:
      'Classical textual reference only: short-term use under guidance; modern OTC pharmacopoeias cap standardized sennosides strictly for short-duration occasional constipation.',
    islah: 'Combined with aromatic carminatives (e.g., fennel, ginger, or rose petals) to reduce abdominal griping (Maghz).',
    musleh: 'Gul-e-Surkh (Rosa damascena), Badam Roghan (almond oil), Badiyan (fennel), or Haleela.',
    badal: 'Turbud (Operculina turpethum) or Gule Surkh in mild laxative pairings (not strictly equivalent in potency).',
    muzirAsrat: 'Abdominal cramping (Maghz), nausea, electrolyte depletion, and intestinal irritation when misused or taken chronically.',
    contraindications:
      'Intestinal obstruction, inflammatory bowel disease, appendicitis, undiagnosed abdominal pain, severe dehydration, pregnancy/lactation (avoid stimulant laxatives), and prolonged use beyond 1–2 weeks.',
    evidenceLevel: 'established',
    constituents: ['Sennosides A and B', 'Rhein', 'Aloe-emodin', 'Chrysophanol', 'Mucilage', 'Flavonoids (kaempferol)'],
    pharmacology:
      'Colonic bacterial conversion of sennosides into active rhein-anthrone stimulates peristalsis and reduces net water absorption in the colon.',
    clinicalSummary:
      'Clinically established stimulant laxative for short-term relief of occasional constipation. Claims of broad antiviral or “miracle” systemic effects (frequently circulated informally) lack clinical proof.',
    safetyEvidence:
      'Chronic overuse causes melanosis coli, hypokalemia, and laxative dependence. Rare hepatotoxicity reports exist with prolonged high-dose herbal infusions.',
    drugInteractions: [
      'Digoxin and antiarrhythmics (hypokalemia potentiates toxicity)',
      'Diuretics and corticosteroids (additive potassium loss)',
      'Oral medications generally (reduced transit time may lower absorption)',
    ],
    classicalReferences: [
      'Ibn al-Baytar — Kitab al-Mufradat (entry on Sana) — exact page pending verification',
      'Al-Antaki — Tadhkirat Uli al-Albab — pending citation verification',
      'Makhzan al-Advia — page citation pending verification',
    ],
    scientificReferences: [
      'EMA / WHO Monograph on Sennae folium & Sennae fructus — exact edition pending verification',
      'Safety notices on anthranoid laxative duration — primary citations pending audit',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    imageUrl: '/src/assets/images/herb_sana_1798431401898.jpg',
    summary:
      'Dried sage-green leaflets and papery pods classified in Unani medicine as a classic purgative; modern science confirms anthranoid laxative action requiring short-term limits.',
    ownerId: 'system-sample',
  },
  {
    id: 'phitkari-potassium-alum',
    accessionCode: 'MUF-S004',
    englishName: 'Potassium Alum (Purified)',
    urduName: 'پھٹکری سفید',
    urduTransliteration: 'Phitkari Safaid',
    arabicName: 'الشب اليماني',
    arabicTransliteration: 'al-Shabb al-Yamani',
    persianName: 'زاج سفید (Zaj-e-Safaid)',
    scientificName: 'KAl(SO₄)₂ · 12H₂O (Mineral Salt)',
    family: 'Sulfate Mineral',
    category: 'minerals-metals',
    partUsed: 'Purified calcined crystal (Shabb-e-Yamani Biryan)',
    pansarNames: ['Phitkari Safaid', 'Phatkari', 'Sufaid Phitkari', 'Biryan Phitkari'],
    synonyms: ['Alum', 'Shabb', 'Zaj-e-Safaid', 'Potash Alum'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 2° · Dry 2° (some sources cite 3°)',
    mizajAdviaNotes:
      'Classified as astringent, drying, and warming in Unani mineral pharmacology (Advia-e-Ma’diniya).',
    afal: [
      'Strong astringent (Qabiz)',
      'Styptic / hemostatic externally (Habis-ud-Dam)',
      'Desiccant / drying (Mujaffif)',
      'Topical antiseptic traditional action (Daf-e-Ta’affun)',
    ],
    istemalat: [
      'Traditional external use as a topical styptic for minor shaving nicks',
      'Diluted gargle or mouthwash in classical oral care (strictly spit out)',
      'Water clarification (coagulant/flocculant) historically',
      'Note: Internal ingestion requires extreme caution due to aluminum and toxicity risks.',
    ],
    miqdarKhorak:
      'Not recommended for unsupervised internal dosing. Classical internal mentions strictly specify purified calcined forms (Biryan) under trained supervision.',
    islah:
      'Shabb-e-Biryan (purification/calcination): heating purified alum gently on an earthen pan until puffed and anhydrous.',
    musleh: 'Ghee, milk, and mucilaginous cooling agents in traditional texts.',
    badal: 'Mazu (oak gall) or Rasaut for external astringency.',
    muzirAsrat: 'Corrosive mucosal irritation, nausea, vomiting, and systemic aluminum burden if swallowed in quantity.',
    contraindications:
      'Do not ingest raw alum. Avoid open deep wounds, eye contact, and internal use in renal impairment or pregnancy.',
    evidenceLevel: 'limited',
    constituents: ['Potassium aluminum sulfate dodecahydrate', 'Trace sulfates (purity varies heavily in raw pansar samples)'],
    pharmacology:
      'Dissociates in water releasing trivalent aluminum ions (Al³⁺) which precipitate surface proteins (astringent/hemostatic action) and exhibit mild antimicrobial properties.',
    clinicalSummary:
      'External astringent and water-flocculation properties are chemically well understood. Internal medicinal efficacy lacks modern clinical evidence and poses safety risks from aluminum exposure and heavy-metal contamination in unpurified market stone.',
    safetyEvidence:
      'Raw market minerals may contain impurities. Oral alum ingestion can cause gastrointestinal ulceration, electrolyte imbalance, and aluminum toxicity in kidney disease.',
    drugInteractions: [
      'Oral medications (aluminum salts chelate tetracyclines, fluoroquinolones, and levothyroxine if ingested)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Shabb) — pending page verification',
      'Al-Razi — Mineralogical notes in classical pharmacopoeia — pending exact citation verification',
      'Makhzan al-Advia — entry on Shabb-e-Yamani — pending verification',
    ],
    scientificReferences: [
      'Toxicological profiles on aluminum compounds & topical astringents — exact agency citations pending Stage 2 audit',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    imageUrl: '/src/assets/images/mineral_shilajit_alum_1798431402872.jpg',
    summary:
      'Translucent crystalline mineral salt used traditionally as a topical astringent and styptic; raw internal consumption carries mucosal and aluminum toxicity warnings.',
    ownerId: 'system-sample',
  },
  {
    id: 'salajeet-shilajit',
    accessionCode: 'MUF-S005',
    englishName: 'Mineral Pitch (Shilajit)',
    urduName: 'سلاجیت',
    urduTransliteration: 'Salajeet',
    arabicName: 'المومياء المعدنية / عرق الجبال',
    arabicTransliteration: 'al-Mumiya al-Ma’diniya',
    persianName: 'مومیائی (Mumiyai)',
    scientificName: 'Asphaltum punjabianum / Humic-Fulvic Exudate',
    family: 'Organo-Mineral Exudate',
    category: 'minerals-metals',
    partUsed: 'Purified dark resinous mountain exudate (Musaffa)',
    pansarNames: ['Salajeet', 'Shilajit', 'Kohi Salajeet', 'Mumiyai'],
    synonyms: ['Shilajit', 'Asphaltum', 'Rock Sweat', 'Mumiyai'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 2° · Dry 2°',
    mizajAdviaNotes:
      'Classified as warming, drying, and deeply penetrative (Latif); raw unpurified resin is considered unsuitable for direct use without traditional purification.',
    afal: [
      'Tonic / restorative in classical Unani texts (Muqawwi-e-Aam)',
      'Nervine and musculoskeletal tonic (Muqawwi-e-Asab)',
      'Resolvent / drying for chronic phlegmatic conditions',
    ],
    istemalat: [
      'Traditional convalescent tonic in fatigue and cold-temperament debility',
      'Classical mineral-herbal pairings for urinary and musculoskeletal complaints',
    ],
    miqdarKhorak:
      'Raw resin must NEVER be consumed unpurified. Classical purified (Musaffa) texts cite very small rice-grain to pea-sized amounts; heavy-metal lab screening is critical.',
    islah:
      'Tasfia / Purification (Shodhana/Musaffa): repeated aqueous extraction, filtration through fine cloth, settling, and gentle solar evaporation to remove grit and insoluble impurities.',
    musleh: 'Cow’s milk, almond oil, or cooling mucilages to offset heat and dryness.',
    badal: 'No single direct substitute; classical formularies occasionally pair Asgand or herbal tonics contextually.',
    muzirAsrat: 'Unpurified market samples frequently carry severe risks of lead, arsenic, mercury, and mycotoxins. Excess heat, restlessness, or digestive upset in hot temperaments.',
    contraindications:
      'Pregnancy, breastfeeding, active gout/elevated uric acid, hemochromatosis/iron overload, and unverified/untested raw commercial resin.',
    evidenceLevel: 'limited',
    constituents: ['Fulvic acid', 'Humic substances', 'Dibenzo-α-pyrones', 'Trace minerals (variable)', 'Potential heavy metal contaminants if unpurified'],
    pharmacology:
      'Fulvic acid and dibenzo-α-pyrones have been studied primarily in vitro and animal models for mitochondrial energy markers and antioxidant capacity.',
    clinicalSummary:
      'Small preliminary human trials explore testosterone, fatigue, and collagen/bone markers, often using proprietary standardized extracts. Broad independent replication is still lacking.',
    safetyEvidence:
      'Primary safety concern is heavy-metal contamination (lead, arsenic, mercury) in unregulated pansar/online samples. Third-party ISO-accredited lab testing is essential.',
    drugInteractions: [
      'Antidiabetic medications (possible additive effect)',
      'Iron supplements (may increase mineral load)',
      'Immunosuppressants (theoretical immune modulation)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (references to Mumiyai) — exact page pending verification',
      'Makhzan al-Advia — entry on Salajeet/Mumiyai — pending verification',
    ],
    scientificReferences: [
      'Preliminary clinical papers on purified shilajit & heavy-metal analytical surveys — exact DOIs pending verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    imageUrl: '/src/assets/images/mineral_shilajit_alum_1798431402872.jpg',
    summary:
      'Dark mountain organo-mineral exudate prized as a classical tonic; third-party heavy-metal testing and purification are critical before any use.',
    ownerId: 'system-sample',
  },
  {
    id: 'kundur-boswellia-sacra',
    accessionCode: 'MUF-S006',
    englishName: 'Frankincense (Olibanum)',
    urduName: 'کندر',
    urduTransliteration: 'Kundur',
    arabicName: 'اللبان / الكندر',
    arabicTransliteration: 'al-Luban / al-Kundur',
    persianName: 'کندر (Kundur)',
    scientificName: 'Boswellia sacra Flueck. / B. serrata',
    family: 'Burseraceae',
    category: 'gums-resins',
    partUsed: 'Air-dried oleo-gum-resin tears exuded from trunk bark',
    pansarNames: ['Kundur', 'Kundur Gugal (distinct from Commiphora)', 'Loban', 'Olibanum'],
    synonyms: ['Luban', 'Olibanum', 'Salai Guggul (B. serrata)'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 2° · Dry 1°–2°',
    mizajAdviaNotes:
      'Warming and moderately drying oleo-gum-resin; classically valued for drying excess cerebral/catarrhal moisture.',
    afal: [
      'Brain and memory tonic in classical texts (Muqawwi-e-Dimagh)',
      'Desiccant / dries phlegm (Mujaffif-e-Balgham)',
      'Astringent (Qabiz)',
      'Anti-inflammatory / analgesic in modern Boswellia research',
    ],
    istemalat: [
      'Traditional component in Majoon and Jawarish preparations for damp phlegmatic complaints',
      'External aromatic resin and traditional wound/gum preparations',
    ],
    miqdarKhorak: 'Classical textual reference only: 1–3 g purified resin or chewing tear (confirm species authenticity).',
    islah: 'Selecting pale, clean, bark-free translucent tears; soaking or combining with cooling gums if heat is excessive.',
    musleh: 'Zafran (saffron) or sugar/honey in memory tonics; rose water for hot temperaments.',
    badal: 'Mastagi (Pistacia lentiscus) in selected astringent/digestive formulations.',
    muzirAsrat: 'Headache or dryness in hot-dry (Safrawi/Sawdawi) temperaments; occasional GI upset.',
    contraindications: 'Avoid high doses in pregnancy; caution with blood-thinning drugs and known resin allergies.',
    evidenceLevel: 'limited',
    constituents: ['Boswellic acids (AKBA, KBA)', 'α-Pinene', 'Limonene', 'Incensole acetate', 'Polysaccharides'],
    pharmacology:
      'Boswellic acids (notably from Boswellia serrata standardized extracts) inhibit 5-lipoxygenase (5-LOX), reducing leukotriene-mediated inflammation.',
    clinicalSummary:
      'Small clinical trials on standardized Boswellia serrata extracts report symptom reductions in knee osteoarthritis and modest findings in inflammatory bowel conditions. Classical claims on memory enhancement remain largely unverified in human trials.',
    safetyEvidence:
      'Generally well tolerated in standardized clinical doses for short-to-medium durations; rare mild nausea or acid reflux.',
    drugInteractions: [
      'Anti-inflammatory drugs & immunosuppressants (additive/overlapping pathways)',
      'Anticoagulants (theoretical interaction)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Kundur) — exact page pending verification',
      'Kitab al-Mufradat — entry on Kundur/Luban — pending verification',
    ],
    scientificReferences: [
      'Osteoarthritis trials using standardized Boswellia serrata extracts — DOIs pending Stage 2 audit',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    summary:
      'Translucent aromatic oleo-gum-resin tears classically prized as a drying nervine tonic; Boswellia species contain 5-LOX-inhibiting boswellic acids.',
    ownerId: 'system-sample',
  },
  {
    id: 'asgand-withania-somnifera',
    accessionCode: 'MUF-S007',
    englishName: 'Winter Cherry (Ashwagandha)',
    urduName: 'اسگند ناگوری',
    urduTransliteration: 'Asgand Nagori',
    arabicName: 'العبعب المنوم',
    arabicTransliteration: 'al-Ub’ub al-Munawwim',
    persianName: 'بہمن / کاکنج (trade note)',
    scientificName: 'Withania somnifera (L.) Dunal',
    family: 'Solanaceae',
    category: 'roots',
    partUsed: 'Dried mature root',
    pansarNames: ['Asgand Nagori', 'Asgandh', 'Asgand Dakani', 'Poniar (regional confusion risk)'],
    synonyms: ['Ashwagandha', 'Indian Ginseng', 'Winter Cherry'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 1° · Dry 1°',
    mizajAdviaNotes: 'Moderately warming and drying restorative root; gentler than harsh heating nervines.',
    afal: [
      'General & nervine tonic (Muqawwi-e-Aam / Muqawwi-e-Asab)',
      'Mild sedative / calming (Musakkin)',
      'Resolvent (Muhallil-e-Waram)',
    ],
    istemalat: [
      'Traditional use for general weakness, joint stiffness, and nervous exhaustion',
      'Frequently prepared with milk (Doodh) in South Asian practice',
    ],
    miqdarKhorak: 'Classical textual reference only: 3–5 g powdered root; standardized extracts require product-specific dosing.',
    islah: 'Washing thoroughly, removing outer cork/earth, and often combining with milk to temper dryness.',
    musleh: 'Cow’s milk, ghee, or Kateera (tragacanth gum).',
    badal: 'Bahman Safaid (Centaurea behen) or Musli Safaid in tonic formulations.',
    muzirAsrat: 'GI irritation, drowsiness, and rare idiosyncratic liver injury reported with concentrated modern supplements.',
    contraindications:
      'Pregnancy, hyperthyroidism (may raise T3/T4), autoimmune conditions requiring caution, and patients with liver disease.',
    evidenceLevel: 'established',
    constituents: ['Withanolides (withaferin A, withanolide A)', 'Withanosides', 'Alkaloids (somniferine)', 'Saponins'],
    pharmacology:
      'Modulates hypothalamic-pituitary-adrenal (HPA) stress response, exhibits GABAergic-like calming activity in preclinical models, and shows anti-inflammatory signaling.',
    clinicalSummary:
      'Several small-to-moderate randomized human trials suggest modest benefits for perceived stress, anxiety scores, and sleep quality using standardized root extracts. Long-term safety data (>6 months) remain limited.',
    safetyEvidence:
      'Case reports of herb-induced liver injury (usually reversible upon discontinuation) and elevated thyroid hormones require clinical vigilance.',
    drugInteractions: [
      'Thyroid hormone replacements (additive hyperthyroid risk)',
      'Sedatives / benzodiazepines / CNS depressants (additive drowsiness)',
      'Immunosuppressants (theoretical antagonism)',
      'Antidiabetic and antihypertensive medications',
    ],
    classicalReferences: [
      'Makhzan al-Advia — entry on Asgand — exact page pending verification',
      'Unani pharmacopoeia monographs — edition verification pending',
    ],
    scientificReferences: [
      'Randomized trials of standardized Withania somnifera root extracts on stress/sleep & hepatotoxicity case series — DOIs pending verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    summary:
      'Warming restorative root widely used across South Asian Unani dispensaries; supported by growing stress-related clinical studies alongside thyroid and liver cautions.',
    ownerId: 'system-sample',
  },
  {
    id: 'amla-phyllanthus-emblica',
    accessionCode: 'MUF-S008',
    englishName: 'Indian Gooseberry (Emblic Myrobalan)',
    urduName: 'آملہ',
    urduTransliteration: 'Amla',
    arabicName: 'الأملج',
    arabicTransliteration: 'al-Amlaj',
    persianName: 'آملہ (Amlah)',
    scientificName: 'Phyllanthus emblica L. (syn. Emblica officinalis)',
    family: 'Phyllanthaceae',
    category: 'seeds-fruits',
    partUsed: 'Fresh or dried fruit pericarp (Amla Muqashshar)',
    pansarNames: ['Amla', 'Amla Khushk', 'Amla Murabba', 'Aonla'],
    synonyms: ['Amlaj', 'Emblica officinalis', 'Malacca Tree'],
    mizajKey: 'cold-dry',
    mizajLabel: 'Cold & Dry (Sard Khushk)',
    mizajDegree: 'Cold 1° · Dry 2°',
    mizajAdviaNotes:
      'Cooling and astringent; foundational Unani heart, stomach, and antioxidant-like restorative fruit.',
    afal: [
      'Cardiac & gastric tonic (Muqawwi-e-Qalb o Meda)',
      'Astringent (Qabiz)',
      'Cooling refrigerant (Mubarrid)',
      'Evacuates bile gently when soaked (Mushil-e-Safra contextually)',
    ],
    istemalat: [
      'Classical base of Jawarish-e-Amla and Itrifal formulations',
      'Traditional hair-oil infusions and cooling preserves (Murabba)',
    ],
    miqdarKhorak: 'Classical textual reference only: 3–5 g dried pericarp or traditional preserve quantity.',
    islah: 'Soaking in milk (Amla Shir-parwarda) reduces excessive harshness and cold dryness.',
    musleh: 'Honey (Shahad) or sweet almond oil in cold-dry temperaments.',
    badal: 'Haleela Kabuli (Terminalia chebula) for mild astringent gastric contexts.',
    muzirAsrat: 'Excessive intake may cause dryness, constipation, or chill in cold-dry (Sawdawi) constitutions.',
    contraindications: 'Caution with iron/blood-thinning medications and hypoglycemia risk in diabetic patients.',
    evidenceLevel: 'limited',
    constituents: ['Ascorbic acid (vitamin C complex)', 'Emblicanin A & B', 'Gallic acid', 'Ellagic acid', 'Chebulinic acid'],
    pharmacology:
      'Rich in hydrolysable tannins and polyphenols providing potent in vitro antioxidant and free-radical scavenging activity.',
    clinicalSummary:
      'Small clinical studies investigate Amla extracts for dyslipidemia, endothelial markers, and mild dyspepsia. Larger independent multicenter RCTs are still needed.',
    safetyEvidence:
      'Whole fruit is widely consumed as food with good tolerability; concentrated extracts carry theoretical antiplatelet effects.',
    drugInteractions: [
      'Anticoagulants / antiplatelets (theoretical bleeding risk)',
      'Antidiabetic agents (possible mild additive lowering)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Amlaj) — page pending verification',
      'Makhzan al-Advia — entry on Amla — page pending verification',
    ],
    scientificReferences: [
      'Polyphenol and lipid-profile studies on Emblica officinalis — specific DOIs pending verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    summary:
      'Cooling, tart astringent fruit forming the cornerstone of classical Jawarish-e-Amla and Itrifal compounds, rich in hydrolysable tannins.',
    ownerId: 'system-sample',
  },
  {
    id: 'zafran-crocus-sativus',
    accessionCode: 'MUF-S009',
    englishName: 'Saffron',
    urduName: 'زعفران',
    urduTransliteration: 'Zafran',
    arabicName: 'الزعفران',
    arabicTransliteration: 'al-Za’faran',
    persianName: 'زعفران (Za’faran)',
    scientificName: 'Crocus sativus L.',
    family: 'Iridaceae',
    category: 'leaves-flowers',
    partUsed: 'Dried crimson stigmas',
    pansarNames: ['Zafran', 'Kesar', 'Zafran Kashmiri', 'Zafran Irani'],
    synonyms: ['Kesar', 'Crocus', 'Red Gold'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 2° · Dry 1°',
    mizajAdviaNotes:
      'Fragrant warming and gently drying noble drug (Advia-e-Mufarriha) with rapid diffusing action.',
    afal: [
      'Exhilarant / mood-lifting (Mufarrih)',
      'Cardiac & brain tonic (Muqawwi-e-Qalb o Dimagh)',
      'Deobstruent (Mufattih)',
      'Emmenagogue (Mudir-e-Haiz)',
    ],
    istemalat: [
      'Classical ingredient in Mufarrih and Khameera formulations for vitality and low spirits',
      'External eye and temple pastes in historical texts',
    ],
    miqdarKhorak: 'Classical textual reference only: very small doses (pinch to ~0.5–1 g max historically; modern trials typically use ~30 mg standardized extract/day).',
    islah: 'Verify purity (frequent adulteration with dyed safflower or corn silk).',
    musleh: 'Anisoon, lemon/oxymel (Sikanjabeen), or cooling rose water in hot constitutions.',
    badal: 'Sumbul-ut-Teeb (nard) or Darcheeni in aromatic cardiac contexts.',
    muzirAsrat: 'Headache, nausea, dizziness, and toxicity at high multi-gram doses (potentially lethal above ~10–20 g).',
    contraindications: 'Pregnancy at medicinal doses (uterotonic risk), bipolar disorder (rare mania trigger reports), and severe bleeding disorders.',
    evidenceLevel: 'established',
    constituents: ['Crocin', 'Crocetin', 'Safranal', 'Picrocrocin', 'Kaempferol'],
    pharmacology:
      'Crocin and safranal modulate serotonergic, dopaminergic, and neuroinflammatory pathways in experimental models.',
    clinicalSummary:
      'Multiple small-to-moderate randomized trials suggest standardized saffron extracts (~30 mg/day) outperform placebo for mild-to-moderate depressive symptoms and PMS. Adulteration and trial sample sizes remain caveats.',
    safetyEvidence:
      'Safe in culinary amounts and short-term clinical doses (~30 mg/day). Acute toxicity occurs at gram-level medicinal overdoses.',
    drugInteractions: [
      'SSRIs / MAOIs / antidepressants (theoretical serotonin syndrome risk)',
      'Antihypertensives and anticoagulants',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Za’faran) — exact page pending verification',
      'Kitab al-Mufradat — entry on Za’faran — pending verification',
    ],
    scientificReferences: [
      'Meta-analyses on Crocus sativus in mild-to-moderate depression — DOIs pending Stage 2 audit',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    summary:
      'Fragrant crimson stigmas revered in classical Mufarrih cardiac-mood compounds; modern trials examine standardized extracts for mood while high doses are toxic.',
    ownerId: 'system-sample',
  },
  {
    id: 'afsanteen-artemisia-absinthium',
    accessionCode: 'MUF-S010',
    englishName: 'Wormwood (Common Absinthium)',
    urduName: 'افسنتین',
    urduTransliteration: 'Afsanteen',
    arabicName: 'الأفسنتين الرومي',
    arabicTransliteration: 'al-Afsantin al-Rumi',
    persianName: 'افسنتین (Afsantin)',
    scientificName: 'Artemisia absinthium L.',
    family: 'Asteraceae',
    category: 'herbs',
    partUsed: 'Dried flowering aerial tops and leaves',
    pansarNames: ['Afsanteen', 'Afsanteen Rumi', 'Mastaru (regional variant)', 'Vilayati Afsanteen'],
    synonyms: ['Absinthium', 'Wormwood', 'Afsantin Rumi'],
    mizajKey: 'hot-dry',
    mizajLabel: 'Hot & Dry (Garm Khushk)',
    mizajDegree: 'Hot 1°–2° · Dry 2°–3°',
    mizajAdviaNotes:
      'Strongly bitter, warming, and drying herb traditionally associated with clearing stagnant hepatic and gastric humors.',
    afal: [
      'Bitter tonic / appetite stimulant (Muqawwi-e-Meda)',
      'Deobstruent for liver/spleen in classical texts (Mufattih-e-Sudad)',
      'Anthelmintic / vermifuge (Qatil-e-Deedan)',
      'Resolvent (Muhallil)',
    ],
    istemalat: [
      'Classical ingredient in Arq-e-Afsanteen and bitter hepatic/digestive infusions',
      'Historical short-course use for intestinal worms',
    ],
    miqdarKhorak: 'Classical textual reference only: brief, carefully bounded courses; thujone-rich essential oil must NOT be ingested.',
    islah: 'Using dried thujone-low aqueous infusions rather than essential oils; pairing with sweet aromatics.',
    musleh: 'Anisoon (aniseed), Gul-e-Surkh, or honey.',
    badal: 'Kasni (chicory) or Chirayta contextually as bitter hepatic herbs (not identical potency).',
    muzirAsrat: 'Headache, nausea, dizziness, neurotoxicity/seizures if thujone-rich oil or high prolonged doses are taken.',
    contraindications:
      'Pregnancy, breastfeeding, epilepsy or seizure disorders, porphyria, Asteraceae/ragweed allergy, and kidney disease.',
    evidenceLevel: 'traditional-only',
    constituents: ['Absinthin (bitter sesquiterpene lactone)', 'α- and β-Thujone (volatile oil)', 'Azulene', 'Flavonoids'],
    pharmacology:
      'Bitter sesquiterpene lactones stimulate cephalic-phase digestive secretions; thujone acts as a GABA-A receptor antagonist (neurotoxic at elevated exposure).',
    clinicalSummary:
      'Traditional bitter-digestive use is documented historically, while modern human clinical trials remain sparse and small (exploratory Crohn’s studies only). Thujone toxicity strictly restricts essential oil use.',
    safetyEvidence:
      'Thujone carries established regulatory maximum exposure limits due to neurotoxicity and seizure risk.',
    drugInteractions: [
      'Anticonvulsants (may lower seizure threshold)',
      'Acid-suppressing drugs (bitter stimulation may oppose action)',
      'Anticoagulants (theoretical risk)',
    ],
    classicalReferences: [
      'Ibn Sina — Al-Qanun fi’l-Tibb (entry on Afsantin) — page pending verification',
      'Ibn al-Baytar — Kitab al-Mufradat — page pending verification',
    ],
    scientificReferences: [
      'European Medicines Agency monograph on Absinthii herba (thujone limits) — exact citation pending verification',
    ],
    verificationStatus: 'sample-pending-review',
    isSampleData: true,
    visibility: 'public',
    summary:
      'Strongly bitter aerial herb historically used in hepatic and digestive distillates (Arq); contains thujone requiring strict neurotoxicity precautions.',
    ownerId: 'system-sample',
  },
];

export interface GlossaryTerm {
  term: string;
  urdu: string;
  definition: string;
}

export const UNANI_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Mufradat',
    urdu: 'مفردات',
    definition: 'Simple (single) medicinal substances of botanical, mineral, or animal origin used prior to compounding.',
  },
  {
    term: 'Mizaj',
    urdu: 'مزاج',
    definition: 'Temperament describing a drug’s qualitative action across Heat/Cold and Dryness/Moisture, typically graded from 1st (Awal) to 4th (Chaharum) degree.',
  },
  {
    term: 'Af’al',
    urdu: 'افعال',
    definition: 'Classical pharmacological actions attributed to a remedy, such as Kasir-e-Riyah (carminative) or Qabiz (astringent).',
  },
  {
    term: 'Istemalat',
    urdu: 'استعمالات',
    definition: 'Documented traditional therapeutic indications and practical routes of administration.',
  },
  {
    term: 'Islah',
    urdu: 'اصلاح',
    definition: 'Purification, detoxification, or preparatory processing (e.g., Biryan calcination or soaking) to reduce harshness or impurities.',
  },
  {
    term: 'Musleh',
    urdu: 'مصلح',
    definition: 'Corrective agent paired with a primary drug to buffer its undesired heat, cold, dryness, or griping side effects.',
  },
  {
    term: 'Badal',
    urdu: 'بدل',
    definition: 'Classical substitute used when the primary herb or mineral is unavailable or unsuitable for a patient’s temperament.',
  },
  {
    term: 'Miqdar-e-Khorak',
    urdu: 'مقدار خوراک',
    definition: 'Traditional single dose recorded in classical texts (not an individualized clinical prescription).',
  },
  {
    term: 'Muzir Asrat',
    urdu: 'مضر اثرات',
    definition: 'Adverse or harmful effects observed with excessive dose, improper preparation, or mismatched temperament.',
  },
  {
    term: 'Pansar',
    urdu: 'پنسار',
    definition: 'Traditional South Asian herbal and mineral apothecary shop; local trade names can vary by city and sometimes overlap across species.',
  },
];
