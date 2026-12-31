import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Columns2,
  Download,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CATEGORY_META,
  MIZAJ_META,
  type EvidenceLevel,
  type MateriaCategory,
  type MizajKey,
  type Monograph,
} from '../types/monograph';
import {
  CLASSICAL_ACTIONS,
  getFirstUrduLetter,
  URDU_ALPHABET_INDEX,
} from '../data/encyclopediaCatalog';
import { type AppLang, EVIDENCE_UR, UI_COPY } from '../i18n/uiText';
import { EVIDENCE_META } from '../types/monograph';
import { SpecimenImage } from './SpecimenImage';

interface DatabaseViewProps {
  monographs: Monograph[];
  offlineIds: Set<string>;
  compareIds: string[];
  lang: AppLang;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: MateriaCategory | 'all';
  onCategoryChange: (c: MateriaCategory | 'all') => void;
  selectedMizaj: MizajKey | 'all';
  onMizajChange: (m: MizajKey | 'all') => void;
  selectedLetter: string;
  onLetterChange: (letter: string) => void;
  onOpenMonograph: (id: string) => void;
  onToggleOffline: (monograph: Monograph) => void;
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
  onOpenAdd: () => void;
}

type SortOption = 'urdu-alpha' | 'alpha' | 'category' | 'accession' | 'newest';
type ViewMode = 'grid' | 'list';

const PAGE_STEP = 24;

const CATEGORY_KEYS: Array<MateriaCategory | 'all'> = [
  'all',
  'herbs',
  'roots',
  'seeds-fruits',
  'leaves-flowers',
  'gums-resins',
  'minerals-metals',
];

function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    // Strip Arabic/Urdu harakaat, combining marks, tatweel, and zero-width joiners
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0300-\u036F\u200C-\u200F]/g, '')
    // Harmonize common Arabic/Urdu letter variants
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةه]/g, 'ہ')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ی')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePhonetic(word: string): string {
  return word
    .replace(/ph/g, 'f')
    .replace(/ck|kh|qu/g, 'k')
    .replace(/c([eiy])/g, 's$1')
    .replace(/c/g, 'k')
    .replace(/ee|ea|ie/g, 'i')
    .replace(/oo|ou/g, 'u')
    .replace(/aa/g, 'a')
    // Collapse repeated characters (e.g., mecca -> meka)
    .replace(/(.)\1+/g, '$1')
    // Strip internal vowels after first char for fuzzy Latin phonetic recall (e.g., ginsing/ginseng -> gnsng, mecca/maca -> mk)
    .replace(/(?!^)[aeiouy]/g, '');
}

function withinEditDistance(a: string, b: string, maxDist: number): boolean {
  if (Math.abs(a.length - b.length) > maxDist) return false;
  if (a === b) return true;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return false;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length] <= maxDist;
}

function tokenMatchesList(token: string, words: string[], phonWords: string[]): boolean {
  const isLatin = /[a-z]/.test(token);
  const tokPhon = isLatin ? normalizePhonetic(token) : token;
  const maxDist = token.length >= 6 ? 2 : token.length >= 4 ? 1 : 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.includes(token)) return true;
    if (isLatin && tokPhon.length >= 2 && phonWords[i] === tokPhon) return true;
    if (isLatin && tokPhon.length >= 4 && phonWords[i].startsWith(tokPhon)) return true;
    if (maxDist > 0 && w.length >= 3 && withinEditDistance(token, w, maxDist)) return true;
  }
  return false;
}

export function DatabaseView({
  monographs,
  offlineIds,
  compareIds,
  lang,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedMizaj,
  onMizajChange,
  selectedLetter,
  onLetterChange,
  onOpenMonograph,
  onToggleOffline,
  onToggleCompare,
  onOpenCompare,
  onOpenAdd,
}: DatabaseViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const OpenArrow = isUr ? ArrowUpLeft : ArrowUpRight;

  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceLevel | 'all'>('all');
  const [offlineOnly, setOfflineOnly] = useState(false);
  const [actionFilter, setActionFilter] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>(isUr ? 'urdu-alpha' : 'alpha');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  // Reset pagination whenever filters/search/sort change so scrolling stays fast
  useEffect(() => {
    setVisibleCount(PAGE_STEP);
  }, [searchQuery, selectedCategory, selectedMizaj, selectedLetter, evidenceFilter, offlineOnly, actionFilter, sortBy]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: monographs.length };
    for (const m of monographs) {
      counts[m.category] = (counts[m.category] || 0) + 1;
    }
    return counts;
  }, [monographs]);

  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of monographs) {
      const ch = getFirstUrduLetter(m.urduName);
      counts.set(ch, (counts.get(ch) || 0) + 1);
    }
    return counts;
  }, [monographs]);

  const normalizedQuery = useMemo(() => {
    const raw = searchQuery.trim().toLowerCase();
    return { raw, norm: normalizeSearchText(raw) };
  }, [searchQuery]);

  const filtered = useMemo(() => {
    const { raw: q, norm: qNorm } = normalizedQuery;
    const qTokens = qNorm.split(/\s+/).filter(Boolean);
    const qCompact = qNorm.replace(/\s+/g, '');
    const act = actionFilter.trim().toLowerCase();

    const scored: Array<{ m: Monograph; score: number }> = [];

    for (const m of monographs) {
      if (selectedCategory !== 'all' && m.category !== selectedCategory) continue;
      if (selectedMizaj !== 'all' && m.mizajKey !== selectedMizaj) continue;
      if (selectedLetter && getFirstUrduLetter(m.urduName) !== selectedLetter) continue;
      if (evidenceFilter !== 'all' && m.evidenceLevel !== evidenceFilter) continue;
      if (offlineOnly && !offlineIds.has(m.id)) continue;

      if (act) {
        const actionText = [...(m.afal || []), ...(m.istemalat || [])].join(' ').toLowerCase();
        if (!actionText.includes(act)) continue;
      }

      if (!q) {
        scored.push({ m, score: 0 });
        continue;
      }

      const rawHay = [
        m.englishName,
        m.urduName,
        m.urduTransliteration,
        m.arabicName,
        m.arabicTransliteration,
        m.persianName,
        m.scientificName,
        m.family,
        m.partUsed,
        m.accessionCode,
        m.mizajLabel,
        m.mizajDegree,
        m.summary,
        m.islah,
        m.musleh,
        m.badal,
        ...(m.pansarNames || []),
        ...(m.synonyms || []),
        ...(m.afal || []),
        ...(m.istemalat || []),
        ...(m.constituents || []),
      ]
        .filter(Boolean)
        .join(' ');

      const hayTitleNorm = normalizeSearchText(
        [m.englishName, m.urduName, m.urduTransliteration, m.scientificName, ...(m.pansarNames || []), ...(m.synonyms || [])]
          .filter(Boolean)
          .join(' '),
      );
      const hayNorm = normalizeSearchText(rawHay);

      // 1. Exact substring match (title boosted)
      if (hayTitleNorm.includes(qNorm) || hayTitleNorm.replace(/\s+/g, '').includes(qCompact)) {
        scored.push({ m, score: 100 });
        continue;
      }
      if (hayNorm.includes(qNorm) || (qCompact.length >= 3 && hayNorm.replace(/\s+/g, '').includes(qCompact))) {
        scored.push({ m, score: 70 });
        continue;
      }

      // 2. Phonetic & typo-tolerant multi-word match on Latin/Urdu names
      const hayWords = hayNorm.split(/[\s/()·,;:—-]+/).filter(Boolean);
      const hayPhonWords = hayWords.map(normalizePhonetic);
      const titleWords = hayTitleNorm.split(/[\s/()·,;:—-]+/).filter(Boolean);
      const titlePhonWords = titleWords.map(normalizePhonetic);

      const allMatchTitle = qTokens.every((tok) => tokenMatchesList(tok, titleWords, titlePhonWords));
      if (allMatchTitle) {
        scored.push({ m, score: 50 });
        continue;
      }
      const allMatchAny = qTokens.every((tok) => tokenMatchesList(tok, hayWords, hayPhonWords));
      if (allMatchAny) {
        scored.push({ m, score: 30 });
      }
    }

    return scored
      .sort((a, b) => {
        if (q && b.score !== a.score) return b.score - a.score;
        if (sortBy === 'urdu-alpha') {
          return a.m.urduName.localeCompare(b.m.urduName, 'ur');
        }
        if (sortBy === 'category') {
          return a.m.category.localeCompare(b.m.category) || a.m.urduTransliteration.localeCompare(b.m.urduTransliteration);
        }
        if (sortBy === 'accession') return a.m.accessionCode.localeCompare(b.m.accessionCode);
        if (sortBy === 'newest') {
          return (b.m.updatedAt || b.m.createdAt || '').localeCompare(a.m.updatedAt || a.m.createdAt || '');
        }
        return a.m.urduTransliteration.localeCompare(b.m.urduTransliteration);
      })
      .map((item) => item.m);
  }, [
    monographs,
    offlineIds,
    normalizedQuery,
    selectedCategory,
    selectedMizaj,
    selectedLetter,
    evidenceFilter,
    offlineOnly,
    actionFilter,
    sortBy,
  ]);

  const paginated = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const remaining = Math.max(0, filtered.length - paginated.length);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedMizaj !== 'all' ||
    selectedLetter.length > 0 ||
    evidenceFilter !== 'all' ||
    offlineOnly ||
    actionFilter.length > 0 ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    onMizajChange('all');
    onLetterChange('');
    setEvidenceFilter('all');
    setActionFilter('');
    setOfflineOnly(false);
  };

  return (
    <div className="space-y-5 pb-16">
      {/* Book Chapter Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 book-rule-b pb-5">
        <div>
          <h1
            className={
              isUr
                ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332]'
                : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]'
            }
          >
            {t.database.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">{t.database.subtitle}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <p className="text-xs text-[#78716C] tabular-nums whitespace-nowrap">
            {t.database.showing(filtered.length, monographs.length)}
          </p>
          <button
            type="button"
            onClick={onOpenAdd}
            className="min-h-[42px] px-3.5 rounded-lg border border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F4] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.database.addBtn}</span>
          </button>
        </div>
      </div>

      {/* Search & Controls */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className={`w-4 h-4 text-[#78716C] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isUr ? 'right-3.5' : 'left-3.5'
              }`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.database.searchPlaceholder}
              className="w-full min-h-[46px] px-10 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 focus:border-[#1B4332]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t.database.clearSearch}
                onClick={() => onSearchChange('')}
                className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#78716C] hover:text-[#1C1917] cursor-pointer ${
                  isUr ? 'left-2' : 'right-2'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMoreFilters((v) => !v)}
            className={`min-h-[46px] px-4 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              showMoreFilters || selectedMizaj !== 'all' || evidenceFilter !== 'all' || offlineOnly || actionFilter
                ? 'bg-[#1B4332] text-[#FAF8F4] border-[#1B4332]'
                : 'bg-white text-[#1C1917] border-[#C8BFA9] hover:bg-[#F2EFE8]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t.database.filtersBtn}</span>
          </button>

          <select
            aria-label="Sort monographs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[46px] px-3.5 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/25 cursor-pointer"
          >
            <option value="urdu-alpha">{t.database.sortAlphaUrdu}</option>
            <option value="alpha">{t.database.sortAlphaEng}</option>
            <option value="category">{t.database.sortCategory}</option>
            <option value="accession">{t.database.sortCode}</option>
            <option value="newest">{t.database.sortNewest}</option>
          </select>

          <div className="hidden sm:flex items-center bg-[#F2EFE8] p-1 rounded-lg border border-[#D8D1C2] shrink-0">
            <button
              type="button"
              aria-label={t.database.gridView}
              onClick={() => setViewMode('grid')}
              className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-white text-[#1B4332] shadow-sm' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label={t.database.listView}
              onClick={() => setViewMode('list')}
              className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-white text-[#1B4332] shadow-sm' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Strip with Live Counts */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter by category"
        >
          {CATEGORY_KEYS.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            const label =
              cat === 'all'
                ? t.database.all
                : isUr
                  ? CATEGORY_META[cat].urdu
                  : CATEGORY_META[cat].shortLabel;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#1B4332] text-[#FAF8F4]'
                    : 'bg-[#F2EFE8] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E8E3D8]'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-mono-data text-[11px] tabular-nums ${
                    active ? 'text-[#E8E3D8]' : 'text-[#78716C]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Urdu Alphabetical Strip (Khazain-ul-Advia chapter letters) */}
        <div
          dir="rtl"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1 border-y border-[#E5E0D5]"
          aria-label="Urdu Alphabetical Index"
        >
          <button
            type="button"
            onClick={() => onLetterChange('')}
            className={`min-h-[36px] px-2.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              !selectedLetter
                ? 'bg-[#1B4332] text-[#FAF8F4]'
                : 'text-[#57534E] hover:bg-[#F2EFE8]'
            }`}
          >
            {t.database.allLetters}
          </button>
          {URDU_ALPHABET_INDEX.map((letter) => {
            const count = letterCounts.get(letter) || 0;
            if (count === 0) return null;
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => onLetterChange(active ? '' : letter)}
                className={`min-w-[36px] min-h-[36px] px-2 rounded-md font-urdu text-sm leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#1B4332] text-[#FAF8F4]'
                    : 'text-[#1C1917] hover:bg-[#F2EFE8]'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Secondary Filters Drawer */}
        {showMoreFilters && (
          <div className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="filter-mizaj" className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.database.mizajLabel}
              </label>
              <select
                id="filter-mizaj"
                value={selectedMizaj}
                onChange={(e) => onMizajChange(e.target.value as MizajKey | 'all')}
                className="w-full min-h-[44px] px-3 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917]"
              >
                <option value="all">{t.database.allMizaj}</option>
                {(Object.keys(MIZAJ_META) as MizajKey[]).map((key) => (
                  <option key={key} value={key}>
                    {isUr ? `${MIZAJ_META[key].urdu} (${MIZAJ_META[key].short})` : MIZAJ_META[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-action" className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.database.actionLabel}
              </label>
              <select
                id="filter-action"
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917]"
              >
                <option value="">{t.database.allActions}</option>
                {CLASSICAL_ACTIONS.map((a) => (
                  <option key={a.key} value={a.key}>
                    {isUr ? `${a.urdu} — ${a.label}` : `${a.label} (${a.key})`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-evidence" className="block text-xs font-medium text-[#57534E] mb-1.5">
                {t.database.evidenceLabel}
              </label>
              <select
                id="filter-evidence"
                value={evidenceFilter}
                onChange={(e) => setEvidenceFilter(e.target.value as EvidenceLevel | 'all')}
                className="w-full min-h-[44px] px-3 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917]"
              >
                <option value="all">{t.database.allEvidence}</option>
                {(Object.keys(EVIDENCE_META) as EvidenceLevel[]).map((key) => (
                  <option key={key} value={key}>
                    {isUr ? EVIDENCE_UR[key].label : EVIDENCE_META[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={() => setOfflineOnly((v) => !v)}
                className={`min-h-[44px] px-4 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  offlineOnly
                    ? 'bg-[#1B4332] text-[#FAF8F4] border-[#1B4332]'
                    : 'bg-white text-[#1C1917] border-[#C8BFA9] hover:bg-[#FAF8F4]'
                }`}
              >
                {offlineOnly ? t.database.offlineOnlyOn : t.database.offlineOnlyOff}
              </button>
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <div className="flex items-center justify-between gap-4 text-xs text-[#57534E]">
            <span>{t.database.activeFilters(filtered.length)}</span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#1B4332] font-medium hover:underline cursor-pointer"
            >
              {t.database.resetFilters}
            </button>
          </div>
        )}
      </div>

      {/* Results Area */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D8D1C2] rounded-2xl p-10 text-center">
          <p
            className={
              isUr
                ? 'font-urdu text-2xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl font-semibold text-[#1C1917]'
            }
          >
            {t.database.emptyTitle}
          </p>
          <p className="text-sm text-[#57534E] mt-2 max-w-md mx-auto">
            {t.database.emptyDesc(monographs.length)}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 min-h-[44px] px-5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] transition-colors cursor-pointer"
          >
            {t.database.resetFilters}
          </button>
        </div>
      ) : viewMode === 'list' ? (
        /* Scholarly Index Table */
        <div className="bg-white border border-[#D8D1C2] rounded-2xl overflow-x-auto">
          <table className={`w-full border-collapse min-w-[720px] ${isUr ? 'text-right' : 'text-left'}`}>
            <thead>
              <tr className="border-b border-[#D8D1C2] bg-[#F7F3EA] text-xs font-semibold text-[#57534E]">
                <th className="py-3 px-4">{t.database.table.code}</th>
                <th className="py-3 px-4">{t.database.table.urduName}</th>
                <th className="py-3 px-4">{t.database.table.engSci}</th>
                <th className="py-3 px-4">{t.database.table.category}</th>
                <th className="py-3 px-4">{t.database.table.mizaj}</th>
                <th className="py-3 px-4">{t.database.table.evidence}</th>
                <th className={`py-3 px-4 ${isUr ? 'text-left' : 'text-right'}`}>
                  {t.database.table.actions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2] text-sm">
              {paginated.map((m) => {
                const isSavedOffline = offlineIds.has(m.id);
                const isCompared = compareIds.includes(m.id);
                return (
                  <tr key={m.id} className="hover:bg-[#FAF8F4]/70 transition-colors">
                    <td className="py-3 px-4 font-mono-data text-xs text-[#78716C] whitespace-nowrap">
                      {m.accessionCode}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(m.id)}
                        className="font-urdu text-lg text-[#1B4332] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {m.urduName}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onOpenMonograph(m.id)}
                        className={`group cursor-pointer ${isUr ? 'text-right' : 'text-left'}`}
                      >
                        <p className="font-latin text-xs font-semibold text-[#1C1917] group-hover:text-[#1B4332] text-left">
                          {m.urduTransliteration} · <span className="font-normal text-[#57534E]">{m.englishName}</span>
                        </p>
                        <p className="font-latin text-[11px] italic text-[#78716C] text-left">
                          {m.scientificName}
                        </p>
                      </button>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#57534E] whitespace-nowrap">
                      {isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].shortLabel}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#57534E] whitespace-nowrap">
                      {isUr ? MIZAJ_META[m.mizajKey].urdu : MIZAJ_META[m.mizajKey].short}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#57534E] whitespace-nowrap">
                      {isUr
                        ? EVIDENCE_UR[m.evidenceLevel].short
                        : m.evidenceLevel === 'established'
                          ? 'Established'
                          : m.evidenceLevel === 'limited'
                            ? 'Limited'
                            : 'Traditional'}
                    </td>
                    <td className={`py-3 px-4 whitespace-nowrap ${isUr ? 'text-left' : 'text-right'}`}>
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onToggleCompare(m.id)}
                          aria-label={`Compare ${m.urduTransliteration}`}
                          className={`min-h-[34px] px-2.5 rounded-md text-xs font-medium cursor-pointer ${
                            isCompared
                              ? 'bg-[#1B4332] text-[#FAF8F4]'
                              : 'text-[#57534E] hover:bg-[#F2EFE8]'
                          }`}
                        >
                          {isCompared ? t.database.compared : t.database.compare}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleOffline(m)}
                          aria-label={`Save ${m.urduTransliteration} offline`}
                          className={`min-w-[34px] min-h-[34px] flex items-center justify-center rounded-md cursor-pointer ${
                            isSavedOffline
                              ? 'text-[#1B4332] bg-[#1B4332]/10'
                              : 'text-[#78716C] hover:bg-[#F2EFE8]'
                          }`}
                        >
                          {isSavedOffline ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* Book-Plate Card Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginated.map((m) => {
            const isSavedOffline = offlineIds.has(m.id);
            const isCompared = compareIds.includes(m.id);
            return (
              <article
                key={m.id}
                className="group bg-white border border-[#D8D1C2] hover:border-[#1B4332]/60 rounded-xl overflow-hidden flex flex-col transition-colors"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenMonograph(m.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenMonograph(m.id);
                    }
                  }}
                  className="cursor-pointer flex-1 flex flex-col"
                >
                  <SpecimenImage
                    src={m.imageUrl}
                    alt={m.englishName}
                    urduName={m.urduName}
                    scientificName={m.scientificName}
                    accessionCode={m.accessionCode}
                    category={m.category}
                    lang={lang}
                    aspectClassName="aspect-[16/10]"
                  />

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#78716C] truncate flex items-center gap-1.5">
                      <span className="font-mono-data">{m.accessionCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].shortLabel}
                      </span>
                      {m._syncState === 'pending-upload' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1B4332]">{t.database.pendingSync}</span>
                        </>
                      )}
                    </p>

                    <div className="flex items-baseline justify-between gap-3 mt-1.5">
                      <h2
                        className={
                          isUr
                            ? 'font-urdu text-2xl font-semibold text-[#1B4332] group-hover:opacity-85 transition-opacity truncate'
                            : 'font-display text-2xl font-semibold text-[#1C1917] group-hover:text-[#1B4332] transition-colors truncate'
                        }
                      >
                        {isUr ? m.urduName : m.urduTransliteration}
                      </h2>
                      <span
                        className={
                          isUr
                            ? 'font-latin text-xs font-medium text-[#57534E] shrink-0'
                            : 'font-urdu text-xl text-[#1C1917] shrink-0'
                        }
                      >
                        {isUr ? m.urduTransliteration : m.urduName}
                      </span>
                    </div>

                    <p className="font-latin text-xs font-medium text-[#44403C] text-left">
                      {m.englishName}
                    </p>
                    <p className="font-latin text-[11px] italic text-[#78716C] mt-0.5 truncate text-left">
                      {m.scientificName}
                    </p>

                    {m.summary && (
                      <p className="font-latin text-xs text-[#57534E] leading-relaxed mt-3 line-clamp-2 text-left">
                        {m.summary}
                      </p>
                    )}

                    <div className="mt-auto pt-4 text-xs text-[#57534E] flex flex-wrap items-center gap-x-2">
                      <span className="font-medium text-[#1C1917]">
                        {isUr ? MIZAJ_META[m.mizajKey].urdu : MIZAJ_META[m.mizajKey].short}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {isUr
                          ? EVIDENCE_UR[m.evidenceLevel].short
                          : EVIDENCE_META[m.evidenceLevel].label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Row */}
                <div className="px-3 py-2 border-t border-[#F0ECE2] flex items-center justify-between gap-1 bg-[#FAF8F4]/70">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleOffline(m)}
                      className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        isSavedOffline
                          ? 'text-[#1B4332] bg-[#1B4332]/10 hover:bg-[#1B4332]/15'
                          : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#EAE5DA]/60'
                      }`}
                    >
                      {isSavedOffline ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                      <span>{isSavedOffline ? t.database.saved : t.database.saveOffline}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCompare(m.id)}
                      className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        isCompared
                          ? 'text-[#FAF8F4] bg-[#1B4332]'
                          : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#EAE5DA]/60'
                      }`}
                    >
                      <Columns2 className="w-3.5 h-3.5" />
                      <span>{isCompared ? t.database.compared : t.database.compare}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenMonograph(m.id)}
                    className="min-h-[38px] px-2.5 rounded-lg text-xs font-medium text-[#1B4332] inline-flex items-center gap-1 hover:bg-[#1B4332]/5 transition-colors cursor-pointer"
                  >
                    <span>{t.database.open}</span>
                    <OpenArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Smooth Mobile Pagination Controls */}
      {remaining > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
            className="min-h-[46px] px-6 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] transition-colors cursor-pointer"
          >
            {t.database.showMore(remaining)}
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filtered.length)}
            className="min-h-[46px] px-5 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium hover:bg-[#F2EFE8] transition-colors cursor-pointer"
          >
            {t.database.showAll(filtered.length)}
          </button>
        </div>
      )}

      {/* Floating Compare Queue Button */}
      {compareIds.length > 0 && (
        <div className={`fixed bottom-[74px] md:bottom-6 z-40 ${isUr ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}`}>
          <button
            type="button"
            onClick={onOpenCompare}
            className="min-h-[46px] px-5 rounded-xl bg-[#1B4332] text-[#FAF8F4] text-sm font-medium shadow-lg inline-flex items-center gap-2 hover:bg-[#143326] transition-colors cursor-pointer"
          >
            <Columns2 className="w-4 h-4" />
            <span>{t.database.compareFloating(compareIds.length)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
