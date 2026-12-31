import { MIZAJ_META, type MizajKey } from '../types/monograph';
import { type Murakkab, type MurakkabClass, type MurakkabIngredient } from '../types/murakkab';

export interface CompactMurakkabInput {
  id: string;
  code: string;
  ur: string;
  en: string;
  ar?: string;
  fa?: string;
  form: MurakkabClass;
  trad?: 'unani' | 'ayurveda' | 'both';
  mizaj: MizajKey;
  deg: string;
  sum: string;
  afal: string[];
  uses: string[];
  /** Compact tuple: [nameUr, nameEn, linkedMufradId?, partOrRatio?] */
  ing: Array<[string, string, string?, string?]>;
  prep: string;
  dose: string;
  badraka: string;
  caution: string;
  alert?: boolean;
  sugar?: boolean;
  modern: string;
  refs?: string[];
}

export function buildCompactMurakkab(d: CompactMurakkabInput): Murakkab {
  const trad = d.trad ?? 'unani';
  const mizajInfo = MIZAJ_META[d.mizaj];
  const ingredients: MurakkabIngredient[] = d.ing.map(([nameUr, nameEn, linkedMufradId, partOrRatio]) => ({
    nameUr,
    nameEn,
    linkedMufradId,
    partOrRatio,
  }));
  const defaultRefs =
    trad === 'ayurveda'
      ? ['Ayurvedic Formulary of India (AFI) — page pending verification', 'Khazain al-Murakkabat (Hakeem Aamir Hussain Abbasi)']
      : trad === 'both'
        ? ['Qarabadeen-e-Najmul Ghani — page pending verification', 'Ayurvedic Formulary of India (AFI) — page pending verification']
        : ['Qarabadeen-e-Najmul Ghani — page pending verification', 'National Formulary of Unani Medicine (NFUM) — page pending verification'];

  return {
    id: d.id,
    code: d.code,
    urduName: d.ur,
    englishName: d.en,
    transliteration: d.en.replace(/\s*\(.*?\)\s*/g, '').trim(),
    arabicName: d.ar,
    persianName: d.fa,
    dosageForm: d.form,
    tradition: trad,
    mizajKey: d.mizaj,
    mizajLabel: d.alert ? `${mizajInfo.label} (SAFETY ALERT)` : mizajInfo.label,
    mizajDegree: d.deg,
    summary: d.sum,
    afal: d.afal,
    istemalat: d.uses,
    ingredients,
    preparation: d.prep,
    miqdarKhorak: d.dose,
    badraka: d.badraka,
    caution: d.caution,
    safetyAlert: d.alert,
    sugarBased: d.sugar,
    modernNotes: d.modern,
    classicalRefs: d.refs ?? defaultRefs,
  };
}
