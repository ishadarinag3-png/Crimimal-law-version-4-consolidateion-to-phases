'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ExternalLink,
  BookmarkPlus,
  Flag,
  Check,
  FileText,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { SAMPLE_JUDGMENTS, type JudgmentRecord } from '@/lib/legal-data';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

function isSafeHttpsUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function JudgmentDetailClient({ slug }: { slug: string }) {
  const { language, user, signIn } = useAcademy();
  const [judgment, setJudgment] = useState<JudgmentRecord | null>(
    SAMPLE_JUDGMENTS.find((s) => s.slug === slug) || null
  );
  const [loading, setLoading] = useState(!judgment);
  const [saved, setSaved] = useState(false);

  // Correction Report (M11)
  const [showReport, setShowReport] = useState(false);
  const [issueSummary, setIssueSummary] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJudgment = async () => {
      try {
        const q = query(
          collection(db, 'judgments'),
          where('slug', '==', slug),
          where('status', '==', 'published'),
          limit(1)
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          const docSnap = snap.docs[0];
          const d = docSnap.data();
          setJudgment({
            id: docSnap.id,
            slug: String(d.slug || slug),
            caseTitle: String(d.caseTitle || ''),
            citation: String(d.citation || ''),
            courtName: String(d.courtName || ''),
            bench: String(d.bench || ''),
            decisionDate: String(d.decisionDate || ''),
            statutes: Array.isArray(d.statutes) ? d.statutes.map(String) : [],
            headnote: String(d.headnote || ''),
            headnotePa: String(d.headnotePa || ''),
            headnoteHi: String(d.headnoteHi || ''),
            fullSummary: String(d.fullSummary || ''),
            pdfUrl: d.pdfUrl ? String(d.pdfUrl) : undefined,
            officialSourceUrl: String(d.officialSourceUrl || ''),
            status: 'published',
            isSample: Boolean(d.isSample),
          });
        }
      } catch {
        // Fallback to sample judgment if present
      } finally {
        setLoading(false);
      }
    };
    void fetchJudgment();
  }, [slug]);

  const handleBookmark = async () => {
    if (!judgment) return;
    if (!user) {
      await signIn();
      return;
    }
    try {
      await addDoc(collection(db, 'users', user.uid, 'notes'), {
        ownerId: user.uid,
        title: `Judgment: ${judgment.caseTitle}`.slice(0, 180),
        content: `Citation: ${judgment.citation}\nCourt: ${judgment.courtName}\nDate: ${judgment.decisionDate}\nStatutes: ${judgment.statutes.join(', ')}\n\nRatio / Headnote:\n${judgment.headnote}`.slice(
          0,
          8000
        ),
        category: 'bookmark',
        linkedSlug: judgment.slug.slice(0, 160),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/notes`);
    }
  };

  const handleSubmitCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judgment) return;
    if (!user) {
      await signIn();
      return;
    }
    if (issueSummary.trim().length < 10) {
      setReportError('Please describe the discrepancy in at least 10 characters.');
      return;
    }
    setReportError(null);
    try {
      const payload: Record<string, unknown> = {
        targetType: 'judgment',
        targetId: judgment.id.slice(0, 128),
        issueSummary: issueSummary.trim().slice(0, 2000),
        reporterUid: user.uid,
        status: 'open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (sourceUrl.trim()) {
        payload.authoritativeSourceUrl = sourceUrl.trim().slice(0, 600);
      }
      await addDoc(collection(db, 'corrections'), payload);
      setReportSubmitted(true);
      setIssueSummary('');
      setSourceUrl('');
    } catch (error) {
      setReportError('Could not submit correction. Ensure your Google account email is verified.');
      try {
        handleFirestoreError(error, OperationType.CREATE, 'corrections');
      } catch {
        // Logged
      }
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-12">
        <div className="h-64 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!judgment) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
          Judgment Record Not Found
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          The requested judgment slug does not exist or has not been published by the Sole Owner.
        </p>
        <Link
          href="/judgments"
          className="inline-block mt-6 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white"
        >
          Back to Daily Judgments Portal
        </Link>
      </div>
    );
  }

  const safeOfficialUrl = isSafeHttpsUrl(judgment.officialSourceUrl);
  const safePdfUrl = isSafeHttpsUrl(judgment.pdfUrl);

  return (
    <article className="mx-auto max-w-[960px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Daily Judgments', href: '/daily-judgments' },
          { label: 'Judgments Archive', href: '/judgments' },
          { label: judgment.caseTitle },
        ]}
        parentHref="/judgments"
        parentLabel="Judgments Archive"
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator
            kind={judgment.isSample ? 'unverified' : 'verified'}
            label={judgment.isSample ? 'Sample preview record' : 'Owner verified judgment'}
          />
          <p className="text-xs font-mono-legal text-[var(--link-color)]">
            {judgment.courtName} · {judgment.citation} · Decided {judgment.decisionDate}
          </p>
        </div>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl mt-2 leading-tight">
          {judgment.caseTitle}
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          Bench / Coram: {judgment.bench}
        </p>
        <p className="text-xs font-mono-legal text-[var(--ink-secondary)] mt-2">
          Key Statutes: {judgment.statutes.join(' · ')}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleBookmark()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 whitespace-nowrap"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
            <span>{saved ? 'Bookmarked in Notebook' : 'Save to Chamber Notebook'}</span>
          </button>

          {safePdfUrl && (
            <a
              href={safePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Official PDF</span>
            </a>
          )}

          {safeOfficialUrl && (
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Verify on Official Court Portal</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setShowReport((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--accent-burgundy)] whitespace-nowrap"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Report Citation Correction</span>
          </button>
        </div>
      </header>

      {/* Ratio Decidendi / Multilingual Headnote */}
      <section className="py-8 border-b border-[var(--border-hairline)] space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-2">
            Concise Ratio Decidendi / Headnote
          </h2>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed legal-prose">
            {judgment.headnote}
          </p>
        </div>

        {(language === 'pa' || language === 'bilingual') && judgment.headnotePa && (
          <div className="p-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <p className="text-xs font-semibold text-[var(--accent-burgundy)] mb-1">
              ਪੰਜਾਬੀ ਸਾਰ (Punjabi Gurmukhi Headnote)
            </p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
              {judgment.headnotePa}
            </p>
          </div>
        )}

        {language === 'hi' && judgment.headnoteHi && (
          <div className="p-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <p className="text-xs font-semibold text-[var(--accent-burgundy)] mb-1">
              हिन्दी सार (Hindi Headnote)
            </p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
              {judgment.headnoteHi}
            </p>
          </div>
        )}
      </section>

      {/* Full Analytical Summary */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-3">
          Full Case Analysis &amp; Practical Takeaways
        </h2>
        <div className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed whitespace-pre-line legal-prose">
          {judgment.fullSummary}
        </div>
      </section>

      {/* Source Correction & Verification Form (M11) */}
      {showReport && (
        <section className="mt-8 p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Submit Authoritative Correction Report (M11)
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-1 mb-4">
            Flag a citation discrepancy, subsequent overruling, or statutory error for Sole-Owner review.
          </p>

          {reportSubmitted ? (
            <p className="text-sm text-[var(--accent-burgundy)] font-medium">
              Thank you. Your verification report has been queued in the Owner Administration Studio.
            </p>
          ) : (
            <form suppressHydrationWarning onSubmit={handleSubmitCorrection} className="space-y-4">
              <div>
                <label
                  htmlFor="correction-summary"
                  className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                >
                  Discrepancy Details
                </label>
                <textarea
                  id="correction-summary"
                  rows={3}
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  placeholder="Describe the citation, date, or subsequent judicial treatment correction..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="correction-url"
                  className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                >
                  Official Court / India Code Source URL (Optional)
                </label>
                <input
                  id="correction-url"
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://highcourtchd.gov.in/..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>
              {reportError && (
                <p className="text-xs text-[var(--accent-burgundy)]">{reportError}</p>
              )}
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-[var(--accent-burgundy)] text-white"
              >
                Submit Correction for Owner Review
              </button>
            </form>
          )}
        </section>
      )}
    </article>
  );
}
