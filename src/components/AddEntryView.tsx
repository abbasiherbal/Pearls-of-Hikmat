import { useState, type FormEvent } from 'react';
import { BookMarked, Plus, Save } from 'lucide-react';
import {
  CATEGORY_META,
  EVIDENCE_META,
  MIZAJ_META,
  sanitizeList,
  sanitizeString,
  slugifyMonographId,
  VALIDATION_LIMITS,
  type EvidenceLevel,
  type MateriaCategory,
  type MizajKey,
  type Monograph,
  type VerificationStatus,
  type Visibility,
} from '../types/monograph';
import { UNANI_GLOSSARY } from '../data/sampleMonographs';
import { type AppLang, EVIDENCE_UR, UI_COPY } from '../i18n/uiText';

interface AddEntryViewProps {
  editingMonograph?: Monograph | null;
  lang: AppLang;
  isSignedIn: boolean;
  isOnline: boolean;
  currentUserId: string | null;
  onSaveMonograph: (monograph: Monograph, isEdit: boolean) => Promise<void>;
  onCancel: () => void;
}

function splitLinesOrCommas(raw: string): string[] {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function AddEntryView({
  editingMonograph = null,
  lang,
  isSignedIn,
  isOnline,
  currentUserId,
  onSaveMonograph,
  onCancel,
}: AddEntryViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const m = editingMonograph;

  const [englishName, setEnglishName] = useState(m?.englishName || '');
  const [urduName, setUrduName] = useState(m?.urduName || '');
  const [urduTransliteration, setUrduTransliteration] = useState(m?.urduTransliteration || '');
  const [arabicName, setArabicName] = useState(m?.arabicName || '');
  const [arabicTransliteration, setArabicTransliteration] = useState(m?.arabicTransliteration || '');
  const [persianName, setPersianName] = useState(m?.persianName || '');
  const [scientificName, setScientificName] = useState(m?.scientificName || '');
  const [family, setFamily] = useState(m?.family || '');
  const [category, setCategory] = useState<MateriaCategory>(m?.category || 'herbs');
  const [partUsed, setPartUsed] = useState(m?.partUsed || '');
  const [pansarNames, setPansarNames] = useState((m?.pansarNames || []).join(', '));
  const [synonyms, setSynonyms] = useState((m?.synonyms || []).join(', '));
  const [mizajKey, setMizajKey] = useState<MizajKey>(m?.mizajKey || 'hot-dry');
  const [mizajDegree, setMizajDegree] = useState(m?.mizajDegree || '');
  const [mizajAdviaNotes, setMizajAdviaNotes] = useState(m?.mizajAdviaNotes || '');
  const [afal, setAfal] = useState((m?.afal || []).join('\n'));
  const [istemalat, setIstemalat] = useState((m?.istemalat || []).join('\n'));
  const [miqdarKhorak, setMiqdarKhorak] = useState(m?.miqdarKhorak || '');
  const [islah, setIslah] = useState(m?.islah || '');
  const [musleh, setMusleh] = useState(m?.musleh || '');
  const [badal, setBadal] = useState(m?.badal || '');
  const [muzirAsrat, setMuzirAsrat] = useState(m?.muzirAsrat || '');
  const [contraindications, setContraindications] = useState(m?.contraindications || '');
  const [evidenceLevel, setEvidenceLevel] = useState<EvidenceLevel>(m?.evidenceLevel || 'traditional-only');
  const [constituents, setConstituents] = useState((m?.constituents || []).join(', '));
  const [pharmacology, setPharmacology] = useState(m?.pharmacology || '');
  const [clinicalSummary, setClinicalSummary] = useState(m?.clinicalSummary || '');
  const [safetyEvidence, setSafetyEvidence] = useState(m?.safetyEvidence || '');
  const [drugInteractions, setDrugInteractions] = useState((m?.drugInteractions || []).join('\n'));
  const [classicalRefs, setClassicalRefs] = useState((m?.classicalReferences || []).join('\n'));
  const [scientificRefs, setScientificRefs] = useState((m?.scientificReferences || []).join('\n'));
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>(
    m?.verificationStatus || 'draft'
  );
  const [visibility, setVisibility] = useState<Visibility>(m?.visibility || 'public');
  const [summary, setSummary] = useState(m?.summary || '');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!englishName.trim() || !urduName.trim() || !urduTransliteration.trim() || !scientificName.trim()) {
      setFormError(t.add.reqError);
      return;
    }

    const id = m?.id || `${slugifyMonographId(urduTransliteration || englishName)}-${Math.floor(Date.now() % 100000)}`;
    const code = m?.accessionCode || `MUF-U${String(Math.floor(100 + Math.random() * 899))}`;

    const entry: Monograph = {
      id,
      accessionCode: sanitizeString(code, VALIDATION_LIMITS.ACCESSION_MAX),
      englishName: sanitizeString(englishName, VALIDATION_LIMITS.NAME_MAX),
      urduName: sanitizeString(urduName, VALIDATION_LIMITS.NAME_MAX),
      urduTransliteration: sanitizeString(urduTransliteration, VALIDATION_LIMITS.NAME_MAX),
      arabicName: sanitizeString(arabicName, VALIDATION_LIMITS.NAME_MAX),
      arabicTransliteration: sanitizeString(arabicTransliteration, VALIDATION_LIMITS.NAME_MAX),
      persianName: sanitizeString(persianName, VALIDATION_LIMITS.NAME_MAX),
      scientificName: sanitizeString(scientificName, VALIDATION_LIMITS.SCIENTIFIC_MAX),
      family: sanitizeString(family, VALIDATION_LIMITS.FAMILY_MAX),
      category,
      partUsed: sanitizeString(partUsed, VALIDATION_LIMITS.PART_USED_MAX),
      pansarNames: sanitizeList(splitLinesOrCommas(pansarNames), VALIDATION_LIMITS.PANSAR_MAX_ITEMS, 80),
      synonyms: sanitizeList(splitLinesOrCommas(synonyms), VALIDATION_LIMITS.SYNONYMS_MAX_ITEMS, 80),
      mizajKey,
      mizajLabel: MIZAJ_META[mizajKey].label,
      mizajDegree: sanitizeString(mizajDegree, VALIDATION_LIMITS.MIZAJ_DEGREE_MAX),
      mizajAdviaNotes: sanitizeString(mizajAdviaNotes, VALIDATION_LIMITS.MIZAJ_NOTES_MAX),
      afal: sanitizeList(splitLinesOrCommas(afal), VALIDATION_LIMITS.AFAL_MAX_ITEMS, 120),
      istemalat: sanitizeList(splitLinesOrCommas(istemalat), VALIDATION_LIMITS.ISTEMALAT_MAX_ITEMS, 160),
      miqdarKhorak: sanitizeString(miqdarKhorak, VALIDATION_LIMITS.DOSAGE_MAX),
      islah: sanitizeString(islah, VALIDATION_LIMITS.ISLAH_MAX),
      musleh: sanitizeString(musleh, VALIDATION_LIMITS.MUSLEH_MAX),
      badal: sanitizeString(badal, VALIDATION_LIMITS.BADAL_MAX),
      muzirAsrat: sanitizeString(muzirAsrat, VALIDATION_LIMITS.MUZIR_MAX),
      contraindications: sanitizeString(contraindications, VALIDATION_LIMITS.CONTRAINDICATIONS_MAX),
      evidenceLevel,
      constituents: sanitizeList(splitLinesOrCommas(constituents), VALIDATION_LIMITS.CONSTITUENTS_MAX_ITEMS, 120),
      pharmacology: sanitizeString(pharmacology, VALIDATION_LIMITS.PHARMACOLOGY_MAX),
      clinicalSummary: sanitizeString(clinicalSummary, VALIDATION_LIMITS.CLINICAL_MAX),
      safetyEvidence: sanitizeString(safetyEvidence, VALIDATION_LIMITS.SAFETY_MAX),
      drugInteractions: sanitizeList(splitLinesOrCommas(drugInteractions), VALIDATION_LIMITS.INTERACTIONS_MAX_ITEMS, 160),
      classicalReferences: sanitizeList(classicalRefs.split('\n'), VALIDATION_LIMITS.CLASSICAL_REFS_MAX_ITEMS, 240),
      scientificReferences: sanitizeList(scientificRefs.split('\n'), VALIDATION_LIMITS.SCIENTIFIC_REFS_MAX_ITEMS, 260),
      verificationStatus,
      isSampleData: false,
      visibility,
      imageUrl: m?.imageUrl,
      summary: sanitizeString(summary, VALIDATION_LIMITS.SUMMARY_MAX),
      ownerId: m?.ownerId || currentUserId || 'local-contributor',
      createdAt: m?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      setSubmitting(true);
      await onSaveMonograph(entry, Boolean(m));
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]';
  const textareaCls =
    'w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]';
  const labelCls = 'block text-xs font-medium text-[#57534E] mb-1.5';

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12">
      <div className="lg:col-span-8 space-y-6">
        <div className="book-rule-b pb-5">
          <h1
            className={
              isUr
                ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332]'
                : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]'
            }
          >
            {m ? t.add.editTitle(isUr ? m.urduName : m.urduTransliteration) : t.add.addTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">
            {m ? t.add.editSub : t.add.addSub}
            {isSignedIn && isOnline ? t.add.syncNoteOn : t.add.syncNoteOff}
          </p>
        </div>

        {formError && (
          <div className="bg-[#FDF4F4] border border-[#EBCACA] text-[#7F1D1D] text-sm rounded-lg p-3.5">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <fieldset className="space-y-4">
            <legend className={`font-semibold text-[#1B4332] mb-1 ${isUr ? 'font-urdu text-xl' : 'font-display text-xl'}`}>
              {t.add.g1}
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-ur" className={labelCls}>{t.add.fUr}</label>
                <input id="f-ur" required dir="rtl" lang="ur" maxLength={120} value={urduName} onChange={(e) => setUrduName(e.target.value)} className={`${inputCls} font-urdu`} />
              </div>
              <div>
                <label htmlFor="f-en" className={labelCls}>{t.add.fEn}</label>
                <input id="f-en" required dir="ltr" maxLength={120} value={englishName} onChange={(e) => setEnglishName(e.target.value)} className={`${inputCls} font-latin`} />
              </div>
              <div>
                <label htmlFor="f-ut" className={labelCls}>{t.add.fUt}</label>
                <input id="f-ut" required dir="ltr" maxLength={120} value={urduTransliteration} onChange={(e) => setUrduTransliteration(e.target.value)} className={`${inputCls} font-latin`} />
              </div>
              <div>
                <label htmlFor="f-sci" className={labelCls}>{t.add.fSci}</label>
                <input id="f-sci" required dir="ltr" maxLength={160} value={scientificName} onChange={(e) => setScientificName(e.target.value)} className={`${inputCls} font-latin`} />
              </div>
              <div>
                <label htmlFor="f-ar" className={labelCls}>{t.add.fAr}</label>
                <input id="f-ar" dir="rtl" lang="ar" maxLength={120} value={arabicName} onChange={(e) => setArabicName(e.target.value)} className={`${inputCls} font-arabic`} />
              </div>
              <div>
                <label htmlFor="f-art" className={labelCls}>{t.add.fArt}</label>
                <input id="f-art" dir="ltr" maxLength={120} value={arabicTransliteration} onChange={(e) => setArabicTransliteration(e.target.value)} className={`${inputCls} font-latin`} />
              </div>
              <div>
                <label htmlFor="f-fa" className={labelCls}>{t.add.fFa}</label>
                <input id="f-fa" maxLength={120} value={persianName} onChange={(e) => setPersianName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="f-fam" className={labelCls}>{t.add.fFam}</label>
                <input id="f-fam" dir="ltr" maxLength={120} value={family} onChange={(e) => setFamily(e.target.value)} className={`${inputCls} font-latin`} />
              </div>
              <div>
                <label htmlFor="f-cat" className={labelCls}>{t.add.fCat}</label>
                <select id="f-cat" value={category} onChange={(e) => setCategory(e.target.value as MateriaCategory)} className={inputCls}>
                  {(Object.keys(CATEGORY_META) as MateriaCategory[]).map((key) => (
                    <option key={key} value={key}>
                      {isUr ? `${CATEGORY_META[key].urdu} (${CATEGORY_META[key].shortLabel})` : CATEGORY_META[key].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-part" className={labelCls}>{t.add.fPart}</label>
                <input id="f-part" maxLength={160} value={partUsed} onChange={(e) => setPartUsed(e.target.value)} className={inputCls} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-pansar" className={labelCls}>{t.add.fPansar}</label>
                <input id="f-pansar" value={pansarNames} onChange={(e) => setPansarNames(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="f-syn" className={labelCls}>{t.add.fSyn}</label>
                <input id="f-syn" value={synonyms} onChange={(e) => setSynonyms(e.target.value)} className={inputCls} />
              </div>
            </div>

            <div>
              <label htmlFor="f-sum" className={labelCls}>{t.add.fSum}</label>
              <textarea id="f-sum" rows={2} maxLength={600} value={summary} onChange={(e) => setSummary(e.target.value)} className={textareaCls} />
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-[#E5E0D5] pt-6">
            <legend className={`font-semibold text-[#1B4332] mb-1 ${isUr ? 'font-urdu text-xl' : 'font-display text-xl'}`}>
              {t.add.g2}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-mizaj" className={labelCls}>{t.add.fMizaj}</label>
                <select id="f-mizaj" value={mizajKey} onChange={(e) => setMizajKey(e.target.value as MizajKey)} className={inputCls}>
                  {(Object.keys(MIZAJ_META) as MizajKey[]).map((key) => (
                    <option key={key} value={key}>
                      {isUr ? `${MIZAJ_META[key].urdu} (${MIZAJ_META[key].short})` : MIZAJ_META[key].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-deg" className={labelCls}>{t.add.fDeg}</label>
                <input id="f-deg" maxLength={80} value={mizajDegree} onChange={(e) => setMizajDegree(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div>
              <label htmlFor="f-mnotes" className={labelCls}>{t.add.fMNotes}</label>
              <textarea id="f-mnotes" rows={2} maxLength={1200} value={mizajAdviaNotes} onChange={(e) => setMizajAdviaNotes(e.target.value)} className={textareaCls} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-afal" className={labelCls}>{t.add.fAfal}</label>
                <textarea id="f-afal" rows={3} value={afal} onChange={(e) => setAfal(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label htmlFor="f-ist" className={labelCls}>{t.add.fIst}</label>
                <textarea id="f-ist" rows={3} value={istemalat} onChange={(e) => setIstemalat(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label htmlFor="f-dose" className={labelCls}>{t.add.fDose}</label>
                <input id="f-dose" maxLength={500} value={miqdarKhorak} onChange={(e) => setMiqdarKhorak(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="f-musleh" className={labelCls}>{t.add.fMusleh}</label>
                <input id="f-musleh" maxLength={600} value={musleh} onChange={(e) => setMusleh(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="f-badal" className={labelCls}>{t.add.fBadal}</label>
                <input id="f-badal" maxLength={600} value={badal} onChange={(e) => setBadal(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="f-islah" className={labelCls}>{t.add.fIslah}</label>
                <input id="f-islah" maxLength={1000} value={islah} onChange={(e) => setIslah(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-muzir" className={labelCls}>{t.add.fMuzir}</label>
                <textarea id="f-muzir" rows={2} maxLength={1000} value={muzirAsrat} onChange={(e) => setMuzirAsrat(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label htmlFor="f-contra" className={labelCls}>{t.add.fContra}</label>
                <textarea id="f-contra" rows={2} maxLength={1000} value={contraindications} onChange={(e) => setContraindications(e.target.value)} className={textareaCls} />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-[#E5E0D5] pt-6">
            <legend className={`font-semibold text-[#1B4332] mb-1 ${isUr ? 'font-urdu text-xl' : 'font-display text-xl'}`}>
              {t.add.g3}
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="f-ev" className={labelCls}>{t.add.fEv}</label>
                <select id="f-ev" value={evidenceLevel} onChange={(e) => setEvidenceLevel(e.target.value as EvidenceLevel)} className={inputCls}>
                  {(Object.keys(EVIDENCE_META) as EvidenceLevel[]).map((k) => (
                    <option key={k} value={k}>
                      {isUr ? EVIDENCE_UR[k].label : EVIDENCE_META[k].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-ver" className={labelCls}>{t.add.fVer}</label>
                <select id="f-ver" value={verificationStatus} onChange={(e) => setVerificationStatus(e.target.value as VerificationStatus)} className={inputCls}>
                  <option value="partially-verified">{isUr ? 'جزوی تصدیق شدہ' : 'Partially Verified'}</option>
                  <option value="sample-pending-review">{isUr ? 'حوالہ جاتی تصدیق باقی' : 'Pending Bibliographic Audit'}</option>
                  <option value="draft">{isUr ? 'مسودہ · غیر تصدیق شدہ' : 'Contributor Draft · Unverified'}</option>
                </select>
              </div>
              <div>
                <label htmlFor="f-vis" className={labelCls}>{t.add.fVis}</label>
                <select id="f-vis" value={visibility} onChange={(e) => setVisibility(e.target.value as Visibility)} className={inputCls}>
                  <option value="public">{t.add.visPublic}</option>
                  <option value="private">{t.add.visPrivate}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="f-const" className={labelCls}>{t.add.fConst}</label>
              <input id="f-const" dir="ltr" value={constituents} onChange={(e) => setConstituents(e.target.value)} className={`${inputCls} font-latin`} />
            </div>
            <div>
              <label htmlFor="f-pharm" className={labelCls}>{t.add.fPharm}</label>
              <textarea id="f-pharm" rows={2} maxLength={2000} value={pharmacology} onChange={(e) => setPharmacology(e.target.value)} className={textareaCls} />
            </div>
            <div>
              <label htmlFor="f-clin" className={labelCls}>{t.add.fClin}</label>
              <textarea id="f-clin" rows={2} maxLength={2000} value={clinicalSummary} onChange={(e) => setClinicalSummary(e.target.value)} className={textareaCls} />
            </div>
            <div>
              <label htmlFor="f-safe" className={labelCls}>{t.add.fSafe}</label>
              <textarea id="f-safe" rows={2} maxLength={1500} value={safetyEvidence} onChange={(e) => setSafetyEvidence(e.target.value)} className={textareaCls} />
            </div>
            <div>
              <label htmlFor="f-int" className={labelCls}>{t.add.fInt}</label>
              <textarea id="f-int" rows={2} value={drugInteractions} onChange={(e) => setDrugInteractions(e.target.value)} className={textareaCls} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-cref" className={labelCls}>{t.add.fCRef}</label>
                <textarea id="f-cref" rows={3} value={classicalRefs} onChange={(e) => setClassicalRefs(e.target.value)} className={textareaCls} />
              </div>
              <div>
                <label htmlFor="f-sref" className={labelCls}>{t.add.fSRef}</label>
                <textarea id="f-sref" rows={3} value={scientificRefs} onChange={(e) => setScientificRefs(e.target.value)} className={textareaCls} />
              </div>
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E0D5]">
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] px-6 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] disabled:opacity-60 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {m ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{submitting ? t.add.saving : m ? t.add.saveEdit : t.add.saveNew}</span>
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[48px] px-5 rounded-lg bg-white border border-[#C8BFA9] text-[#57534E] text-sm font-medium hover:text-[#1C1917] hover:bg-[#F2EFE8] transition-colors cursor-pointer"
            >
              {t.add.cancel}
            </button>
          </div>
        </form>
      </div>

      {/* Unani Terminology Guide Rail */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 mb-4">
            <BookMarked className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            <h2 className={`font-semibold text-[#1C1917] ${isUr ? 'font-urdu text-xl' : 'font-display text-xl'}`}>
              {t.add.glossaryTitle}
            </h2>
          </div>
          <dl className="divide-y divide-[#DDD6C7] text-xs">
            {UNANI_GLOSSARY.map((item) => (
              <div key={item.term} className="py-2.5 first:pt-0 last:pb-0">
                <dt className="flex items-baseline justify-between gap-2 font-semibold text-[#1C1917]">
                  <span dir="rtl" lang="ur" className="font-urdu text-base text-[#1B4332] font-normal">
                    {item.urdu}
                  </span>
                  <span className="font-latin text-[11px] text-[#57534E]">{item.term}</span>
                </dt>
                <dd className="font-latin text-[#57534E] leading-relaxed mt-0.5 text-left">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  );
}
