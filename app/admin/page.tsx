'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  collection,
  query,
  limit,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { ShieldCheck, Trash2, CheckCircle2, Plus } from 'lucide-react';
import {
  db,
  SOLE_OWNER_EMAIL,
  handleFirestoreError,
  OperationType,
} from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { CRIMINAL_CASE_ROADMAP } from '@/lib/legal-data';

type AdminTab = 'judgments' | 'roadmap' | 'corrections';

interface AdminJudgmentRow {
  id: string;
  slug: string;
  caseTitle: string;
  citation: string;
  courtName: string;
  decisionDate: string;
  status: 'draft' | 'published' | 'archived';
}

interface CorrectionRow {
  id: string;
  targetType: string;
  targetId: string;
  issueSummary: string;
  authoritativeSourceUrl?: string;
  status: 'open' | 'reviewed' | 'resolved';
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export default function OwnerAdminPage() {
  const { user, authReady, isOwner, signIn } = useAcademy();
  const [activeTab, setActiveTab] = useState<AdminTab>('judgments');

  // Judgments state
  const [judgments, setJudgments] = useState<AdminJudgmentRow[]>([]);
  const [caseTitle, setCaseTitle] = useState('');
  const [citation, setCitation] = useState('');
  const [courtName, setCourtName] = useState('Punjab and Haryana High Court, Chandigarh');
  const [bench, setBench] = useState('');
  const [decisionDate, setDecisionDate] = useState('');
  const [statutesText, setStatutesText] = useState('Sec. 483 BNSS 2023');
  const [headnote, setHeadnote] = useState('');
  const [headnotePa, setHeadnotePa] = useState('');
  const [headnoteHi, setHeadnoteHi] = useState('');
  const [fullSummary, setFullSummary] = useState('');
  const [officialSourceUrl, setOfficialSourceUrl] = useState('https://highcourtchd.gov.in/');
  const [pdfUrl, setPdfUrl] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Roadmap Editor state
  const [selectedStageCode, setSelectedStageCode] = useState('00');
  const [stageTitle, setStageTitle] = useState(CRIMINAL_CASE_ROADMAP[0].title);
  const [stageOffice, setStageOffice] = useState(CRIMINAL_CASE_ROADMAP[0].officeResponsible);
  const [stageTip, setStageTip] = useState(CRIMINAL_CASE_ROADMAP[0].practicalTip);

  // Corrections Queue state
  const [corrections, setCorrections] = useState<CorrectionRow[]>([]);

  const fetchAdminLists = useCallback(async () => {
    const [jSnap, cSnap] = await Promise.all([
      getDocs(query(collection(db, 'judgments'), limit(50))),
      getDocs(query(collection(db, 'corrections'), limit(50))),
    ]);

    const jRows: AdminJudgmentRow[] = [];
    jSnap.forEach((d) => {
      const data = d.data();
      jRows.push({
        id: d.id,
        slug: String(data.slug || d.id),
        caseTitle: String(data.caseTitle || ''),
        citation: String(data.citation || ''),
        courtName: String(data.courtName || ''),
        decisionDate: String(data.decisionDate || ''),
        status:
          data.status === 'draft' || data.status === 'archived'
            ? data.status
            : 'published',
      });
    });

    const cRows: CorrectionRow[] = [];
    cSnap.forEach((d) => {
      const data = d.data();
      cRows.push({
        id: d.id,
        targetType: String(data.targetType || ''),
        targetId: String(data.targetId || ''),
        issueSummary: String(data.issueSummary || ''),
        authoritativeSourceUrl: data.authoritativeSourceUrl
          ? String(data.authoritativeSourceUrl)
          : undefined,
        status:
          data.status === 'reviewed' || data.status === 'resolved'
            ? data.status
            : 'open',
      });
    });

    return { jRows, cRows };
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!isOwner) return;
    try {
      const { jRows, cRows } = await fetchAdminLists();
      setJudgments(jRows);
      setCorrections(cRows);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'judgments');
    }
  }, [isOwner, fetchAdminLists]);

  useEffect(() => {
    if (!authReady || !isOwner) return;
    let cancelled = false;
    fetchAdminLists()
      .then(({ jRows, cRows }) => {
        if (!cancelled) {
          setJudgments(jRows);
          setCorrections(cRows);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          handleFirestoreError(error, OperationType.LIST, 'judgments');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, isOwner, fetchAdminLists]);

  const handlePublishJudgment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isOwner) return;
    setFeedback(null);

    const cleanSlug = slugify(`${caseTitle}-${decisionDate || Date.now()}`);
    const statutes = statutesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10);

    if (
      cleanSlug.length < 3 ||
      caseTitle.trim().length < 3 ||
      citation.trim().length < 3 ||
      bench.trim().length < 2 ||
      decisionDate.trim().length < 4 ||
      statutes.length < 1 ||
      headnote.trim().length < 10 ||
      fullSummary.trim().length < 10
    ) {
      setFeedback(
        'Please complete all required verified fields (Case Title, Citation, Bench, Date, >=1 Statute, Headnote >=10 chars, Full Summary >=10 chars).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        slug: cleanSlug,
        caseTitle: caseTitle.trim().slice(0, 240),
        citation: citation.trim().slice(0, 160),
        courtName: courtName.trim().slice(0, 160),
        bench: bench.trim().slice(0, 200),
        decisionDate: decisionDate.trim().slice(0, 32),
        statutes,
        headnote: headnote.trim().slice(0, 4000),
        fullSummary: fullSummary.trim().slice(0, 16000),
        status,
        isSample: false,
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (headnotePa.trim()) payload.headnotePa = headnotePa.trim().slice(0, 4000);
      if (headnoteHi.trim()) payload.headnoteHi = headnoteHi.trim().slice(0, 4000);
      if (officialSourceUrl.trim())
        payload.officialSourceUrl = officialSourceUrl.trim().slice(0, 600);
      if (pdfUrl.trim()) payload.pdfUrl = pdfUrl.trim().slice(0, 600);

      await setDoc(doc(db, 'judgments', cleanSlug), payload);
      setFeedback(`Judgment published cleanly at /judgments/${cleanSlug}`);
      setCaseTitle('');
      setCitation('');
      setBench('');
      setHeadnote('');
      setHeadnotePa('');
      setHeadnoteHi('');
      setFullSummary('');
      setPdfUrl('');
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not publish judgment. Verify Sole-Owner email verification.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `judgments/${cleanSlug}`);
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteJudgment = async (id: string) => {
    if (!isOwner) return;
    try {
      await deleteDoc(doc(db, 'judgments', id));
      setJudgments((prev) => prev.filter((j) => j.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `judgments/${id}`);
    }
  };

  const handleSaveRoadmapOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isOwner) return;
    const base = CRIMINAL_CASE_ROADMAP.find((s) => s.stageCode === selectedStageCode);
    if (!base) return;
    setSubmitting(true);
    setFeedback(null);
    const docId = `stage-${base.stageCode}`;
    try {
      await setDoc(doc(db, 'roadmapStages', docId), {
        stageCode: base.stageCode,
        orderIndex: base.orderIndex,
        title: stageTitle.trim().slice(0, 200),
        titlePa: base.titlePa.slice(0, 220),
        titleHi: base.titleHi.slice(0, 220),
        officeResponsible: stageOffice.trim().slice(0, 300),
        keyStatuteOld: base.keyStatuteOld.slice(0, 300),
        keyStatuteNew: base.keyStatuteNew.slice(0, 300),
        requiredDocument: base.requiredDocument.slice(0, 400),
        nextAction: base.nextAction.slice(0, 400),
        practicalTip: stageTip.trim().slice(0, 1000),
        status: 'published',
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setFeedback(`Updated Roadmap Stage ${base.stageCode} live in Firestore.`);
    } catch (error) {
      setFeedback('Failed to update roadmap stage.');
      try {
        handleFirestoreError(error, OperationType.WRITE, `roadmapStages/${docId}`);
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResolveCorrection = async (id: string, nextStatus: 'reviewed' | 'resolved') => {
    if (!isOwner) return;
    try {
      await updateDoc(doc(db, 'corrections', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setCorrections((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `corrections/${id}`);
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-16">
        <div className="h-48 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!user || !isOwner) {
    return (
      <div className="mx-auto max-w-[760px] px-4 sm:px-6 py-20 text-center">
        <ShieldCheck className="w-10 h-10 mx-auto text-[var(--accent-burgundy)] mb-3" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
          Sole-Owner Administration Studio (M09 / M21)
        </p>
        <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
          Authorized Owner Sign-In Required
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] mt-3 max-w-lg mx-auto">
          Publication, editing, roadmap management, and source correction approvals are strictly restricted to the verified Sole Owner ({SOLE_OWNER_EMAIL}) and enforced by Firestore Security Rules. Public users cannot self-register as administrators.
        </p>
        {!user ? (
          <button
            type="button"
            onClick={() => void signIn()}
            className="mt-6 px-6 py-3 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            Sign In with Owner Google Account
          </button>
        ) : (
          <p className="mt-5 text-xs font-mono-legal text-[var(--ink-muted)]">
            Currently signed in as {user.email} (Standard Learner Access — Read-Only on Published Content)
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
            Sole-Owner Administration Studio · M09 Governance
          </p>
          <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
            Criminal Law Practice Academy Editorial Control
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Verified Sole Owner: {user.email} · Dedicated CLPA Firestore Database
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {(
            [
              { id: 'judgments', label: 'Daily Judgments' },
              { id: 'roadmap', label: 'Edit Roadmap (00–17)' },
              { id: 'corrections', label: `Corrections (${corrections.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id);
                setFeedback(null);
              }}
              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div className="mt-6 p-4 border border-[var(--accent-navy)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)]">
          {feedback}
        </div>
      )}

      {/* TAB 1: PUBLISH & MANAGE JUDGMENTS */}
      {activeTab === 'judgments' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handlePublishJudgment}
            className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Publish Verified Daily Judgment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Case Title *
                </label>
                <input
                  type="text"
                  required
                  value={caseTitle}
                  onChange={(e) => setCaseTitle(e.target.value)}
                  placeholder="Exact verified party title from court order"
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Neutral / Reporter Citation *
                </label>
                <input
                  type="text"
                  required
                  value={citation}
                  onChange={(e) => setCitation(e.target.value)}
                  placeholder="e.g., 2025:PHHC:000000"
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Date of Decision (YYYY-MM-DD) *
                </label>
                <input
                  type="date"
                  required
                  value={decisionDate}
                  onChange={(e) => setDecisionDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Court Name *
                </label>
                <input
                  type="text"
                  required
                  value={courtName}
                  onChange={(e) => setCourtName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Bench / Coram *
                </label>
                <input
                  type="text"
                  required
                  value={bench}
                  onChange={(e) => setBench(e.target.value)}
                  placeholder="Hon'ble Justice..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Key Statutes &amp; Sections (comma-separated, max 10) *
                </label>
                <input
                  type="text"
                  required
                  value={statutesText}
                  onChange={(e) => setStatutesText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Concise Ratio Decidendi / Headnote (English) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={headnote}
                  onChange={(e) => setHeadnote(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Punjabi Gurmukhi Headnote (Optional)
                </label>
                <textarea
                  rows={2}
                  value={headnotePa}
                  onChange={(e) => setHeadnotePa(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Hindi Devanagari Headnote (Optional)
                </label>
                <textarea
                  rows={2}
                  value={headnoteHi}
                  onChange={(e) => setHeadnoteHi(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Full Case Summary &amp; Practical Trial Impact *
                </label>
                <textarea
                  rows={4}
                  required
                  value={fullSummary}
                  onChange={(e) => setFullSummary(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Official Court Portal URL
                </label>
                <input
                  type="url"
                  value={officialSourceUrl}
                  onChange={(e) => setOfficialSourceUrl(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Judgment PDF URL (Optional)
                </label>
                <input
                  type="url"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Publication Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="published">Published (Visible to Public)</option>
                  <option value="draft">Draft (Owner-Only Preview)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
            >
              <Plus className="w-4 h-4" />
              <span>{submitting ? 'Publishing...' : 'Save Judgment Record'}</span>
            </button>
          </form>

          <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-4">
              Firestore Published &amp; Draft Judgments ({judgments.length})
            </h2>
            {judgments.length === 0 ? (
              <p className="text-sm text-[var(--ink-muted)]">
                No owner-published judgments in Firestore yet. Publish your first verified judgment on the left.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--border-hairline)]">
                {judgments.map((j) => (
                  <li key={j.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                        {j.status.toUpperCase()} · {j.decisionDate} · {j.citation}
                      </p>
                      <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                        {j.caseTitle}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] truncate">{j.courtName}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete ${j.caseTitle}`}
                      onClick={() => void handleDeleteJudgment(j.id)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)] shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: EDIT CRIMINAL CASE ROADMAP (00-17) */}
      {activeTab === 'roadmap' && (
        <form
          onSubmit={handleSaveRoadmapOverride}
          className="mt-8 max-w-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        >
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Customize Criminal Case Lifecycle Stage (M06)
          </h2>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Select Stage (00–17)
            </label>
            <select
              value={selectedStageCode}
              onChange={(e) => {
                const code = e.target.value;
                setSelectedStageCode(code);
                const found = CRIMINAL_CASE_ROADMAP.find((s) => s.stageCode === code);
                if (found) {
                  setStageTitle(found.title);
                  setStageOffice(found.officeResponsible);
                  setStageTip(found.practicalTip);
                }
              }}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {CRIMINAL_CASE_ROADMAP.map((s) => (
                <option key={s.stageCode} value={s.stageCode}>
                  Stage {s.stageCode}: {s.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Stage Title
            </label>
            <input
              type="text"
              value={stageTitle}
              onChange={(e) => setStageTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Responsible Punjab Office
            </label>
            <input
              type="text"
              value={stageOffice}
              onChange={(e) => setStageOffice(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Punjab Chamber Practice Tip
            </label>
            <textarea
              rows={4}
              value={stageTip}
              onChange={(e) => setStageTip(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 text-sm font-medium bg-[var(--accent-navy)] text-white"
          >
            {submitting ? 'Saving Stage...' : 'Publish Stage Update'}
          </button>
        </form>
      )}

      {/* TAB 3: CORRECTION REPORTS QUEUE (M11) */}
      {activeTab === 'corrections' && (
        <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
            Learner Verification &amp; Correction Reports (M11)
          </h2>
          {corrections.length === 0 ? (
            <p className="text-sm text-[var(--ink-muted)]">
              No pending correction reports.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)]">
              {corrections.map((c) => (
                <div
                  key={c.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                      {c.status.toUpperCase()} · {c.targetType} / {c.targetId}
                    </p>
                    <p className="text-sm text-[var(--ink-primary)] mt-1">{c.issueSummary}</p>
                    {c.authoritativeSourceUrl && (
                      <p className="text-xs text-[var(--ink-muted)] mt-1 break-all">
                        Source: {c.authoritativeSourceUrl}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {c.status !== 'resolved' && (
                      <button
                        type="button"
                        onClick={() => void handleResolveCorrection(c.id, 'resolved')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--accent-navy)] text-white"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Resolved</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
