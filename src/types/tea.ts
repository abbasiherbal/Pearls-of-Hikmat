export type TeaCategory =
  | 'kahwa'
  | 'herbal-milk'
  | 'green-black'
  | 'digestive'
  | 'respiratory'
  | 'calming'
  | 'global';

export type CaffeineLevel = 'none' | 'low' | 'moderate';

export interface TeaIngredient {
  nameUr: string;
  nameEn: string;
  amount: string;
  amountUr?: string;
  linkedMufradId?: string;
}

export interface TeaRecipe {
  id: string;
  code: string;
  urduName: string;
  englishName: string;
  category: TeaCategory;
  caffeine: CaffeineLevel;
  origin: string;
  summary: string;
  benefits: string[];
  ingredients: TeaIngredient[];
  brewMethod: string;
  steepTime: string;
  bestTime: string;
  caution: string;
  safetyAlert?: boolean;
  sugarNote?: boolean;
  modernNotes: string;
}

export interface TeaCategoryMeta {
  label: string;
  urdu: string;
  descUr: string;
  descEn: string;
}

export const TEA_CATEGORY_META: Record<TeaCategory, TeaCategoryMeta> = {
  kahwa: {
    label: 'Traditional Kahwas',
    urdu: 'روایتی قہوہ جات',
    descUr: 'پشاوری، کشمیری، سلیمانی، عربی اور زعفرانی قہوہ جات کی مستند تراکیب',
    descEn: 'Iconic Peshawari, Kashmiri, Sulemani, Arabic, and saffron-cardamom kahwas',
  },
  'herbal-milk': {
    label: 'Herbal Milks & Golden Brews',
    urdu: 'ہربل دودھ اور سنہری مشروبات',
    descUr: 'ہلدی دودھ (گولڈن ملک)، اسگندھ مون ملک، زعفرانی بادام، انجیر، کھجور، برہمی اور خشخاش کے روایتی ہربل دودھ',
    descEn: 'Warming Golden Milk (Haldi Doodh), Ashwagandha Moon Milk, saffron-almond, fig, date, poppy-seed, and spice-infused milks',
  },
  'green-black': {
    label: 'Green, Black & Oolong',
    urdu: 'سبز، سیاہ اور اولونگ چائے',
    descUr: 'اینٹی آکسیڈنٹ اور کیفین والی مستند پتی کی چائے مع درست دم کرنے کے طریقے',
    descEn: 'Camellia sinensis teas rich in catechins, L-theanine, and balanced caffeine',
  },
  digestive: {
    label: 'Digestive & Metabolic',
    urdu: 'ہاضمہ و میٹابولزم قہوے',
    descUr: 'سونف، اجوائن، پودینہ، ادرک، زیرہ اور مراکشی پودینے کے ہاضم قہوے',
    descEn: 'After-meal carminative blends supporting comfort, bloating relief, and warmth',
  },
  respiratory: {
    label: 'Respiratory & Seasonal',
    urdu: 'نزلی، صدری اور موسمی چائے',
    descUr: 'نزلہ، زکام، گلے کی خراش اور سرد موسم کے لیے گرم سکون بخش قہوہ جات',
    descEn: 'Warming soothing teas for throat comfort, seasonal colds, and winter balance',
  },
  calming: {
    label: 'Calming (Caffeine-Free)',
    urdu: 'پُرسکون و بے کیفین چائے',
    descUr: 'بابونہ، گلِ سرخ، لیمن گراس اور تلسی پر مشتمل رات کے سکون بخش قہوے',
    descEn: 'Zero-caffeine floral and aromatic infusions ideal for evening wind-down',
  },
  global: {
    label: 'Global Herbal Teas',
    urdu: 'عالمی ہربل چائے',
    descUr: 'کرکدے، روئی بوس، کرسنتھیمم، ایوان چائے اور افریقی/مشرقی ایشیائی مشروبات',
    descEn: 'Hibiscus, rooibos, honeybush, chrysanthemum, Siberian fireweed, and African tisanes',
  },
};

export const TEA_CATEGORY_ORDER: TeaCategory[] = [
  'kahwa',
  'herbal-milk',
  'digestive',
  'respiratory',
  'calming',
  'green-black',
  'global',
];

export const CAFFEINE_META: Record<
  CaffeineLevel,
  { labelEn: string; labelUr: string; className: string }
> = {
  none: {
    labelEn: 'Caffeine-Free',
    labelUr: 'بے کیفین',
    className: 'bg-[#1B4332]/10 text-[#1B4332] border-[#1B4332]/20',
  },
  low: {
    labelEn: 'Low Caffeine',
    labelUr: 'کم کیفین',
    className: 'bg-[#8A5A2B]/10 text-[#784A1E] border-[#8A5A2B]/25',
  },
  moderate: {
    labelEn: 'Moderate Caffeine',
    labelUr: 'درمیانی کیفین',
    className: 'bg-[#B45309]/10 text-[#92400E] border-[#B45309]/25',
  },
};
