import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Columns2,
  Download,
  FileJson,
  Pencil,
  Printer,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_META,
  EVIDENCE_META,
  VERIFICATION_META,
  type Monograph,
} from '../types/monograph';
import { findRelatedMonograph } from '../data/encyclopediaCatalog';
import { type AppLang, EVIDENCE_UR, UI_COPY, VERIFICATION_UR } from '../i18n/uiText';
import { SpecimenImage } from './SpecimenImage';
import { MizajCompass } from './MizajCompass';
import { exportMonographsToJson } from '../services/offlineStore';

interface MonographViewProps {
  monograph: Monograph;
  catalog: Monograph[];
  lang: AppLang;
  isSavedOffline: boolean;
  isCompared: boolean;
  canDelete: boolean;
  onBack: () => void;
  onOpenMonograph: (id: string) => void;
  onFilterByAction: (action: string) => void;
  onToggleOffline: (m: Monograph) => void;
  onToggleCompare: (id: string) => void;
  onEdit: (m: Monograph) => void;
  onDelete: (m: Monograph) => void;
}

export function MonographView({
  monograph: m,
  catalog,
  lang,
  isSavedOffline,
  isCompared,
  canDelete,
  onBack,
  onOpenMonograph,
  onFilterByAction,
  onToggleOffline,
  onToggleCompare,
  onEdit,
  onDelete,
}: MonographViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const BackArrow = isUr ? ArrowRight : ArrowLeft;

  const verification = isUr ? VERIFICATION_UR[m.verificationStatus] : VERIFICATION_META[m.verificationStatus];
  const evidence = isUr ? EVIDENCE_UR[m.evidenceLevel] : EVIDENCE_META[m.evidenceLevel];

  const muslehMatch = m.musleh ? findRelatedMonograph(m.musleh, catalog, m.id) : null;
  const badalMatch = m.badal ? findRelatedMonograph(m.badal, catalog, m.id) : null;

  return (
    <article className="max-w-5xl mx-auto space-y-10 pb-12">
      {/* Top Action Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.monograph.back}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleOffline(m)}
            className={`min-h-[42px] px-4 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              isSavedOffline
                ? 'bg-[#1B4332] text-[#FAF8F4] border-[#1B4332]'
                : 'bg-white text-[#1C1917] border-[#C8BFA9] hover:bg-[#F2EFE8]'
            }`}
          >
            {isSavedOffline ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{isSavedOffline ? t.monograph.savedOffline : t.monograph.saveOffline}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(m.id)}
            className={`min-h-[42px] px-3.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              isCompared
                ? 'bg-[#1B4332] text-[#FAF8F4] border-[#1B4332]'
                : 'bg-white text-[#1C1917] border-[#C8BFA9] hover:bg-[#F2EFE8]'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            <span>{isCompared ? t.monograph.inCompare : t.monograph.compare}</span>
          </button>

          <button
            type="button"
            onClick={() => onEdit(m)}
            className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            <span>{t.monograph.edit}</span>
          </button>

          <button
            type="button"
            onClick={() => exportMonographsToJson([m], `${m.id}.json`)}
            className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            <FileJson className="w-4 h-4" />
            <span>{t.monograph.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t.monograph.print}</span>
          </button>

          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(m)}
              className="min-h-[42px] px-3.5 rounded-lg bg-white border border-[#E5C9C9] text-[#991B1B] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#FEF2F2] transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.monograph.delete}</span>
            </button>
          )}
        </div>
      </div>

      {/* Monograph Title Page / Header */}
      <div className="hidden print:block text-center pb-3 mb-4 border-b border-[#C8BFA9]">
        <p className={isUr ? 'font-urdu text-lg text-[#1B4332]' : 'font-display text-lg text-[#1B4332]'}>
          {t.brand} — {t.hero.authorCredit}
        </p>
      </div>
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start book-rule-b pb-10">
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#C8BFA9] p-1 bg-white">
            <div className="rounded-xl overflow-hidden">
              <SpecimenImage
                src={m.imageUrl}
                alt={m.englishName}
                urduName={m.urduName}
                scientificName={m.scientificName}
                accessionCode={m.accessionCode}
                category={m.category}
                lang={lang}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
          <p className="text-xs text-[#78716C] mt-2.5 flex flex-wrap items-center gap-x-1.5">
            <span>{t.monograph.plateCaption}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-data">{m.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].label}</span>
          </p>
        </div>

        <div className="lg:col-span-7 space-y-3.5">
          <p className="text-xs text-[#8A5A2B] font-medium flex flex-wrap items-center gap-x-2">
            <span>{isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-data">{m.accessionCode}</span>
            <span aria-hidden="true">·</span>
            <span>{evidence.label}</span>
          </p>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 flex-wrap">
            <h1
              className={
                isUr
                  ? 'font-urdu text-4xl sm:text-5xl font-semibold text-[#1B4332] leading-[1.6]'
                  : 'font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight'
              }
            >
              {isUr ? m.urduName : m.urduTransliteration}
            </h1>
            <p
              className={
                isUr
                  ? 'font-display-latin text-2xl sm:text-3xl text-[#57534E]'
                  : 'font-urdu text-3xl sm:text-4xl text-[#1B4332]'
              }
            >
              {isUr ? m.urduTransliteration : m.urduName}
            </p>
          </div>

          <p className="font-latin text-lg font-medium text-[#44403C] text-left">{m.englishName}</p>
          <p className="font-display-latin italic text-xl text-[#57534E] text-left">
            {m.scientificName}
            {m.family ? (
              <span className="not-italic font-latin text-sm text-[#78716C]"> · {m.family}</span>
            ) : null}
          </p>

          {m.summary && (
            <p className="font-latin text-[15px] text-[#44403C] leading-relaxed max-w-2xl pt-1 text-left">
              {m.summary}
            </p>
          )}
        </div>
      </header>

      {/* Section 01: Names & Botanical Identification */}
      <section aria-labelledby="sec-nomenclature">
        <h2
          id="sec-nomenclature"
          className={`mb-5 ${
            isUr
              ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1B4332]'
              : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
          }`}
        >
          {t.monograph.sec1}
        </h2>

        <dl className="divide-y divide-[#E5E0D5] book-rule book-rule-b">
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
            <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.urduName}</dt>
            <dd className="sm:col-span-2 flex flex-wrap items-baseline justify-between gap-2 text-sm text-[#1C1917]">
              <span dir="rtl" lang="ur" className="font-urdu text-xl text-[#1B4332]">
                {m.urduName}
              </span>
              <span className="font-latin text-sm text-[#57534E]">{m.urduTransliteration}</span>
            </dd>
          </div>

          {m.arabicName && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.arabicName}</dt>
              <dd className="sm:col-span-2 flex flex-wrap items-baseline justify-between gap-2 text-sm text-[#1C1917]">
                <span dir="rtl" lang="ar" className="font-arabic text-xl">
                  {m.arabicName}
                </span>
                <span className="font-latin text-sm text-[#57534E]">{m.arabicTransliteration || '—'}</span>
              </dd>
            </div>
          )}

          {m.persianName && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.persianName}</dt>
              <dd className="sm:col-span-2 text-sm text-[#1C1917]">{m.persianName}</dd>
            </div>
          )}

          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
            <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.engSci}</dt>
            <dd className="sm:col-span-2 font-latin text-sm text-[#1C1917] text-left">
              {m.englishName} · <em className="font-display-latin text-base">{m.scientificName}</em>
            </dd>
          </div>

          {m.family && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.family}</dt>
              <dd className="sm:col-span-2 font-latin text-sm text-[#1C1917] text-left">{m.family}</dd>
            </div>
          )}

          {m.partUsed && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.partUsed}</dt>
              <dd className="sm:col-span-2 font-latin text-sm text-[#1C1917] text-left">{m.partUsed}</dd>
            </div>
          )}

          {m.pansarNames && m.pansarNames.length > 0 && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.pansarNames}</dt>
              <dd className="sm:col-span-2 font-latin text-sm text-[#1C1917] text-left">
                {m.pansarNames.join(' · ')}
              </dd>
            </div>
          )}

          {m.synonyms && m.synonyms.length > 0 && (
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.synonyms}</dt>
              <dd className="sm:col-span-2 font-latin text-sm text-[#57534E] text-left">
                {m.synonyms.join(' · ')}
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* Section 02: Classical Unani Profile */}
      <section aria-labelledby="sec-unani" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="sec-unani"
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1B4332]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.monograph.sec2}
          </h2>
          <span className="text-xs text-[#8A5A2B] font-medium">
            {t.monograph.traditionalBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <MizajCompass mizajKey={m.mizajKey} degreeLabel={m.mizajDegree} lang={lang} />
            {m.mizajAdviaNotes && (
              <p className="font-latin text-xs text-[#57534E] leading-relaxed text-left">
                <strong className="font-semibold text-[#1C1917]">Mizaj-e-Advia: </strong>
                {m.mizajAdviaNotes}
              </p>
            )}
          </div>

          <div className="lg:col-span-8 space-y-6">
            {m.afal && m.afal.length > 0 && (
              <div>
                <h3 className={`font-semibold text-[#1C1917] mb-2 ${isUr ? 'font-urdu text-lg' : 'text-sm'}`}>
                  {t.monograph.afal}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#44403C]">
                  {m.afal.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1B4332] shrink-0" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => onFilterByAction(item.split('(')[0].trim())}
                        className="font-latin text-left hover:text-[#1B4332] hover:underline cursor-pointer"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {m.istemalat && m.istemalat.length > 0 && (
              <div>
                <h3 className={`font-semibold text-[#1C1917] mb-2 ${isUr ? 'font-urdu text-lg' : 'text-sm'}`}>
                  {t.monograph.istemalat}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#44403C]">
                  {m.istemalat.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8A5A2B] shrink-0" aria-hidden="true" />
                      <span className="font-latin text-left">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <dl className="divide-y divide-[#E5E0D5] book-rule book-rule-b text-sm">
              {m.miqdarKhorak && (
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.miqdar}</dt>
                  <dd className="sm:col-span-2 font-latin text-[#1C1917] leading-relaxed text-left">
                    {m.miqdarKhorak}
                  </dd>
                </div>
              )}
              {m.islah && (
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.islah}</dt>
                  <dd className="sm:col-span-2 font-latin text-[#1C1917] leading-relaxed text-left">
                    {m.islah}
                  </dd>
                </div>
              )}
              {m.musleh && (
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.musleh}</dt>
                  <dd className="sm:col-span-2 font-latin text-[#1C1917] leading-relaxed text-left">
                    <span>{m.musleh}</span>
                    {muslehMatch && (
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(muslehMatch.id)}
                        className="ml-2 text-xs font-medium text-[#1B4332] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {t.monograph.viewLinked(isUr ? muslehMatch.urduName : muslehMatch.urduTransliteration)}
                      </button>
                    )}
                  </dd>
                </div>
              )}
              {m.badal && (
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.badal}</dt>
                  <dd className="sm:col-span-2 font-latin text-[#1C1917] leading-relaxed text-left">
                    <span>{m.badal}</span>
                    {badalMatch && (
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(badalMatch.id)}
                        className="ml-2 text-xs font-medium text-[#1B4332] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {t.monograph.viewLinked(isUr ? badalMatch.urduName : badalMatch.urduTransliteration)}
                      </button>
                    )}
                  </dd>
                </div>
              )}
              {m.muzirAsrat && (
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-[#78716C]">{t.monograph.muzir}</dt>
                  <dd className="sm:col-span-2 font-latin text-[#1C1917] leading-relaxed text-left">
                    {m.muzirAsrat}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {/* Safety Warning & Contraindications */}
      {(m.contraindications || m.safetyEvidence) && (
        <section className="bg-[#FDF4F4] border border-[#EBCACA] rounded-xl p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0 mt-1" aria-hidden="true" />
            <div className="space-y-2 text-sm flex-1 min-w-0">
              <h3 className={`font-semibold text-[#7F1D1D] ${isUr ? 'font-urdu text-lg' : ''}`}>
                {t.monograph.safetyTitle}
              </h3>
              {m.contraindications && (
                <p className="font-latin text-[#7F1D1D]/90 leading-relaxed text-left">
                  {m.contraindications}
                </p>
              )}
              {m.safetyEvidence && (
                <p className="font-latin text-[#57534E] text-xs leading-relaxed pt-2 border-t border-[#EBCACA]/70 text-left">
                  <strong className="font-semibold text-[#7F1D1D]">Modern safety notes: </strong>
                  {m.safetyEvidence}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 03: Modern Scientific Research */}
      <section aria-labelledby="sec-science" className="space-y-6 bg-white border border-[#D8D1C2] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E0D5] pb-4">
          <h2
            id="sec-science"
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1B4332]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.monograph.sec3}
          </h2>
          <span className="text-xs font-medium text-[#1B4332]">{evidence.label}</span>
        </div>

        <p className="text-xs text-[#78716C] -mt-2">{evidence.description}</p>

        {m.constituents && m.constituents.length > 0 && (
          <div>
            <h3 className={`font-semibold text-[#1C1917] mb-1.5 ${isUr ? 'font-urdu text-base' : 'text-sm'}`}>
              {t.monograph.constituents}
            </h3>
            <p className="font-latin text-sm text-[#44403C] leading-relaxed text-left">
              {m.constituents.join(' · ')}
            </p>
          </div>
        )}

        {m.pharmacology && (
          <div>
            <h3 className={`font-semibold text-[#1C1917] mb-1.5 ${isUr ? 'font-urdu text-base' : 'text-sm'}`}>
              {t.monograph.pharmacology}
            </h3>
            <p className="font-latin text-sm text-[#44403C] leading-relaxed max-w-3xl text-left">
              {m.pharmacology}
            </p>
          </div>
        )}

        {m.clinicalSummary && (
          <div>
            <h3 className={`font-semibold text-[#1C1917] mb-1.5 ${isUr ? 'font-urdu text-base' : 'text-sm'}`}>
              {t.monograph.clinical}
            </h3>
            <p className="font-latin text-sm text-[#44403C] leading-relaxed max-w-3xl text-left">
              {m.clinicalSummary}
            </p>
          </div>
        )}

        {m.drugInteractions && m.drugInteractions.length > 0 && (
          <div>
            <h3 className={`font-semibold text-[#1C1917] mb-2 ${isUr ? 'font-urdu text-base' : 'text-sm'}`}>
              {t.monograph.interactions}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#44403C]">
              {m.drugInteractions.map((interaction) => (
                <li key={interaction} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8A5A2B] shrink-0" aria-hidden="true" />
                  <span className="font-latin text-left">{interaction}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Section 04: References & Verification Status */}
      <section aria-labelledby="sec-refs" className="space-y-5 book-rule pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="sec-refs"
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1B4332]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.monograph.sec4}
          </h2>
          <span className="text-xs text-[#78716C]">{verification.label}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div>
            <h3 className="text-xs font-semibold text-[#57534E] mb-3">{t.monograph.classicalRefs}</h3>
            {m.classicalReferences && m.classicalReferences.length > 0 ? (
              <ul className="space-y-2.5 text-[#44403C] leading-relaxed">
                {m.classicalReferences.map((ref, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono-data text-xs text-[#78716C] mt-0.5">{idx + 1}.</span>
                    <span className="font-latin text-left">{ref}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#78716C] italic">{t.monograph.noClassical}</p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#57534E] mb-3">{t.monograph.scientificRefs}</h3>
            {m.scientificReferences && m.scientificReferences.length > 0 ? (
              <ul className="space-y-2.5 text-[#44403C] leading-relaxed">
                {m.scientificReferences.map((ref, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono-data text-xs text-[#78716C] mt-0.5">{idx + 1}.</span>
                    <span className="font-latin text-left">{ref}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#78716C] italic">{t.monograph.noScientific}</p>
            )}
          </div>
        </div>

        <p className="text-xs text-[#78716C] leading-relaxed pt-4 border-t border-[#E5E0D5]">
          {verification.note} {t.monograph.disclaimer}
        </p>
      </section>
    </article>
  );
}
