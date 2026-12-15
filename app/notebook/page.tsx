'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { Trash2, Plus, BookOpen, CheckCircle2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSES } from '@/lib/legal-data';

interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: 'note' | 'bookmark' | 'draft' | 'checklist';
  linkedSlug?: string;
}

export default function NotebookPage() {
  const { user, authReady, signIn, progressMap } = useAcademy();
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [loadedUid, setLoadedUid] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // New note form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'note' | 'bookmark' | 'draft' | 'checklist'>('note');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const uid = user?.uid ?? null;
  const loading = Boolean(authReady && uid && loadedUid !== uid);

  const fetchNotesList = useCallback(async (targetUid: string): Promise<NoteItem[]> => {
    const q = query(
      collection(db, 'users', targetUid, 'notes'),
      where('ownerId', '==', targetUid),
      limit(50)
    );
    const snap = await getDocs(q);
    const list: NoteItem[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        title: String(d.title || ''),
        content: String(d.content || ''),
        category:
          d.category === 'bookmark' ||
          d.category === 'draft' ||
          d.category === 'checklist'
            ? d.category
            : 'note',
        linkedSlug: d.linkedSlug ? String(d.linkedSlug) : undefined,
      });
    });
    return list;
  }, []);

  const loadNotes = useCallback(async () => {
    if (!uid) return;
    try {
      const list = await fetchNotesList(uid);
      setNotes(list);
      setLoadedUid(uid);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}/notes`);
    }
  }, [uid, fetchNotesList]);

  useEffect(() => {
    if (!authReady || !uid) return;
    let cancelled = false;
    fetchNotesList(uid)
      .then((list) => {
        if (!cancelled) {
          setNotes(list);
          setLoadedUid(uid);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadedUid(uid);
          handleFirestoreError(error, OperationType.LIST, `users/${uid}/notes`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, uid, fetchNotesList]);

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid) return;
    if (!title.trim() || !content.trim()) {
      setFormError('Enter both a title and note content.');
      return;
    }
    setSaving(true);
    setFormError(null);
    try {
      await addDoc(collection(db, 'users', uid, 'notes'), {
        ownerId: uid,
        title: title.trim().slice(0, 180),
        content: content.trim().slice(0, 8000),
        category,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setContent('');
      await loadNotes();
    } catch (error) {
      setFormError('Unable to save note. Verify you are signed in with a verified Google account.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `users/${uid}/notes`);
      } catch {
        // Logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${uid}/notes/${noteId}`);
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-16">
        <div className="h-48 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-[760px] px-4 sm:px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
          Private Student Dashboard &amp; Chamber Notebook (M08)
        </p>
        <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
          Sign In to Access Your Chamber Notebook
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3 max-w-lg mx-auto">
          Your saved case digests, court-procedure checklists, drafting notes, and canonical multilingual MCQ progress are isolated strictly to your private account.
        </p>
        <button
          type="button"
          onClick={() => void signIn()}
          className="mt-6 px-6 py-3 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  const allLessons = ACADEMY_COURSES.flatMap((c) =>
    c.lessons.map((l) => ({ course: c, lesson: l }))
  );
  const completedLessons = allLessons.filter(
    ({ lesson }) => progressMap[lesson.id]?.completed
  ).length;

  const filteredNotes =
    categoryFilter === 'all'
      ? notes
      : notes.filter((n) => n.category === categoryFilter);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12">
      <div className="pb-8 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[var(--accent-burgundy)] mb-2">
            Personal Chamber Workspace · Private Sync
          </p>
          <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
            {user.displayName || 'Advocate'}’s Chamber Notebook
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            {user.email} · Canonical Lesson Progress: {completedLessons} / {allLessons.length} Completed
          </p>
        </div>
      </div>

      {/* Canonical Progress Overview */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
          Canonical Curriculum Progress (Shared Across All Languages)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {allLessons.map(({ course, lesson }) => {
            const p = progressMap[lesson.id];
            return (
              <Link
                key={lesson.id}
                href={`/courses/${course.slug}/${lesson.slug}`}
                className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-burgundy)] transition-colors"
              >
                <p className="text-xs text-[var(--ink-muted)]">
                  Module 0{course.moduleNumber}
                </p>
                <p className="text-sm font-semibold text-[var(--ink-primary)] mt-1 line-clamp-2">
                  {lesson.title}
                </p>
                <p className="text-xs mt-3 inline-flex items-center gap-1.5 text-[var(--accent-burgundy)]">
                  {p?.completed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        Completed · MCQ {p.mcqScore}/{p.mcqTotal}
                      </span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                      <span className="text-[var(--ink-muted)]">In Progress</span>
                    </>
                  )}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Private Notes & Bookmarks */}
      <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          suppressHydrationWarning
          onSubmit={handleCreateNote}
          className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Add Private Chamber Note
          </h2>

          <div>
            <label htmlFor="note-title" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Title
            </label>
            <input
              id="note-title"
              type="text"
              maxLength={180}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Sunam Court Surety Bond Checklist"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label htmlFor="note-category" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Folder Category
            </label>
            <select
              id="note-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as 'note' | 'bookmark' | 'draft' | 'checklist')
              }
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="note">Chamber Note</option>
              <option value="bookmark">Case / Statute Bookmark</option>
              <option value="draft">Pleading Draft</option>
              <option value="checklist">Court Procedure Checklist</option>
            </select>
          </div>

          <div>
            <label htmlFor="note-content" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Details
            </label>
            <textarea
              id="note-content"
              rows={5}
              maxLength={8000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write hearing reminders, cross-examination questions, or section notes..."
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          {formError && <p className="text-xs text-[var(--accent-burgundy)]">{formError}</p>}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Private Note'}</span>
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Saved Briefs, Drafts &amp; Bookmarks ({filteredNotes.length})
            </h2>

            <div className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {['all', 'note', 'bookmark', 'draft', 'checklist'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-xs font-medium capitalize ${
                    categoryFilter === cat
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="h-40 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
          ) : filteredNotes.length === 0 ? (
            <div className="p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center text-sm text-[var(--ink-muted)]">
              No saved entries in this folder yet. Save checklists from the Criminal Roadmap, drafts from the Drafting Lab, or create a note on the left.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredNotes.map((note) => (
                <article
                  key={note.id}
                  className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  <div className="flex items-start justify-between gap-3 pb-2 border-b border-[var(--border-hairline)]">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[var(--accent-burgundy)]">
                        {note.category}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {note.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete ${note.title}`}
                      onClick={() => void handleDeleteNote(note.id)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {note.content}
                  </pre>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
