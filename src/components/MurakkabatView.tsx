import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { MURAKKABAT_CATALOG } from '../data/murakkabatCatalog';
import { MIZAJ_META, type Monograph } from '../types/monograph';
import {
  MURAKKAB_CLASS_META,
  MURAKKAB_CLASS_ORDER,
  type Murakkab,
  type MurakkabClass,
} from '../types/murakkab';
import { type AppLang } from '../i18n/uiText';
import { localizeMizajDegreeUr, localizeRefUr, toUrduDigits } from '../utils/urduFormat';

interface MurakkabatViewProps {
  lang: AppLang;
  mufradatCatalog: Monograph[];
  onOpenMufrad: (id: string) => void;
  initialActiveId?: string | null;
  onClearInitial?: () => void;
}

const SAVED_KEY = 'murakkabat_saved_v1';

function loadSaved(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function normText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0300-\u036F\u200C-\u200F]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةه]/g, 'ہ')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ی')
    .replace(/\s+/g, ' ')
    .trim();
}

function getMurakkabGramTotal(item: Murakkab): number | null {
  if (!item.ingredients || item.ingredients.length === 0) return null;
  let total = 0;
  let gramCount = 0;
  for (const ing of item.ingredients) {
    if (!ing.amount) return null;
    const m = ing.amount.match(/^(\d+(?:\.\d+)?)\s*g(?:\s*\([^)]*\))?$/i);
    if (m) {
      total += Number(m[1]);
      gramCount++;
    } else if (/^\d+(?:\.\d+)?\s*(ml|L)\b/i.test(ing.amount)) {
      // Skip liquids from dry gram sum, still show dry sum if at least 2 dry items exist
      continue;
    } else {
      return null;
    }
  }
  return gramCount >= 2 && total > 0 ? Math.round(total * 10) / 10 : null;
}

export function MurakkabatView({
  lang,
  mufradatCatalog,
  onOpenMufrad,
  initialActiveId,
  onClearInitial,
}: MurakkabatViewProps) {
  const isUr = lang === 'ur';
  const BackIcon = isUr ? ArrowRight : ArrowLeft;
  const OpenArrow = isUr ? ArrowUpLeft : ArrowUpRight;

  const [query, setQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<MurakkabClass | 'all'>('all');
  const [selectedTradition, setSelectedTradition] = useState<'all' | 'unani' | 'ayurveda'>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSaved());
  const [activeId, setActiveId] = useState<string | null>(() => initialActiveId ?? null);

  useEffect(() => {
    if (initialActiveId) {
      setActiveId(initialActiveId);
      onClearInitial?.();
    }
  }, [initialActiveId, onClearInitial]);

  const mufradById = useMemo(() => {
    const map = new Map<string, Monograph>();
    for (const m of mufradatCatalog) map.set(m.id, m);
    return map;
  }, [mufradatCatalog]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const classCounts = useMemo(() => {
    const counts: Record<string, number> = { all: MURAKKABAT_CATALOG.length };
    for (const c of MURAKKABAT_CATALOG) {
      counts[c.dosageForm] = (counts[c.dosageForm] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const qn = normText(query);
    return MURAKKABAT_CATALOG.filter((item) => {
      if (selectedClass !== 'all' && item.dosageForm !== selectedClass) return false;
      if (selectedTradition === 'unani' && item.tradition === 'ayurveda') return false;
      if (selectedTradition === 'ayurveda' && item.tradition === 'unani') return false;
      if (savedOnly && !savedSet.has(item.id)) return false;
      if (!qn) return true;
      const hay = normText(
        [
          item.code,
          item.urduName,
          item.englishName,
          item.transliteration,
          item.arabicName,
          item.persianName,
          item.summary,
          MURAKKAB_CLASS_META[item.dosageForm].label,
          MURAKKAB_CLASS_META[item.dosageForm].urdu,
          ...item.afal,
          ...item.istemalat,
          ...item.ingredients.flatMap((ing) => [ing.nameUr, ing.nameEn]),
        ]
          .filter(Boolean)
          .join(' ')
      );
      return hay.includes(qn);
    });
  }, [query, selectedClass, selectedTradition, savedOnly, savedSet]);

  const activeFormula: Murakkab | null = useMemo(
    () => (activeId ? MURAKKABAT_CATALOG.find((x) => x.id === activeId) ?? null : null),
    [activeId]
  );

  // ======================== DETAIL VIEW ========================
  if (activeFormula) {
    const classMeta = MURAKKAB_CLASS_META[activeFormula.dosageForm];
    const mizajMeta = MIZAJ_META[activeFormula.mizajKey];
    const isSaved = savedSet.has(activeFormula.id);

    return (
      <article className="max-w-4xl mx-auto space-y-6 pb-10">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-[#D8D1C2] bg-white text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            <span>{isUr ? 'مرکبات کی فہرست پر واپس' : 'Back to Murakkabat'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSave(activeFormula.id)}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-white border-[#D8D1C2] text-[#1C1917] hover:bg-[#F2EFE8]'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isSaved ? (isUr ? 'محفوظ ہے' : 'Saved') : isUr ? 'محفوظ کریں' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[#D8D1C2] bg-white text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE8] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isUr ? 'پرنٹ / محفوظ کریں' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Printed Book Monograph Sheet */}
        <div className="bg-white border border-[#C8BFA9] rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm">
          {/* Print Attribution */}
          <div className="hidden print:block text-center border-b border-[#D8D1C2] pb-3 text-xs text-[#57534E]">
            {isUr
              ? 'خزائن المركبات (جلد دوم — خزائن المفردات) · تالیف: حکیم عامر حسین عباسی'
              : 'Khazain al-Murakkabat (Vol. II of Khazain al-Mufradat) · By Hakeem Aamir Hussain Abbasi'}
          </div>

          {/* Header */}
          <header className="space-y-3 border-b-2 border-[#1B4332]/15 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
              <span className="font-mono-data px-2.5 py-0.5 rounded bg-[#F2EFE8] text-[#1C1917] border border-[#D8D1C2]">
                {activeFormula.code}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#1B4332]/10 text-[#1B4332] font-medium">
                {isUr ? classMeta.urdu : classMeta.label}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#8A5A2B]/10 text-[#8A5A2B] font-medium">
                {activeFormula.tradition === 'ayurveda'
                  ? isUr
                    ? 'آیورویدک'
                    : 'Ayurveda'
                  : activeFormula.tradition === 'both'
                    ? isUr
                      ? 'یونانی و آیورویدک'
                      : 'Unani & Ayurveda'
                    : isUr
                      ? 'طبِ یونانی'
                      : 'Unani'}
              </span>
            </div>

            <h1
              className={
                isUr
                  ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332] leading-[1.6]'
                  : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight'
              }
            >
              {isUr ? activeFormula.urduName : activeFormula.englishName}
            </h1>

            {!isUr && (
              <p className="font-urdu text-2xl text-[#1B4332]">
                {activeFormula.urduName}
              </p>
            )}

            {(activeFormula.arabicName || activeFormula.persianName) && (
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#57534E]">
                {activeFormula.arabicName && (
                  <span>
                    <strong className="text-[#1C1917]">{isUr ? 'عربی:' : 'Arabic:'}</strong>{' '}
                    <span className="font-urdu">{activeFormula.arabicName}</span>
                  </span>
                )}
                {activeFormula.persianName && (
                  <span>
                    <strong className="text-[#1C1917]">{isUr ? 'فارسی:' : 'Persian:'}</strong>{' '}
                    <span className="font-urdu">{activeFormula.persianName}</span>
                  </span>
                )}
              </div>
            )}

            <p className={`text-sm sm:text-base text-[#44403C] ${isUr ? 'leading-[2]' : 'leading-relaxed'}`}>
              {activeFormula.summary}
            </p>

            {/* Temperament Row */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-medium border border-[#D8D1C2] bg-[#FAF8F4] ${mizajMeta.tint}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isUr ? mizajMeta.urdu : activeFormula.mizajLabel}</span>
                <span className="opacity-75">
                  · {isUr ? localizeMizajDegreeUr(activeFormula.mizajDegree) : activeFormula.mizajDegree}
                </span>
              </span>
              {activeFormula.sugarBased && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-[#B45309]/10 text-[#92400E] border border-[#B45309]/30">
                  {isUr ? 'شکر / شہد پر مبنی (ذیابیطس میں احتیاط)' : 'Sugar / Honey Base (Diabetes Caution)'}
                </span>
              )}
            </div>
          </header>

          {/* Safety Alert Banner */}
          {activeFormula.safetyAlert && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/40 p-4 sm:p-5 flex gap-3 items-start"
            >
              <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-[#991B1B]">
                  {isUr ? 'اہم حفاظتی انتباہ' : 'Important Safety Warning'}
                </h2>
                <p className="text-sm text-[#7F1D1D] leading-relaxed">{activeFormula.caution}</p>
              </div>
            </div>
          )}

          {/* Section 1: Ingredients & Quantities Table (Linked to Mufradat) */}
          <section className="space-y-3">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'اجزائے مرکب اور ہر جزء کی مقدار' : '01. Formula Ingredients & Quantities'}
            </h2>
            <p className="text-xs text-[#78716C]">
              {isUr
                ? 'معیاری کلاسیکی تناسب (مستند قرابادین کے مطابق تصدیق لازمی)۔ کسی بھی مربوط جزء پر کلک کر کے اس کا مکمل مفرد تذکرہ کھولیں۔'
                : 'Standard classical batch proportions (verify exact formulary edition before compounding). Tap any linked ingredient to open its Mufradat monograph.'}
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#D8D1C2]">
              <table className="w-full text-start border-collapse text-sm">
                <thead className="bg-[#F2EFE8] text-[#44403C] text-xs">
                  <tr>
                    <th className="py-2.5 px-3.5 text-start font-semibold">{isUr ? 'جزء' : 'Ingredient'}</th>
                    <th className="py-2.5 px-3.5 text-start font-semibold whitespace-nowrap">{isUr ? 'مقدار / وزن' : 'Quantity / Ratio'}</th>
                    <th className="py-2.5 px-3.5 text-start font-semibold whitespace-nowrap">{isUr ? 'مفرد ربط' : 'Mufrad Link'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D5] bg-white">
                  {activeFormula.ingredients.map((ing, idx) => {
                    const linked = ing.linkedMufradId ? mufradById.get(ing.linkedMufradId) : undefined;
                    const qtyText = isUr
                      ? ing.amountUr || (ing.amount ? toUrduDigits(ing.amount) : 'حسبِ قرابادین')
                      : ing.amount || ing.partOrRatio || 'Per formulary';
                    return (
                      <tr key={`${ing.nameEn}-${idx}`} className="hover:bg-[#FAF8F4]/70">
                        <td className="py-2.5 px-3.5">
                          <div className="font-medium text-[#1C1917]">
                            {isUr ? ing.nameUr : ing.nameEn}
                          </div>
                          {!isUr && (
                            <div className="text-[11px] text-[#78716C] font-urdu">{ing.nameUr}</div>
                          )}
                        </td>
                        <td className="py-2.5 px-3.5 text-xs text-[#1C1917] font-medium whitespace-nowrap">
                          {qtyText}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          {linked ? (
                            <button
                              type="button"
                              onClick={() => onOpenMufrad(linked.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                            >
                              <span className={isUr ? '' : 'font-mono-data'}>
                                {isUr ? 'تذکرہ کھولیں' : linked.accessionCode}
                              </span>
                              <OpenArrow className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          ) : (
                            <span className="text-xs text-[#A8A29E]">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                {(() => {
                  const dryTotal = getMurakkabGramTotal(activeFormula);
                  if (!dryTotal) return null;
                  return (
                    <tfoot className="bg-[#F2EFE8]/80 border-t border-[#D8D1C2] text-xs font-semibold text-[#1B4332]">
                      <tr>
                        <td className="py-2.5 px-3.5">
                          {isUr ? 'کل خشک اجزاء کا وزن' : 'Total Dry Ingredients Weight'}
                        </td>
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          {isUr ? `${toUrduDigits(dryTotal)} گرام` : `${dryTotal} g`}
                        </td>
                        <td className="py-2.5 px-3.5 text-[#57534E] font-normal">
                          {isUr ? 'مستند قرابادین کے مطابق تصدیق لازمی' : 'Verify edition before compounding'}
                        </td>
                      </tr>
                    </tfoot>
                  );
                })()}
              </table>
            </div>
          </section>

          {/* Section 2: Preparation & Actions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#E5E0D5]">
            <div className="space-y-2.5">
              <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
                {isUr ? 'افعال و خواص' : 'Af’al (Classical Actions)'}
              </h2>
              <ul className="space-y-1.5 text-sm text-[#44403C] list-disc list-inside">
                {activeFormula.afal.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
                {isUr ? 'روایتی استعمالات' : 'Istemalat (Traditional Uses)'}
              </h2>
              <ul className="space-y-1.5 text-sm text-[#44403C] list-disc list-inside">
                {activeFormula.istemalat.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 3: Preparation, Dose, Vehicle */}
          <section className="space-y-4 pt-4 border-t border-[#E5E0D5]">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'ترکیبِ تیاری و مقدارِ خوراک' : 'Preparation, Dosage & Vehicle (Badraka)'}
            </h2>
            <div className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-4 sm:p-5 space-y-3 text-sm text-[#44403C]">
              <p className="leading-relaxed">
                <strong className="text-[#1C1917]">{isUr ? 'ترکیبِ تیاری: ' : 'Preparation overview: '}</strong>
                {activeFormula.preparation}
              </p>
              <p className="leading-relaxed">
                <strong className="text-[#1C1917]">{isUr ? 'مقدارِ خوراک: ' : 'Classical dosage reference: '}</strong>
                {activeFormula.miqdarKhorak}
              </p>
              <p className="leading-relaxed">
                <strong className="text-[#1C1917]">{isUr ? 'بدرقہ (ہمراہ استعمال): ' : 'Traditional vehicle (Badraka): '}</strong>
                {activeFormula.badraka}
              </p>
            </div>
          </section>

          {/* Section 4: Safety & Modern Evidence */}
          <section className="space-y-3 pt-4 border-t border-[#E5E0D5]">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'احتیاطی تدابیر اور جدید سائنسی نقطۂ نظر' : 'Safety Precautions & Modern Notes'}
            </h2>
            {!activeFormula.safetyAlert && (
              <div className="rounded-xl bg-[#FEF9C3]/40 border border-[#CA8A04]/30 p-4 text-sm text-[#713F12] leading-relaxed">
                <strong className="font-semibold">{isUr ? 'احتیاط: ' : 'Caution: '}</strong>
                {activeFormula.caution}
              </div>
            )}
            <p className="text-sm text-[#44403C] leading-relaxed">
              <strong className="text-[#1C1917]">{isUr ? 'جدید جائزہ: ' : 'Modern perspective: '}</strong>
              {activeFormula.modernNotes}
            </p>
          </section>

          {/* Section 5: Classical Refs */}
          <section className="space-y-2 pt-4 border-t border-[#E5E0D5] text-xs text-[#78716C]">
            <h2 className="font-semibold text-[#1C1917] text-sm">
              {isUr ? 'کلاسیکی قرابادین مآخذ' : 'Classical Qarabadeen / Formulary References'}
            </h2>
            <ul className="list-disc list-inside space-y-1">
              {activeFormula.classicalRefs.map((ref) => (
                <li key={ref}>{isUr ? localizeRefUr(ref) : ref}</li>
              ))}
            </ul>
            <p className="pt-2 leading-relaxed italic">
              {isUr
                ? 'تنبیہ: مرکبات کی روایتی معلومات تاریخی و تعلیمی حوالہ ہیں؛ کسی بھی مرض یا ذیابیطس/بلڈ پریشر کی ادویات کے ساتھ استعمال سے پہلے مستند معالج سے مشورہ کریں۔'
                : 'Note: Compound formulations are presented for educational and historical reference. Consult a qualified physician, pharmacist, or licensed practitioner before medicinal use.'}
            </p>
          </section>
        </div>
      </article>
    );
  }

  // ======================== CATALOG INDEX VIEW ========================
  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <header className="space-y-2 pb-5 border-b border-[#D8D1C2]">
        <p className="text-xs font-medium text-[#8A5A2B]">
          {isUr
            ? 'جلد دوم · قرابادینِ یونانی و آیورویدک · مرتب: حکیم عامر حسین عباسی'
            : 'Volume II · Classical Unani & Ayurvedic Formularies · Compiled by Hakeem Aamir Hussain Abbasi'}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1
              className={
                isUr
                  ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332] leading-[1.5]'
                  : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]'
              }
            >
              {isUr ? 'خزائن المركبات (فہرستِ مرکبات)' : 'Murakkabat (Compound Formulations)'}
            </h1>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl leading-relaxed">
              {isUr
                ? 'اطریفل، جوارش، معجون، خمیرہ، شربت، حب و قرص، سفوف، لعوق و جوشاندہ، عرق، روغن، کشتہ اور آیورویدک مرکبات — ہر جزء براہِ راست اپنے مفرد تذکرے سے منسلک۔'
                : 'Explore Itrifal, Jawarish, Majoon, Khamira, Sharbat, Habb/Qurs, Safoof, Joshanda, Arq, oils, safety-flagged Kushtas, and classical Ayurvedic blends — every ingredient linked directly to its Mufradat monograph.'}
            </p>
          </div>
          <span className="font-mono-data text-xs px-3 py-1.5 rounded-lg bg-[#F2EFE8] border border-[#D8D1C2] text-[#1C1917]">
            {isUr
              ? `${toUrduDigits(filtered.length)} / ${toUrduDigits(MURAKKABAT_CATALOG.length)}`
              : `${filtered.length} / ${MURAKKABAT_CATALOG.length}`}
          </span>
        </div>
      </header>

      {/* Search + Tradition Toggle */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className={`w-4 h-4 text-[#78716C] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              isUr ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isUr
                ? 'مرکب، جزء یا مرض تلاش کریں: جالینوس، اطریفل، خمیرہ، ترپھلا، آملہ…'
                : 'Search formula, ingredient, or use: Jalinoos, Itrifal, Khamira, Triphala…'
            }
            className={`w-full min-h-[46px] rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] ${
              isUr ? 'pr-10 pl-9' : 'pl-10 pr-9'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className={`absolute top-1/2 -translate-y-1/2 p-1.5 text-[#78716C] hover:text-[#1C1917] cursor-pointer ${
                isUr ? 'left-2' : 'right-2'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', isUr ? 'سب' : 'All'],
              ['unani', isUr ? 'طبِ یونانی' : 'Unani'],
              ['ayurveda', isUr ? 'آیورویدک' : 'Ayurveda'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedTradition(key)}
              className={`min-h-[44px] px-4 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedTradition === key
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-white border-[#D8D1C2] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              savedOnly
                ? 'bg-[#8A5A2B] border-[#8A5A2B] text-[#FAF8F4]'
                : 'bg-white border-[#D8D1C2] text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isUr ? `محفوظ (${savedIds.length})` : `Saved (${savedIds.length})`}</span>
          </button>
        </div>
      </div>

      {/* Dosage Form Filter Chips */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedClass('all')}
          className={`min-h-[38px] px-3.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            selectedClass === 'all'
              ? 'bg-[#1C1917] border-[#1C1917] text-[#FAF8F4]'
              : 'bg-[#FAF8F4] border-[#D8D1C2] text-[#57534E] hover:border-[#1B4332]'
          }`}
        >
          {isUr ? `تمام اقسام (${toUrduDigits(classCounts.all)})` : `All Forms (${classCounts.all})`}
        </button>
        {MURAKKAB_CLASS_ORDER.map((cls) => {
          const meta = MURAKKAB_CLASS_META[cls];
          const count = classCounts[cls] || 0;
          if (count === 0) return null;
          const active = selectedClass === cls;
          return (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClass(cls)}
              className={`min-h-[38px] px-3.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-white border-[#D8D1C2] text-[#57534E] hover:border-[#1B4332] hover:text-[#1C1917]'
              }`}
            >
              {isUr ? `${meta.urdu} (${toUrduDigits(count)})` : `${meta.label} (${count})`}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8D1C2] rounded-2xl p-10 text-center space-y-2">
          <p className={isUr ? 'font-urdu text-xl text-[#1C1917]' : 'font-display text-xl text-[#1C1917]'}>
            {isUr ? 'کوئی مطابق مرکب نہیں ملا' : 'No matching compounds found'}
          </p>
          <p className="text-sm text-[#78716C]">
            {isUr ? 'تلاش یا فلٹرز بدل کر دوبارہ کوشش کریں۔' : 'Try clearing filters or searching another ingredient.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const cls = MURAKKAB_CLASS_META[item.dosageForm];
            const mizaj = MIZAJ_META[item.mizajKey];
            const isSaved = savedSet.has(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between bg-white border border-[#D8D1C2] hover:border-[#1B4332] rounded-xl p-5 transition-all shadow-[0_1px_2px_rgba(28,25,23,0.03)] hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-mono-data px-2 py-0.5 rounded bg-[#F2EFE8] text-[#44403C]">
                        {item.code}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#1B4332]/10 text-[#1B4332] font-medium">
                        {isUr ? cls.urdu : cls.label}
                      </span>
                      {item.safetyAlert && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FEE2E2] text-[#991B1B] font-medium">
                          <AlertTriangle className="w-3 h-3" />
                          {isUr ? 'احتیاط' : 'Caution'}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Save formula'}
                      className="p-1.5 rounded-md text-[#78716C] hover:text-[#1B4332] cursor-pointer"
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 text-[#1B4332]" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <div>
                    <h2
                      className={
                        isUr
                          ? 'font-urdu text-2xl font-semibold text-[#1B4332] leading-[1.6]'
                          : 'font-display text-xl font-semibold text-[#1C1917] leading-snug'
                      }
                    >
                      {isUr ? item.urduName : item.englishName}
                    </h2>
                    {!isUr && (
                      <p className="font-urdu text-lg text-[#1B4332] mt-0.5">
                        {item.urduName}
                      </p>
                    )}
                  </div>

                  <p className={`text-xs text-[#57534E] line-clamp-2 ${isUr ? 'leading-[1.9]' : 'leading-relaxed'}`}>
                    {item.summary}
                  </p>

                  {item.ingredients.length > 0 && (
                    <div className="rounded-lg bg-[#FAF8F4] border border-[#D8D1C2] px-3 py-2.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10.5px] font-semibold text-[#1B4332] border-b border-[#E5E0D5] pb-1">
                        <span>{isUr ? 'اجزاء اور ہر جزء کا وزن' : 'Ingredients & Weights'}</span>
                        {(() => {
                          const total = getMurakkabGramTotal(item);
                          if (!total) return null;
                          return (
                            <span className="font-mono-data px-1.5 py-0.5 rounded bg-[#1B4332]/10 text-[#1B4332]">
                              {isUr ? `کل ${toUrduDigits(total)} گرام` : `Total ${total} g`}
                            </span>
                          );
                        })()}
                      </div>
                      <ul className="space-y-1 text-[11px] text-[#44403C]">
                        {item.ingredients.slice(0, 4).map((ing, idx) => (
                          <li key={`${ing.nameEn}-${idx}`} className="flex items-center justify-between gap-2">
                            <span className="truncate">{isUr ? ing.nameUr : ing.nameEn}</span>
                            <span className="font-semibold text-[#1B4332] bg-white border border-[#D8D1C2] rounded px-1.5 py-0.5 whitespace-nowrap shrink-0 text-[10.5px]">
                              {isUr
                                ? ing.amountUr || (ing.amount ? toUrduDigits(ing.amount) : 'حسبِ قرابادین')
                                : ing.amount || ing.partOrRatio || 'Per formulary'}
                            </span>
                          </li>
                        ))}
                        {item.ingredients.length > 4 && (
                          <li className="text-[10.5px] text-[#78716C] pt-0.5">
                            {isUr
                              ? `+ مزید ${toUrduDigits(item.ingredients.length - 4)} اجزاء (مکمل جدول کھولیں)`
                              : `+ ${item.ingredients.length - 4} more ingredients (open formula)`}
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-[#E5E0D5] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] text-[#78716C] min-w-0">
                    <span className={`font-medium shrink-0 ${mizaj.tint}`}>
                      {isUr ? mizaj.urdu : mizaj.label.split('(')[0].trim()}
                    </span>
                    <span className="truncate">
                      · {isUr ? `${toUrduDigits(item.ingredients.length)} اجزاء` : `${item.ingredients.length} ingredients`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium hover:bg-[#143326] transition-colors cursor-pointer shrink-0"
                  >
                    <span>{isUr ? 'نسخہ پڑھیں' : 'Open Formula'}</span>
                    <OpenArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
