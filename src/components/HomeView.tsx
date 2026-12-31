import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Coffee, FlaskConical, Pill, Search } from 'lucide-react';
import {
  CATEGORY_META,
  MIZAJ_META,
  type MateriaCategory,
  type MizajKey,
  type Monograph,
} from '../types/monograph';
import {
  CLASSICAL_ACTIONS,
  getFirstUrduLetter,
  URDU_ALPHABET_INDEX,
} from '../data/encyclopediaCatalog';
import { type AppLang, UI_COPY } from '../i18n/uiText';
import { MURAKKABAT_CATALOG } from '../data/murakkabatCatalog';
import { SUPPLEMENTS_CATALOG } from '../data/supplementsCatalog';
import { TEAS_CATALOG } from '../data/teasCatalog';
import { SpecimenImage } from './SpecimenImage';
import { UnifiedSearchResults } from './UnifiedSearchResults';
import { toUrduDigits } from '../utils/urduFormat';

interface HomeViewProps {
  monographs: Monograph[];
  offlineIds: Set<string>;
  lang: AppLang;
  onSearchSubmit: (query: string) => void;
  onSelectCategory: (category: MateriaCategory) => void;
  onSelectMizaj: (mizaj: MizajKey) => void;
  onSelectAction: (action: string) => void;
  onSelectLetter: (letter: string) => void;
  onOpenMonograph: (id: string) => void;
  onOpenMurakkab: (id: string) => void;
  onOpenSupplement: (id: string) => void;
  onOpenTea: (id: string) => void;
  onOpenDatabase: () => void;
  onOpenMurakkabat: () => void;
  onOpenSupplements: () => void;
  onOpenTeas: () => void;
  onOpenCompare: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_unani_apothecary_1798431401544.jpg';

const CATEGORIES: MateriaCategory[] = [
  'herbs',
  'roots',
  'seeds-fruits',
  'leaves-flowers',
  'gums-resins',
  'minerals-metals',
];

const MIZAJ_LIST: MizajKey[] = ['hot-dry', 'hot-moist', 'cold-dry', 'cold-moist', 'balanced'];

export function HomeView({
  monographs,
  offlineIds,
  lang,
  onSearchSubmit,
  onSelectCategory,
  onSelectMizaj,
  onSelectAction,
  onSelectLetter,
  onOpenMonograph,
  onOpenMurakkab,
  onOpenSupplement,
  onOpenTea,
  onOpenDatabase,
  onOpenMurakkabat,
  onOpenSupplements,
  onOpenTeas,
  onOpenCompare,
}: HomeViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const DirArrow = isUr ? ArrowLeft : ArrowRight;

  const [searchInput, setSearchInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchInput.trim().length < 2) {
      onSearchSubmit(searchInput.trim());
    }
  };

  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of monographs) {
      const ch = getFirstUrduLetter(m.urduName);
      counts.set(ch, (counts.get(ch) || 0) + 1);
    }
    return counts;
  }, [monographs]);

  const leadMonograph = monographs[0];
  const secondaryMonographs = monographs.slice(1, 5);

  return (
    <div className="space-y-12 sm:space-y-16 pb-8">
      {/* Classical Book Cover / Title Page Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2 sm:pt-4">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs sm:text-[13px] text-[#8A5A2B] font-medium mb-3">
            {t.hero.eyebrow(monographs.length)}
          </p>

          <h1
            className={
              isUr
                ? 'font-urdu text-[clamp(2.25rem,4.5vw,3.6rem)] font-semibold leading-[1.6] text-[#1B4332] max-w-xl'
                : 'font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-semibold leading-[1.06] text-[#1C1917] tracking-tight max-w-xl'
            }
          >
            {t.hero.title}
          </h1>

          <p
            className={
              isUr
                ? 'font-urdu text-xl sm:text-2xl text-[#1C1917] mt-1 leading-relaxed'
                : 'font-urdu text-xl sm:text-2xl text-[#1B4332] mt-2'
            }
          >
            {t.hero.subtitle}
          </p>

          <p
            className={
              isUr
                ? 'font-urdu text-base sm:text-lg text-[#8A5A2B] font-semibold mt-2 leading-relaxed'
                : 'text-sm sm:text-[15px] text-[#8A5A2B] font-semibold tracking-wide mt-2'
            }
          >
            {t.hero.authorCredit}
          </p>

          <p
            className={`mt-4 text-[#57534E] max-w-xl ${
              isUr ? 'text-[15px] sm:text-base leading-[2.15]' : 'text-[15px] sm:text-base leading-relaxed'
            }`}
          >
            {t.hero.lead}
          </p>

          {/* Instant Multilingual Search Form */}
          <form onSubmit={handleSubmit} className="mt-7 max-w-xl">
            <label htmlFor="home-search" className="sr-only">
              {t.hero.searchPlaceholder}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search
                  className={`w-4 h-4 text-[#78716C] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                    isUr ? 'right-3.5' : 'left-3.5'
                  }`}
                  aria-hidden="true"
                />
                <input
                  id="home-search"
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className={`w-full min-h-[50px] rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332] ${
                    isUr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                  }`}
                />
              </div>
              <button
                type="submit"
                className="min-h-[50px] px-6 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.searchBtn}
              </button>
            </div>
            <p className="mt-2.5 text-xs text-[#78716C] leading-relaxed">{t.hero.searchHint}</p>
          </form>
        </div>

        {/* Hero Framed Specimen Plate */}
        <div className="lg:col-span-6 flex">
          <div className="relative w-full rounded-2xl overflow-hidden bg-[#EAE5DA] border border-[#C8BFA9] p-1.5 min-h-[260px] lg:min-h-full">
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-[#E5E0D5]">
              <img
                src={HERO_IMAGE}
                alt="Traditional Unani herbal and mineral materia medica arranged beside a brass mortar and pestle"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
                <p className="text-xs text-[#FAF8F4]/95 leading-relaxed">{t.hero.imageCaption}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Live Unified Cross-Volume Search Results */}
      <UnifiedSearchResults
        query={searchInput}
        lang={lang}
        mufradatCatalog={monographs}
        onClear={() => setSearchInput('')}
        onOpenMonograph={onOpenMonograph}
        onOpenMurakkab={onOpenMurakkab}
        onOpenSupplement={onOpenSupplement}
        onOpenTea={onOpenTea}
        onOpenFullMufradatSearch={onSearchSubmit}
      />

      {/* Book-Style Double-Ruled 4-Volume Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 book-rule book-rule-b divide-y lg:divide-y-0 lg:divide-x divide-[#E5E0D5] bg-[#F7F3EA]/60">
        <button
          type="button"
          onClick={onOpenDatabase}
          className="py-5 px-4 lg:px-6 text-center hover:bg-[#F2EFE8]/70 transition-colors cursor-pointer"
        >
          <p className="font-mono-data text-2xl sm:text-3xl font-medium text-[#1B4332] tabular-nums">
            {monographs.length}
          </p>
          <p className="text-xs text-[#57534E] mt-1">{isUr ? 'مفردات (جلد اول)' : 'Mufradat (Vol. I)'}</p>
        </button>
        <button
          type="button"
          onClick={onOpenMurakkabat}
          className="py-5 px-4 lg:px-6 text-center hover:bg-[#F2EFE8]/70 transition-colors cursor-pointer"
        >
          <p className="font-mono-data text-2xl sm:text-3xl font-medium text-[#1C1917] tabular-nums">
            {MURAKKABAT_CATALOG.length}
          </p>
          <p className="text-xs text-[#57534E] mt-1">{isUr ? 'مرکبات (جلد دوم)' : 'Murakkabat (Vol. II)'}</p>
        </button>
        <button
          type="button"
          onClick={onOpenSupplements}
          className="py-5 px-4 lg:px-6 text-center hover:bg-[#F2EFE8]/70 transition-colors cursor-pointer"
        >
          <p className="font-mono-data text-2xl sm:text-3xl font-medium text-[#8A5A2B] tabular-nums">
            {SUPPLEMENTS_CATALOG.length}
          </p>
          <p className="text-xs text-[#57534E] mt-1">{isUr ? 'سپلیمنٹس (جلد سوم)' : 'Supplements (Vol. III)'}</p>
        </button>
        <button
          type="button"
          onClick={onOpenTeas}
          className="py-5 px-4 lg:px-6 text-center hover:bg-[#F2EFE8]/70 transition-colors cursor-pointer"
        >
          <p className="font-mono-data text-2xl sm:text-3xl font-medium text-[#0F766E] tabular-nums">
            {TEAS_CATALOG.length}
          </p>
          <p className="text-xs text-[#57534E] mt-1">{isUr ? 'قہوہ و چائے (جلد چہارم)' : 'Teas & Kahwas (Vol. IV)'}</p>
        </button>
      </section>

      {/* Volume II: Murakkabat (Compound Formulations) Banner */}
      <section className="rounded-2xl border border-[#C8BFA9] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#1B4332]/10 text-[#1B4332] flex items-center justify-center shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#8A5A2B]">
              {isUr
                ? `جلد دوم · ${MURAKKABAT_CATALOG.length} کلاسیکی مرکبات`
                : `Volume II · ${MURAKKABAT_CATALOG.length} Classical Formulations`}
            </p>
            <h2
              className={
                isUr
                  ? 'font-urdu text-2xl font-semibold text-[#1B4332] leading-[1.5]'
                  : 'font-display text-2xl font-semibold text-[#1C1917]'
              }
            >
              {isUr ? 'خزائن المركبات (اطریفل، جوارش، معجون، خمیرہ و شربت)' : 'Khazain al-Murakkabat (Compounds)'}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              {isUr
                ? 'ہر مرکب کے اجزاء براہِ راست اپنے مفرد تذکرے سے منسلک ہیں اور ذیابیطس/حفاظتی تنبیہات الگ درج ہیں۔'
                : 'Every ingredient links directly to its single-drug monograph in Mufradat, with diabetes and safety alerts clearly flagged.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenMurakkabat}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isUr ? 'مرکبات کھولیں' : 'Open Murakkabat'}</span>
          <DirArrow className="w-4 h-4" />
        </button>
      </section>

      {/* Volume III: Evidence-Based Food Supplements Callout */}
      <section className="bg-white border border-[#C8BFA9] rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(28,25,23,0.03)]">
        <div className="flex items-start gap-3.5 max-w-2xl">
          <div className="w-11 h-11 rounded-xl bg-[#8A5A2B]/12 text-[#8A5A2B] flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#8A5A2B]">
              {isUr
                ? `جلد سوم · ${toUrduDigits(SUPPLEMENTS_CATALOG.filter((s) => s.sourceType === 'food-herbal').length)} قدرتی غذائی و ہربل سپلیمنٹس (کل ${toUrduDigits(SUPPLEMENTS_CATALOG.length)})`
                : `Volume III · ${SUPPLEMENTS_CATALOG.filter((s) => s.sourceType === 'food-herbal').length} Food & Herbal + ${SUPPLEMENTS_CATALOG.filter((s) => s.sourceType === 'clinical-nutrient').length} Clinical Supplements`}
            </p>
            <h2
              className={
                isUr
                  ? 'font-urdu text-2xl font-semibold text-[#1B4332] leading-[1.5]'
                  : 'font-display text-2xl font-semibold text-[#1C1917]'
              }
            >
              {isUr ? 'قدرتی غذائی و ہربل سپلیمنٹس' : 'Food, Herbal & Evidence-Based Supplements'}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              {isUr
                ? 'مکمل قدرتی غذائیں، مفرد جڑی بوٹیاں اور مقداری ہربل آمیزے سب سے پہلے — مقدارِ خوراک، حفاظتی حد، فوائد اور مکمل اردو رہنمائی کے ساتھ۔'
                : 'Whole foods, single herbs, and quantified herbal blends first—plus clinically graded vitamins, minerals, omega-3s, and probiotics in a separate tab.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSupplements}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg bg-[#8A5A2B] text-[#FAF8F4] text-sm font-medium hover:bg-[#734A22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isUr ? 'سپلیمنٹس کھولیں' : 'Open Supplements'}</span>
          <DirArrow className="w-4 h-4" />
        </button>
      </section>

      {/* Volume IV: Health Teas & Traditional Kahwas Callout */}
      <section className="bg-[#FAF8F4] border border-[#C8BFA9] rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(28,25,23,0.03)]">
        <div className="flex items-start gap-3.5 max-w-2xl">
          <div className="w-11 h-11 rounded-xl bg-[#1B4332]/12 text-[#1B4332] flex items-center justify-center shrink-0">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#8A5A2B]">
              {isUr
                ? `جلد چہارم · ${TEAS_CATALOG.length} قہوہ جات اور ہربل چائے`
                : `Volume IV · ${TEAS_CATALOG.length} Teas & Traditional Kahwas`}
            </p>
            <h2
              className={
                isUr
                  ? 'font-urdu text-2xl font-semibold text-[#1B4332] leading-[1.5]'
                  : 'font-display text-2xl font-semibold text-[#1C1917]'
              }
            >
              {isUr ? 'قہوہ جات اور صحت بخش ہربل چائے' : 'Health Teas & Traditional Kahwas'}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              {isUr
                ? 'پشاوری، کشمیری، سلیمانی، عربی، مراکشی، ہاضم، نزلی اور عالمی بے کیفین چائے — درست دم کرنے کے طریقے اور مربوط اجزاء کے ساتھ۔'
                : 'Peshawari, Kashmiri, Sulemani, Arabic, Moroccan, digestive, calming, and global herbal teas with brewing guides, caffeine badges, and linked herbs.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenTeas}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isUr ? 'قہوہ و چائے کھولیں' : 'Open Teas & Kahwas'}</span>
          <DirArrow className="w-4 h-4" />
        </button>
      </section>

      {/* Khazain-ul-Advia Style Urdu Alphabetical Index */}
      <section className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2
              className={
                isUr
                  ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1B4332]'
                  : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
              }
            >
              {t.homeSections.alphabetTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              {t.homeSections.alphabetDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDatabase}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {t.homeSections.openIndex}
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div dir="rtl" className="flex flex-wrap gap-1.5 sm:gap-2">
          {URDU_ALPHABET_INDEX.map((letter) => {
            const count = letterCounts.get(letter) || 0;
            const disabled = count === 0;
            return (
              <button
                key={letter}
                type="button"
                disabled={disabled}
                onClick={() => onSelectLetter(letter)}
                className={`min-w-[44px] min-h-[44px] px-2.5 rounded-lg border text-center transition-colors flex flex-col items-center justify-center ${
                  disabled
                    ? 'bg-[#FAF8F4]/50 border-[#E5E0D5] text-[#B8B0A0] cursor-not-allowed'
                    : 'bg-white border-[#C8BFA9] text-[#1C1917] hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F4] cursor-pointer'
                }`}
              >
                <span className="font-urdu text-base leading-none">{letter}</span>
                {count > 0 && (
                  <span className="font-mono-data text-[10px] opacity-75 leading-none mt-0.5">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Browse by Category / Chapters */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2
              className={
                isUr
                  ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                  : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
              }
            >
              {t.homeSections.catTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">{t.homeSections.catDesc}</p>
          </div>
          <button
            type="button"
            onClick={onOpenDatabase}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.homeSections.openIndex}
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            const count = monographs.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className="group text-start bg-white border border-[#D8D1C2] hover:border-[#1B4332] rounded-xl p-5 min-h-[82px] flex items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p
                    className={`font-semibold text-[#1C1917] group-hover:text-[#1B4332] transition-colors ${
                      isUr ? 'font-urdu text-xl leading-relaxed' : 'text-sm'
                    }`}
                  >
                    {isUr ? meta.urdu : meta.label}
                  </p>
                  <p className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                    {t.homeSections.countLabel(count)}
                  </p>
                </div>
                {!isUr && (
                  <span className="font-urdu text-lg text-[#57534E] group-hover:text-[#1B4332] shrink-0">
                    {meta.urdu}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Monographs */}
      {leadMonograph && (
        <section>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2
                className={
                  isUr
                    ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                    : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                }
              >
                {t.homeSections.featuredTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                {t.homeSections.featuredDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCompare}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.homeSections.compareLink}
              <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <article
              onClick={() => onOpenMonograph(leadMonograph.id)}
              className="lg:col-span-7 group bg-white border border-[#D8D1C2] hover:border-[#1B4332]/60 rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-colors"
            >
              <SpecimenImage
                src={leadMonograph.imageUrl}
                alt={leadMonograph.englishName}
                urduName={leadMonograph.urduName}
                scientificName={leadMonograph.scientificName}
                accessionCode={leadMonograph.accessionCode}
                category={leadMonograph.category}
                lang={lang}
                aspectClassName="aspect-[16/10]"
              />
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-[#78716C] flex flex-wrap items-center gap-x-2">
                  <span className="font-mono-data">{leadMonograph.accessionCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isUr
                      ? CATEGORY_META[leadMonograph.category].urdu
                      : CATEGORY_META[leadMonograph.category].shortLabel}
                  </span>
                </p>

                <div className="flex items-baseline justify-between gap-4 mt-2 flex-wrap">
                  <h3
                    className={
                      isUr
                        ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332] group-hover:opacity-85 transition-opacity'
                        : 'font-display text-3xl font-semibold text-[#1C1917] group-hover:text-[#1B4332] transition-colors'
                    }
                  >
                    {isUr ? leadMonograph.urduName : `${leadMonograph.urduTransliteration} — ${leadMonograph.englishName}`}
                  </h3>
                  {!isUr && (
                    <span className="font-urdu text-2xl text-[#1C1917] shrink-0">
                      {leadMonograph.urduName}
                    </span>
                  )}
                </div>

                <p className="font-display-latin italic text-base text-[#57534E] mt-0.5 text-start">
                  {leadMonograph.scientificName}
                </p>

                <p className="font-latin text-sm text-[#57534E] leading-relaxed mt-3 max-w-2xl text-left">
                  {leadMonograph.summary}
                </p>

                <div className="mt-auto pt-5 flex items-center justify-between text-xs text-[#57534E] border-t border-[#F0ECE2]">
                  <span>
                    {isUr
                      ? `${MIZAJ_META[leadMonograph.mizajKey].urdu}`
                      : leadMonograph.mizajLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1B4332]">
                    {t.homeSections.openMonograph}
                    <DirArrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col divide-y divide-[#E5E0D5] book-rule book-rule-b">
              {secondaryMonographs.map((m) => (
                <article
                  key={m.id}
                  onClick={() => onOpenMonograph(m.id)}
                  className="group py-4 sm:py-5 flex gap-4 items-start cursor-pointer flex-1"
                >
                  <div className="w-24 sm:w-28 shrink-0 rounded-lg overflow-hidden border border-[#E5E0D5]">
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
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#78716C] truncate">
                      <span>{isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].shortLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{isUr ? MIZAJ_META[m.mizajKey].urdu : MIZAJ_META[m.mizajKey].short}</span>
                    </p>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <h3
                        className={`font-semibold text-[#1C1917] group-hover:text-[#1B4332] transition-colors truncate ${
                          isUr ? 'font-urdu text-lg' : 'text-base'
                        }`}
                      >
                        {isUr ? m.urduName : m.urduTransliteration}
                      </h3>
                      {!isUr && (
                        <span className="font-urdu text-base text-[#1C1917] shrink-0">
                          {m.urduName}
                        </span>
                      )}
                    </div>
                    <p className="font-latin text-xs italic text-[#57534E] truncate text-left">
                      {m.scientificName}
                    </p>
                    <p className="font-latin text-xs text-[#78716C] line-clamp-2 mt-1 leading-relaxed text-left">
                      {m.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Browse by Af'al (Classical Actions) */}
      <section>
        <div className="mb-5">
          <h2
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.homeSections.actionsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">{t.homeSections.actionsDesc}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
          {CLASSICAL_ACTIONS.map((act) => (
            <button
              key={act.key}
              type="button"
              onClick={() => onSelectAction(act.key)}
              className="text-start bg-white border border-[#D8D1C2] hover:border-[#1B4332] rounded-xl p-3.5 min-h-[76px] transition-colors cursor-pointer"
            >
              <p className="font-urdu text-base font-semibold text-[#1B4332] leading-relaxed">
                {act.urdu}
              </p>
              {!isUr && (
                <p className="font-latin text-[11px] text-[#57534E] truncate text-left">
                  {act.label}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Explore by Temperament (Mizaj) */}
      <section className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-2xl p-6 sm:p-8">
        <div className="max-w-2xl mb-6">
          <h2
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.homeSections.mizajTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1.5 leading-relaxed">
            {t.homeSections.mizajDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {MIZAJ_LIST.map((key) => {
            const meta = MIZAJ_META[key];
            const count = monographs.filter((m) => m.mizajKey === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectMizaj(key)}
                className="min-h-[48px] px-4 py-2 rounded-lg bg-white border border-[#C8BFA9] hover:border-[#1B4332] hover:text-[#1B4332] text-sm font-medium text-[#1C1917] transition-colors flex items-center gap-2.5 cursor-pointer"
              >
                <span className={isUr ? 'font-urdu text-base' : 'font-latin'}>{isUr ? meta.urdu : meta.short}</span>
                {!isUr && (
                  <span className="font-arabic text-sm text-[#57534E]">
                    {meta.urdu}
                  </span>
                )}
                <span className="font-mono-data text-xs text-[#8A5A2B] tabular-nums">
                  {isUr ? toUrduDigits(count) : count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Scholarly Editorial Standard Note */}
      <section className="book-rule pt-6 text-xs sm:text-sm text-[#57534E] leading-relaxed max-w-4xl">
        <p className={`font-semibold text-[#1C1917] mb-1.5 ${isUr ? 'font-urdu text-base' : ''}`}>
          {t.homeSections.editorialTitle}
        </p>
        <p className={isUr ? 'leading-[2.15]' : 'leading-relaxed'}>
          {t.homeSections.editorialBody}
        </p>
      </section>
    </div>
  );
}
