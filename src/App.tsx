import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { WifiOff } from 'lucide-react';
import { ENCYCLOPEDIA_CATALOG } from './data/encyclopediaCatalog';
import {
  auth,
  deleteMonographFromCloud,
  fetchCloudBookmarks,
  fetchPublicMonographs,
  fetchUserPrivateMonographs,
  removeCloudBookmark,
  saveCloudBookmark,
  saveMonographToCloud,
  signInWithGoogle,
  signOutUser,
  testConnection,
  updateMonographInCloud,
} from './firebase';
import {
  clearOfflineCache,
  loadBookmarkIds,
  loadCatalogCache,
  loadLastSync,
  loadOfflineMonographs,
  loadPendingUploads,
  saveBookmarkIds,
  saveCatalogCache,
  saveLastSync,
  saveOfflineMonographs,
  savePendingUploads,
} from './services/offlineStore';
import { type MateriaCategory, type MizajKey, type Monograph } from './types/monograph';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { usePWAInstall } from './hooks/usePWAInstall';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBar, type AppRoute } from './components/TopBar';
import { MobileTabBar } from './components/MobileTabBar';
import { HomeView } from './components/HomeView';
import { DatabaseView } from './components/DatabaseView';
import { MurakkabatView } from './components/MurakkabatView';
import { SupplementsView } from './components/SupplementsView';
import { TeasView } from './components/TeasView';
import { CompareView } from './components/CompareView';
import { MonographView } from './components/MonographView';
import { OfflineSyncView } from './components/OfflineSyncView';
import { AddEntryView } from './components/AddEntryView';
import { type AppLang, loadSavedLang, saveLang, UI_COPY } from './i18n/uiText';

const ADMIN_EMAIL = 'aamirhussainsgd@gmail.com';

interface ToastMessage {
  text: string;
  tone: 'ok' | 'error';
}

function parseHash(): { route: AppRoute; monographId: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { route: 'home', monographId: null };
  if (raw === 'database') return { route: 'database', monographId: null };
  if (raw === 'murakkabat') return { route: 'murakkabat', monographId: null };
  if (raw === 'supplements') return { route: 'supplements', monographId: null };
  if (raw === 'teas') return { route: 'teas', monographId: null };
  if (raw === 'compare') return { route: 'compare', monographId: null };
  if (raw === 'offline') return { route: 'offline', monographId: null };
  if (raw === 'add') return { route: 'add', monographId: null };
  if (raw.startsWith('monograph/')) {
    return { route: 'monograph', monographId: decodeURIComponent(raw.slice('monograph/'.length)) };
  }
  if (raw.startsWith('edit/')) {
    return { route: 'edit', monographId: decodeURIComponent(raw.slice('edit/'.length)) };
  }
  return { route: 'home', monographId: null };
}

function mergeMonographs(
  core: Monograph[],
  cloud: Monograph[],
  pending: Monograph[],
  offline: Record<string, Monograph>
): Monograph[] {
  const map = new Map<string, Monograph>();
  for (const s of core) {
    map.set(s.id, { ...s, _syncState: 'synced' });
  }
  for (const o of Object.values(offline)) {
    map.set(o.id, o);
  }
  for (const c of cloud) {
    map.set(c.id, { ...c, _syncState: 'synced' });
  }
  for (const p of pending) {
    map.set(p.id, { ...p, _syncState: 'pending-upload' });
  }
  return Array.from(map.values());
}

export default function App() {
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [routeState, setRouteState] = useState<{ route: AppRoute; monographId: string | null }>(() =>
    parseHash()
  );

  const [cloudMonographs, setCloudMonographs] = useState<Monograph[]>(() => loadCatalogCache());
  const [offlineMap, setOfflineMap] = useState<Record<string, Monograph>>(() => loadOfflineMonographs());
  const [bookmarkIds, setBookmarkIds] = useState<string[]>(() => loadBookmarkIds());
  const [pendingUploads, setPendingUploads] = useState<Monograph[]>(() => loadPendingUploads());
  const [lastSync, setLastSync] = useState<string | null>(() => loadLastSync());
  const [isSyncing, setIsSyncing] = useState(false);

  const [lang, setLang] = useState<AppLang>(() => loadSavedLang());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MateriaCategory | 'all'>('all');
  const [selectedMizaj, setSelectedMizaj] = useState<MizajKey | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [targetMurakkabId, setTargetMurakkabId] = useState<string | null>(null);
  const [targetSupplementId, setTargetSupplementId] = useState<string | null>(null);
  const [targetTeaId, setTargetTeaId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    saveLang(lang);
  }, [lang]);

  const handleToggleLang = useCallback((next: AppLang) => {
    setLang(next);
  }, []);

  const notify = useCallback((text: string, tone: 'ok' | 'error' = 'ok') => {
    setToast({ text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4000);
  }, []);

  useEffect(() => {
    const onHashChange = () => setRouteState(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: AppRoute, monographId?: string) => {
    const hash =
      (route === 'monograph' || route === 'edit') && monographId
        ? `#/${route}/${encodeURIComponent(monographId)}`
        : `#/${route}`;
    window.location.hash = hash;
    setRouteState({ route, monographId: monographId ?? null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const syncFromCloud = useCallback(
    async (activeUser: User | null, silent = true) => {
      if (!navigator.onLine) {
        if (!silent) notify('Offline — using locally cached monographs.', 'error');
        return;
      }
      setIsSyncing(true);
      try {
        let remainingPending = [...pendingUploads];
        if (activeUser && remainingPending.length > 0) {
          const failed: Monograph[] = [];
          for (const item of remainingPending) {
            try {
              await saveMonographToCloud(item, activeUser.uid);
            } catch {
              failed.push(item);
            }
          }
          remainingPending = failed;
          setPendingUploads(remainingPending);
          savePendingUploads(remainingPending);
        }

        const publicList = await fetchPublicMonographs(1500);
        let mergedCloud = publicList;

        if (activeUser) {
          const [privateList, cloudBookmarks] = await Promise.all([
            fetchUserPrivateMonographs(activeUser.uid).catch(() => []),
            fetchCloudBookmarks(activeUser.uid).catch(() => []),
          ]);
          const byId = new Map<string, Monograph>();
          for (const item of publicList) byId.set(item.id, item);
          for (const item of privateList) byId.set(item.id, item);
          mergedCloud = Array.from(byId.values());

          if (cloudBookmarks.length > 0) {
            const combined = Array.from(new Set([...bookmarkIds, ...cloudBookmarks]));
            setBookmarkIds(combined);
            saveBookmarkIds(combined);
          }
        }

        setCloudMonographs(mergedCloud);
        saveCatalogCache(mergedCloud);
        const now = new Date().toISOString();
        setLastSync(now);
        saveLastSync(now);

        if (!silent) {
          notify(
            activeUser
              ? `Synced ${mergedCloud.length} cloud records${remainingPending.length ? ` (${remainingPending.length} still pending)` : ''}.`
              : `Refreshed ${mergedCloud.length} public records from Firestore.`
          );
        }
      } catch (err) {
        if (!silent) {
          notify(err instanceof Error ? err.message.slice(0, 140) : 'Cloud sync failed.', 'error');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [bookmarkIds, notify, pendingUploads]
  );

  useEffect(() => {
    if (!authReady || !isOnline) return;
    void syncFromCloud(user, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.uid, isOnline]);

  const allMonographs = useMemo(
    () => mergeMonographs(ENCYCLOPEDIA_CATALOG, cloudMonographs, pendingUploads, offlineMap),
    [cloudMonographs, pendingUploads, offlineMap]
  );

  const offlineIds = useMemo(() => new Set(bookmarkIds), [bookmarkIds]);

  const offlineMonographs = useMemo(
    () =>
      bookmarkIds
        .map((id) => offlineMap[id] || allMonographs.find((m) => m.id === id))
        .filter((m): m is Monograph => Boolean(m)),
    [bookmarkIds, offlineMap, allMonographs]
  );

  const activeMonograph = useMemo(
    () => (routeState.monographId ? allMonographs.find((m) => m.id === routeState.monographId) || null : null),
    [allMonographs, routeState.monographId]
  );

  const handleToggleCompare = useCallback(
    (id: string) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 3) {
          notify('You can compare up to 3 remedies at a time.', 'error');
          return prev;
        }
        return [...prev, id];
      });
    },
    [notify]
  );

  const handleToggleOffline = useCallback(
    async (m: Monograph) => {
      const exists = offlineIds.has(m.id);
      if (exists) {
        const nextIds = bookmarkIds.filter((id) => id !== m.id);
        const nextMap = { ...offlineMap };
        delete nextMap[m.id];
        setBookmarkIds(nextIds);
        setOfflineMap(nextMap);
        saveBookmarkIds(nextIds);
        saveOfflineMonographs(nextMap);
        if (user && isOnline) {
          void removeCloudBookmark(user.uid, m.id).catch(() => {});
        }
        notify(`Removed "${m.urduTransliteration}" from offline library.`);
      } else {
        const nextIds = Array.from(new Set([...bookmarkIds, m.id]));
        const nextMap = { ...offlineMap, [m.id]: m };
        setBookmarkIds(nextIds);
        setOfflineMap(nextMap);
        saveBookmarkIds(nextIds);
        saveOfflineMonographs(nextMap);
        if (user && isOnline) {
          void saveCloudBookmark(user.uid, m.id).catch(() => {});
        }
        notify(`Saved "${m.urduTransliteration}" for offline reading.`);
      }
    },
    [bookmarkIds, isOnline, notify, offlineIds, offlineMap, user]
  );

  const handleDownloadAllOffline = useCallback(() => {
    const nextMap: Record<string, Monograph> = { ...offlineMap };
    const nextIds: string[] = [];
    for (const m of allMonographs) {
      nextMap[m.id] = m;
      nextIds.push(m.id);
    }
    setOfflineMap(nextMap);
    setBookmarkIds(nextIds);
    saveOfflineMonographs(nextMap);
    saveBookmarkIds(nextIds);
    notify(`Downloaded all ${nextIds.length} monographs for offline use.`);
  }, [allMonographs, notify, offlineMap]);

  const handleClearOffline = useCallback(() => {
    clearOfflineCache();
    setOfflineMap({});
    setBookmarkIds([]);
    notify('Cleared local offline cache.');
  }, [notify]);

  const handleSaveMonograph = useCallback(
    async (entry: Monograph, isEdit: boolean) => {
      if (user && isOnline) {
        try {
          if (isEdit) {
            await updateMonographInCloud(entry, user.uid);
          } else {
            await saveMonographToCloud(entry, user.uid);
          }
          const updated: Monograph = { ...entry, ownerId: user.uid, _syncState: 'synced' };
          const nextCloud = [...cloudMonographs.filter((c) => c.id !== entry.id), updated];
          setCloudMonographs(nextCloud);
          saveCatalogCache(nextCloud);
          notify(`${isEdit ? 'Updated' : 'Saved'} "${entry.urduTransliteration}" in Firestore.`);
          navigate('monograph', entry.id);
          return;
        } catch {
          // Graceful local fallback if cloud rules/network reject
        }
      }

      const queued: Monograph = { ...entry, _syncState: 'pending-upload' };
      const nextPending = [...pendingUploads.filter((p) => p.id !== entry.id), queued];
      setPendingUploads(nextPending);
      savePendingUploads(nextPending);

      const nextMap = { ...offlineMap, [entry.id]: queued };
      const nextIds = Array.from(new Set([...bookmarkIds, entry.id]));
      setOfflineMap(nextMap);
      setBookmarkIds(nextIds);
      saveOfflineMonographs(nextMap);
      saveBookmarkIds(nextIds);

      notify(
        user
          ? `${isEdit ? 'Updated' : 'Saved'} "${entry.urduTransliteration}" locally — will sync when online.`
          : `${isEdit ? 'Updated' : 'Saved'} "${entry.urduTransliteration}" locally. Sign in to sync to Firestore.`
      );
      navigate('monograph', entry.id);
    },
    [bookmarkIds, cloudMonographs, isOnline, navigate, notify, offlineMap, pendingUploads, user]
  );

  const handleDeleteMonograph = useCallback(
    async (m: Monograph) => {
      const isCore = ENCYCLOPEDIA_CATALOG.some((c) => c.id === m.id);
      if (isCore && user?.email !== ADMIN_EMAIL) {
        notify('Core encyclopedia entries cannot be deleted; you can edit or export them.', 'error');
        return;
      }
      if (user && isOnline && m._syncState === 'synced') {
        try {
          await deleteMonographFromCloud(m.id);
        } catch (err) {
          notify(err instanceof Error ? err.message.slice(0, 120) : 'Delete failed.', 'error');
          return;
        }
      }
      const nextCloud = cloudMonographs.filter((c) => c.id !== m.id);
      const nextPending = pendingUploads.filter((p) => p.id !== m.id);
      const nextMap = { ...offlineMap };
      delete nextMap[m.id];
      const nextIds = bookmarkIds.filter((id) => id !== m.id);

      setCloudMonographs(nextCloud);
      setPendingUploads(nextPending);
      setOfflineMap(nextMap);
      setBookmarkIds(nextIds);
      saveCatalogCache(nextCloud);
      savePendingUploads(nextPending);
      saveOfflineMonographs(nextMap);
      saveBookmarkIds(nextIds);

      notify(`Deleted "${m.urduTransliteration}".`);
      navigate('database');
    },
    [bookmarkIds, cloudMonographs, isOnline, navigate, notify, offlineMap, pendingUploads, user]
  );

  const handleSeedSamplesToCloud = useCallback(async () => {
    if (!user || !isOnline) {
      notify('Please sign in while online to upload the full catalog to Firestore.', 'error');
      return;
    }
    setIsSyncing(true);
    try {
      for (const entry of ENCYCLOPEDIA_CATALOG) {
        await saveMonographToCloud({ ...entry, ownerId: user.uid }, user.uid);
      }
      await syncFromCloud(user, true);
      notify(`Uploaded ${ENCYCLOPEDIA_CATALOG.length} monographs to Firestore.`);
    } catch (err) {
      notify(err instanceof Error ? err.message.slice(0, 140) : 'Upload failed.', 'error');
    } finally {
      setIsSyncing(false);
    }
  }, [isOnline, notify, syncFromCloud, user]);

  const handleImportBackup = useCallback(
    (items: Monograph[]) => {
      const nextPending = [...pendingUploads];
      const nextMap = { ...offlineMap };
      const nextIds = new Set(bookmarkIds);
      for (const item of items) {
        const idx = nextPending.findIndex((p) => p.id === item.id);
        if (idx >= 0) nextPending[idx] = item;
        else nextPending.push(item);
        nextMap[item.id] = item;
        nextIds.add(item.id);
      }
      setPendingUploads(nextPending);
      setOfflineMap(nextMap);
      setBookmarkIds(Array.from(nextIds));
      savePendingUploads(nextPending);
      saveOfflineMonographs(nextMap);
      saveBookmarkIds(Array.from(nextIds));
      notify(`Imported ${items.length} records into offline storage & sync queue.`);
    },
    [bookmarkIds, notify, offlineMap, pendingUploads]
  );

  const handleSignIn = useCallback(async () => {
    try {
      const signedIn = await signInWithGoogle();
      notify(`Signed in as ${signedIn.displayName || signedIn.email}.`);
    } catch (err) {
      notify(err instanceof Error ? err.message.slice(0, 120) : 'Sign-in cancelled.', 'error');
    }
  }, [notify]);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    notify('Signed out.');
  }, [notify]);

  const handleInstallPWA = useCallback(async () => {
    const installed = await install();
    if (installed) notify('Mufradat installed to your home screen.');
  }, [install, notify]);

  const canDeleteMonograph = (m: Monograph) => {
    const isCore = ENCYCLOPEDIA_CATALOG.some((c) => c.id === m.id);
    if (isCore) return Boolean(user && user.email === ADMIN_EMAIL);
    return m._syncState === 'pending-upload' || Boolean(user && (m.ownerId === user.uid || user.email === ADMIN_EMAIL));
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
        <TopBar
          route={routeState.route}
          lang={lang}
          onToggleLang={handleToggleLang}
          onNavigate={(r) => navigate(r)}
          isInstallable={isInstallable}
          isInstalled={isInstalled}
          onInstall={() => void handleInstallPWA()}
          user={user}
          onSignIn={() => void handleSignIn()}
          pendingCount={pendingUploads.length}
          compareCount={compareIds.length}
        />

        {!isOnline && (
          <div
            role="status"
            className="bg-[#1C1917] text-[#FAF8F4] text-xs py-2 px-4 text-center flex items-center justify-center gap-2 no-print"
          >
            <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.offlineBanner}</span>
          </div>
        )}

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 md:pb-12">
          {routeState.route === 'home' && (
            <HomeView
              monographs={allMonographs}
              offlineIds={offlineIds}
              lang={lang}
              onSearchSubmit={(q) => {
                setSearchQuery(q);
                setSelectedCategory('all');
                setSelectedMizaj('all');
                setSelectedLetter('');
                navigate('database');
              }}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setSelectedMizaj('all');
                setSelectedLetter('');
                setSearchQuery('');
                navigate('database');
              }}
              onSelectMizaj={(mizaj) => {
                setSelectedMizaj(mizaj);
                setSelectedCategory('all');
                setSelectedLetter('');
                setSearchQuery('');
                navigate('database');
              }}
              onSelectAction={(action) => {
                setSearchQuery(action);
                setSelectedCategory('all');
                setSelectedMizaj('all');
                setSelectedLetter('');
                navigate('database');
              }}
              onSelectLetter={(letter) => {
                setSelectedLetter(letter);
                setSelectedCategory('all');
                setSelectedMizaj('all');
                setSearchQuery('');
                navigate('database');
              }}
              onOpenMonograph={(id) => navigate('monograph', id)}
              onOpenMurakkab={(id) => {
                setTargetMurakkabId(id);
                navigate('murakkabat');
              }}
              onOpenSupplement={(id) => {
                setTargetSupplementId(id);
                navigate('supplements');
              }}
              onOpenTea={(id) => {
                setTargetTeaId(id);
                navigate('teas');
              }}
              onOpenDatabase={() => navigate('database')}
              onOpenMurakkabat={() => navigate('murakkabat')}
              onOpenSupplements={() => navigate('supplements')}
              onOpenTeas={() => navigate('teas')}
              onOpenCompare={() => navigate('compare')}
            />
          )}

          {routeState.route === 'database' && (
            <DatabaseView
              monographs={allMonographs}
              offlineIds={offlineIds}
              compareIds={compareIds}
              lang={lang}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedMizaj={selectedMizaj}
              onMizajChange={setSelectedMizaj}
              selectedLetter={selectedLetter}
              onLetterChange={setSelectedLetter}
              onOpenMonograph={(id) => navigate('monograph', id)}
              onToggleOffline={(m) => void handleToggleOffline(m)}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => navigate('compare')}
              onOpenAdd={() => navigate('add')}
            />
          )}

          {routeState.route === 'murakkabat' && (
            <MurakkabatView
              lang={lang}
              mufradatCatalog={allMonographs}
              onOpenMufrad={(id) => navigate('monograph', id)}
              initialActiveId={targetMurakkabId}
              onClearInitial={() => setTargetMurakkabId(null)}
            />
          )}

          {routeState.route === 'supplements' && (
            <SupplementsView
              lang={lang}
              mufradatCatalog={allMonographs}
              onOpenMufrad={(id) => navigate('monograph', id)}
              initialActiveId={targetSupplementId}
              onClearInitial={() => setTargetSupplementId(null)}
            />
          )}

          {routeState.route === 'teas' && (
            <TeasView
              lang={lang}
              mufradatCatalog={allMonographs}
              onOpenMufrad={(id) => navigate('monograph', id)}
              initialActiveId={targetTeaId}
              onClearInitial={() => setTargetTeaId(null)}
            />
          )}

          {routeState.route === 'compare' && (
            <CompareView
              monographs={allMonographs}
              compareIds={compareIds}
              lang={lang}
              onToggleCompare={handleToggleCompare}
              onClearCompare={() => setCompareIds([])}
              onOpenMonograph={(id) => navigate('monograph', id)}
            />
          )}

          {routeState.route === 'monograph' && (
            activeMonograph ? (
              <MonographView
                monograph={activeMonograph}
                catalog={allMonographs}
                lang={lang}
                isSavedOffline={offlineIds.has(activeMonograph.id)}
                isCompared={compareIds.includes(activeMonograph.id)}
                canDelete={canDeleteMonograph(activeMonograph)}
                onBack={() => navigate('database')}
                onOpenMonograph={(id) => navigate('monograph', id)}
                onFilterByAction={(action) => {
                  setSearchQuery(action);
                  setSelectedCategory('all');
                  setSelectedMizaj('all');
                  setSelectedLetter('');
                  navigate('database');
                }}
                onToggleOffline={(m) => void handleToggleOffline(m)}
                onToggleCompare={handleToggleCompare}
                onEdit={(m) => navigate('edit', m.id)}
                onDelete={(m) => void handleDeleteMonograph(m)}
              />
            ) : (
              <div className="bg-white border border-[#D8D1C2] rounded-2xl p-10 text-center max-w-lg mx-auto my-8">
                <h1 className="font-urdu text-2xl font-semibold text-[#1C1917]">
                  {t.monograph.notFoundTitle}
                </h1>
                <p className="text-sm text-[#57534E] mt-2">
                  {t.monograph.notFoundDesc}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('database')}
                  className="mt-5 min-h-[44px] px-5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium cursor-pointer"
                >
                  {t.monograph.browseDb}
                </button>
              </div>
            )
          )}

          {routeState.route === 'offline' && (
            <OfflineSyncView
              user={user}
              authReady={authReady}
              isOnline={isOnline}
              lang={lang}
              monographs={allMonographs}
              offlineMonographs={offlineMonographs}
              pendingUploads={pendingUploads}
              lastSync={lastSync}
              isSyncing={isSyncing}
              isInstallable={isInstallable}
              isInstalled={isInstalled}
              isIOS={isIOS}
              onInstallPWA={() => void handleInstallPWA()}
              onSignIn={() => void handleSignIn()}
              onSignOut={() => void handleSignOut()}
              onSyncNow={() => void syncFromCloud(user, false)}
              onSeedSamplesToCloud={() => void handleSeedSamplesToCloud()}
              onDownloadAllOffline={handleDownloadAllOffline}
              onClearOffline={handleClearOffline}
              onRemoveOfflineItem={(id) => {
                const target = allMonographs.find((m) => m.id === id);
                if (target) void handleToggleOffline(target);
              }}
              onOpenMonograph={(id) => navigate('monograph', id)}
              onImportBackup={handleImportBackup}
              onNotify={notify}
            />
          )}

          {routeState.route === 'add' && (
            <AddEntryView
              lang={lang}
              isSignedIn={Boolean(user)}
              isOnline={isOnline}
              currentUserId={user?.uid ?? null}
              onSaveMonograph={handleSaveMonograph}
              onCancel={() => navigate('database')}
            />
          )}

          {routeState.route === 'edit' && (
            activeMonograph ? (
              <AddEntryView
                key={activeMonograph.id}
                editingMonograph={activeMonograph}
                lang={lang}
                isSignedIn={Boolean(user)}
                isOnline={isOnline}
                currentUserId={user?.uid ?? null}
                onSaveMonograph={handleSaveMonograph}
                onCancel={() => navigate('monograph', activeMonograph.id)}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-sm text-[#57534E]">{t.add.notFoundEdit}</p>
                <button
                  type="button"
                  onClick={() => navigate('database')}
                  className="mt-4 min-h-[44px] px-5 rounded-lg bg-[#1B4332] text-[#FAF8F4] text-sm font-medium cursor-pointer"
                >
                  {t.add.backDb}
                </button>
              </div>
            )
          )}
        </main>

        <footer className="hidden md:block book-rule py-6 no-print bg-[#F7F3EA]/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-4 text-xs text-[#78716C]">
            <p>{t.footerLeft(allMonographs.length)}</p>
            <p>{t.footerRight}</p>
          </div>
        </footer>

        <MobileTabBar
          route={routeState.route}
          lang={lang}
          onNavigate={(r) => navigate(r)}
          offlineCount={offlineIds.size}
          compareCount={compareIds.length}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-[76px] md:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] sm:max-w-md px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium shadow-lg no-print ${
              toast.tone === 'error'
                ? 'bg-[#991B1B] text-[#FAF8F4]'
                : 'bg-[#1C1917] text-[#FAF8F4]'
            }`}
          >
            {toast.text}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
