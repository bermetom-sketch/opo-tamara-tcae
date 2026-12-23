import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  CustomFlashcard,
  FlashcardProgress,
  MistakeCard,
  StudyProfile,
  TestAttempt,
  TopicProgress,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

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
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const u = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid,
      email: u?.email,
      emailVerified: u?.emailVerified,
      isAnonymous: u?.isAnonymous,
      tenantId: u?.tenantId,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function normalizeLocalhostUrl(): string {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
  }
  return standaloneUrl.toString();
}

export function isInEmbeddedFrame(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export interface SignInResult {
  user: User | null;
  needsExternalBrowser?: boolean;
  errorMessage?: string;
}

export async function signInWithGoogle(): Promise<SignInResult> {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return { user: null };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return { user: cred.user };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code ?? '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain'
    ) {
      return {
        user: null,
        needsExternalBrowser: true,
        errorMessage:
          code === 'auth/unauthorized-domain'
            ? 'El dominio aún se está activando para acceso con Google. Espera unos segundos y recarga.'
            : 'No se pudo abrir la ventana de acceso de Google. Ábrelo directamente en tu navegador.',
      };
    }
    return {
      user: null,
      errorMessage:
        err instanceof Error ? err.message : 'Error al iniciar sesión con Google.',
    };
  }
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function ensureSignedIn(): Promise<User | null> {
  if (auth.currentUser) return auth.currentUser;
  const res = await signInWithGoogle();
  return res.user;
}

// ===== Realtime Subscriptions (Strictly gated inside onAuthStateChanged) =====
export interface UserDataCallbacks {
  onProfile: (profile: StudyProfile | null) => void;
  onTopicProgress: (map: Record<number, TopicProgress>) => void;
  onAttempts: (attempts: TestAttempt[]) => void;
  onMistakes: (map: Record<string, MistakeCard>) => void;
  onFlashcardProgress: (map: Record<string, FlashcardProgress>) => void;
  onCustomFlashcards: (cards: CustomFlashcard[]) => void;
  onError: (msg: string) => void;
}

export function subscribeUserStudyData(
  user: User,
  cbs: UserDataCallbacks
): () => void {
  const unsubs: Unsubscribe[] = [];
  const uid = user.uid;

  // 1. Study Profile
  unsubs.push(
    onSnapshot(
      doc(db, 'studyProfiles', uid),
      (snap) => {
        cbs.onProfile(snap.exists() ? (snap.data() as StudyProfile) : null);
      },
      (err) => {
        cbs.onError('No se pudo leer tu perfil de estudio.');
        handleFirestoreError(err, OperationType.GET, `studyProfiles/${uid}`);
      }
    )
  );

  // 2. Topic Progress
  unsubs.push(
    onSnapshot(
      query(collection(db, 'topicProgress'), where('ownerId', '==', uid)),
      (snap) => {
        const map: Record<number, TopicProgress> = {};
        snap.forEach((d) => {
          const data = d.data() as TopicProgress;
          map[data.topicId] = data;
        });
        cbs.onTopicProgress(map);
      },
      (err) => {
        cbs.onError('Error al sincronizar el seguimiento por temas.');
        handleFirestoreError(err, OperationType.LIST, 'topicProgress');
      }
    )
  );

  // 3. Test Attempts
  unsubs.push(
    onSnapshot(
      query(collection(db, 'testAttempts'), where('ownerId', '==', uid)),
      (snap) => {
        const list: TestAttempt[] = [];
        snap.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as TestAttempt) });
        });
        list.sort((a, b) => b.createdAt - a.createdAt);
        cbs.onAttempts(list);
      },
      (err) => {
        cbs.onError('Error al sincronizar el historial de tests.');
        handleFirestoreError(err, OperationType.LIST, 'testAttempts');
      }
    )
  );

  // 4. Mistake Reinforcement Queue
  unsubs.push(
    onSnapshot(
      query(collection(db, 'mistakeCards'), where('ownerId', '==', uid)),
      (snap) => {
        const map: Record<string, MistakeCard> = {};
        snap.forEach((d) => {
          const data = { id: d.id, ...(d.data() as MistakeCard) };
          map[data.questionId] = data;
        });
        cbs.onMistakes(map);
      },
      (err) => {
        cbs.onError('Error al sincronizar tu cola de refuerzo.');
        handleFirestoreError(err, OperationType.LIST, 'mistakeCards');
      }
    )
  );

  // 5. Flashcard Progress
  unsubs.push(
    onSnapshot(
      query(collection(db, 'flashcardProgress'), where('ownerId', '==', uid)),
      (snap) => {
        const map: Record<string, FlashcardProgress> = {};
        snap.forEach((d) => {
          const data = { id: d.id, ...(d.data() as FlashcardProgress) };
          map[data.cardId] = data;
        });
        cbs.onFlashcardProgress(map);
      },
      (err) => {
        cbs.onError('Error al sincronizar las fichas didácticas.');
        handleFirestoreError(err, OperationType.LIST, 'flashcardProgress');
      }
    )
  );

  // 6. Custom Flashcards
  unsubs.push(
    onSnapshot(
      query(collection(db, 'customFlashcards'), where('ownerId', '==', uid)),
      (snap) => {
        const cards: CustomFlashcard[] = [];
        snap.forEach((d) => {
          cards.push({ id: d.id, ...(d.data() as CustomFlashcard) });
        });
        cards.sort((a, b) => b.createdAt - a.createdAt);
        cbs.onCustomFlashcards(cards);
      },
      (err) => {
        cbs.onError('Error al sincronizar tus fichas personales.');
        handleFirestoreError(err, OperationType.LIST, 'customFlashcards');
      }
    )
  );

  return () => {
    unsubs.forEach((fn) => fn());
  };
}

export { onAuthStateChanged };

// ===== Firestore Write Operations (Owner-Scoped) =====
export async function saveStudyProfile(profile: StudyProfile): Promise<void> {
  const path = `studyProfiles/${profile.ownerId}`;
  try {
    await setDoc(doc(db, 'studyProfiles', profile.ownerId), profile);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveTopicProgress(progress: TopicProgress): Promise<void> {
  const docId = `${progress.ownerId}_t${progress.topicId}`;
  const path = `topicProgress/${docId}`;
  try {
    await setDoc(doc(db, 'topicProgress', docId), progress);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveTestAttempt(attempt: Omit<TestAttempt, 'id'>): Promise<string> {
  const path = 'testAttempts';
  try {
    const ref = await addDoc(collection(db, 'testAttempts'), attempt);
    return ref.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function saveMistakeCard(card: Omit<MistakeCard, 'id'>): Promise<void> {
  const docId = `${card.ownerId}_${card.questionId}`;
  const path = `mistakeCards/${docId}`;
  try {
    await setDoc(doc(db, 'mistakeCards', docId), card);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveFlashcardProgress(
  fp: Omit<FlashcardProgress, 'id'>
): Promise<void> {
  const docId = `${fp.ownerId}_${fp.cardId}`;
  const path = `flashcardProgress/${docId}`;
  try {
    await setDoc(doc(db, 'flashcardProgress', docId), fp);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function createCustomFlashcard(
  card: Omit<CustomFlashcard, 'id'>
): Promise<string> {
  const path = 'customFlashcards';
  try {
    const ref = await addDoc(collection(db, 'customFlashcards'), card);
    return ref.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function removeCustomFlashcard(cardId: string): Promise<void> {
  const path = `customFlashcards/${cardId}`;
  try {
    await deleteDoc(doc(db, 'customFlashcards', cardId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
