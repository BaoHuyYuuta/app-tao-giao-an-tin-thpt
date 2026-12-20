import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './client.ts';
import { handleFirestoreError, OperationType } from './errors.ts';
import type {
  GeneratedLessonPlan,
  LessonPlanInput,
  PublicLessonPlanEntry,
  SavedLessonPlan,
} from '../types/lessonPlan.ts';

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  if (cleaned.length > 0) return cleaned;
  return `khbd-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createFirestoreSafeId(prefix = 'khbd'): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return sanitizeId(`${prefix}-${rand}`);
}

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (val !== undefined) {
        out[key] = stripUndefined(val);
      }
    }
    return out as T;
  }
  return value;
}

function clampString(value: string | undefined | null, maxLen: number, fallback = ''): string {
  const s = (value ?? fallback).trim();
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

function clampGrade(grade: number | undefined): number {
  const g = Math.round(Number(grade));
  if (g === 11 || g === 12) return g;
  return 10;
}

function clampDuration(duration: number | undefined): number {
  const d = Math.round(Number(duration));
  if (!Number.isFinite(d) || d < 1) return 1;
  return Math.min(12, d);
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  return new Date().toISOString();
}

export async function upsertUserProfile(user: User): Promise<void> {
  const uid = sanitizeId(user.uid);
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  const displayName = clampString(
    user.displayName,
    120,
    'Giáo viên Tin học'
  );
  const email = clampString(user.email, 200, '');
  const photoUrl = user.photoURL ? clampString(user.photoURL, 500) : '';

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const updatePayload: Record<string, unknown> = {
        displayName,
        email,
        updatedAt: serverTimestamp(),
      };
      if (photoUrl) updatePayload.photoUrl = photoUrl;
      await updateDoc(ref, updatePayload);
    } else {
      const createPayload: Record<string, unknown> = {
        uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (photoUrl) createPayload.photoUrl = photoUrl;
      await setDoc(ref, createPayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribePrivateLessonPlans(
  uid: string,
  onPlans: (plans: SavedLessonPlan[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const safeUid = sanitizeId(uid);
  const colPath = `users/${safeUid}/lessonPlans`;
  const q = query(collection(db, colPath), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const plans: SavedLessonPlan[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data() as Record<string, unknown>;
        return {
          id: docSnap.id,
          createdAt: timestampToIso(d.createdAt),
          updatedAt: timestampToIso(d.updatedAt),
          sourceLessonId:
            typeof d.sourceLessonId === 'string' && d.sourceLessonId.length > 0
              ? d.sourceLessonId
              : undefined,
          isPublic: d.isPublic === true,
          publicPlanId:
            typeof d.publicPlanId === 'string' && d.publicPlanId.length > 0
              ? d.publicPlanId
              : undefined,
          input: d.input as Omit<LessonPlanInput, 'attachments'>,
          plan: d.plan as GeneratedLessonPlan,
        };
      });
      plans.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      onPlans(plans);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, colPath);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function savePrivateLessonPlan(
  uid: string,
  entry: SavedLessonPlan
): Promise<string> {
  const safeUid = sanitizeId(uid);
  const planId = sanitizeId(entry.id);
  const path = `users/${safeUid}/lessonPlans/${planId}`;
  const ref = doc(db, 'users', safeUid, 'lessonPlans', planId);

  const sanitizedInput = stripUndefined({ ...entry.input });
  delete (sanitizedInput as Record<string, unknown>).attachments;
  const sanitizedPlan = stripUndefined(entry.plan);

  const sharedFields = {
    title: clampString(entry.plan.metadata.lessonTitle, 250, 'Kế hoạch bài dạy Tin học'),
    grade: clampGrade(entry.plan.metadata.grade),
    textbookSeries: clampString(
      entry.plan.metadata.textbookSeries,
      100,
      'Kết nối tri thức với cuộc sống'
    ),
    topicName: clampString(entry.plan.metadata.topicName, 250, ''),
    durationPeriods: clampDuration(entry.plan.metadata.durationPeriods),
    sourceLessonId: clampString(entry.sourceLessonId, 128, ''),
    isPublic: Boolean(entry.isPublic),
    publicPlanId: entry.publicPlanId ? sanitizeId(entry.publicPlanId) : '',
    input: sanitizedInput,
    plan: sanitizedPlan,
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, sharedFields);
    } else {
      await setDoc(ref, {
        ownerId: safeUid,
        ...sharedFields,
        createdAt: serverTimestamp(),
      });
    }
    return planId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePrivateLessonPlan(
  uid: string,
  planId: string
): Promise<void> {
  const safeUid = sanitizeId(uid);
  const safePlanId = sanitizeId(planId);
  const path = `users/${safeUid}/lessonPlans/${safePlanId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'lessonPlans', safePlanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchPublicLessonPlans(
  maxItems = 80
): Promise<PublicLessonPlanEntry[]> {
  const colPath = 'publicLessonPlans';
  try {
    const q = query(
      collection(db, colPath),
      where('isVisible', '==', true),
      limit(Math.min(100, Math.max(1, maxItems)))
    );
    const snap = await getDocs(q);
    const list: PublicLessonPlanEntry[] = snap.docs.map((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      return {
        id: docSnap.id,
        authorUid: typeof d.authorUid === 'string' ? d.authorUid : '',
        authorName: typeof d.authorName === 'string' ? d.authorName : 'Giáo viên Tin học',
        isEditedFromPrebuilt: d.isEditedFromPrebuilt === true,
        sourceLessonId: typeof d.sourceLessonId === 'string' ? d.sourceLessonId : '',
        title: typeof d.title === 'string' ? d.title : 'Kế hoạch bài dạy Tin học',
        grade: clampGrade(d.grade as number),
        textbookSeries: typeof d.textbookSeries === 'string' ? d.textbookSeries : '',
        topicName: typeof d.topicName === 'string' ? d.topicName : '',
        durationPeriods: clampDuration(d.durationPeriods as number),
        summaryNote: typeof d.summaryNote === 'string' ? d.summaryNote : '',
        input: d.input as Omit<LessonPlanInput, 'attachments'>,
        plan: d.plan as GeneratedLessonPlan,
        createdAt: timestampToIso(d.createdAt),
        updatedAt: timestampToIso(d.updatedAt),
      };
    });
    list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function publishPublicLessonPlan(params: {
  existingPublicId?: string;
  authorUid: string;
  authorName: string;
  sourceLessonId?: string;
  summaryNote?: string;
  input: Omit<LessonPlanInput, 'attachments'>;
  plan: GeneratedLessonPlan;
}): Promise<string> {
  const safeAuthorUid = sanitizeId(params.authorUid);
  const publicId = params.existingPublicId
    ? sanitizeId(params.existingPublicId)
    : createFirestoreSafeId('pub');
  const path = `publicLessonPlans/${publicId}`;
  const ref = doc(db, 'publicLessonPlans', publicId);

  const sanitizedInput = stripUndefined({ ...params.input });
  delete (sanitizedInput as Record<string, unknown>).attachments;
  const sanitizedPlan = stripUndefined(params.plan);

  const cleanSource = clampString(params.sourceLessonId, 128, '');
  const sharedFields = {
    authorName: clampString(params.authorName, 100, 'Giáo viên Tin học'),
    isVisible: true,
    isEditedFromPrebuilt: cleanSource.length > 0,
    sourceLessonId: cleanSource,
    title: clampString(params.plan.metadata.lessonTitle, 250, 'Kế hoạch bài dạy Tin học'),
    grade: clampGrade(params.plan.metadata.grade),
    textbookSeries: clampString(
      params.plan.metadata.textbookSeries,
      100,
      'Kết nối tri thức với cuộc sống'
    ),
    topicName: clampString(params.plan.metadata.topicName, 250, ''),
    durationPeriods: clampDuration(params.plan.metadata.durationPeriods),
    summaryNote: clampString(params.summaryNote, 500, ''),
    input: sanitizedInput,
    plan: sanitizedPlan,
    updatedAt: serverTimestamp(),
  };

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, sharedFields);
    } else {
      await setDoc(ref, {
        authorUid: safeAuthorUid,
        ...sharedFields,
        createdAt: serverTimestamp(),
      });
    }
    return publicId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function unpublishPublicLessonPlan(publicPlanId: string): Promise<void> {
  const safeId = sanitizeId(publicPlanId);
  const path = `publicLessonPlans/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicLessonPlans', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
