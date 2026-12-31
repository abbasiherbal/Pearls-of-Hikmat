import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Clock,
  Coffee,
  Flame,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { TEAS_CATALOG } from '../data/teasCatalog';
import { type Monograph } from '../types/monograph';
import {
  CAFFEINE_META,
  TEA_CATEGORY_META,
  TEA_CATEGORY_ORDER,
  type CaffeineLevel,
  type TeaCategory,
  type TeaRecipe,
} from '../types/tea';
import { type AppLang } from '../i18n/uiText';
import { localizeSteepTimeUr, localizeTeaAmountUr } from '../utils/urduFormat';

interface TeasViewProps {
  lang: AppLang;
  mufradatCatalog: Monograph[];
  onOpenMufrad: (id: string) => void;
  initialActiveId?: string | null;
  onClearInitial?: () => void;
}

const SAVED_KEY = 'teas_saved_v1';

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

export function TeasView({
  lang,
  mufradatCatalog,
  onOpenMufrad,
  initialActiveId,
  onClearInitial,
}: TeasViewProps) {
  const isUr = lang === 'ur';
  const BackIcon = isUr ? ArrowRight : ArrowLeft;
  const OpenArrow = isUr ? ArrowUpLeft : ArrowUpRight;

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TeaCategory | 'all'>('all');
  const [selectedCaffeine, setSelectedCaffeine] = useState<CaffeineLevel | 'all'>('all');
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

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TEAS_CATALOG.length };
    for (const t of TEAS_CATALOG) {
      counts[t.category] = (counts[t.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const qn = normText(query);
    return TEAS_CATALOG.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedCaffeine !== 'all' && item.caffeine !== selectedCaffeine) return false;
      if (savedOnly && !savedSet.has(item.id)) return false;
      if (!qn) return true;
      const hay = normText(
        [
          item.code,
          item.urduName,
          item.englishName,
          item.origin,
          item.summary,
          TEA_CATEGORY_META[item.category].label,
          TEA_CATEGORY_META[item.category].urdu,
          ...item.benefits,
          ...item.ingredients.flatMap((ing) => [ing.nameUr, ing.nameEn]),
        ]
          .filter(Boolean)
          .join(' ')
      );
      return hay.includes(qn);
    });
  }, [query, selectedCategory, selectedCaffeine, savedOnly, savedSet]);

  const activeTea: TeaRecipe | null = useMemo(
    () => (activeId ? TEAS_CATALOG.find((x) => x.id === activeId) ?? null : null),
    [activeId]
  );

  // ======================== DETAIL VIEW ========================
  if (activeTea) {
    const catMeta = TEA_CATEGORY_META[activeTea.category];
    const cafMeta = CAFFEINE_META[activeTea.caffeine];
    const isSaved = savedSet.has(activeTea.id);

    return (
      <article className="max-w-4xl mx-auto space-y-6 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-[#D8D1C2] bg-white text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            <span>{isUr ? 'قہوہ جات کی فہرست پر واپس' : 'Back to Teas & Kahwas'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSave(activeTea.id)}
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

        <div className="bg-white border border-[#C8BFA9] rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8 shadow-sm">
          <div className="hidden print:block text-center border-b border-[#D8D1C2] pb-3 text-xs text-[#57534E]">
            {isUr
              ? 'قہوہ جات اور ہربل چائے (جلد چہارم — خزائن المفردات) · تالیف: حکیم عامر حسین عباسی'
              : 'Herbal Teas & Traditional Kahwas (Vol. IV of Khazain al-Mufradat) · By Hakeem Aamir Hussain Abbasi'}
          </div>

          <header className="space-y-3 border-b-2 border-[#1B4332]/15 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-data px-2.5 py-0.5 rounded bg-[#F2EFE8] text-[#1C1917] border border-[#D8D1C2]">
                {activeTea.code}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#1B4332]/10 text-[#1B4332] font-medium">
                {isUr ? catMeta.urdu : catMeta.label}
              </span>
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded border font-medium ${cafMeta.className}`}>
                <Coffee className="w-3.5 h-3.5" />
                {isUr ? cafMeta.labelUr : cafMeta.labelEn}
              </span>
              {activeTea.sugarNote && (
                <span className="px-2.5 py-0.5 rounded bg-[#B45309]/10 text-[#92400E] border border-[#B45309]/30 font-medium">
                  {isUr ? 'چینی کے بغیر پینا بہتر' : 'Best Unsweetened (Diabetes Note)'}
                </span>
              )}
            </div>

            <h1
              className={
                isUr
                  ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332] leading-[1.6]'
                  : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight'
              }
            >
              {isUr ? activeTea.urduName : activeTea.englishName}
            </h1>

            {!isUr && (
              <p className="font-urdu text-2xl text-[#1B4332]">
                {activeTea.urduName}
              </p>
            )}

            <p className="text-xs text-[#8A5A2B] font-medium">
              {isUr ? `علاقہ و روایت: ${activeTea.origin}` : `Origin / Tradition: ${activeTea.origin}`}
            </p>

            <p className={`text-sm sm:text-base text-[#44403C] ${isUr ? 'leading-[2]' : 'leading-relaxed'}`}>
              {activeTea.summary}
            </p>
          </header>

          {activeTea.safetyAlert && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/40 p-4 sm:p-5 flex gap-3 items-start"
            >
              <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-[#991B1B]">
                  {isUr ? 'اہم حفاظتی انتباہ' : 'Important Safety Warning'}
                </h2>
                <p className="text-sm text-[#7F1D1D] leading-relaxed">{activeTea.caution}</p>
              </div>
            </div>
          )}

          {/* Ingredients & Quantities Table (Linked to Mufradat) */}
          <section className="space-y-3">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'اجزائے ترکیب اور ہر جزء کی مقدار' : 'Ingredients & Quantities (Linked to Mufradat)'}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#D8D1C2]">
              <table className="w-full text-start border-collapse text-sm">
                <thead className="bg-[#F2EFE8] text-[#44403C] text-xs">
                  <tr>
                    <th className="py-2.5 px-3.5 text-start font-semibold">{isUr ? 'جزء' : 'Ingredient'}</th>
                    <th className="py-2.5 px-3.5 text-start font-semibold whitespace-nowrap">{isUr ? 'مقدار' : 'Quantity'}</th>
                    <th className="py-2.5 px-3.5 text-start font-semibold whitespace-nowrap">{isUr ? 'مفرد ربط' : 'Mufrad Link'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D5] bg-white">
                  {activeTea.ingredients.map((ing, idx) => {
                    const linked = ing.linkedMufradId ? mufradById.get(ing.linkedMufradId) : undefined;
                    const qtyText = isUr ? ing.amountUr || localizeTeaAmountUr(ing.amount) : ing.amount;
                    return (
                      <tr key={`${ing.nameEn}-${idx}`} className="hover:bg-[#FAF8F4]/70">
                        <td className="py-2.5 px-3.5">
                          <div className="font-medium text-[#1C1917]">{isUr ? ing.nameUr : ing.nameEn}</div>
                          {!isUr && <div className="text-[11px] text-[#78716C] font-urdu">{ing.nameUr}</div>}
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
              </table>
            </div>
          </section>

          {/* Brewing Method */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5E0D5]">
            <div className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl p-4 sm:p-5 space-y-2 md:col-span-2">
              <h2 className={`flex items-center gap-2 ${isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}`}>
                <Flame className="w-4 h-4 text-[#8A5A2B]" />
                <span>{isUr ? 'دم کرنے اور تیاری کا درست طریقہ' : 'Brewing Method'}</span>
              </h2>
              <p className="text-sm text-[#44403C] leading-relaxed">{activeTea.brewMethod}</p>
            </div>
            <div className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl p-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-[#1B4332] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {isUr ? 'دم کا وقت' : 'Steep / Simmer Time'}
              </h3>
              <p className="text-sm text-[#44403C]">
                {isUr ? localizeSteepTimeUr(activeTea.steepTime) : activeTea.steepTime}
              </p>
            </div>
            <div className="bg-[#FAF8F4] border border-[#D8D1C2] rounded-xl p-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-[#8A5A2B] flex items-center gap-1.5">
                <Coffee className="w-3.5 h-3.5" />
                {isUr ? 'پینے کا بہترین وقت' : 'Best Time to Drink'}
              </h3>
              <p className="text-sm text-[#44403C]">{activeTea.bestTime}</p>
            </div>
          </section>

          {/* Benefits */}
          <section className="space-y-2.5 pt-2 border-t border-[#E5E0D5]">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'فوائد و خواص' : 'Key Benefits'}
            </h2>
            <ul className="space-y-1.5 text-sm text-[#44403C] list-disc list-inside leading-relaxed">
              {activeTea.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>

          {/* Caution & Modern Notes */}
          <section className="space-y-3 pt-4 border-t border-[#E5E0D5]">
            <h2 className={isUr ? 'font-urdu text-xl font-semibold text-[#1B4332]' : 'font-display text-xl font-semibold text-[#1C1917]'}>
              {isUr ? 'احتیاط اور جدید جائزہ' : 'Precautions & Modern Notes'}
            </h2>
            {!activeTea.safetyAlert && (
              <div className="rounded-xl bg-[#FEF9C3]/40 border border-[#CA8A04]/30 p-4 text-sm text-[#713F12] leading-relaxed">
                <strong className="font-semibold">{isUr ? 'احتیاط: ' : 'Caution: '}</strong>
                {activeTea.caution}
              </div>
            )}
            <p className="text-sm text-[#44403C] leading-relaxed">
              <strong className="text-[#1C1917]">{isUr ? 'جدید نکتہ: ' : 'Modern perspective: '}</strong>
              {activeTea.modernNotes}
            </p>
          </section>
        </div>
      </article>
    );
  }

  // ======================== CATALOG INDEX VIEW ========================
  return (
    <div className="space-y-6 pb-8">
      <header className="space-y-2 pb-5 border-b border-[#D8D1C2]">
        <p className="text-xs font-medium text-[#8A5A2B]">
          {isUr
            ? 'جلد چہارم · روایتی قہوہ جات اور عالمی ہربل چائے · مرتب: حکیم عامر حسین عباسی'
            : 'Volume IV · Traditional Kahwas & Global Health Teas · Compiled by Hakeem Aamir Hussain Abbasi'}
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
              {isUr ? 'قہوہ جات، ہربل چائے اور ہربل دودھ' : 'Health Teas, Kahwas & Herbal Milks'}
            </h1>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl leading-relaxed">
              {isUr
                ? 'پشاوری، کشمیری، سلیمانی اور عربی قہوہ جات، ہلدی دودھ (گولڈن ملک)، اسگندھ مون ملک، زعفرانی بادام دودھ، انجیر و کھجور دودھ اور عالمی بے کیفین چائے — درست دم کرنے کے طریقے اور مربوط اجزاء کے ساتھ۔'
                : 'Authentic kahwas, Golden Milk (Haldi Doodh), Ashwagandha Moon Milk, saffron-almond, fig, date & spice milks, digestive kadhas, and global herbal teas — with brewing guides, caffeine badges, safety warnings, and clickable Mufradat links.'}
            </p>
          </div>
          <span className="font-mono-data text-xs px-3 py-1.5 rounded-lg bg-[#F2EFE8] border border-[#D8D1C2] text-[#1C1917]">
            {filtered.length} / {TEAS_CATALOG.length}
          </span>
        </div>
      </header>

      {/* Search + Caffeine Filters */}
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
                ? 'تلاش کریں: ہلدی دودھ، گولڈن ملک، اسگندھ، بادام، زعفران، انجیر، قہوہ، اجوائن، تلسی…'
                : 'Search golden milk, haldi doodh, ashwagandha, saffron, kahwa, ajwain, tulsi, hibiscus…'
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
              ['none', isUr ? 'بے کیفین' : 'Caffeine-Free'],
              ['low', isUr ? 'کم کیفین' : 'Low'],
              ['moderate', isUr ? 'درمیانی' : 'Moderate'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCaffeine(key)}
              className={`min-h-[44px] px-3.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCaffeine === key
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
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[38px] px-3.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#1C1917] border-[#1C1917] text-[#FAF8F4]'
              : 'bg-[#FAF8F4] border-[#D8D1C2] text-[#57534E] hover:border-[#1B4332]'
          }`}
        >
          {isUr ? `تمام اقسام (${categoryCounts.all})` : `All Teas (${categoryCounts.all})`}
        </button>
        {TEA_CATEGORY_ORDER.map((cat) => {
          const meta = TEA_CATEGORY_META[cat];
          const count = categoryCounts[cat] || 0;
          if (count === 0) return null;
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] px-3.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-white border-[#D8D1C2] text-[#57534E] hover:border-[#1B4332] hover:text-[#1C1917]'
              }`}
            >
              {isUr ? `${meta.urdu} (${count})` : `${meta.label} (${count})`}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8D1C2] rounded-2xl p-10 text-center space-y-2">
          <p className={isUr ? 'font-urdu text-xl text-[#1C1917]' : 'font-display text-xl text-[#1C1917]'}>
            {isUr ? 'کوئی مطابق قہوہ یا چائے نہیں ملی' : 'No matching teas or kahwas found'}
          </p>
          <p className="text-sm text-[#78716C]">
            {isUr ? 'فلٹرز صاف کریں یا کوئی اور لفظ تلاش کریں۔' : 'Try clearing filters or searching another herb.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const cat = TEA_CATEGORY_META[item.category];
            const caf = CAFFEINE_META[item.caffeine];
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
                        {isUr ? cat.urdu : cat.label}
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
                      aria-label={isSaved ? 'Remove bookmark' : 'Save tea'}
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
                </div>

                <div className="pt-4 mt-4 border-t border-[#E5E0D5] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-medium shrink-0 ${caf.className}`}>
                      <Coffee className="w-3 h-3 shrink-0" />
                      {isUr ? caf.labelUr : caf.labelEn.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-[#78716C] truncate">
                      · {isUr ? `${item.ingredients.length} اجزاء` : `${item.ingredients.length} herbs`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium hover:bg-[#143326] transition-colors cursor-pointer shrink-0"
                  >
                    <span>{isUr ? 'ترکیب پڑھیں' : 'Open Recipe'}</span>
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
