import { BookOpen, DownloadCloud, FlaskConical, Home, Pill } from 'lucide-react';
import { type AppRoute } from './TopBar';
import { type AppLang, UI_COPY } from '../i18n/uiText';

interface MobileTabBarProps {
  route: AppRoute;
  lang: AppLang;
  onNavigate: (route: AppRoute) => void;
  offlineCount: number;
  compareCount: number;
}

export function MobileTabBar({
  route,
  lang,
  onNavigate,
  offlineCount,
  compareCount,
}: MobileTabBarProps) {
  const t = UI_COPY[lang];
  const activeRoute: AppRoute = route === 'monograph' || route === 'edit' || route === 'add' ? 'database' : route;

  const tabs: { id: AppRoute; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'database', label: t.nav.databaseMobile, icon: BookOpen },
    { id: 'murakkabat', label: t.nav.murakkabat, icon: FlaskConical },
    { id: 'supplements', label: t.nav.supplements, icon: Pill },
    { id: 'offline', label: t.nav.offlineMobile, icon: DownloadCloud },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-t border-[#D8D1C2] pb-safe no-print"
    >
      <div className="grid grid-cols-5 h-[62px] items-center">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = activeRoute === id;
          const badge =
            id === 'offline' && offlineCount > 0
              ? offlineCount
              : id === 'compare' && compareCount > 0
                ? compareCount
                : 0;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer relative ${
                active ? 'text-[#1B4332]' : 'text-[#78716C]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.75} />
              <span
                className={`whitespace-nowrap ${
                  lang === 'ur' ? 'text-[11px] leading-relaxed' : 'text-[11px] leading-tight'
                } ${active ? 'font-semibold' : 'font-medium'}`}
              >
                {label}
                {badge > 0 && <span className="font-mono-data text-[10px] mr-0.5 ml-0.5">({badge})</span>}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
