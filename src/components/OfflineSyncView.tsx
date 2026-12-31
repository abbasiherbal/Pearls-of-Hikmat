import { useRef, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  CloudUpload,
  Database,
  Download,
  DownloadCloud,
  LogIn,
  LogOut,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORY_META, type Monograph } from '../types/monograph';
import {
  estimateStorageBytes,
  exportMonographsToJson,
  formatBytes,
  validateImportedBackup,
} from '../services/offlineStore';
import { type AppLang, UI_COPY } from '../i18n/uiText';
import { FIREBASE_META } from '../firebase';

interface OfflineSyncViewProps {
  user: User | null;
  authReady: boolean;
  isOnline: boolean;
  lang: AppLang;
  monographs: Monograph[];
  offlineMonographs: Monograph[];
  pendingUploads: Monograph[];
  lastSync: string | null;
  isSyncing: boolean;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onSyncNow: () => void;
  onSeedSamplesToCloud: () => void;
  onDownloadAllOffline: () => void;
  onClearOffline: () => void;
  onRemoveOfflineItem: (id: string) => void;
  onOpenMonograph: (id: string) => void;
  onImportBackup: (items: Monograph[]) => void;
  onNotify: (msg: string, tone?: 'ok' | 'error') => void;
}

export function OfflineSyncView({
  user,
  authReady,
  isOnline,
  lang,
  monographs,
  offlineMonographs,
  pendingUploads,
  lastSync,
  isSyncing,
  isInstallable,
  isInstalled,
  isIOS,
  onInstallPWA,
  onSignIn,
  onSignOut,
  onSyncNow,
  onSeedSamplesToCloud,
  onDownloadAllOffline,
  onClearOffline,
  onRemoveOfflineItem,
  onOpenMonograph,
  onImportBackup,
  onNotify,
}: OfflineSyncViewProps) {
  const t = UI_COPY[lang];
  const isUr = lang === 'ur';
  const DirArrow = isUr ? ArrowLeft : ArrowRight;

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const storageUsed = formatBytes(estimateStorageBytes());

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = validateImportedBackup(text);
      onImportBackup(imported);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to import JSON backup.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-12">
      <div className="book-rule-b pb-5">
        <h1
          className={
            isUr
              ? 'font-urdu text-3xl sm:text-4xl font-semibold text-[#1B4332]'
              : 'font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]'
          }
        >
          {t.offline.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#57534E] mt-1">{t.offline.subtitle}</p>
      </div>

      {/* Status Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#D8D1C2] rounded-xl p-5">
          <p className="text-xs text-[#78716C]">{t.offline.connLabel}</p>
          <p className="text-lg font-semibold text-[#1C1917] mt-1">
            {isOnline ? t.offline.online : t.offline.offlineMode}
          </p>
          <p className="text-xs text-[#57534E] mt-1 tabular-nums">
            {t.offline.savedStats(offlineMonographs.length, storageUsed)}
          </p>
        </div>

        <div className="bg-white border border-[#D8D1C2] rounded-xl p-5">
          <p className="text-xs text-[#78716C]">{t.offline.syncLabel}</p>
          <p className="text-lg font-semibold text-[#1C1917] mt-1 tabular-nums">
            {pendingUploads.length > 0
              ? t.offline.pendingCount(pendingUploads.length)
              : t.offline.upToDate}
          </p>
          <p className="text-xs text-[#57534E] mt-1">
            {lastSync ? t.offline.lastSynced(new Date(lastSync).toLocaleString()) : t.offline.noSync}
          </p>
        </div>

        <div className="bg-white border border-[#D8D1C2] rounded-xl p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#78716C]">{t.offline.accountLabel}</p>
            <p className="text-sm font-semibold text-[#1C1917] mt-1 truncate font-latin text-left">
              {!authReady ? t.offline.checking : user ? user.displayName || user.email : t.offline.notSignedIn}
            </p>
          </div>
          <div className="mt-3">
            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="min-h-[40px] px-3.5 rounded-lg border border-[#C8BFA9] text-xs font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F2EFE8] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.offline.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="min-h-[40px] px-3.5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-xs font-medium hover:bg-[#143326] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                {t.offline.signInGoogle}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Primary Action Toolbar */}
      <div className="bg-[#F2EFE8] border border-[#D8D1C2] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onSyncNow}
            disabled={isSyncing || !isOnline}
            className="min-h-[44px] px-4 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium hover:bg-[#143326] disabled:opacity-50 inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? t.offline.syncing : t.offline.syncNow}</span>
          </button>

          <button
            type="button"
            onClick={onDownloadAllOffline}
            className="min-h-[44px] px-4 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium hover:bg-[#FAF8F4] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <DownloadCloud className="w-4 h-4" />
            <span>{t.offline.downloadAll(monographs.length)}</span>
          </button>

          {user && isOnline && (
            <button
              type="button"
              onClick={onSeedSamplesToCloud}
              disabled={isSyncing}
              className="min-h-[44px] px-4 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium hover:bg-[#FAF8F4] disabled:opacity-50 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <CloudUpload className="w-4 h-4" />
              <span>{t.offline.uploadAll(monographs.length)}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => exportMonographsToJson(monographs, `khazain-mufradat-backup-${new Date().toISOString().slice(0, 10)}.json`)}
            className="min-h-[44px] px-4 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium hover:bg-[#FAF8F4] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.offline.exportBackup}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium hover:bg-[#FAF8F4] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>{t.offline.importBackup}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={onInstallPWA}
              className="min-h-[44px] px-4 rounded-lg bg-white border border-[#1B4332] text-[#1B4332] text-sm font-medium hover:bg-[#1B4332]/5 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{t.offline.installApp}</span>
            </button>
          )}

          {!isInstalled && !isInstallable && isIOS && (
            <button
              type="button"
              onClick={() => setShowIOSGuide((v) => !v)}
              className="min-h-[44px] px-4 rounded-lg bg-white border border-[#C8BFA9] text-[#1C1917] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{t.offline.installIOS}</span>
            </button>
          )}
        </div>

        {showIOSGuide && (
          <div className="bg-white border border-[#C8BFA9] rounded-xl p-4 text-xs text-[#57534E] leading-relaxed">
            {t.offline.iosGuide}
          </div>
        )}

        <p className="text-xs text-[#57534E] leading-relaxed">{t.offline.note}</p>
      </div>

      {/* Saved Offline Records List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2
            className={
              isUr
                ? 'font-urdu text-2xl sm:text-3xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]'
            }
          >
            {t.offline.savedTitle(offlineMonographs.length)}
          </h2>
          {offlineMonographs.length > 0 && (
            <button
              type="button"
              onClick={onClearOffline}
              className="text-xs font-medium text-[#991B1B] hover:underline cursor-pointer"
            >
              {t.offline.clearCache}
            </button>
          )}
        </div>

        {offlineMonographs.length === 0 ? (
          <div className="bg-white border border-[#D8D1C2] rounded-xl p-8 text-center">
            <p className="text-sm text-[#57534E]">{t.offline.emptySaved(monographs.length)}</p>
          </div>
        ) : (
          <div className="bg-white border border-[#D8D1C2] rounded-xl divide-y divide-[#E5E0D5]">
            {offlineMonographs.map((m) => (
              <div
                key={m.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-[#FAF8F4]/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenMonograph(m.id)}
                  className={`min-w-0 flex-1 cursor-pointer ${isUr ? 'text-right' : 'text-left'}`}
                >
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span dir="rtl" lang="ur" className="font-urdu text-lg text-[#1B4332]">
                      {m.urduName}
                    </span>
                    <span className="font-latin font-medium text-xs text-[#1C1917]">
                      {m.urduTransliteration}
                    </span>
                    <span className="font-latin text-xs text-[#78716C] italic truncate">
                      {m.scientificName}
                    </span>
                  </div>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    {isUr ? CATEGORY_META[m.category].urdu : CATEGORY_META[m.category].shortLabel} ·{' '}
                    <span className="font-mono-data">{m.accessionCode}</span>
                  </p>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Open ${m.urduTransliteration}`}
                    onClick={() => onOpenMonograph(m.id)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#1B4332] hover:bg-[#1B4332]/10 rounded-lg cursor-pointer"
                  >
                    <DirArrow className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${m.urduTransliteration} from offline cache`}
                    onClick={() => onRemoveOfflineItem(m.id)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#78716C] hover:text-[#991B1B] hover:bg-[#FEF2F2] rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cloud Architecture Notes */}
      <section className="book-rule pt-8 space-y-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
          <h2
            className={
              isUr
                ? 'font-urdu text-2xl font-semibold text-[#1C1917]'
                : 'font-display text-2xl font-semibold text-[#1C1917]'
            }
          >
            {t.offline.archTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#57534E] leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-semibold text-[#1C1917]">{t.offline.dbHeading}</h3>
            <p>{t.offline.dbDesc}</p>
            <p className="font-mono-data text-xs text-[#78716C]">
              Project: {FIREBASE_META.projectId} · DB: {FIREBASE_META.databaseId}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-[#1C1917]">{t.offline.pwaHeading}</h3>
            <p>{t.offline.pwaDesc}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
