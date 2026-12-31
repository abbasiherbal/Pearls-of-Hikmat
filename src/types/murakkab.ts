import { type MizajKey } from './monograph';

export type MurakkabClass =
  | 'itrifal'
  | 'jawarish'
  | 'majoon'
  | 'khamira'
  | 'sharbat'
  | 'habb-qurs'
  | 'safoof'
  | 'laooq-joshanda'
  | 'arq'
  | 'roghan-marham'
  | 'kushta'
  | 'ayurvedic';

export interface MurakkabIngredient {
  nameUr: string;
  nameEn: string;
  partOrRatio?: string;
  amount?: string;
  amountUr?: string;
  roleUr?: string;
  linkedMufradId?: string;
}

export interface Murakkab {
  id: string;
  code: string;
  urduName: string;
  englishName: string;
  transliteration: string;
  arabicName?: string;
  persianName?: string;
  dosageForm: MurakkabClass;
  tradition: 'unani' | 'ayurveda' | 'both';
  mizajKey: MizajKey;
  mizajLabel: string;
  mizajDegree: string;
  summary: string;
  afal: string[];
  istemalat: string[];
  ingredients: MurakkabIngredient[];
  preparation: string;
  miqdarKhorak: string;
  badraka: string;
  caution: string;
  safetyAlert?: boolean;
  sugarBased?: boolean;
  modernNotes: string;
  classicalRefs: string[];
}

export interface MurakkabClassMeta {
  label: string;
  urdu: string;
  descUr: string;
  descEn: string;
}

export const MURAKKAB_CLASS_META: Record<MurakkabClass, MurakkabClassMeta> = {
  itrifal: {
    label: 'Itrifal',
    urdu: 'اطریفل',
    descUr: 'ہلیلہ، بلیلہ اور آملہ پر مشتمل کلاسیکی دماغی و ہاضم معاجین',
    descEn: 'Classical electuaries anchored by the three myrobalans (Halela, Balela, Amla)',
  },
  jawarish: {
    label: 'Jawarish',
    urdu: 'جوارش',
    descUr: 'معدہ، جگر اور ہاضمہ کی تقویت کے لیے درشت پسی ہوئی خوشبودار معاجین',
    descEn: 'Coarse aromatic digestive electuaries tailored for stomach and liver comfort',
  },
  majoon: {
    label: 'Majoon',
    urdu: 'معجون',
    descUr: 'شہد یا شکر کے قوام میں تیار شدہ عمومی و خصوصی مقوی مرکبات',
    descEn: 'Soft honey- or syrup-based classical compound electuaries',
  },
  khamira: {
    label: 'Khamira',
    urdu: 'خمیرہ',
    descUr: 'مفرحِ قلب و دماغ پھینٹے ہوئے نازک خمیرہ جات',
    descEn: 'Whipped aromatic cooling cordials traditionally used for heart and nerve calm',
  },
  sharbat: {
    label: 'Sharbat',
    urdu: 'شربت',
    descUr: 'جوشاندوں یا عرقوں میں تیار شدہ میٹھے مشروباتی مرکبات',
    descEn: 'Concentrated herbal syrups mixed with water for throat, liver, or cooling uses',
  },
  'habb-qurs': {
    label: 'Habb & Qurs',
    urdu: 'حب و قرص',
    descUr: 'کلاسیکی گولیاں اور ٹکیاں جن میں درست مقدار اور حفاظتی احتیاط ضروری ہے',
    descEn: 'Traditional pills and lozenge tablets requiring exact dosing and safety review',
  },
  safoof: {
    label: 'Safoof / Churna',
    urdu: 'سفوف اور چورن',
    descUr: 'باریک سفوف کی صورت میں تیار شدہ خشک ادویاتی آمیزے',
    descEn: 'Finely ground dry herbal powder blends',
  },
  'laooq-joshanda': {
    label: 'Laooq & Joshanda',
    urdu: 'لعوق و جوشاندہ',
    descUr: 'چاٹنے والی صدری ادویہ اور موسمی نزلی جوشاندے',
    descEn: 'Soothing linctuses and boiled herbal decoctions for respiratory comfort',
  },
  arq: {
    label: 'Arq (Distillate)',
    urdu: 'عرق (مقطر)',
    descUr: 'قرع انبیق کے ذریعے کشید کردہ خوشبودار آبی عرقیات',
    descEn: 'Steam-distilled aromatic hydrosols used singly or as vehicles (Badraka)',
  },
  'roghan-marham': {
    label: 'Roghan & Marham',
    urdu: 'روغن و مرہم',
    descUr: 'مالش، بیرونی استعمال اور سکون بخش تیل و مرہم',
    descEn: 'Compound oils and external soothing ointments',
  },
  kushta: {
    label: 'Kushta (Safety Ref)',
    urdu: 'کشتہ (حفاظتی حوالہ)',
    descUr: 'تکلیس شدہ معدنی و دھاتی مرکبات — بھاری دھاتوں کے خطرے کی وجہ سے انتہائی احتیاط طلب',
    descEn: 'Calcined mineral preparations — strictly flagged for heavy-metal and dosing hazards',
  },
  ayurvedic: {
    label: 'Ayurvedic Classics',
    urdu: 'آیورویدک مرکبات',
    descUr: 'چرن، راسائن اور آرسٹ جیسے مستند کلاسیکی آیورویدک مرکبات',
    descEn: 'Classical Ayurvedic Churna, Rasayana, and Arishta formulations',
  },
};

export const MURAKKAB_CLASS_ORDER: MurakkabClass[] = [
  'itrifal',
  'jawarish',
  'majoon',
  'khamira',
  'sharbat',
  'habb-qurs',
  'safoof',
  'laooq-joshanda',
  'arq',
  'roghan-marham',
  'kushta',
  'ayurvedic',
];
