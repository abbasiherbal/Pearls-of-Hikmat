import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import {
  CATEGORY_META,
  EVIDENCE_META,
  MIZAJ_META,
  type Monograph,
} from '../types/monograph';
import { type AppLang, EVIDENCE_UR, UI_COPY } from '../i18n/uiText';

interface CompareViewProps {
  monographs: Monograph[];
  compareIds: string[];
  lang: AppLang;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onOpenMonograph: (id: string) => void;
}

const PRESET_COMPARISONS: { labelUr: string; labelEn: string; ids: string[] }[] = [
  {
    labelUr: 'اطریفل کی تینوں پھلیاں: ہلیلہ · بلیلہ · آملہ',
    labelEn: 'Itrifal Tri-Fruit: Haleela · Bahera · Amla',
    ids: ['haleela-terminalia-chebula', 'bahera-terminalia-bellirica', 'amla-phyllanthus-emblica'],
  },
  {
    labelUr: 'جوشاندہ کے اجزاء: ملیٹھی · عناب · سپستاں',
    labelEn: 'Joshanda Soothers: Mulethi · Unnab · Sapistan',
    ids: ['mulethi-glycyrrhiza-glabra', 'unnab-ziziphus-jujuba', 'sapistan-cordia-dichotoma'],
  },
  {
    labelUr: 'تخم ہائے مبرد: اسبغول · بلنگا · خاکشی',
    labelEn: 'Cooling Seeds: Ispaghol · Balanga · Khakshi',
    ids: ['ispaghol-plantago-ovata', 'tukhm-balanga-ocimum', 'khakshi-sisymbrium-irio'],
  },
  {
    labelUr: 'احتیاط طلب معدنیات: پھٹکری · سلاجیت · سہاگہ',
    labelEn: 'Minerals Caution: Phitkari · Salajeet · Suhaga',
    ids: ['phitkari-potassium-alum', 'salajeet-shilajit', 'suhaga-borax'],
  },
];

export function CompareView({
  monographs,
  compareIds,
  lang,
  onToggleCompare,
  onClearCompare,
  onOpenMonograph,
}: CompareViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const DirArrow = isUr ? ArrowLeft : ArrowRight;

  const selected = compareIds
    .map((id) => monographs.find((m) => m.id === id))
    .filter((m): m is Monograph => Boolean(m));

  const available = monographs.filter((m) => !compareIds.includes(m.id));

  const applyPreset = (ids: string[]) => {
    onClearCompare();
    ids.forEach((id) => {
      if (monographs.some((m) => m.id === id)) onToggleCompare(id);
    });
  };

  const rows: Array<{ key: string; label: string; isLatin?: boolean; isDanger?: boolean; render: (m: Monograph) => string }> = [
    { key: 'sci', label: t.compare.rows.sci, isLatin: true, render: (m) => m.scientificName },
    { key: 'cat', label: t.compare.rows.cat, render: (m) => (isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].label) },
    { key: 'part', label: t.compare.rows.part, isLatin: true, render: (m) => m.partUsed || '—' },
    {
      key: 'mizaj',
      label: t.compare.rows.mizaj,
      render: (m) => `${isUr ? MIZAJ_META[m.mizajKey].urdu : MIZAJ_META[m.mizajKey].label}${m.mizajDegree ? ` · ${m.mizajDegree}` : ''}`,
    },
    { key: 'afal', label: t.compare.rows.afal, isLatin: true, render: (m) => (m.afal && m.afal.length ? m.afal.join('; ') : '—') },
    { key: 'ist', label: t.compare.rows.ist, isLatin: true, render: (m) => (m.istemalat && m.istemalat.length ? m.istemalat.join('; ') : '—') },
    { key: 'musleh', label: t.compare.rows.musleh, isLatin: true, render: (m) => m.musleh || '—' },
    { key: 'badal', label: t.compare.rows.badal, isLatin: true, render: (m) => m.badal || '—' },
    { key: 'islah', label: t.compare.rows.islah, isLatin: true, render: (m) => m.islah || '—' },
    { key: 'dose', label: t.compare.rows.dose, isLatin: true, render: (m) => m.miqdarKhorak || '—' },
    {
      key: 'ev',
      label: t.compare.rows.ev,
      render: (m) => (isUr ? EVIDENCE_UR[m.evidenceLevel].label : EVIDENCE_META[m.evidenceLevel].label),
    },
    { key: 'cons', label: t.compare.rows.cons, isLatin: true, render: (m) => (m.constituents && m.constituents.length ? m.constituents.join(', ') : '—') },
    { key: 'contra', label: t.compare.rows.contra, isLatin: true, isDanger: true, render: (m) => m.contraindications || '—' },
    { key: 'int', label: t.compare.rows.int, isLatin: true, render: (m) => (m.drugInteractions && m.drugInteractions.length ? m.drugInteractions.join('; ') : '—') },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 book-rule-b pb-5">
        <div>
          <h1
            className={
              isUr
                ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332]'
                : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]'
            }
          >
            {t.compare.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1">{t.compare.subtitle}</p>
        </div>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClearCompare}
            className="text-xs font-medium text-[#991B1B] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.compare.clear(selected.length)}
          </button>
        )}
      </div>

      {/* Selector & Classical Pairings */}
      <div className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <label htmlFor="compare-select" className="text-xs font-semibold text-[#57534E] whitespace-nowrap">
            {t.compare.addLabel(selected.length)}
          </label>
          <select
            id="compare-select"
            disabled={selected.length >= 3}
            value=""
            onChange={(e) => {
              if (e.target.value) onToggleCompare(e.target.value);
            }}
            className="flex-1 min-h-[46px] px-3.5 rounded-lg bg-white border border-[#C8BFA9] text-sm text-[#1C1917] disabled:opacity-50"
          >
            <option value="">
              {selected.length >= 3 ? t.compare.selectMax : t.compare.selectPlaceholder}
            </option>
            {available.map((m) => (
              <option key={m.id} value={m.id}>
                {isUr
                  ? `${m.urduName} — ${m.englishName}`
                  : `${m.urduTransliteration} — ${m.englishName} (${m.scientificName})`}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[#78716C]">{t.compare.presetsTitle}</p>
          <div className="flex flex-wrap gap-2">
            {PRESET_COMPARISONS.map((preset) => (
              <button
                key={preset.labelEn}
                type="button"
                onClick={() => applyPreset(preset.ids)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-white border border-[#C8BFA9] hover:border-[#1B4332] hover:text-[#1B4332] text-xs font-medium text-[#1C1917] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>{isUr ? preset.labelUr : preset.labelEn}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      {selected.length === 0 ? (
        <div className="bg-white border border-[#D8D1C2] rounded-2xl p-10 text-center">
          <p
            className={
              isUr
                ? 'font-urdu text-2xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl font-semibold text-[#1C1917]'
            }
          >
            {t.compare.emptyTitle}
          </p>
          <p className="text-sm text-[#57534E] mt-2 max-w-md mx-auto leading-relaxed">
            {t.compare.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#D8D1C2] rounded-2xl overflow-x-auto">
          <table className={`w-full border-collapse min-w-[640px] ${isUr ? 'text-right' : 'text-left'}`}>
            <thead>
              <tr className="border-b border-[#D8D1C2] bg-[#F7F3EA]">
                <th className="p-4 text-xs font-semibold text-[#57534E] w-48 align-top">
                  {t.compare.attribute}
                </th>
                {selected.map((m) => (
                  <th key={m.id} className={`p-4 align-top border-[#E5E0D5] ${isUr ? 'border-r' : 'border-l'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p dir="rtl" lang="ur" className="font-urdu text-2xl text-[#1B4332] font-semibold leading-relaxed">
                          {m.urduName}
                        </p>
                        <p className="font-latin text-sm font-semibold text-[#1C1917] text-left">
                          {m.urduTransliteration}
                        </p>
                        <p className="font-latin text-xs font-normal text-[#57534E] text-left">
                          {m.englishName}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${m.urduTransliteration}`}
                        onClick={() => onToggleCompare(m.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-[#78716C] hover:text-[#991B1B] hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenMonograph(m.id)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                    >
                      <span>{t.compare.openFull}</span>
                      <DirArrow className="w-3 h-3" />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D5] text-xs sm:text-sm">
              {rows.map((row) => (
                <tr key={row.key} className="hover:bg-[#FAF8F4]/50">
                  <td className="p-4 font-semibold text-[#57534E] align-top bg-[#FAF8F4]/60">
                    {row.label}
                  </td>
                  {selected.map((m) => (
                    <td
                      key={m.id}
                      className={`p-4 align-top border-[#E5E0D5] leading-relaxed ${isUr ? 'border-r' : 'border-l'} ${
                        row.isLatin ? 'font-latin text-left' : ''
                      } ${row.key === 'sci' ? 'italic font-display-latin text-base' : ''} ${
                        row.isDanger ? 'text-[#7F1D1D]' : 'text-[#1C1917]'
                      }`}
                    >
                      {row.render(m)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
