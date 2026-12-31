export type SupplementCategory =
  | 'seeds-dry-fruits'
  | 'fruit-vinegars'
  | 'whole-foods'
  | 'herbal-single'
  | 'herbal-formulas'
  | 'vitamins'
  | 'minerals'
  | 'fatty-acids'
  | 'probiotics'
  | 'amino-performance'
  | 'metabolic-cellular'
  | 'joint-sleep-eye'
  | 'functional-foods'
  | 'formulas';

export type SupplementSourceType = 'food-herbal' | 'clinical-nutrient';

export type EvidenceGrade = 'strong' | 'moderate' | 'targeted';

export interface SupplementIngredient {
  nameUr: string;
  nameEn: string;
  amount: string;
  amountUr?: string;
  role?: string;
  roleUr?: string;
  linkedMufradId?: string;
}

export interface SupplementEntry {
  id: string;
  code: string;
  urduName: string;
  englishName: string;
  category: SupplementCategory;
  sourceType?: SupplementSourceType;
  evidenceGrade: EvidenceGrade;
  summary: string;
  summaryUr?: string;
  primaryUses: string[];
  primaryUsesUr?: string[];
  whoBenefits: string[];
  whoBenefitsUr?: string[];
  bestForms: string;
  bestFormsUr?: string;
  typicalAdultDose: string;
  typicalAdultDoseUr?: string;
  upperLimit: string;
  upperLimitUr?: string;
  timingWithFood: string;
  timingWithFoodUr?: string;
  foodSources: string[];
  foodSourcesUr?: string[];
  drugInteractions: string[];
  drugInteractionsUr?: string[];
  caution: string;
  cautionUr?: string;
  safetyAlert?: boolean;
  modernNotes: string;
  modernNotesUr?: string;
  authoritativeRefs: string[];
  authoritativeRefsUr?: string[];
  ingredients?: SupplementIngredient[];
  linkedMufradIds?: string[];
}

export interface SupplementCategoryMeta {
  label: string;
  urdu: string;
  descUr: string;
  descEn: string;
  sourceType: SupplementSourceType;
}

export const SUPPLEMENT_CATEGORY_META: Record<SupplementCategory, SupplementCategoryMeta> = {
  'seeds-dry-fruits': {
    label: 'Seeds & Dry-Fruit Supplements',
    urdu: 'بیج اور خشک میوہ جات کے سپلیمنٹس',
    descUr: 'مغزِ کدو، تل، السی، چار مغز، بادام، اخروٹ، پستہ، کاجو، انجیر، خوبانی، آلو بخارا، کشمش اور کھجور کے قدرتی غذائی سپلیمنٹس — درست گرام وزن کے ساتھ',
    descEn: 'Pure whole-food supplements crafted exclusively from natural seeds, nuts, and dried fruits with exact gram weights and daily dosing',
    sourceType: 'food-herbal',
  },
  'fruit-vinegars': {
    label: 'Fruit Vinegars (Sirka Jat)',
    urdu: 'پھلوں کے قدرتی سرکے (سرکہ جات)',
    descUr: 'سیب، جامن، انگور، کھجور، انار، چقندر، انجیر، بالسامک، ناریل، گنّا، آلو بخارا، شہتوت، انناس، لیموں، رسبری اور املوک کے سرکے — فوائد، محفوظ مقدار اور احتیاط کے ساتھ',
    descEn: '17 natural fermented fruit & root vinegars (apple cider, beetroot, jamun, grape, date, pomegranate, fig, balsamic, coconut, sugarcane, plum, mulberry, pineapple, lemon, berry, persimmon & garlic-ginger tonic) with benefits and safe dilution dosing',
    sourceType: 'food-herbal',
  },
  'whole-foods': {
    label: 'Whole-Food Supplements',
    urdu: 'قدرتی غذائی سپلیمنٹس',
    descUr: 'خالص غذائی اجزاء جیسے کلونجی کا تیل، شہدِ بیری، عجوہ کھجور، انجیر و زیتون، تل، کدو کے بیج، جو کا تلبینہ اور ستو',
    descEn: 'Unrefined whole-food concentrates including black seed oil, raw Sidr honey, dates, fig & olive oil, seeds, barley talbina, and sattu',
    sourceType: 'food-herbal',
  },
  'herbal-single': {
    label: 'Single Herbal Supplements',
    urdu: 'مفرد ہربل سپلیمنٹس',
    descUr: 'اسگند ناگوری، ہلدی، ادرک، میتھی دانہ، دارچینی، سوہانجنہ، ستاور، گلو، اسپغول، السی اور چیا کے بیج',
    descEn: 'Single-plant herbal supplements backed by traditional practice and human nutrition research',
    sourceType: 'food-herbal',
  },
  'herbal-formulas': {
    label: 'Natural Food & Herbal Blends (with Grams)',
    urdu: 'قدرتی غذائی و ہربل فارمولے (مع اوزان)',
    descUr: 'مغزِ کدو، تل، السی، بادام، مخانہ، ستو، چنے اور جڑی بوٹیوں کے سپلیمنٹ آمیزے — ہر جزء کے درست گرام وزن اور روزانہ خوراک کے ساتھ',
    descEn: 'Homemade whole-food, seed, nut, and herbal supplement blends with exact gram weights and daily adult dosing',
    sourceType: 'food-herbal',
  },
  vitamins: {
    label: 'Vitamins',
    urdu: 'حیاتین (وٹامنز)',
    descUr: 'بنیادی حیاتین (ڈی، بی بارہ، سی، فولیٹ، کے ٹو وغیرہ) مع روزانہ مقدار اور حفاظتی حد',
    descEn: 'Essential water- and fat-soluble vitamins with RDA ranges and upper safety limits',
    sourceType: 'clinical-nutrient',
  },
  minerals: {
    label: 'Minerals & Electrolytes',
    urdu: 'معدنیات و نمکیات',
    descUr: 'میگنیشیم، زنک، فولاد، آئوڈین، سیلینیم اور نمکیات کی قابلِ جذب اقسام',
    descEn: 'Bioavailable essential minerals and electrolytes for nerve, blood, and thyroid support',
    sourceType: 'clinical-nutrient',
  },
  'fatty-acids': {
    label: 'Omega-3 & Fatty Acids',
    urdu: 'اومیگا اور چکنائی والے تیزاب',
    descUr: 'دل، دماغ اور سوجن کے لیے تحقیقی طور پر ثابت شدہ قدرتی چکنائی والے تیزاب',
    descEn: 'Evidence-backed omega-3 EPA/DHA, algal, cod liver, and essential lipid supplements',
    sourceType: 'clinical-nutrient',
  },
  probiotics: {
    label: 'Probiotics & Prebiotics',
    urdu: 'مفید جراثیم اور غذائی ریشہ',
    descUr: 'معدہ، آنتوں کی صحت اور مدافعتی توازن کے لیے ثابت شدہ مفید جراثیم اور قدرتی ریشہ',
    descEn: 'Clinically studied probiotic strains and fermentable prebiotic fibers for gut health',
    sourceType: 'clinical-nutrient',
  },
  'amino-performance': {
    label: 'Amino Acids & Strength',
    urdu: 'امینو تیزاب اور جسمانی توانائی',
    descUr: 'پٹھوں، دماغی یکسوئی اور تھکن کے لیے تحقیقی غذائی اجزاء',
    descEn: 'Creatine, collagen, L-theanine, taurine, NAC, and well-studied amino acids',
    sourceType: 'clinical-nutrient',
  },
  'metabolic-cellular': {
    label: 'Metabolic & Heart Health',
    urdu: 'میٹابولزم اور قلبی صحت',
    descUr: 'توانائی، چکنائی اور شکر کے توازن میں معاون تحقیقی اجزاء',
    descEn: 'CoQ10, alpha-lipoic acid, plant sterols, berberine, and vascular antioxidants',
    sourceType: 'clinical-nutrient',
  },
  'joint-sleep-eye': {
    label: 'Joint, Sleep & Eye',
    urdu: 'جوڑ، نیند اور بصارت',
    descUr: 'بصارت، سکون بخش نیند اور جوڑوں کی نگہداشت کے لیے ثابت شدہ غذائی مدد',
    descEn: 'Melatonin, lutein/zeaxanthin, glucosamine, undenatured collagen, and recovery nutrients',
    sourceType: 'clinical-nutrient',
  },
  'functional-foods': {
    label: 'Proven Functional Foods',
    urdu: 'ثابت شدہ غذائی اجزاء',
    descUr: 'السی، چیا، اسپغول، چقندر، اسپرولینا اور جَو کے قدرتی ریشے جیسے مستند غذائی اجزاء',
    descEn: 'Whole-food concentrates backed by clinical nutrition trials for fiber, nitrates, and lipids',
    sourceType: 'food-herbal',
  },
  formulas: {
    label: 'Combination Formulas',
    urdu: 'طبی مرکب سپلیمنٹس',
    descUr: 'ایک سے زیادہ طبی و غذائی اجزاء پر مشتمل فارمولے — ہر جزء کی مقدار اور کام کے ساتھ',
    descEn: 'Multi-ingredient evidence-based supplement stacks with full ingredient-by-ingredient amounts and roles',
    sourceType: 'clinical-nutrient',
  },
};

export const SUPPLEMENT_CATEGORY_ORDER: SupplementCategory[] = [
  'seeds-dry-fruits',
  'fruit-vinegars',
  'whole-foods',
  'herbal-single',
  'herbal-formulas',
  'functional-foods',
  'vitamins',
  'minerals',
  'fatty-acids',
  'probiotics',
  'amino-performance',
  'metabolic-cellular',
  'joint-sleep-eye',
  'formulas',
];

export const EVIDENCE_GRADE_META: Record<
  EvidenceGrade,
  { labelEn: string; labelUr: string; className: string; descEn: string; descUr: string }
> = {
  strong: {
    labelEn: 'Strong Clinical Evidence',
    labelUr: 'مضبوط طبی شواہد',
    className: 'bg-[#1B4332]/12 text-[#1B4332] border-[#1B4332]/25',
    descEn: 'Backed by consistent human RCTs, meta-analyses, or established clinical guidelines.',
    descUr: 'متعدد انسانی مطالعات اور معیاری طبی رہنما اصولوں سے ثابت شدہ۔',
  },
  moderate: {
    labelEn: 'Moderate Evidence',
    labelUr: 'درمیانے طبی شواہد',
    className: 'bg-[#8A5A2B]/12 text-[#784A1E] border-[#8A5A2B]/25',
    descEn: 'Promising human clinical trials with meaningful effect sizes; individual response varies.',
    descUr: 'مستند انسانی مطالعے موجود ہیں؛ تاہم اثر ہر فرد اور صورتِ حال کے مطابق مختلف ہوتا ہے۔',
  },
  targeted: {
    labelEn: 'Targeted / Deficiency Use',
    labelUr: 'مخصوص کمی یا ضرورت کے لیے',
    className: 'bg-[#334155]/10 text-[#334155] border-[#334155]/25',
    descEn: 'Best reserved for lab-confirmed deficiency, specific life stages, or medical guidance.',
    descUr: 'خون کے ٹیسٹ سے ثابت شدہ کمی، حمل یا مخصوص طبی حالت میں معالج کے مشورے سے موزوں۔',
  },
};
