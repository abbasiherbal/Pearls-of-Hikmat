import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Coffee,
  FlaskConical,
  Pill,
  X,
} from 'lucide-react';
import { MURAKKABAT_CATALOG } from '../data/murakkabatCatalog';
import { SUPPLEMENTS_CATALOG } from '../data/supplementsCatalog';
import { TEAS_CATALOG } from '../data/teasCatalog';
import { type Monograph } from '../types/monograph';
import { type AppLang } from '../i18n/uiText';
import { normalizeSearchText, scoreSearchMatch } from '../utils/smartSearch';
import { toUrduDigits } from '../utils/urduFormat';

export type SearchVolume = 'mufradat' | 'murakkabat' | 'supplements' | 'teas';

export interface UnifiedSearchHit {
  volume: SearchVolume;
  id: string;
  code: string;
  urduName: string;
  englishName: string;
  summary: string;
  summaryUr?: string;
  safetyAlert?: boolean;
  score: number;
}

interface UnifiedSearchResultsProps {
  query: string;
  lang: AppLang;
  mufradatCatalog: Monograph[];
  onClear: () => void;
  onOpenMonograph: (id: string) => void;
  onOpenMurakkab: (id: string) => void;
  onOpenSupplement: (id: string) => void;
  onOpenTea: (id: string) => void;
  onOpenFullMufradatSearch: (query: string) => void;
}

const VOLUME_META: Record<
  SearchVolume,
  {
    labelEn: string;
    labelUr: string;
    badgeClass: string;
    icon: typeof BookOpen;
  }
> = {
  mufradat: {
    labelEn: 'Mufradat',
    labelUr: 'مفردات',
    badgeClass: 'bg-[#1B4332]/10 text-[#1B4332] border-[#1B4332]/20',
    icon: BookOpen,
  },
  murakkabat: {
    labelEn: 'Murakkabat',
    labelUr: 'مرکبات',
    badgeClass: 'bg-[#334155]/10 text-[#334155] border-[#334155]/20',
    icon: FlaskConical,
  },
  supplements: {
    labelEn: 'Supplements',
    labelUr: 'سپلیمنٹس',
    badgeClass: 'bg-[#8A5A2B]/12 text-[#784A1E] border-[#8A5A2B]/25',
    icon: Pill,
  },
  teas: {
    labelEn: 'Teas & Kahwas',
    labelUr: 'قہوہ و چائے',
    badgeClass: 'bg-[#0F766E]/10 text-[#0F766E] border-[#0F766E]/25',
    icon: Coffee,
  },
};

export function UnifiedSearchResults({
  query,
  lang,
  mufradatCatalog,
  onClear,
  onOpenMonograph,
  onOpenMurakkab,
  onOpenSupplement,
  onOpenTea,
  onOpenFullMufradatSearch,
}: UnifiedSearchResultsProps) {
  const isUr = lang === 'ur';
  const OpenArrow = isUr ? ArrowUpLeft : ArrowUpRight;
  const [volumeFilter, setVolumeFilter] = useState<SearchVolume | 'all'>('all');

  // Build normalized search index once per catalog memo
  const indexedMufradat = useMemo(
    () =>
      mufradatCatalog.map((m) => ({
        item: m,
        primary: normalizeSearchText(`${m.urduName} ${m.englishName} ${m.urduTransliteration} ${m.accessionCode}`),
        secondary: normalizeSearchText(
          [m.arabicName, m.persianName, m.scientificName, ...(m.pansarNames ?? []), ...(m.synonyms ?? [])]
            .filter(Boolean)
            .join(' ')
        ),
        hay: normalizeSearchText(
          [
            m.accessionCode,
            m.urduName,
            m.englishName,
            m.urduTransliteration,
            m.arabicName,
            m.persianName,
            m.scientificName,
            m.summary,
            ...(m.pansarNames ?? []),
            ...(m.synonyms ?? []),
            ...(m.afal ?? []),
          ]
            .filter(Boolean)
            .join(' ')
        ),
      })),
    [mufradatCatalog]
  );

  const indexedMurakkabat = useMemo(
    () =>
      MURAKKABAT_CATALOG.map((c) => ({
        item: c,
        primary: normalizeSearchText(`${c.urduName} ${c.englishName} ${c.transliteration} ${c.code}`),
        secondary: normalizeSearchText(
          [c.arabicName, c.persianName, ...c.ingredients.flatMap((i) => [i.nameUr, i.nameEn])]
            .filter(Boolean)
            .join(' ')
        ),
        hay: normalizeSearchText(
          [
            c.code,
            c.urduName,
            c.englishName,
            c.transliteration,
            c.arabicName,
            c.persianName,
            c.summary,
            ...c.afal,
            ...c.istemalat,
            ...c.ingredients.flatMap((i) => [i.nameUr, i.nameEn]),
          ]
            .filter(Boolean)
            .join(' ')
        ),
      })),
    []
  );

  const indexedSupplements = useMemo(
    () =>
      SUPPLEMENTS_CATALOG.map((s) => ({
        item: s,
        primary: normalizeSearchText(`${s.urduName} ${s.englishName} ${s.code}`),
        secondary: normalizeSearchText(
          [
            ...(s.foodSources ?? []),
            ...(s.foodSourcesUr ?? []),
            ...(s.ingredients ?? []).flatMap((i) => [i.nameUr, i.nameEn]),
          ].join(' ')
        ),
        hay: normalizeSearchText(
          [
            s.code,
            s.urduName,
            s.englishName,
            s.summary,
            s.summaryUr ?? '',
            s.bestForms,
            s.bestFormsUr ?? '',
            ...s.primaryUses,
            ...(s.primaryUsesUr ?? []),
            ...s.whoBenefits,
            ...(s.whoBenefitsUr ?? []),
            ...s.foodSources,
            ...(s.foodSourcesUr ?? []),
            ...(s.ingredients ?? []).flatMap((i) => [i.nameUr, i.nameEn, i.role ?? '', i.roleUr ?? '']),
          ]
            .filter(Boolean)
            .join(' ')
        ),
      })),
    []
  );

  const indexedTeas = useMemo(
    () =>
      TEAS_CATALOG.map((t) => ({
        item: t,
        primary: normalizeSearchText(`${t.urduName} ${t.englishName} ${t.code}`),
        secondary: normalizeSearchText(
          [t.origin, ...t.ingredients.flatMap((i) => [i.nameUr, i.nameEn])].join(' ')
        ),
        hay: normalizeSearchText(
          [
            t.code,
            t.urduName,
            t.englishName,
            t.origin,
            t.summary,
            ...t.benefits,
            ...t.ingredients.flatMap((i) => [i.nameUr, i.nameEn]),
          ]
            .filter(Boolean)
            .join(' ')
        ),
      })),
    []
  );

  const { allHits, counts } = useMemo(() => {
    const qn = normalizeSearchText(query);
    if (qn.length < 2) {
      return {
        allHits: [] as UnifiedSearchHit[],
        counts: { all: 0, mufradat: 0, murakkabat: 0, supplements: 0, teas: 0 },
      };
    }
    const tokens = qn.split(/\s+/).filter(Boolean);
    const hits: UnifiedSearchHit[] = [];
    const c = { all: 0, mufradat: 0, murakkabat: 0, supplements: 0, teas: 0 };

    for (const row of indexedMufradat) {
      const score = scoreSearchMatch(qn, tokens, row.primary, row.secondary, row.hay);
      if (score > 0) {
        c.mufradat++;
        hits.push({
          volume: 'mufradat',
          id: row.item.id,
          code: row.item.accessionCode,
          urduName: row.item.urduName,
          englishName: row.item.englishName,
          summary: row.item.summary ?? '',
          score,
        });
      }
    }
    for (const row of indexedMurakkabat) {
      const score = scoreSearchMatch(qn, tokens, row.primary, row.secondary, row.hay);
      if (score > 0) {
        c.murakkabat++;
        hits.push({
          volume: 'murakkabat',
          id: row.item.id,
          code: row.item.code,
          urduName: row.item.urduName,
          englishName: row.item.englishName,
          summary: row.item.summary,
          safetyAlert: row.item.safetyAlert,
          score,
        });
      }
    }
    for (const row of indexedSupplements) {
      const score = scoreSearchMatch(qn, tokens, row.primary, row.secondary, row.hay);
      if (score > 0) {
        c.supplements++;
        hits.push({
          volume: 'supplements',
          id: row.item.id,
          code: row.item.code,
          urduName: row.item.urduName,
          englishName: row.item.englishName,
          summary: row.item.summary,
          summaryUr: row.item.summaryUr,
          safetyAlert: row.item.safetyAlert,
          score,
        });
      }
    }
    for (const row of indexedTeas) {
      const score = scoreSearchMatch(qn, tokens, row.primary, row.secondary, row.hay);
      if (score > 0) {
        c.teas++;
        hits.push({
          volume: 'teas',
          id: row.item.id,
          code: row.item.code,
          urduName: row.item.urduName,
          englishName: row.item.englishName,
          summary: row.item.summary,
          safetyAlert: row.item.safetyAlert,
          score,
        });
      }
    }

    hits.sort((a, b) => b.score - a.score || a.code.localeCompare(b.code));
    c.all = hits.length;
    return { allHits: hits, counts: c };
  }, [query, indexedMufradat, indexedMurakkabat, indexedSupplements, indexedTeas]);

  const visibleHits = useMemo(() => {
    const filtered = volumeFilter === 'all' ? allHits : allHits.filter((h) => h.volume === volumeFilter);
    return filtered.slice(0, 24);
  }, [allHits, volumeFilter]);

  const totalMatching = volumeFilter === 'all' ? counts.all : counts[volumeFilter];

  const handleOpen = (hit: UnifiedSearchHit) => {
    if (hit.volume === 'mufradat') onOpenMonograph(hit.id);
    else if (hit.volume === 'murakkabat') onOpenMurakkab(hit.id);
    else if (hit.volume === 'supplements') onOpenSupplement(hit.id);
    else onOpenTea(hit.id);
  };

  if (normalizeSearchText(query).length < 2) return null;

  return (
    <section
      aria-live="polite"
      className="bg-white border border-[#1B4332]/30 rounded-2xl p-5 sm:p-6 shadow-md space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D5] pb-3.5">
        <div>
          <h2
            className={
              isUr
                ? 'font-urdu text-xl sm:text-2xl font-semibold text-[#1B4332] leading-[1.4]'
                : 'font-display text-xl sm:text-2xl font-semibold text-[#1C1917]'
            }
          >
            {isUr ? 'متحدہ تلاش کے نتائج (تمام ۴ ابواب)' : 'Unified Search Results (All 4 Volumes)'}
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            {isUr
              ? `«${query.trim()}» کے لیے کل ${toUrduDigits(counts.all)} مطابق اندراجات ملے`
              : `Found ${counts.all} matching ${counts.all === 1 ? 'entry' : 'entries'} across Mufradat, Murakkabat, Supplements & Teas for “${query.trim()}”`}
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg border border-[#D8D1C2] bg-[#FAF8F4] text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>{isUr ? 'تلاش بند کریں' : 'Clear'}</span>
        </button>
      </div>

      {/* Volume Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', isUr ? `سب (${toUrduDigits(counts.all)})` : `All (${counts.all})`],
            ['mufradat', isUr ? `مفردات (${toUrduDigits(counts.mufradat)})` : `Mufradat (${counts.mufradat})`],
            ['murakkabat', isUr ? `مرکبات (${toUrduDigits(counts.murakkabat)})` : `Murakkabat (${counts.murakkabat})`],
            ['supplements', isUr ? `سپلیمنٹس (${toUrduDigits(counts.supplements)})` : `Supplements (${counts.supplements})`],
            ['teas', isUr ? `قہوہ و چائے (${toUrduDigits(counts.teas)})` : `Teas & Kahwas (${counts.teas})`],
          ] as const
        ).map(([key, label]) => {
          const active = volumeFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setVolumeFilter(key)}
              className={`min-h-[36px] px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-[#FAF8F4] border-[#D8D1C2] text-[#57534E] hover:border-[#1B4332]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {visibleHits.length === 0 ? (
        <div className="py-8 text-center text-sm text-[#78716C]">
          {isUr
            ? 'کوئی مطابق نتیجہ نہیں ملا۔ اردو، انگریزی، یا متبادل ہجے (مثلاً ginsing، kahwa، vitamin d) آزمائیں۔'
            : 'No matching entries found. Try Urdu script, English name, or alternate spelling (e.g., ginsing, kahwa, vitamin d).'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {visibleHits.map((hit) => {
            const meta = VOLUME_META[hit.volume];
            const Icon = meta.icon;
            return (
              <button
                key={`${hit.volume}-${hit.id}`}
                type="button"
                onClick={() => handleOpen(hit)}
                className="group text-start flex flex-col justify-between gap-2.5 p-4 rounded-xl border border-[#D8D1C2] bg-[#FAF8F4]/70 hover:bg-white hover:border-[#1B4332] transition-all cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-medium ${meta.badgeClass}`}>
                      <Icon className="w-3 h-3 shrink-0" />
                      {isUr ? meta.labelUr : meta.labelEn}
                    </span>
                    <span className="font-mono-data px-1.5 py-0.5 rounded bg-white border border-[#E5E0D5] text-[#57534E]">
                      {hit.code}
                    </span>
                    {hit.safetyAlert && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#991B1B] font-medium">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        {isUr ? 'احتیاط' : 'Alert'}
                      </span>
                    )}
                  </div>

                  <div
                    className={
                      isUr
                        ? 'font-urdu text-lg font-semibold text-[#1B4332] leading-[1.6] group-hover:underline'
                        : 'font-display text-lg font-semibold text-[#1C1917] leading-snug group-hover:text-[#1B4332]'
                    }
                  >
                    {isUr ? hit.urduName : hit.englishName}
                  </div>
                  {!isUr && (
                    <div className="font-urdu text-sm text-[#1B4332]">
                      {hit.urduName}
                    </div>
                  )}
                  <p
                    className={
                      isUr
                        ? 'font-urdu text-xs text-[#57534E] line-clamp-2 leading-[1.9]'
                        : 'text-[11.5px] text-[#57534E] line-clamp-2 leading-relaxed'
                    }
                  >
                    {isUr ? hit.summaryUr || hit.summary : hit.summary}
                  </p>
                </div>

                <div className="flex items-center justify-end text-[11px] font-medium text-[#1B4332]">
                  <span className="inline-flex items-center gap-1">
                    {isUr ? 'کھولیں' : 'Open'}
                    <OpenArrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {(totalMatching > 24 || counts.mufradat > 0) && (
        <div className="pt-2 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
          <span>
            {totalMatching > 24
              ? isUr
                ? `اوپر بہترین ${toUrduDigits(24)} نتائج دکھائے گئے ہیں (کل ${toUrduDigits(totalMatching)})`
                : `Showing top 24 of ${totalMatching} matching results`
              : ''}
          </span>
          {counts.mufradat > 0 && (
            <button
              type="button"
              onClick={() => onOpenFullMufradatSearch(query.trim())}
              className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline cursor-pointer"
            >
              <span>
                {isUr
                  ? `فہرستِ مفردات میں تمام ${toUrduDigits(counts.mufradat)} نتائج دیکھیں`
                  : `View all ${counts.mufradat} in Mufradat Index`}
              </span>
              <OpenArrow className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
