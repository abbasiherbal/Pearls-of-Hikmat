import { type MizajKey, MIZAJ_META } from '../types/monograph';
import { type AppLang, UI_COPY } from '../i18n/uiText';

interface MizajCompassProps {
  mizajKey: MizajKey;
  degreeLabel?: string;
  lang?: AppLang;
}

export function MizajCompass({ mizajKey, degreeLabel, lang = 'ur' }: MizajCompassProps) {
  const meta = MIZAJ_META[mizajKey];
  const t = UI_COPY[lang];
  const quadrants: { key: MizajKey; label: string; urdu: string; pos: string }[] = [
    { key: 'hot-dry', label: 'Hot · Dry', urdu: 'گرم خشک', pos: 'row-start-1 col-start-1' },
    { key: 'hot-moist', label: 'Hot · Moist', urdu: 'گرم تر', pos: 'row-start-1 col-start-2' },
    { key: 'cold-dry', label: 'Cold · Dry', urdu: 'سرد خشک', pos: 'row-start-2 col-start-1' },
    { key: 'cold-moist', label: 'Cold · Moist', urdu: 'سرد تر', pos: 'row-start-2 col-start-2' },
  ];

  return (
    <div className="border border-[#D8D1C2] bg-[#FAF8F4] rounded-xl p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <span className="text-xs font-semibold text-[#57534E]">{t.mizajCompassTitle}</span>
        <span dir="rtl" lang="ur" className="font-urdu text-lg text-[#1B4332]">
          {meta.urdu}
        </span>
      </div>

      <div className="relative grid grid-cols-2 grid-rows-2 gap-1.5 mb-3">
        {quadrants.map((q) => {
          const active = mizajKey === q.key;
          return (
            <div
              key={q.key}
              className={`${q.pos} rounded-lg border px-2.5 py-2.5 text-center transition-colors ${
                active
                  ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F4]'
                  : 'bg-white border-[#E5E0D5] text-[#78716C]'
              }`}
            >
              <div
                dir="rtl"
                lang="ur"
                className={`font-urdu text-sm leading-relaxed ${active ? 'text-[#FAF8F4] font-semibold' : 'text-[#57534E]'}`}
              >
                {q.urdu}
              </div>
              <div className={`text-[10px] font-latin mt-0.5 ${active ? 'text-[#E8E3D8]' : 'text-[#78716C]'}`}>
                {q.label}
              </div>
            </div>
          );
        })}
        {mizajKey === 'balanced' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium px-3 py-1.5 shadow-sm">
              {t.balancedLabel} · معتدل
            </span>
          </div>
        )}
      </div>

      <div className="text-xs text-[#57534E] leading-relaxed flex flex-wrap items-baseline gap-x-2">
        <span className="font-semibold text-[#1C1917]">
          {lang === 'ur' ? meta.urdu : meta.label}
        </span>
        {degreeLabel && (
          <span className="font-mono-data text-[11px] text-[#78716C]">{degreeLabel}</span>
        )}
      </div>
    </div>
  );
}
