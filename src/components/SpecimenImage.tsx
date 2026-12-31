import { useState } from 'react';
import { type MateriaCategory, CATEGORY_META } from '../types/monograph';
import { type AppLang, UI_COPY } from '../i18n/uiText';
import { Leaf, Flower2, Sprout, Gem, Droplets, Trees } from 'lucide-react';

interface SpecimenImageProps {
  src?: string;
  alt: string;
  urduName: string;
  scientificName: string;
  accessionCode: string;
  category: MateriaCategory;
  lang?: AppLang;
  aspectClassName?: string;
  className?: string;
}

const CATEGORY_ICON: Record<MateriaCategory, typeof Leaf> = {
  herbs: Leaf,
  roots: Trees,
  'seeds-fruits': Sprout,
  'leaves-flowers': Flower2,
  'gums-resins': Droplets,
  'minerals-metals': Gem,
};

export function SpecimenImage({
  src,
  alt,
  urduName,
  scientificName,
  accessionCode,
  category,
  lang = 'ur',
  aspectClassName = 'aspect-[4/3]',
  className = '',
}: SpecimenImageProps) {
  const [failed, setFailed] = useState(false);
  const Icon = CATEGORY_ICON[category] || Leaf;
  const t = UI_COPY[lang];

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F2EFE8] border border-[#E5E0D5]/80 flex flex-col items-center justify-center p-6 text-center select-none ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        {/* Classic printed book double border frame */}
        <div
          className="absolute inset-2.5 border border-[#C8BFA9]/80 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-3.5 border border-[#DED6C4]/70 pointer-events-none"
          aria-hidden="true"
        />
        <span className="font-mono-data text-[11px] tracking-widest text-[#78716C] mb-2">
          {accessionCode}
        </span>
        <Icon className="w-7 h-7 text-[#1B4332]/75 mb-1.5" strokeWidth={1.35} />
        <p dir="rtl" lang="ur" className="font-urdu text-2xl sm:text-3xl text-[#1C1917] leading-relaxed">
          {urduName}
        </p>
        <p className="font-display-latin italic text-sm text-[#57534E] mt-1 max-w-[90%] truncate">
          {scientificName}
        </p>
        <p className="text-[11px] text-[#78716C] mt-2">
          {lang === 'ur' ? CATEGORY_META[category].urdu : CATEGORY_META[category].shortLabel} · {t.archivalPlate}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE5DA] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
