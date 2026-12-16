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
import { ReportErrorPanel } from '@/components/phase07/ReportErrorPanel';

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

  // Correction Report (M11 / P07.14-P07.15)
  const [showReport, setShowReport] = useState(false);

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

      {/* Source Correction & Local Variation Form (M11 / P07.14-P07.15) */}
      {showReport && (
        <div className="mt-8">
          <ReportErrorPanel
            targetType="judgment"
            targetId={judgment.id}
            targetTitle={judgment.caseTitle}
            currentRevision="v1.0"
            defaultAffectedLabel={judgment.citation}
            defaultOpen={true}
          />
        </div>
      )}
    </article>
  );
}
