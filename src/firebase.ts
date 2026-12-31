import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  type Monograph,
  sanitizeList,
  sanitizeString,
  VALIDATION_LIMITS,
} from './types/monograph';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration (client appears offline).');
      return false;
    }
    return true;
  }
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

function formatTimestamp(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    return (val as Timestamp).toDate().toISOString();
  }
  return undefined;
}

function toFirestoreMonographPayload(m: Monograph, ownerId: string, isCreate: boolean) {
  const base: Record<string, unknown> = {
    id: sanitizeString(m.id, VALIDATION_LIMITS.ID_MAX),
    accessionCode: sanitizeString(m.accessionCode, VALIDATION_LIMITS.ACCESSION_MAX),
    englishName: sanitizeString(m.englishName, VALIDATION_LIMITS.NAME_MAX),
    urduName: sanitizeString(m.urduName, VALIDATION_LIMITS.NAME_MAX),
    urduTransliteration: sanitizeString(m.urduTransliteration, VALIDATION_LIMITS.NAME_MAX),
    arabicName: sanitizeString(m.arabicName || '', VALIDATION_LIMITS.NAME_MAX),
    arabicTransliteration: sanitizeString(m.arabicTransliteration || '', VALIDATION_LIMITS.NAME_MAX),
    persianName: sanitizeString(m.persianName || '', VALIDATION_LIMITS.NAME_MAX),
    scientificName: sanitizeString(m.scientificName, VALIDATION_LIMITS.SCIENTIFIC_MAX),
    family: sanitizeString(m.family || '', VALIDATION_LIMITS.FAMILY_MAX),
    category: m.category,
    partUsed: sanitizeString(m.partUsed || '', VALIDATION_LIMITS.PART_USED_MAX),
    pansarNames: sanitizeList(m.pansarNames || [], VALIDATION_LIMITS.PANSAR_MAX_ITEMS, 80),
    synonyms: sanitizeList(m.synonyms || [], VALIDATION_LIMITS.SYNONYMS_MAX_ITEMS, 80),
    mizajKey: m.mizajKey,
    mizajLabel: sanitizeString(m.mizajLabel, VALIDATION_LIMITS.MIZAJ_LABEL_MAX),
    mizajDegree: sanitizeString(m.mizajDegree || '', VALIDATION_LIMITS.MIZAJ_DEGREE_MAX),
    mizajAdviaNotes: sanitizeString(m.mizajAdviaNotes || '', VALIDATION_LIMITS.MIZAJ_NOTES_MAX),
    afal: sanitizeList(m.afal || [], VALIDATION_LIMITS.AFAL_MAX_ITEMS, 120),
    istemalat: sanitizeList(m.istemalat || [], VALIDATION_LIMITS.ISTEMALAT_MAX_ITEMS, 160),
    miqdarKhorak: sanitizeString(m.miqdarKhorak || '', VALIDATION_LIMITS.DOSAGE_MAX),
    islah: sanitizeString(m.islah || '', VALIDATION_LIMITS.ISLAH_MAX),
    musleh: sanitizeString(m.musleh || '', VALIDATION_LIMITS.MUSLEH_MAX),
    badal: sanitizeString(m.badal || '', VALIDATION_LIMITS.BADAL_MAX),
    muzirAsrat: sanitizeString(m.muzirAsrat || '', VALIDATION_LIMITS.MUZIR_MAX),
    contraindications: sanitizeString(m.contraindications || '', VALIDATION_LIMITS.CONTRAINDICATIONS_MAX),
    evidenceLevel: m.evidenceLevel,
    constituents: sanitizeList(m.constituents || [], VALIDATION_LIMITS.CONSTITUENTS_MAX_ITEMS, 120),
    pharmacology: sanitizeString(m.pharmacology || '', VALIDATION_LIMITS.PHARMACOLOGY_MAX),
    clinicalSummary: sanitizeString(m.clinicalSummary || '', VALIDATION_LIMITS.CLINICAL_MAX),
    safetyEvidence: sanitizeString(m.safetyEvidence || '', VALIDATION_LIMITS.SAFETY_MAX),
    drugInteractions: sanitizeList(m.drugInteractions || [], VALIDATION_LIMITS.INTERACTIONS_MAX_ITEMS, 160),
    classicalReferences: sanitizeList(m.classicalReferences || [], VALIDATION_LIMITS.CLASSICAL_REFS_MAX_ITEMS, 240),
    scientificReferences: sanitizeList(m.scientificReferences || [], VALIDATION_LIMITS.SCIENTIFIC_REFS_MAX_ITEMS, 260),
    verificationStatus:
      m.verificationStatus === 'verified-primary' ? 'partially-verified' : m.verificationStatus,
    isSampleData: Boolean(m.isSampleData),
    visibility: m.visibility,
    imageUrl: sanitizeString(m.imageUrl || '', VALIDATION_LIMITS.IMAGE_URL_MAX),
    summary: sanitizeString(m.summary || '', VALIDATION_LIMITS.SUMMARY_MAX),
    ownerId,
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    base.createdAt = serverTimestamp();
  }
  return base;
}

export async function fetchPublicMonographs(maxCount = 1500): Promise<Monograph[]> {
  const path = 'monographs';
  try {
    const q = query(
      collection(db, path),
      where('visibility', '==', 'public'),
      limit(maxCount)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        ...(data as Monograph),
        id: d.id,
        createdAt: formatTimestamp(data.createdAt),
        updatedAt: formatTimestamp(data.updatedAt),
        _syncState: 'synced',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchUserPrivateMonographs(uid: string): Promise<Monograph[]> {
  const path = 'monographs';
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        ...(data as Monograph),
        id: d.id,
        createdAt: formatTimestamp(data.createdAt),
        updatedAt: formatTimestamp(data.updatedAt),
        _syncState: 'synced',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveMonographToCloud(monograph: Monograph, uid: string): Promise<void> {
  const docPath = `monographs/${monograph.id}`;
  try {
    const ref = doc(db, 'monographs', monograph.id);
    const payload = toFirestoreMonographPayload(monograph, uid, true);
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function updateMonographInCloud(monograph: Monograph, uid: string): Promise<void> {
  const docPath = `monographs/${monograph.id}`;
  try {
    const ref = doc(db, 'monographs', monograph.id);
    const payload = toFirestoreMonographPayload(monograph, uid, false);
    await setDoc(ref, payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteMonographFromCloud(monographId: string): Promise<void> {
  const docPath = `monographs/${monographId}`;
  try {
    await deleteDoc(doc(db, 'monographs', monographId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function fetchCloudBookmarks(uid: string): Promise<string[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudBookmark(uid: string, monographId: string): Promise<void> {
  const path = `users/${uid}/bookmarks/${monographId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'bookmarks', monographId), {
      monographId,
      userId: uid,
      savedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeCloudBookmark(uid: string, monographId: string): Promise<void> {
  const path = `users/${uid}/bookmarks/${monographId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', monographId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export const FIREBASE_META = {
  projectId: firebaseConfig.projectId,
  databaseId: firebaseConfig.firestoreDatabaseId,
};
