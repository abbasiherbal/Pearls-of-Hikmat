import { Download, LogIn } from 'lucide-react';
import { type User } from 'firebase/auth';
import { type AppLang, UI_COPY } from '../i18n/uiText';

export type AppRoute = 'home' | 'database' | 'murakkabat' | 'supplements' | 'teas' | 'compare' | 'monograph' | 'offline' | 'add' | 'edit';

interface TopBarProps {
  route: AppRoute;
  lang: AppLang;
  onToggleLang: (lang: AppLang) => void;
  onNavigate: (route: AppRoute) => void;
  isInstallable: boolean;
  isInstalled: boolean;
  onInstall: () => void;
  user: User | null;
  onSignIn: () => void;
  pendingCount: number;
  compareCount: number;
}

export function TopBar({
  route,
  lang,
  onToggleLang,
  onNavigate,
  isInstallable,
  isInstalled,
  onInstall,
  user,
  onSignIn,
  pendingCount,
  compareCount,
}: TopBarProps) {
  const t = UI_COPY[lang];
  const activeTab: AppRoute = route === 'monograph' || route === 'edit' ? 'database' : route;

  const navItems: { id: AppRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'database', label: t.nav.database },
    { id: 'murakkabat', label: t.nav.murakkabat },
    { id: 'supplements', label: t.nav.supplements },
    { id: 'teas', label: t.nav.teas },
    { id: 'compare', label: t.nav.compare },
    { id: 'offline', label: t.nav.offline },
    { id: 'add', label: t.nav.add },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#D8D1C2] pt-safe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[56px] md:h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`text-[#1B4332] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity ${
            lang === 'ur'
              ? 'font-urdu text-xl md:text-2xl font-semibold leading-none'
              : 'font-display text-2xl md:text-[26px] font-semibold tracking-tight'
          }`}
        >
          {t.brand}
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-3.5 lg:gap-5 font-medium ${
            lang === 'ur' ? 'text-[13.5px]' : 'text-[13.5px]'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const suffix =
              item.id === 'offline' && pendingCount > 0
                ? ` (${pendingCount})`
                : item.id === 'compare' && compareCount > 0
                  ? ` (${compareCount})`
                  : '';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1B4332] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                {suffix && <span className="font-mono-data text-xs">{suffix}</span>}
                {isActive && (
                  <span
                    className="block absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#1B4332]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-[#D8D1C2] bg-[#F2EFE8] p-0.5 text-xs font-medium shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLang('ur')}
              className={`min-h-[34px] px-2.5 rounded-md transition-colors cursor-pointer whitespace-nowrap font-urdu-ui leading-none ${
                lang === 'ur'
                  ? 'bg-[#1B4332] text-[#FAF8F4]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              اردو
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`min-h-[34px] px-2.5 rounded-md transition-colors cursor-pointer whitespace-nowrap font-latin ${
                lang === 'en'
                  ? 'bg-[#1B4332] text-[#FAF8F4]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              EN
            </button>
          </div>

          {isInstallable && !isInstalled ? (
            <button
              type="button"
              onClick={onInstall}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[40px] rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.nav.install}</span>
            </button>
          ) : user ? (
            <button
              type="button"
              onClick={() => onNavigate('offline')}
              className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-lg border border-[#D8D1C2] bg-white text-[#1C1917] text-xs font-medium hover:bg-[#F2EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="truncate max-w-[96px] font-latin">
                {user.displayName?.split(' ')[0] || t.nav.account}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 min-h-[40px] rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" />
              <span>{t.nav.signIn}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
