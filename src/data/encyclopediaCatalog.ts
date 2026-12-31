import { type Monograph } from '../types/monograph';
import { SAMPLE_MONOGRAPHS } from './sampleMonographs';
import { EXTENDED_BOTANICAL_PART1 } from './extendedMateriaMedica';
import { EXTENDED_BOTANICAL_PART2 } from './extendedMineralsResins';
import { HERBS_WAVE_A } from './herbsWaveA';
import { HERBS_WAVE_B } from './herbsWaveB';
import { SPICES_WAVE_C } from './spicesWaveC';
import { HERBS_EXTRA_WAVE_D } from './herbsExtraWaveD';
import { MINERALS_CHEMICALS_WAVE_E } from './mineralsChemicalsWaveE';
import { AYURVEDA_WAVE_F } from './ayurvedaWaveF';
import { ROOTS_BARKS_WAVE_G } from './rootsBarksWaveG';
import { SEEDS_FRUITS_HERBS_WAVE_H } from './seedsFruitsHerbsWaveH';
import { MINERALS_SALTS_OILS_WAVE_I } from './mineralsSaltsOilsWaveI';
import { SPICES_AROMATICS_WAVE_J } from './spicesAromaticsWaveJ';
import { GUMS_HERBS_AYUR_WAVE_K } from './gumsHerbsAyurWaveK';
import { MINERALS_CHEM_SALTS_WAVE_L } from './mineralsChemSaltsWaveL';
import { COMPACT_HERBS_ROOTS_WAVE_M } from './compactHerbsRootsWaveM';
import { COMPACT_SEEDS_FRUITS_WAVE_N } from './compactSeedsFruitsWaveN';
import { COMPACT_MINERALS_CHEM_WAVE_O } from './compactMineralsChemWaveO';
import { COMPACT_WAVE_P } from './compactWaveP';
import { COMPACT_WAVE_Q } from './compactWaveQ';
import { COMPACT_WAVE_R } from './compactWaveR';
import { COMPACT_WAVE_S } from './compactWaveS';
import { COMPACT_WAVE_T } from './compactWaveT';
import { COMPACT_WAVE_U } from './compactWaveU';
import { COMPACT_WAVE_V } from './compactWaveV';
import { COMPACT_WAVE_W } from './compactWaveW';
import { COMPACT_WAVE_X } from './compactWaveX';
import { COMPACT_WAVE_Y } from './compactWaveY';
import { COMPACT_WAVE_Z } from './compactWaveZ';
import { COMPACT_EAST_ASIA_WAVE_AA } from './compactEastAsiaWaveAA';
import { COMPACT_AFRICA_CENTRAL_ASIA_WAVE_AB } from './compactAfricaCentralAsiaWaveAB';
import { COMPACT_WAVE_AC } from './compactWaveAC';

/**
 * Khazain al-Mufradat — Compiled by Hakeem Aamir Hussain Abbasi.
 * Complete 1,272-entry Unani, Ayurvedic, East Asian, Siberian, Central Asian &
 * African Materia Medica catalog organized in the scholarly tradition of
 * Hakeem Najmul Ghani's Khazain-ul-Advia and classical Ayurvedic Dravyaguna texts.
 *
 * Covers herbs, roots, barks, leaves, flowers, spices, aromatics, nuts, seeds,
 * fruits, grains, legumes, gums, resins, minerals, metals, salts, gemstones,
 * clays, marine shells, acids, chemicals, oils, hydrosols, vinegars, mannas,
 * and Ayurvedic, Chinese, Korean, Siberian, Central Asian, & African botanicals.
 */
export const ENCYCLOPEDIA_CATALOG: Monograph[] = [
  ...SAMPLE_MONOGRAPHS.map((m) => ({
    ...m,
    verificationStatus: 'partially-verified' as const,
    isSampleData: false,
  })),
  ...EXTENDED_BOTANICAL_PART1,
  ...EXTENDED_BOTANICAL_PART2,
  ...HERBS_WAVE_A,
  ...HERBS_WAVE_B,
  ...SPICES_WAVE_C,
  ...HERBS_EXTRA_WAVE_D,
  ...MINERALS_CHEMICALS_WAVE_E,
  ...AYURVEDA_WAVE_F,
  ...ROOTS_BARKS_WAVE_G,
  ...SEEDS_FRUITS_HERBS_WAVE_H,
  ...MINERALS_SALTS_OILS_WAVE_I,
  ...SPICES_AROMATICS_WAVE_J,
  ...GUMS_HERBS_AYUR_WAVE_K,
  ...MINERALS_CHEM_SALTS_WAVE_L,
  ...COMPACT_HERBS_ROOTS_WAVE_M,
  ...COMPACT_SEEDS_FRUITS_WAVE_N,
  ...COMPACT_MINERALS_CHEM_WAVE_O,
  ...COMPACT_WAVE_P,
  ...COMPACT_WAVE_Q,
  ...COMPACT_WAVE_R,
  ...COMPACT_WAVE_S,
  ...COMPACT_WAVE_T,
  ...COMPACT_WAVE_U,
  ...COMPACT_WAVE_V,
  ...COMPACT_WAVE_W,
  ...COMPACT_WAVE_X,
  ...COMPACT_WAVE_Y,
  ...COMPACT_WAVE_Z,
  ...COMPACT_EAST_ASIA_WAVE_AA,
  ...COMPACT_AFRICA_CENTRAL_ASIA_WAVE_AB,
  ...COMPACT_WAVE_AC,
];

export const CLASSICAL_ACTIONS = [
  { key: 'Kasir-e-Riyah', label: 'Carminative', urdu: 'کاسرِ ریاح' },
  { key: 'Munaffis-e-Balgham', label: 'Expectorant', urdu: 'منفثِ بلغم' },
  { key: 'Muhallil', label: 'Resolvent', urdu: 'محللِ اورام' },
  { key: 'Qabiz', label: 'Astringent', urdu: 'قابض' },
  { key: 'Mubarrid', label: 'Cooling', urdu: 'مبرد' },
  { key: 'Mulaiyin', label: 'Demulcent / Laxative', urdu: 'ملین' },
  { key: 'Muqawwi', label: 'Tonic', urdu: 'مقوی' },
  { key: 'Mufarrih', label: 'Exhilarant', urdu: 'مفرح' },
  { key: 'Mufattih', label: 'Deobstruent', urdu: 'مفتحِ سدد' },
  { key: 'Hazim', label: 'Digestive', urdu: 'ہاضم' },
  { key: 'Musaffi-e-Dam', label: 'Blood Purifier', urdu: 'مصفیٰ خون' },
  { key: 'Mudir-e-Bawl', label: 'Diuretic', urdu: 'مدرِ بول' },
  { key: 'Musakkin', label: 'Calming / Analgesic', urdu: 'مسکن' },
  { key: 'Daf-e-Qai', label: 'Anti-emetic', urdu: 'دافعِ قے' },
] as const;

export const URDU_ALPHABET_INDEX = [
  'ا',
  'آ',
  'ب',
  'پ',
  'ت',
  'ج',
  'چ',
  'ح',
  'خ',
  'د',
  'ر',
  'ز',
  'س',
  'ش',
  'ص',
  'ع',
  'غ',
  'ف',
  'ق',
  'ک',
  'گ',
  'ل',
  'م',
  'ن',
  'ہ',
  'و',
  'ی',
] as const;

export function getFirstUrduLetter(urduName: string): string {
  const trimmed = urduName.trim().replace(/^(برگ|گل|تخم|پوست|مغز|بیج|جڑ|شیرہ|روغن|عرق|سنگ)\s+(و\s+گل\s+)?/u, '');
  const ch = trimmed.charAt(0);
  if (ch === 'أ' || ch === 'إ') return 'ا';
  if (ch === 'ھ') return 'ہ';
  return ch;
}

export function findRelatedMonograph(text: string, catalog: Monograph[], excludeId: string): Monograph | null {
  const lower = text.toLowerCase();
  for (const candidate of catalog) {
    if (candidate.id === excludeId) continue;
    const names = [
      candidate.urduTransliteration.split(/[/(]/)[0].trim().toLowerCase(),
      candidate.englishName.split(/[/(]/)[0].trim().toLowerCase(),
    ].filter((n) => n.length >= 4);
    if (names.some((n) => lower.includes(n))) {
      return candidate;
    }
  }
  return null;
}
