export type MateriaCategory =
  | 'herbs'
  | 'roots'
  | 'seeds-fruits'
  | 'leaves-flowers'
  | 'gums-resins'
  | 'minerals-metals';

export type MizajKey = 'hot-dry' | 'hot-moist' | 'cold-dry' | 'cold-moist' | 'balanced';

export type EvidenceLevel = 'established' | 'limited' | 'traditional-only';

export type VerificationStatus =
  | 'sample-pending-review'
  | 'partially-verified'
  | 'verified-primary'
  | 'draft';

export type Visibility = 'public' | 'private';

/**
 * Exact validation limits mirrored verbatim from firebase-blueprint.json
 * and enforced identically in firestore.rules.
 */
export const VALIDATION_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  ID_MAX: 128,
  ACCESSION_MAX: 40,
  NAME_MAX: 120,
  SCIENTIFIC_MAX: 160,
  FAMILY_MAX: 120,
  PART_USED_MAX: 160,
  PANSAR_MAX_ITEMS: 12,
  SYNONYMS_MAX_ITEMS: 15,
  MIZAJ_LABEL_MAX: 120,
  MIZAJ_DEGREE_MAX: 80,
  MIZAJ_NOTES_MAX: 1200,
  AFAL_MAX_ITEMS: 15,
  ISTEMALAT_MAX_ITEMS: 15,
  DOSAGE_MAX: 500,
  ISLAH_MAX: 1000,
  MUSLEH_MAX: 600,
  BADAL_MAX: 600,
  MUZIR_MAX: 1000,
  CONTRAINDICATIONS_MAX: 1000,
  CONSTITUENTS_MAX_ITEMS: 20,
  PHARMACOLOGY_MAX: 2000,
  CLINICAL_MAX: 2000,
  SAFETY_MAX: 1500,
  INTERACTIONS_MAX_ITEMS: 15,
  CLASSICAL_REFS_MAX_ITEMS: 10,
  SCIENTIFIC_REFS_MAX_ITEMS: 10,
  IMAGE_URL_MAX: 300,
  SUMMARY_MAX: 600,
} as const;

export interface Monograph {
  id: string;
  accessionCode: string;
  englishName: string;
  urduName: string;
  urduTransliteration: string;
  arabicName?: string;
  arabicTransliteration?: string;
  persianName?: string;
  scientificName: string;
  family?: string;
  category: MateriaCategory;
  partUsed?: string;
  pansarNames?: string[];
  synonyms?: string[];
  mizajKey: MizajKey;
  mizajLabel: string;
  mizajDegree?: string;
  mizajAdviaNotes?: string;
  afal?: string[];
  istemalat?: string[];
  miqdarKhorak?: string;
  islah?: string;
  musleh?: string;
  badal?: string;
  muzirAsrat?: string;
  contraindications?: string;
  evidenceLevel: EvidenceLevel;
  constituents?: string[];
  pharmacology?: string;
  clinicalSummary?: string;
  safetyEvidence?: string;
  drugInteractions?: string[];
  classicalReferences?: string[];
  scientificReferences?: string[];
  verificationStatus: VerificationStatus;
  isSampleData: boolean;
  visibility: Visibility;
  imageUrl?: string;
  summary?: string;
  ownerId: string;
  createdAt?: string;
  updatedAt?: string;
  /** Client-only flag for records created locally awaiting Firestore sync */
  _syncState?: 'synced' | 'pending-upload' | 'sample-local';
}

export const CATEGORY_META: Record<MateriaCategory, { label: string; shortLabel: string; urdu: string }> = {
  herbs: { label: 'Herbs & Whole Plants', shortLabel: 'Herbs', urdu: 'جڑی بوٹیاں' },
  roots: { label: 'Roots & Rhizomes', shortLabel: 'Roots', urdu: 'جڑیں' },
  'seeds-fruits': { label: 'Seeds & Fruits', shortLabel: 'Seeds & Fruits', urdu: 'تخم و پھل' },
  'leaves-flowers': { label: 'Leaves & Flowers', shortLabel: 'Leaves & Flowers', urdu: 'برگ و گل' },
  'gums-resins': { label: 'Gums & Resins', shortLabel: 'Gums & Resins', urdu: 'گوند اور رال' },
  'minerals-metals': { label: 'Minerals & Metals', shortLabel: 'Minerals', urdu: 'معدنیات و فلزات' },
};

export const MIZAJ_META: Record<
  MizajKey,
  { label: string; urdu: string; short: string; heat: number; moisture: number; tint: string }
> = {
  'hot-dry': {
    label: 'Hot & Dry (Garm Khushk)',
    urdu: 'گرم خشک',
    short: 'Hot · Dry',
    heat: 1,
    moisture: -1,
    tint: 'text-[#8A4B1E]',
  },
  'hot-moist': {
    label: 'Hot & Moist (Garm Tar)',
    urdu: 'گرم تر',
    short: 'Hot · Moist',
    heat: 1,
    moisture: 1,
    tint: 'text-[#92400E]',
  },
  'cold-dry': {
    label: 'Cold & Dry (Sard Khushk)',
    urdu: 'سرد خشک',
    short: 'Cold · Dry',
    heat: -1,
    moisture: -1,
    tint: 'text-[#334155]',
  },
  'cold-moist': {
    label: 'Cold & Moist (Sard Tar)',
    urdu: 'سرد تر',
    short: 'Cold · Moist',
    heat: -1,
    moisture: 1,
    tint: 'text-[#1E4E5F]',
  },
  balanced: {
    label: 'Balanced (Mo’tadil)',
    urdu: 'معتدل',
    short: 'Balanced',
    heat: 0,
    moisture: 0,
    tint: 'text-[#1B4332]',
  },
};

export const EVIDENCE_META: Record<EvidenceLevel, { label: string; description: string }> = {
  established: {
    label: 'Established Modern Research',
    description: 'Pharmacological profile and multiple clinical studies exist, though dosing and quality vary.',
  },
  limited: {
    label: 'Limited Clinical Evidence',
    description: 'Promising preclinical or small human studies exist; large standardized trials are lacking.',
  },
  'traditional-only': {
    label: 'Traditional Knowledge Only',
    description: 'Documented in classical Unani literature; robust modern human clinical validation is absent.',
  },
};

export const VERIFICATION_META: Record<VerificationStatus, { label: string; note: string }> = {
  'sample-pending-review': {
    label: 'Sample Record · Pending Bibliographic Audit',
    note: 'Curated prototype entry. Exact classical volume/page numbers and peer-reviewed DOIs still require independent verification.',
  },
  'partially-verified': {
    label: 'Partially Verified',
    note: 'Nomenclature cross-checked against standard botanical references; classical and clinical citations are under review.',
  },
  'verified-primary': {
    label: 'Verified Primary Sources',
    note: 'Reviewed by curator against primary classical texts and indexed scientific literature.',
  },
  draft: {
    label: 'Contributor Draft · Unverified',
    note: 'User-submitted entry not yet verified against primary sources.',
  },
};

export function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export function sanitizeList(items: string[], maxItems: number, itemMaxLen = 220): string[] {
  return items
    .map((item) => item.trim().slice(0, itemMaxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function slugifyMonographId(input: string): string {
  const clean = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return clean || `entry-${Date.now()}`;
}
