import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  limit,
  getDocs,
  onSnapshot,
  runTransaction,
  getDocFromServer,
  serverTimestamp,
  writeBatch,
  Timestamp
} from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';
import {
  UserTravelPreferences,
  AiTravelItinerary,
  CoachClass,
  BerthPreference,
  QuotaType,
  BookedTicket,
  SeatAlert,
  SavedMasterPassenger,
  Station,
  SeatInfo,
  LiveTrainStatus,
  Passenger,
  PaymentDetails,
  UserProfile
} from './types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Validate connection to Firestore on boot as required
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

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

function logSnapshotError(
  error: unknown,
  operationType: OperationType,
  path: string,
  onError?: (err: unknown) => void
) {
  try {
    handleFirestoreError(error, operationType, path);
  } catch (wrapped) {
    onError?.(wrapped);
  }
}

// Validation constants synchronized with firebase-blueprint.json & firestore.rules
const ID_REGEX = /^[a-zA-Z0-9_\-]+$/;
const PNR_REGEX = /^[0-9]{10}$/;

function sanitizeSafeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120);
  return cleaned.length > 0 && ID_REGEX.test(cleaned) ? cleaned : `id_${Date.now()}`;
}

function cleanStr(val: string | undefined, fallback: string, minLen: number, maxLen: number): string {
  const trimmed = (val || fallback).trim();
  const base = trimmed.length >= minLen ? trimmed : fallback;
  return base.slice(0, maxLen);
}

function timestampToIso(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toISOString();
  }
  if (ts && typeof ts === 'object' && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

function timestampToMs(ts: unknown): number {
  if (ts instanceof Timestamp) {
    return ts.toMillis();
  }
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as { toMillis: () => number }).toMillis === 'function') {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export function isVerifiedCloudUser(user: FirebaseUser | null | undefined): user is FirebaseUser {
  return Boolean(user && user.uid && user.emailVerified);
}

export function makeSeatInventoryDocId(trainNumber: string, journeyDate: string, coachName: string): string {
  return sanitizeSafeId(`${trainNumber}_${journeyDate}_${coachName}`.toUpperCase());
}

export interface GoogleSignInResult {
  user: FirebaseUser | null;
  errorCode: string | null;
  errorMessage: string | null;
  cancelled?: boolean;
}

function mapGoogleAuthError(err: unknown): { code: string; message: string; cancelled: boolean } {
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code || 'auth/unknown')
      : 'auth/unknown';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return {
        code,
        message: 'Google Sign-In popup was closed before finishing. Click Continue with Google to try again.',
        cancelled: true,
      };
    case 'auth/cancelled-popup-request':
      return {
        code,
        message: 'A Google Sign-In window is already open. Complete or close it and try again.',
        cancelled: true,
      };
    case 'auth/popup-blocked':
      return {
        code,
        message: 'Your browser blocked the Google Sign-In popup. Please allow popups for this site and retry.',
        cancelled: false,
      };
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' && window.location?.hostname
        ? window.location.hostname
        : 'this domain';
      return {
        code,
        message: `Domain "${host}" is not authorized in Firebase Authentication yet. Add it in Firebase Console → Authentication → Settings → Authorized domains, or continue in Guest Local mode.`,
        cancelled: false,
      };
    }
    case 'auth/network-request-failed':
      return {
        code,
        message: 'Network error while contacting Google. Check your internet connection or use Guest Local mode.',
        cancelled: false,
      };
    case 'auth/account-exists-with-different-credential':
      return {
        code,
        message: 'An account already exists with this email using a different sign-in method.',
        cancelled: false,
      };
    default:
      return {
        code,
        message: 'Google Sign-In could not be completed right now. Please retry or continue in Guest Local mode.',
        cancelled: false,
      };
  }
}

export async function signInWithGoogleDetailed(): Promise<GoogleSignInResult> {
  try {
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    const result = await signInWithPopup(auth, googleProvider);
    return {
      user: result.user,
      errorCode: null,
      errorMessage: null,
      cancelled: false,
    };
  } catch (err) {
    const mapped = mapGoogleAuthError(err);
    console.warn('Google sign-in warning:', mapped.code, err);
    return {
      user: null,
      errorCode: mapped.code,
      errorMessage: mapped.message,
      cancelled: mapped.cancelled,
    };
  }
}

export async function signInWithGoogleFirebase(): Promise<FirebaseUser | null> {
  const res = await signInWithGoogleDetailed();
  return res.user;
}

export async function signOutFirebaseUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (err) {
    console.warn('Firebase sign out warning:', err);
  }
}

export { onAuthStateChanged };
export type { FirebaseUser };

// Local storage fallback keys
const LOCAL_PREFS_KEY = 'irctc_ai_travel_preferences';
const LOCAL_ITINERARIES_KEY = 'irctc_ai_saved_itineraries';
const LOCAL_CHAT_KEY = 'irctc_ai_chat_history';

export const DEFAULT_TRAVEL_PREFERENCES: UserTravelPreferences = {
  preferredClass: '3A',
  preferredBerth: 'LB',
  travelStyle: 'FASTEST',
  dietaryPreference: 'VEG',
  favoriteRoute: 'NDLS-BSB',
};

export interface CloudChatMessage {
  id: string;
  sender: 'USER' | 'AI';
  text: string;
  routeContext: string;
  timestamp: string;
  createdAtMs: number;
  syncedToFirebase: boolean;
}

export interface LiveTrainStateRecord {
  trainNumber: string;
  trainName: string;
  currentStation: string;
  currentStationCode: string;
  nextStation: string;
  nextStationCode: string;
  delayMinutes: number;
  currentSpeedKmH: number;
  platformNumber: string;
  distanceCoveredKm: number;
  totalDistanceKm: number;
  bookedSeatsCount: number;
  dynamicSurgeInr: number;
  statusMessage: string;
  lastUpdatedLabel: string;
  updatedAtIso: string;
}

export interface CoachSeatInventoryRecord {
  trainNumber: string;
  journeyDate: string;
  coachName: string;
  occupiedSeats: number[];
  revision: number;
  updatedAtIso: string;
}

// =========================================================================
// 1. LOCAL HELPERS (Guest Fallback)
// =========================================================================

export function getLocalTravelPreferences(): UserTravelPreferences {
  try {
    const raw = localStorage.getItem(LOCAL_PREFS_KEY);
    if (raw) {
      return { ...DEFAULT_TRAVEL_PREFERENCES, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn(e);
  }
  return DEFAULT_TRAVEL_PREFERENCES;
}

export function getLocalSavedItineraries(): AiTravelItinerary[] {
  try {
    const raw = localStorage.getItem(LOCAL_ITINERARIES_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn(e);
  }
  return [];
}

export function getLocalChatMessages(): CloudChatMessage[] {
  try {
    const raw = localStorage.getItem(LOCAL_CHAT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((m, idx) => ({
      id: m.id || `local_${idx}`,
      sender: m.sender === 'USER' ? 'USER' : 'AI',
      text: String(m.text || ''),
      routeContext: String(m.routeContext || 'NDLS-BSB'),
      timestamp: m.timestamp
        ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAtMs: m.timestamp ? Date.parse(m.timestamp) || idx : idx,
      syncedToFirebase: false,
    }));
  } catch (e) {
    console.warn(e);
    return [];
  }
}

// =========================================================================
// 2. USER PROFILE & E-WALLET (Private, Real-Time)
// =========================================================================

export async function ensureUserProfileInCloud(profile: UserProfile): Promise<void> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return;

  const uid = sanitizeSafeId(currentUser.uid);
  const path = `userProfiles/${uid}`;
  const ref = doc(db, 'userProfiles', uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        userId: currentUser.uid,
        fullName: cleanStr(currentUser.displayName || profile.fullName, 'IRCTC Passenger', 1, 100),
        username: cleanStr(profile.username || currentUser.email?.split('@')[0], 'rail_user', 1, 64),
        mobile: cleanStr(profile.mobile, '+91 98765 43210', 5, 24),
        walletBalance: Math.min(15000, Math.max(0, Number(profile.walletBalance) || 5000)),
        aadhaarVerified: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: Partial<UserProfile> & { walletBalance: number }) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeUid = sanitizeSafeId(uid);
  const path = `userProfiles/${safeUid}`;
  return onSnapshot(
    doc(db, 'userProfiles', safeUid),
    (snap) => {
      if (!snap.exists()) return;
      const d = snap.data();
      onData({
        fullName: String(d.fullName || 'IRCTC Passenger'),
        username: String(d.username || 'rail_user'),
        mobile: String(d.mobile || '+91 98765 43210'),
        walletBalance: Number(d.walletBalance ?? 0),
        aadhaarVerified: Boolean(d.aadhaarVerified),
      });
    },
    (err) => logSnapshotError(err, OperationType.GET, path, onError)
  );
}

export async function topUpWalletInCloud(amountInr: number): Promise<number | null> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return null;
  const safeDelta = Math.min(25000, Math.max(100, Math.round(amountInr)));
  const uid = sanitizeSafeId(currentUser.uid);
  const path = `userProfiles/${uid}`;
  const ref = doc(db, 'userProfiles', uid);
  try {
    const newBalance = await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      const current = snap.exists() ? Number(snap.data().walletBalance || 0) : 0;
      const next = Math.min(500000, Number((current + safeDelta).toFixed(2)));
      if (snap.exists()) {
        tx.update(ref, {
          walletBalance: next,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(ref, {
          userId: currentUser.uid,
          fullName: cleanStr(currentUser.displayName || undefined, 'IRCTC Passenger', 1, 100),
          username: cleanStr(currentUser.email?.split('@')[0], 'rail_user', 1, 64),
          mobile: '+91 98765 43210',
          walletBalance: Math.min(15000, next),
          aadhaarVerified: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      return next;
    });
    return newBalance;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// =========================================================================
// 3. TRAVEL PREFERENCES (Private, Real-Time)
// =========================================================================

export function subscribeTravelPreferences(
  uid: string,
  onData: (prefs: UserTravelPreferences) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeUid = sanitizeSafeId(uid);
  const path = `travelPreferences/${safeUid}`;
  return onSnapshot(
    doc(db, 'travelPreferences', safeUid),
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const cloudPrefs: UserTravelPreferences = {
        preferredClass: (data.preferredClass as CoachClass) || DEFAULT_TRAVEL_PREFERENCES.preferredClass,
        preferredBerth: (data.preferredBerth as BerthPreference) || DEFAULT_TRAVEL_PREFERENCES.preferredBerth,
        travelStyle: data.travelStyle || DEFAULT_TRAVEL_PREFERENCES.travelStyle,
        dietaryPreference: data.dietaryPreference || DEFAULT_TRAVEL_PREFERENCES.dietaryPreference,
        favoriteRoute: data.favoriteRoute || DEFAULT_TRAVEL_PREFERENCES.favoriteRoute,
      };
      try {
        localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(cloudPrefs));
      } catch {}
      onData(cloudPrefs);
    },
    (err) => logSnapshotError(err, OperationType.GET, path, onError)
  );
}

export async function loadUserTravelPreferences(): Promise<{
  prefs: UserTravelPreferences;
  syncedFromCloud: boolean;
}> {
  const localPrefs = getLocalTravelPreferences();
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return { prefs: localPrefs, syncedFromCloud: false };
  }

  const uid = sanitizeSafeId(currentUser.uid);
  const path = `travelPreferences/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'travelPreferences', uid));
    if (snap.exists()) {
      const data = snap.data();
      const cloudPrefs: UserTravelPreferences = {
        preferredClass: (data.preferredClass as CoachClass) || localPrefs.preferredClass,
        preferredBerth: (data.preferredBerth as BerthPreference) || localPrefs.preferredBerth,
        travelStyle: data.travelStyle || localPrefs.travelStyle,
        dietaryPreference: data.dietaryPreference || localPrefs.dietaryPreference,
        favoriteRoute: data.favoriteRoute || localPrefs.favoriteRoute,
      };
      localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(cloudPrefs));
      return { prefs: cloudPrefs, syncedFromCloud: true };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
  return { prefs: localPrefs, syncedFromCloud: false };
}

export async function saveUserTravelPreferences(
  prefs: UserTravelPreferences
): Promise<{ syncedToCloud: boolean }> {
  const sanitizedPrefs: UserTravelPreferences = {
    preferredClass: prefs.preferredClass,
    preferredBerth: prefs.preferredBerth,
    travelStyle: prefs.travelStyle,
    dietaryPreference: prefs.dietaryPreference,
    favoriteRoute: cleanStr(prefs.favoriteRoute, 'NDLS-BSB', 3, 32),
  };

  try {
    localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(sanitizedPrefs));
  } catch (e) {
    console.warn(e);
  }

  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return { syncedToCloud: false };
  }

  const uid = sanitizeSafeId(currentUser.uid);
  const path = `travelPreferences/${uid}`;
  const docRef = doc(db, 'travelPreferences', uid);

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, {
        preferredClass: sanitizedPrefs.preferredClass,
        preferredBerth: sanitizedPrefs.preferredBerth,
        travelStyle: sanitizedPrefs.travelStyle,
        dietaryPreference: sanitizedPrefs.dietaryPreference,
        favoriteRoute: sanitizedPrefs.favoriteRoute,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        userId: currentUser.uid,
        preferredClass: sanitizedPrefs.preferredClass,
        preferredBerth: sanitizedPrefs.preferredBerth,
        travelStyle: sanitizedPrefs.travelStyle,
        dietaryPreference: sanitizedPrefs.dietaryPreference,
        favoriteRoute: sanitizedPrefs.favoriteRoute,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { syncedToCloud: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// 4. SAVED ITINERARIES (Private, Real-Time)
// =========================================================================

export function subscribeSavedItineraries(
  uid: string,
  onData: (items: AiTravelItinerary[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'savedItineraries';
  const q = query(
    collection(db, path),
    where('userId', '==', uid),
    limit(30)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: Array<AiTravelItinerary & { _ms: number }> = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        if (d.status !== 'ARCHIVED') {
          items.push({
            id: docSnap.id,
            title: d.title,
            fromStationCode: d.fromStationCode,
            toStationCode: d.toStationCode,
            trainNumber: d.trainNumber,
            trainName: d.trainName,
            daysCount: d.daysCount,
            travelTheme: d.travelTheme,
            itineraryMarkdown: d.itineraryMarkdown,
            days: [],
            packingAndStationTips: [],
            estimatedLocalBudgetInr: 0,
            createdAt: timestampToIso(d.createdAt),
            syncedToFirebase: true,
            _ms: timestampToMs(d.createdAt),
          });
        }
      });
      items.sort((a, b) => b._ms - a._ms);
      onData(items.map(({ _ms, ...rest }) => rest));
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function loadSavedItinerariesFromCloud(): Promise<{
  itineraries: AiTravelItinerary[];
  syncedFromCloud: boolean;
}> {
  const localList = getLocalSavedItineraries();
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return { itineraries: localList, syncedFromCloud: false };
  }

  const path = 'savedItineraries';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', currentUser.uid),
      limit(30)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const cloudItems: AiTravelItinerary[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        if (d.status !== 'ARCHIVED') {
          cloudItems.push({
            id: docSnap.id,
            title: d.title,
            fromStationCode: d.fromStationCode,
            toStationCode: d.toStationCode,
            trainNumber: d.trainNumber,
            trainName: d.trainName,
            daysCount: d.daysCount,
            travelTheme: d.travelTheme,
            itineraryMarkdown: d.itineraryMarkdown,
            days: [],
            packingAndStationTips: [],
            estimatedLocalBudgetInr: 0,
            createdAt: timestampToIso(d.createdAt),
            syncedToFirebase: true,
          });
        }
      });
      if (cloudItems.length > 0) {
        return { itineraries: cloudItems, syncedFromCloud: true };
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }

  return { itineraries: localList, syncedFromCloud: false };
}

export async function saveItineraryToCloudAndLocal(
  itinerary: AiTravelItinerary
): Promise<{ savedItinerary: AiTravelItinerary; syncedToCloud: boolean }> {
  const safeId = sanitizeSafeId(itinerary.id || `itin_${Date.now()}`);
  const updatedLocal = [
    { ...itinerary, id: safeId },
    ...getLocalSavedItineraries().filter((i) => i.id !== safeId),
  ].slice(0, 15);

  try {
    localStorage.setItem(LOCAL_ITINERARIES_KEY, JSON.stringify(updatedLocal));
  } catch (e) {
    console.warn(e);
  }

  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return {
      savedItinerary: { ...itinerary, id: safeId, syncedToFirebase: false },
      syncedToCloud: false,
    };
  }

  const path = `savedItineraries/${safeId}`;
  try {
    await setDoc(doc(db, 'savedItineraries', safeId), {
      userId: currentUser.uid,
      title: cleanStr(itinerary.title, 'Indian Railways Itinerary', 2, 160),
      fromStationCode: cleanStr(itinerary.fromStationCode, 'NDLS', 2, 10),
      toStationCode: cleanStr(itinerary.toStationCode, 'BSB', 2, 10),
      trainNumber: cleanStr(itinerary.trainNumber, '22436', 3, 12),
      trainName: cleanStr(itinerary.trainName, 'Vande Bharat Express', 2, 100),
      daysCount: Math.min(14, Math.max(1, Math.round(itinerary.daysCount || 3))),
      travelTheme: itinerary.travelTheme || 'HERITAGE',
      itineraryMarkdown: cleanStr(itinerary.itineraryMarkdown, 'Detailed Indian Railways itinerary plan.', 10, 9000),
      status: 'ACTIVE',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      savedItinerary: { ...itinerary, id: safeId, syncedToFirebase: true },
      syncedToCloud: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function archiveItineraryInCloud(itineraryId: string): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(itineraryId);
  const path = `savedItineraries/${safeId}`;
  try {
    await updateDoc(doc(db, 'savedItineraries', safeId), {
      status: 'ARCHIVED',
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// =========================================================================
// 5. RAIL SAATHI AI CHAT MESSAGES (Private, Real-Time)
// =========================================================================

export function subscribeAiChatMessages(
  uid: string,
  onData: (messages: CloudChatMessage[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'aiChatMessages';
  const q = query(
    collection(db, path),
    where('userId', '==', uid),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: CloudChatMessage[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const ms = timestampToMs(d.createdAt);
        items.push({
          id: docSnap.id,
          sender: d.sender === 'USER' ? 'USER' : 'AI',
          text: String(d.text || ''),
          routeContext: String(d.routeContext || 'NDLS-BSB'),
          timestamp: new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          createdAtMs: ms,
          syncedToFirebase: true,
        });
      });
      items.sort((a, b) => a.createdAtMs - b.createdAtMs);
      onData(items);
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function saveChatMessageToCloud(params: {
  id: string;
  sender: 'USER' | 'AI';
  text: string;
  routeContext: string;
}): Promise<boolean> {
  try {
    const existingRaw = localStorage.getItem(LOCAL_CHAT_KEY);
    const list = existingRaw ? JSON.parse(existingRaw) : [];
    list.push({ ...params, timestamp: new Date().toISOString() });
    localStorage.setItem(LOCAL_CHAT_KEY, JSON.stringify(list.slice(-30)));
  } catch (e) {
    console.warn(e);
  }

  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return false;
  }

  const safeId = sanitizeSafeId(params.id);
  const path = `aiChatMessages/${safeId}`;
  try {
    await setDoc(doc(db, 'aiChatMessages', safeId), {
      userId: currentUser.uid,
      sender: params.sender,
      text: cleanStr(params.text, 'Rail Saathi message', 1, 7900),
      routeContext: cleanStr(params.routeContext, 'NDLS-BSB', 1, 64),
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function clearAiChatMessagesInCloud(): Promise<void> {
  try {
    localStorage.removeItem(LOCAL_CHAT_KEY);
  } catch {}
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return;
  const path = 'aiChatMessages';
  try {
    const q = query(collection(db, path), where('userId', '==', currentUser.uid), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return;
    const batch = writeBatch(db);
    snap.forEach((docSnap) => batch.delete(docSnap.ref));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================================
// 6. BOOKED TICKETS & PNR (Private, Real-Time)
// =========================================================================

function mapBookedTicketToDoc(userId: string, ticket: BookedTicket) {
  const safePnr = PNR_REGEX.test(ticket.pnrNumber)
    ? ticket.pnrNumber
    : `${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  const sanitizedPassengers = (ticket.passengers || []).slice(0, 6).map((p, idx) => ({
    id: cleanStr(p.id, `p_${idx}`, 1, 64),
    fullName: cleanStr(p.fullName, 'Passenger', 1, 100),
    age: Math.min(120, Math.max(1, Math.round(Number(p.age) || 30))),
    gender: p.gender || 'MALE',
    berthPreference: p.berthPreference || 'NONE',
    foodPreference: p.foodPreference || 'VEG',
    allocatedCoach: cleanStr(p.allocatedCoach, `${ticket.coachClass}1`, 1, 10),
    allocatedSeat: Number(p.allocatedSeat || 20 + idx),
    allocatedBerth: p.allocatedBerth || p.berthPreference || 'LB',
    bookingStatus: cleanStr(p.bookingStatus, 'CNF', 1, 32),
    currentStatus: cleanStr(p.currentStatus, 'CNF', 1, 64),
  }));

  const paymentMethod = ticket.payment?.method || 'IPAY_UPI';
  const totalPaid = Math.min(
    250000,
    Math.max(0, Number(ticket.payment?.totalPaid ?? (ticket as unknown as { totalFare?: number }).totalFare ?? 0))
  );

  return {
    userId,
    pnrNumber: safePnr,
    trainNumber: cleanStr(ticket.trainNumber, '22436', 3, 12),
    trainName: cleanStr(ticket.trainName, 'Express Train', 2, 120),
    fromStationCode: cleanStr(ticket.fromStation?.code, 'NDLS', 2, 10),
    fromStationName: cleanStr(ticket.fromStation?.name, 'New Delhi', 2, 100),
    fromCity: cleanStr(ticket.fromStation?.city, 'New Delhi', 1, 64),
    fromState: cleanStr(ticket.fromStation?.state, 'Delhi', 1, 64),
    toStationCode: cleanStr(ticket.toStation?.code, 'BSB', 2, 10),
    toStationName: cleanStr(ticket.toStation?.name, 'Varanasi Jn', 2, 100),
    toCity: cleanStr(ticket.toStation?.city, 'Varanasi', 1, 64),
    toState: cleanStr(ticket.toStation?.state, 'Uttar Pradesh', 1, 64),
    journeyDate: cleanStr(ticket.journeyDate, new Date().toISOString().split('T')[0], 8, 16),
    departureTime: cleanStr(ticket.departureTime, '06:00 AM', 2, 20),
    arrivalTime: cleanStr(ticket.arrivalTime, '02:00 PM', 2, 20),
    duration: cleanStr(ticket.duration, '8h 00m', 2, 24),
    coachClass: ticket.coachClass || 'CC',
    quota: ticket.quota || 'GN',
    passengers: sanitizedPassengers.length > 0 ? sanitizedPassengers : [{
      id: 'p_0',
      fullName: 'Passenger',
      age: 30,
      gender: 'MALE',
      berthPreference: 'NONE',
      foodPreference: 'VEG',
      allocatedCoach: `${ticket.coachClass}1`,
      allocatedSeat: 20,
      allocatedBerth: 'LB',
      bookingStatus: 'CNF',
      currentStatus: 'CNF',
    }],
    totalPaid,
    paymentMethod,
    transactionId: cleanStr(ticket.transactionId || ticket.payment?.transactionId, `TXN_${Date.now()}`, 3, 64),
    platformNumber: cleanStr(ticket.platformNumber, '1', 1, 8),
    coachPosition: cleanStr(ticket.coachPosition, 'Engine -> C1 -> C2 -> Guard', 2, 180),
    chartStatus: ticket.chartStatus || 'CHART_PREPARED',
    isTatkal: Boolean(ticket.isTatkal),
    status: 'CONFIRMED' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function mapDocToBookedTicket(id: string, d: Record<string, any>): BookedTicket & { _ms: number; cloudSynced: boolean; ticketStatus: 'CONFIRMED' | 'CANCELLED' } {
  const ms = timestampToMs(d.createdAt);
  const totalPaid = Number(d.totalPaid || 0);
  const payment: PaymentDetails = {
    method: d.paymentMethod || 'IPAY_UPI',
    transactionId: String(d.transactionId || ''),
    paymentTime: timestampToIso(d.createdAt),
    status: 'SUCCESS',
    amount: totalPaid,
    convenienceFee: 0,
    travelInsuranceFee: 0,
    gstAmount: 0,
    totalPaid,
  };
  return {
    id,
    pnrNumber: String(d.pnrNumber),
    transactionId: String(d.transactionId || ''),
    trainNumber: String(d.trainNumber),
    trainName: String(d.trainName),
    fromStation: {
      code: String(d.fromStationCode),
      name: String(d.fromStationName),
      city: String(d.fromCity),
      state: String(d.fromState),
    },
    toStation: {
      code: String(d.toStationCode),
      name: String(d.toStationName),
      city: String(d.toCity),
      state: String(d.toState),
    },
    journeyDate: String(d.journeyDate),
    departureTime: String(d.departureTime),
    arrivalTime: String(d.arrivalTime),
    duration: String(d.duration),
    coachClass: (d.coachClass as CoachClass) || 'CC',
    quota: (d.quota as QuotaType) || 'GN',
    passengers: Array.isArray(d.passengers) ? (d.passengers as Passenger[]) : [],
    payment,
    platformNumber: String(d.platformNumber || '1'),
    chartStatus: d.chartStatus === 'CHART_NOT_PREPARED' ? 'CHART_NOT_PREPARED' : 'CHART_PREPARED',
    bookingDate: String(d.journeyDate),
    bookingTimestamp: ms,
    coachPosition: String(d.coachPosition || 'Engine -> C1 -> Guard'),
    isTatkal: Boolean(d.isTatkal),
    isSavedOffline: true,
    _ms: ms,
    cloudSynced: true,
    ticketStatus: d.status === 'CANCELLED' ? 'CANCELLED' : 'CONFIRMED',
  };
}

export function subscribeBookedTickets(
  uid: string,
  onData: (tickets: BookedTicket[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'bookedTickets';
  const q = query(collection(db, path), where('userId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: Array<BookedTicket & { _ms: number }> = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        if (d.status !== 'CANCELLED') {
          items.push(mapDocToBookedTicket(docSnap.id, d));
        }
      });
      items.sort((a, b) => b._ms - a._ms);
      onData(items.map(({ _ms, ...rest }) => rest));
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function cancelTicketInCloud(ticketId: string): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(ticketId);
  const path = `bookedTickets/${safeId}`;
  try {
    await updateDoc(doc(db, 'bookedTickets', safeId), {
      status: 'CANCELLED',
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteTicketFromCloud(ticketId: string): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(ticketId);
  const path = `bookedTickets/${safeId}`;
  try {
    await deleteDoc(doc(db, 'bookedTickets', safeId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================================
// 7. SHARED COACH SEAT INVENTORY & ATOMIC BOOKING TRANSACTION
// =========================================================================

export function subscribeCoachSeatInventory(
  trainNumber: string,
  journeyDate: string,
  coachName: string,
  onData: (inventory: CoachSeatInventoryRecord | null) => void,
  onError?: (err: unknown) => void
): () => void {
  const invId = makeSeatInventoryDocId(trainNumber, journeyDate, coachName);
  const path = `trainSeatInventory/${invId}`;
  return onSnapshot(
    doc(db, 'trainSeatInventory', invId),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      const d = snap.data();
      onData({
        trainNumber: String(d.trainNumber),
        journeyDate: String(d.journeyDate),
        coachName: String(d.coachName),
        occupiedSeats: Array.isArray(d.occupiedSeats)
          ? d.occupiedSeats.filter((n: unknown): n is number => typeof n === 'number')
          : [],
        revision: Number(d.revision || 1),
        updatedAtIso: timestampToIso(d.updatedAt),
      });
    },
    (err) => logSnapshotError(err, OperationType.GET, path, onError)
  );
}

export async function bookTicketWithRealTimeTransaction(params: {
  ticket: BookedTicket;
  selectedSeats: SeatInfo[];
  useWallet: boolean;
  totalAmount: number;
  baseSurgeInr?: number;
}): Promise<{ syncedToCloud: boolean; newWalletBalance?: number }> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) {
    return { syncedToCloud: false };
  }

  const uid = sanitizeSafeId(currentUser.uid);
  const safeTicketId = sanitizeSafeId(params.ticket.id || `ticket_${Date.now()}`);
  const ticketRef = doc(db, 'bookedTickets', safeTicketId);
  const profileRef = doc(db, 'userProfiles', uid);
  const trainStateRef = doc(db, 'liveTrainStates', sanitizeSafeId(params.ticket.trainNumber));

  // Group selected seats by coach
  const coachSeatMap = new Map<string, number[]>();
  params.selectedSeats.slice(0, 6).forEach((s) => {
    const arr = coachSeatMap.get(s.coachName) || [];
    if (!arr.includes(s.seatNumber)) arr.push(s.seatNumber);
    coachSeatMap.set(s.coachName, arr);
  });

  const path = `bookedTickets/${safeTicketId}`;
  try {
    const result = await runTransaction(db, async (tx) => {
      // 1. All reads FIRST (Firestore transaction requirement)
      const invReads: Array<{
        coachName: string;
        invId: string;
        seatsToClaim: number[];
        existingSeats: number[];
        existingRevision: number;
        exists: boolean;
      }> = [];

      for (const [coachName, seatsToClaim] of coachSeatMap.entries()) {
        const invId = makeSeatInventoryDocId(params.ticket.trainNumber, params.ticket.journeyDate, coachName);
        const invSnap = await tx.get(doc(db, 'trainSeatInventory', invId));
        const existingSeats: number[] = invSnap.exists() && Array.isArray(invSnap.data().occupiedSeats)
          ? invSnap.data().occupiedSeats.filter((n: unknown): n is number => typeof n === 'number')
          : [];
        const conflicts = seatsToClaim.filter((s) => existingSeats.includes(s));
        if (conflicts.length > 0) {
          throw new Error(
            `SEAT_CONFLICT:Seat ${coachName}-${conflicts.join(', ')} was just booked by another passenger. Please choose another berth.`
          );
        }
        invReads.push({
          coachName,
          invId,
          seatsToClaim,
          existingSeats,
          existingRevision: invSnap.exists() ? Number(invSnap.data().revision || 1) : 0,
          exists: invSnap.exists(),
        });
      }

      const profileSnap = params.useWallet ? await tx.get(profileRef) : null;
      const trainSnap = await tx.get(trainStateRef);

      let nextWalletBalance: number | undefined;
      if (params.useWallet && profileSnap) {
        if (profileSnap.exists()) {
          const bal = Number(profileSnap.data().walletBalance || 0);
          if (bal < params.totalAmount) {
            throw new Error(`WALLET_INSUFFICIENT:Insufficient e-Wallet balance (₹${bal.toFixed(2)}).`);
          }
          nextWalletBalance = Number(Math.max(0, bal - params.totalAmount).toFixed(2));
        }
      }

      // 2. All writes AFTER reads
      for (const inv of invReads) {
        const merged = Array.from(new Set([...inv.existingSeats, ...inv.seatsToClaim]))
          .sort((a, b) => a - b)
          .slice(0, 120);
        const invRef = doc(db, 'trainSeatInventory', inv.invId);
        if (inv.exists) {
          tx.update(invRef, {
            occupiedSeats: merged,
            revision: inv.existingRevision + 1,
            updatedBy: currentUser.uid,
            updatedAt: serverTimestamp(),
          });
        } else {
          tx.set(invRef, {
            trainNumber: cleanStr(params.ticket.trainNumber, '22436', 3, 12),
            journeyDate: cleanStr(params.ticket.journeyDate, new Date().toISOString().split('T')[0], 8, 16),
            coachName: cleanStr(inv.coachName, 'C1', 1, 8),
            occupiedSeats: merged,
            revision: 1,
            updatedBy: currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }

      tx.set(ticketRef, mapBookedTicketToDoc(currentUser.uid, params.ticket));

      if (params.useWallet && nextWalletBalance !== undefined) {
        tx.update(profileRef, {
          walletBalance: nextWalletBalance,
          updatedAt: serverTimestamp(),
        });
      }

      if (trainSnap.exists()) {
        const prevCount = Number(trainSnap.data().bookedSeatsCount || 0);
        const addCount = Math.min(6, Math.max(1, params.ticket.passengers.length));
        const prevSurge = Number(trainSnap.data().dynamicSurgeInr || 0);
        const nextSurge = Math.min(5000, prevSurge + (params.baseSurgeInr ?? 25));
        tx.update(trainStateRef, {
          bookedSeatsCount: Math.min(50000, prevCount + addCount),
          dynamicSurgeInr: nextSurge,
          lastUpdatedLabel: 'Live booking just now',
          updatedBy: currentUser.uid,
          updatedAt: serverTimestamp(),
        });
      }

      return { newWalletBalance: nextWalletBalance };
    });

    return { syncedToCloud: true, newWalletBalance: result.newWalletBalance };
  } catch (error) {
    if (error instanceof Error && (error.message.startsWith('SEAT_CONFLICT:') || error.message.startsWith('WALLET_INSUFFICIENT:'))) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// 8. SEAT ALERTS (Private, Real-Time)
// =========================================================================

export function subscribeSeatAlerts(
  uid: string,
  onData: (alerts: SeatAlert[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'seatAlerts';
  const q = query(collection(db, path), where('userId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: Array<SeatAlert & { _ms: number }> = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          trainNumber: String(d.trainNumber),
          trainName: String(d.trainName),
          fromStationCode: String(d.fromStationCode),
          toStationCode: String(d.toStationCode),
          journeyDate: String(d.journeyDate),
          coachClass: (d.coachClass as CoachClass) || 'CC',
          quota: (d.quota as QuotaType) || 'GN',
          thresholdSeats: Number(d.thresholdSeats || 1),
          createdAt: new Date(timestampToMs(d.createdAt)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isActive: Boolean(d.isActive),
          triggered: Boolean(d.triggered),
          triggerMessage: String(d.triggerMessage || ''),
          _ms: timestampToMs(d.createdAt),
        });
      });
      items.sort((a, b) => b._ms - a._ms);
      onData(items.map(({ _ms, ...rest }) => rest));
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function createSeatAlertInCloud(alert: SeatAlert): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(alert.id || `alert_${Date.now()}`);
  const path = `seatAlerts/${safeId}`;
  try {
    await setDoc(doc(db, 'seatAlerts', safeId), {
      userId: currentUser.uid,
      trainNumber: cleanStr(alert.trainNumber, '22436', 3, 12),
      trainName: cleanStr(alert.trainName, 'Express Train', 2, 120),
      fromStationCode: cleanStr(alert.fromStationCode, 'NDLS', 2, 10),
      toStationCode: cleanStr(alert.toStationCode, 'BSB', 2, 10),
      journeyDate: cleanStr(alert.journeyDate, new Date().toISOString().split('T')[0], 8, 16),
      coachClass: alert.coachClass || 'CC',
      quota: alert.quota || 'GN',
      thresholdSeats: Math.min(20, Math.max(1, Math.round(Number(alert.thresholdSeats) || 1))),
      isActive: alert.isActive ?? true,
      triggered: Boolean(alert.triggered),
      triggerMessage: (alert.triggerMessage || '').slice(0, 240),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateSeatAlertStatusInCloud(
  alertId: string,
  patch: { isActive: boolean; triggered: boolean; triggerMessage: string }
): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(alertId);
  const path = `seatAlerts/${safeId}`;
  try {
    await updateDoc(doc(db, 'seatAlerts', safeId), {
      isActive: patch.isActive,
      triggered: patch.triggered,
      triggerMessage: patch.triggerMessage.slice(0, 240),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteSeatAlertFromCloud(alertId: string): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(alertId);
  const path = `seatAlerts/${safeId}`;
  try {
    await deleteDoc(doc(db, 'seatAlerts', safeId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================================
// 9. MASTER PASSENGERS (Private, Real-Time)
// =========================================================================

export function subscribeMasterPassengers(
  uid: string,
  onData: (passengers: SavedMasterPassenger[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'masterPassengers';
  const q = query(collection(db, path), where('userId', '==', uid), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      const items: SavedMasterPassenger[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          fullName: String(d.fullName),
          age: Number(d.age || 30),
          gender: d.gender || 'MALE',
          berthPreference: (d.berthPreference as BerthPreference) || 'NONE',
          foodPreference: d.foodPreference || 'VEG',
        });
      });
      onData(items);
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function saveMasterPassengerInCloud(p: SavedMasterPassenger): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(p.id || `mp_${Date.now()}`);
  const path = `masterPassengers/${safeId}`;
  try {
    await setDoc(doc(db, 'masterPassengers', safeId), {
      userId: currentUser.uid,
      fullName: cleanStr(p.fullName, 'Passenger', 2, 100),
      age: Math.min(120, Math.max(1, Math.round(Number(p.age) || 30))),
      gender: p.gender || 'MALE',
      berthPreference: p.berthPreference || 'NONE',
      foodPreference: p.foodPreference || 'VEG',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteMasterPassengerFromCloud(passengerId: string): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeId = sanitizeSafeId(passengerId);
  const path = `masterPassengers/${safeId}`;
  try {
    await deleteDoc(doc(db, 'masterPassengers', safeId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// =========================================================================
// 10. CUSTOM INDIAN STATIONS (Private, Real-Time)
// =========================================================================

export function subscribeCustomStations(
  uid: string,
  onData: (stations: Station[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'customStations';
  const q = query(collection(db, path), where('userId', '==', uid), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const items: Station[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          code: String(d.code),
          name: String(d.name),
          city: String(d.city),
          state: String(d.state),
          platforms: Number(d.platforms || 3),
        });
      });
      onData(items);
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function saveCustomStationInCloud(station: Station): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const cleanCode = station.code.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 10) || 'STN';
  const key = sanitizeSafeId(`${currentUser.uid}_${cleanCode}`);
  const path = `customStations/${key}`;
  const ref = doc(db, 'customStations', key);
  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        name: cleanStr(station.name, `${cleanCode} Station`, 2, 120),
        city: cleanStr(station.city, cleanCode, 1, 80),
        state: cleanStr(station.state, 'India', 1, 80),
        platforms: Math.min(30, Math.max(1, Math.round(Number(station.platforms) || 3))),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: currentUser.uid,
        code: cleanCode.length >= 2 ? cleanCode : `${cleanCode}X`,
        name: cleanStr(station.name, `${cleanCode} Station`, 2, 120),
        city: cleanStr(station.city, cleanCode, 1, 80),
        state: cleanStr(station.state, 'India', 1, 80),
        platforms: Math.min(30, Math.max(1, Math.round(Number(station.platforms) || 3))),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// 11. SHARED LIVE TRAIN STATES & DYNAMIC SURGE (Shared, Real-Time)
// =========================================================================

function mapDocToLiveTrainState(d: Record<string, any>): LiveTrainStateRecord {
  return {
    trainNumber: String(d.trainNumber),
    trainName: String(d.trainName),
    currentStation: String(d.currentStation),
    currentStationCode: String(d.currentStationCode),
    nextStation: String(d.nextStation),
    nextStationCode: String(d.nextStationCode),
    delayMinutes: Number(d.delayMinutes || 0),
    currentSpeedKmH: Number(d.currentSpeedKmH || 0),
    platformNumber: String(d.platformNumber || '1'),
    distanceCoveredKm: Number(d.distanceCoveredKm || 0),
    totalDistanceKm: Number(d.totalDistanceKm || 100),
    bookedSeatsCount: Number(d.bookedSeatsCount || 0),
    dynamicSurgeInr: Number(d.dynamicSurgeInr || 0),
    statusMessage: String(d.statusMessage || 'Running on time'),
    lastUpdatedLabel: String(d.lastUpdatedLabel || 'Just now'),
    updatedAtIso: timestampToIso(d.updatedAt),
  };
}

export function subscribeLiveTrainState(
  trainNumber: string,
  onData: (state: LiveTrainStateRecord | null) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeTrainNo = sanitizeSafeId(trainNumber);
  const path = `liveTrainStates/${safeTrainNo}`;
  return onSnapshot(
    doc(db, 'liveTrainStates', safeTrainNo),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(mapDocToLiveTrainState(snap.data()));
    },
    (err) => logSnapshotError(err, OperationType.GET, path, onError)
  );
}

export function subscribePublicLiveTrainStates(
  onData: (states: Record<string, LiveTrainStateRecord>) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'liveTrainStates';
  const q = query(collection(db, path), where('isPublic', '==', true), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, LiveTrainStateRecord> = {};
      snap.forEach((docSnap) => {
        const rec = mapDocToLiveTrainState(docSnap.data());
        map[rec.trainNumber] = rec;
      });
      onData(map);
    },
    (err) => logSnapshotError(err, OperationType.LIST, path, onError)
  );
}

export async function publishLiveTrainStateUpdate(
  status: LiveTrainStatus,
  dynamicSurgeInr = 0,
  bookedSeatsCount = 0
): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return false;
  const safeTrainNo = sanitizeSafeId(status.trainNumber);
  const path = `liveTrainStates/${safeTrainNo}`;
  const ref = doc(db, 'liveTrainStates', safeTrainNo);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        currentStation: cleanStr(status.currentStation, 'Junction', 2, 100),
        currentStationCode: cleanStr(status.currentStationCode, 'NDLS', 2, 10),
        nextStation: cleanStr(status.nextStation, 'Next Station', 2, 100),
        nextStationCode: cleanStr(status.nextStationCode, 'CNB', 2, 10),
        delayMinutes: Math.min(1440, Math.max(0, Math.round(status.delayMinutes || 0))),
        currentSpeedKmH: Math.min(220, Math.max(0, Math.round(status.currentSpeedKmH || 95))),
        platformNumber: cleanStr(status.platformNumber, '1', 1, 8),
        distanceCoveredKm: Math.min(6000, Math.max(0, Math.round(status.distanceCoveredKm || 0))),
        statusMessage: cleanStr(status.statusMessage, 'Live NTES Sync', 2, 180),
        lastUpdatedLabel: cleanStr(`Synced ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, 'Just now', 2, 64),
        updatedBy: currentUser.uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        trainNumber: cleanStr(status.trainNumber, '22436', 3, 12),
        trainName: cleanStr(status.trainName, 'Express Train', 2, 120),
        currentStation: cleanStr(status.currentStation, 'Junction', 2, 100),
        currentStationCode: cleanStr(status.currentStationCode, 'NDLS', 2, 10),
        nextStation: cleanStr(status.nextStation, 'Next Station', 2, 100),
        nextStationCode: cleanStr(status.nextStationCode, 'CNB', 2, 10),
        delayMinutes: Math.min(1440, Math.max(0, Math.round(status.delayMinutes || 0))),
        currentSpeedKmH: Math.min(220, Math.max(0, Math.round(status.currentSpeedKmH || 95))),
        platformNumber: cleanStr(status.platformNumber, '1', 1, 8),
        distanceCoveredKm: Math.min(6000, Math.max(0, Math.round(status.distanceCoveredKm || 0))),
        totalDistanceKm: Math.min(6000, Math.max(1, Math.round(status.totalDistanceKm || 500))),
        bookedSeatsCount: Math.min(50000, Math.max(0, Math.round(bookedSeatsCount))),
        dynamicSurgeInr: Math.min(5000, Math.max(0, Math.round(dynamicSurgeInr))),
        statusMessage: cleanStr(status.statusMessage, 'Live NTES Sync', 2, 180),
        lastUpdatedLabel: cleanStr(`Synced ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, 'Just now', 2, 64),
        isPublic: true,
        updatedBy: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// =========================================================================
// 12. ONE-TIME EXPLICIT GUEST-TO-CLOUD IMPORT (<= 10 docs)
// =========================================================================

export async function importLocalGuestDataToCloud(params: {
  tickets: BookedTicket[];
  alerts: SeatAlert[];
  passengers: SavedMasterPassenger[];
  customStations: Station[];
}): Promise<number> {
  const currentUser = auth.currentUser;
  if (!isVerifiedCloudUser(currentUser)) return 0;

  let importedCount = 0;
  const maxBatch = 10;

  // Fetch existing user ticket PNRs once via owner-scoped list query (avoids getDoc on non-existent docs)
  const existingPnrs = new Set<string>();
  try {
    const existingSnap = await getDocs(
      query(collection(db, 'bookedTickets'), where('userId', '==', currentUser.uid), limit(50))
    );
    existingSnap.forEach((d) => {
      const pnr = d.data().pnrNumber;
      if (typeof pnr === 'string') existingPnrs.add(pnr);
    });
  } catch {}

  for (const ticket of params.tickets.slice(0, 3)) {
    if (importedCount >= maxBatch) break;
    if (existingPnrs.has(ticket.pnrNumber)) continue;
    const safeId = sanitizeSafeId(`${currentUser.uid}_${ticket.id || `import_t_${ticket.pnrNumber}`}`);
    try {
      await setDoc(doc(db, 'bookedTickets', safeId), mapBookedTicketToDoc(currentUser.uid, ticket));
      existingPnrs.add(ticket.pnrNumber);
      importedCount++;
    } catch {}
  }

  for (const alert of params.alerts.slice(0, 3)) {
    if (importedCount >= maxBatch) break;
    try {
      const scopedAlert: SeatAlert = {
        ...alert,
        id: sanitizeSafeId(`${currentUser.uid}_${alert.id || `alert_${Date.now()}`}`),
      };
      const ok = await createSeatAlertInCloud(scopedAlert);
      if (ok) importedCount++;
    } catch {}
  }

  for (const mp of params.passengers.slice(0, 2)) {
    if (importedCount >= maxBatch) break;
    try {
      const scopedPassenger: SavedMasterPassenger = {
        ...mp,
        id: sanitizeSafeId(`${currentUser.uid}_${mp.id || `mp_${Date.now()}`}`),
      };
      const ok = await saveMasterPassengerInCloud(scopedPassenger);
      if (ok) importedCount++;
    } catch {}
  }

  for (const st of params.customStations.slice(0, 2)) {
    if (importedCount >= maxBatch) break;
    try {
      const ok = await saveCustomStationInCloud(st);
      if (ok) importedCount++;
    } catch {}
  }

  return importedCount;
}
