'use client';

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { ACADEMY_COURSES } from '@/lib/legal-data';
import {
  buildAuditEventFields,
  generateAuditEventId,
  type AuditAction,
  type AuditEntityType,
} from '@/lib/governance';

export function formatFirestoreTimestamp(value: unknown): string {
  if (!value) return 'Just now';
  if (typeof value === 'object' && value !== null && 'toDate' in value) {
    try {
      const ts = value as Timestamp;
      return ts.toDate().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
    } catch {
      return 'Timestamp recorded';
    }
  }
  if (typeof value === 'string') return value.slice(0, 19);
  return 'Timestamp recorded';
}

/**
 * Appends an immutable audit event to `/auditEvents/{eventId}`.
 * Never throws to block an already-committed primary write, but logs structured Firestore errors cleanly.
 */
export async function recordAdminAuditEvent(
  user: User,
  params: {
    action: AuditAction;
    entityType: AuditEntityType;
    entityId: string;
    summary: string;
    sourceUrl?: string;
  }
): Promise<string | null> {
  if (!user.email) return null;
  const eventId = generateAuditEventId(params.entityType, params.action);
  const path = `auditEvents/${eventId}`;
  try {
    const fields = buildAuditEventFields({
      actorUid: user.uid,
      actorEmail: user.email,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      summary: params.summary,
      sourceUrl: params.sourceUrl,
    });
    await setDoc(doc(db, 'auditEvents', eventId), {
      ...fields,
      createdAt: serverTimestamp(),
    });
    return eventId;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.CREATE, path);
    } catch {
      // Structured error already logged by handleFirestoreError
    }
    return null;
  }
}

/**
 * Ensures the parent `/courses/{courseId}` document exists in Firestore before
 * authoring a subcollection lesson (`/courses/{courseId}/lessons/{lessonId}`),
 * satisfying the Pillar 1 Master Gate rule in `firestore.rules`.
 */
export async function ensureParentCourseDoc(courseId: string, user: User): Promise<void> {
  const courseRef = doc(db, 'courses', courseId);
  const existingSnap = await getDoc(courseRef);
  if (existingSnap.exists()) return;

  const canonical = ACADEMY_COURSES.find((c) => c.id === courseId);
  if (!canonical) {
    throw new Error(`Parent course ${courseId} does not exist in Firestore.`);
  }

  await setDoc(courseRef, {
    slug: canonical.slug.slice(0, 120),
    moduleNumber: canonical.moduleNumber,
    title: canonical.title.slice(0, 200),
    titlePa: canonical.titlePa.slice(0, 240),
    titleHi: canonical.titleHi.slice(0, 240),
    subjectTag: canonical.subjectTag.slice(0, 100),
    jurisdictionFocus: canonical.jurisdictionFocus.slice(0, 160),
    summary: canonical.summary.slice(0, 2000),
    status: 'published',
    orderIndex: canonical.moduleNumber,
    authorUid: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
