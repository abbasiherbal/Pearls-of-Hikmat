import { type Monograph, VALIDATION_LIMITS } from '../types/monograph';

const KEYS = {
  OFFLINE_MONOGRAPHS: 'mufradat_offline_monographs_v1',
  BOOKMARK_IDS: 'mufradat_bookmark_ids_v1',
  PENDING_UPLOADS: 'mufradat_pending_uploads_v1',
  LAST_SYNC: 'mufradat_last_sync_v1',
  CATALOG_CACHE: 'mufradat_catalog_cache_v1',
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadOfflineMonographs(): Record<string, Monograph> {
  return safeParse<Record<string, Monograph>>(localStorage.getItem(KEYS.OFFLINE_MONOGRAPHS), {});
}

export function saveOfflineMonographs(map: Record<string, Monograph>): void {
  localStorage.setItem(KEYS.OFFLINE_MONOGRAPHS, JSON.stringify(map));
}

export function loadBookmarkIds(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.BOOKMARK_IDS), []);
}

export function saveBookmarkIds(ids: string[]): void {
  localStorage.setItem(KEYS.BOOKMARK_IDS, JSON.stringify(Array.from(new Set(ids))));
}

export function loadPendingUploads(): Monograph[] {
  return safeParse<Monograph[]>(localStorage.getItem(KEYS.PENDING_UPLOADS), []);
}

export function savePendingUploads(items: Monograph[]): void {
  localStorage.setItem(KEYS.PENDING_UPLOADS, JSON.stringify(items));
}

export function loadCatalogCache(): Monograph[] {
  return safeParse<Monograph[]>(localStorage.getItem(KEYS.CATALOG_CACHE), []);
}

export function saveCatalogCache(items: Monograph[]): void {
  localStorage.setItem(KEYS.CATALOG_CACHE, JSON.stringify(items));
}

export function loadLastSync(): string | null {
  return localStorage.getItem(KEYS.LAST_SYNC);
}

export function saveLastSync(iso: string): void {
  localStorage.setItem(KEYS.LAST_SYNC, iso);
}

export function clearOfflineCache(): void {
  localStorage.removeItem(KEYS.OFFLINE_MONOGRAPHS);
  localStorage.removeItem(KEYS.BOOKMARK_IDS);
}

export function estimateStorageBytes(): number {
  let total = 0;
  for (const key of Object.values(KEYS)) {
    const val = localStorage.getItem(key);
    if (val) total += val.length * 2; // approx UTF-16 byte size
  }
  return total;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export interface BackupEnvelope {
  format: 'mufradat-encyclopedia-backup';
  version: 1;
  exportedAt: string;
  recordCount: number;
  monographs: Monograph[];
}

export function exportMonographsToJson(monographs: Monograph[], filename: string): void {
  const payload: BackupEnvelope = {
    format: 'mufradat-encyclopedia-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    recordCount: monographs.length,
    monographs,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function validateImportedBackup(rawText: string): Monograph[] {
  const parsed = JSON.parse(rawText) as unknown;
  let records: unknown[] = [];
  if (Array.isArray(parsed)) {
    records = parsed;
  } else if (
    parsed &&
    typeof parsed === 'object' &&
    'monographs' in parsed &&
    Array.isArray((parsed as { monographs: unknown }).monographs)
  ) {
    records = (parsed as { monographs: unknown[] }).monographs;
  } else {
    throw new Error('Unrecognized backup format. Expected a Mufradat JSON backup file.');
  }

  const valid: Monograph[] = [];
  for (const item of records) {
    if (!item || typeof item !== 'object') continue;
    const m = item as Partial<Monograph>;
    if (
      typeof m.id === 'string' &&
      VALIDATION_LIMITS.ID_PATTERN.test(m.id) &&
      typeof m.englishName === 'string' &&
      m.englishName.trim().length > 0 &&
      typeof m.urduName === 'string' &&
      typeof m.scientificName === 'string' &&
      typeof m.category === 'string' &&
      typeof m.mizajKey === 'string'
    ) {
      valid.push({
        ...(m as Monograph),
        urduTransliteration: m.urduTransliteration || m.englishName,
        accessionCode: m.accessionCode || `IMP-${m.id.slice(0, 6).toUpperCase()}`,
        mizajLabel: m.mizajLabel || m.mizajKey,
        evidenceLevel: m.evidenceLevel || 'traditional-only',
        verificationStatus: m.verificationStatus === 'verified-primary' ? 'partially-verified' : (m.verificationStatus || 'draft'),
        isSampleData: Boolean(m.isSampleData),
        visibility: m.visibility === 'private' ? 'private' : 'public',
        _syncState: 'pending-upload',
      });
    }
  }

  if (valid.length === 0) {
    throw new Error('No valid monograph entries were found in the imported file.');
  }
  return valid;
}
