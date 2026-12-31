import {
  MIZAJ_META,
  type EvidenceLevel,
  type MateriaCategory,
  type MizajKey,
  type Monograph,
} from '../types/monograph';

/**
 * Concise scholarly input format for classical Unani & Ayurvedic single drugs
 * (Mufradat) compiled by Hakeem Aamir Hussain Abbasi for Khazain al-Mufradat.
 * Produces full, schema-compliant Monograph objects with zero fabricated DOIs
 * or page numbers.
 */
export interface CompactMufradInput {
  code: string;
  id: string;
  en: string;
  ur: string;
  ut: string;
  ar?: string;
  fa?: string;
  sci: string;
  fam: string;
  cat: MateriaCategory;
  part: string;
  pansar: string[];
  mizaj: MizajKey;
  deg: string;
  afal: string[];
  uses: string[];
  dose: string;
  musleh: string;
  badal: string;
  islah: string;
  caution: string;
  ev: EvidenceLevel;
  cons: string[];
  sum: string;
  trad?: 'unani' | 'ayurveda' | 'both' | 'mineral';
  toxic?: boolean;
  interactions?: string[];
}

export function buildCompactMonograph(d: CompactMufradInput): Monograph {
  const mizajInfo = MIZAJ_META[d.mizaj];
  const classicalRefs =
    d.trad === 'ayurveda'
      ? ['Bhavaprakasha Nighantu / Charaka Samhita — page pending verification', 'Khazain al-Mufradat (Hakeem Aamir Hussain Abbasi) — index entry']
      : d.trad === 'mineral'
        ? ['Hakeem Najmul Ghani — Khazain-ul-Advia — page pending verification', 'Rasaratna Samuccaya — page pending verification']
        : d.trad === 'both'
          ? ['Hakeem Najmul Ghani — Khazain-ul-Advia — page pending verification', 'Bhavaprakasha Nighantu — page pending verification']
          : ['Hakeem Najmul Ghani — Khazain-ul-Advia — page pending verification', 'Ibn Sina — Al-Qanun fi’l-Tibb — page pending verification'];

  const sciRefLabel = d.toxic
    ? `Toxicology and safety literature on ${d.sci.split(/[ (]/).slice(0, 2).join(' ')} — DOIs pending verification`
    : `Pharmacognosy / ethnobotany reviews on ${d.sci.split(/[ (]/).slice(0, 2).join(' ')} — DOIs pending verification`;

  return {
    id: d.id,
    accessionCode: d.code,
    englishName: d.en,
    urduName: d.ur,
    urduTransliteration: d.ut,
    arabicName: d.ar,
    persianName: d.fa,
    scientificName: d.sci,
    family: d.fam,
    category: d.cat,
    partUsed: d.part,
    pansarNames: d.pansar,
    synonyms: [d.ut, ...d.pansar.slice(0, 2)],
    mizajKey: d.mizaj,
    mizajLabel: d.toxic ? `${mizajInfo.label} (HAZARD / TOXIC)` : mizajInfo.label,
    mizajDegree: d.deg,
    mizajAdviaNotes: d.sum,
    afal: d.afal,
    istemalat: d.uses,
    miqdarKhorak: d.dose,
    islah: d.islah,
    musleh: d.musleh,
    badal: d.badal,
    muzirAsrat: d.caution,
    contraindications: d.toxic
      ? `HIGH CAUTION / HAZARD: ${d.caution}`
      : d.caution,
    evidenceLevel: d.ev,
    constituents: d.cons,
    pharmacology: d.toxic
      ? `Toxicological profile requires strict professional handling. ${d.sum}`
      : `Traditional ${d.cat === 'minerals-metals' ? 'mineral/chemical' : 'botanical'} profile characterized by ${d.cons.slice(0, 3).join(', ')}. ${d.sum}`,
    clinicalSummary:
      d.ev === 'established'
        ? 'Supported by substantial modern clinical, nutritional, or established toxicological literature.'
        : d.ev === 'limited'
          ? 'Preliminary preclinical or small human studies exist; larger standardized clinical trials are still needed.'
          : 'Documented primarily in classical Unani and/or Ayurvedic texts; robust human clinical validation is pending.',
    safetyEvidence: d.toxic
      ? 'HAZARDOUS SUBSTANCE: Avoid unsupervised internal use, self-medication, or raw artisanal preparation.'
      : 'Verify authentic botanical/mineral identity, purity, and drug interactions before medicinal use.',
    drugInteractions: d.interactions ?? (d.toxic ? ['Do not combine with medications — hazardous substance'] : ['Confirm potential interactions with a physician or pharmacist']),
    classicalReferences: classicalRefs,
    scientificReferences: [sciRefLabel],
    verificationStatus: 'partially-verified',
    isSampleData: false,
    visibility: 'public',
    summary: d.sum,
    ownerId: 'system-core',
  };
}
