'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import { Search, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import {
  SAMPLE_JUDGMENTS,
  OFFICIAL_AUTHORITATIVE_SOURCES,
  type JudgmentRecord,
} from '@/lib/legal-data';
import { PrecedentInspectorPanel } from '@/components/PrecedentInspectorPanel';

const COURT_FILTERS = [
  'All Courts',
  'Supreme Court of India',
  'Punjab and Haryana High Court, Chandigarh',
  'Sessions Court Sangrur',
];

export function JudgmentsPortalClient() {
  const { language, isOwner } = useAcademy();
  const [judgments, setJudgments] = useState<JudgmentRecord[]>(SAMPLE_JUDGMENTS);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [courtFilter, setCourtFilter] = useState('All Courts');
  const [statuteFilter, setStatuteFilter] = useState('All');
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'verified' | 'sample'>('all');

  useEffect(() => {
    const loadPublished = async () => {
      try {
        const q = query(
          collection(db, 'judgments'),
          where('status', '==', 'published'),
          limit(50)
        );
        const snap = await getDocs(q);
        const liveItems: JudgmentRecord[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          liveItems.push({
            id: docSnap.id,
            slug: String(d.slug || docSnap.id),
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
            officialSourceUrl: String(d.officialSourceUrl || 'https://www.sci.gov.in/'),
            status: 'published',
            isSample: Boolean(d.isSample),
          });
        });

        // Show owner-published judgments first, followed by labeled sample previews if not duplicated
        const liveSlugs = new Set(liveItems.map((i) => i.slug));
        const combined = [
          ...liveItems.sort((a, b) => b.decisionDate.localeCompare(a.decisionDate)),
          ...SAMPLE_JUDGMENTS.filter((s) => !liveSlugs.has(s.slug)),
        ];
        setJudgments(combined);
      } catch (error) {
        // Keep sample records usable while logging structured error
        try {
          handleFirestoreError(error, OperationType.LIST, 'judgments');
        } catch {
          // Non-fatal fallback for unauthenticated preview if rules check fails
        }
      } finally {
        setLoading(false);
      }
    };

    void loadPublished();
  }, []);

  const allStatutes = Array.from(
    new Set(judgments.flatMap((j) => j.statutes))
  ).slice(0, 12);

  const filtered = judgments.filter((j) => {
    const matchesCourt =
      courtFilter === 'All Courts' ||
      j.courtName.toLowerCase().includes(courtFilter.toLowerCase());
    const matchesStatute =
      statuteFilter === 'All' || j.statutes.includes(statuteFilter);
    const matchesVerification =
      verificationFilter === 'all' ||
      (verificationFilter === 'verified' && !j.isSample) ||
      (verificationFilter === 'sample' && Boolean(j.isSample));
    const q = searchText.trim().toLowerCase();
    const matchesQuery =
      !q ||
      j.caseTitle.toLowerCase().includes(q) ||
      j.citation.toLowerCase().includes(q) ||
      j.headnote.toLowerCase().includes(q) ||
      j.statutes.some((s) => s.toLowerCase().includes(q));
    return matchesCourt && matchesStatute && matchesVerification && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)] border-b border-[var(--border-hairline)] pb-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--link-color)]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/daily-judgments" className="hover:text-[var(--link-color)]">Daily Judgments Entry Portal</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[var(--ink-primary)]">Judgments Archive</span>
        </nav>
        <Link href="/daily-judgments" className="font-semibold text-[var(--link-color)] hover:underline">
          Up to Official Court Portals ↑
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider uppercase text-[var(--link-color)] mb-2">
            Daily Judgments Portal · Verified Criminal Precedents
          </p>
          <h1 className="type-chapter-heading text-3xl sm:text-4xl lg:text-5xl">
            Indian Criminal Law Judgments &amp; Multilingual Headnotes
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)]">
            Filter verified rulings by court, statutory section (BNS, BNSS, BSA, NDPS, NI Act), and keyword. Preview records are explicitly marked until replaced by the Sole Owner.
          </p>
        </div>

        {isOwner && (
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap shrink-0 self-start"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Publish Judgment in Owner Studio</span>
          </Link>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="my-8 p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search case title, neutral citation, section (e.g., 52A NDPS, 531 BNSS, 482)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
            />
          </div>

          <select
            aria-label="Filter by court"
            value={courtFilter}
            onChange={(e) => setCourtFilter(e.target.value)}
            className="px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          >
            {COURT_FILTERS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by statutory section"
            value={statuteFilter}
            onChange={(e) => setStatuteFilter(e.target.value)}
            className="px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          >
            <option value="All">All Statutory Sections</option>
            {allStatutes.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by verification status"
            value={verificationFilter}
            onChange={(e) =>
              setVerificationFilter(e.target.value as 'all' | 'verified' | 'sample')
            }
            className="px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          >
            <option value="all">All Records</option>
            <option value="verified">Owner Verified Only</option>
            <option value="sample">Sample Previews Only</option>
          </select>
        </div>
      </div>

      {/* Phase 05 Precedent & Neutral Citation Inspector */}
      <PrecedentInspectorPanel />

      {/* Main List + Official Links Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-44 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center">
              <p className="font-display text-xl text-[var(--ink-primary)]">
                No Judgments Match Your Filter
              </p>
              <p className="text-sm text-[var(--ink-muted)] mt-2">
                Clear the search keyword or court filter to inspect all published judgments.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchText('');
                  setCourtFilter('All Courts');
                  setStatuteFilter('All');
                  setVerificationFilter('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filtered.map((j) => (
              <article
                key={j.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <p className="text-xs text-[var(--ink-muted)]">
                  {j.courtName} · Decided {j.decisionDate} · {j.citation}
                  {j.isSample ? ' · Sample Preview Record' : ' · Owner Verified'}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1.5 leading-snug">
                  <Link
                    href={`/judgments/${j.slug}`}
                    className="hover:text-[var(--accent-burgundy)] transition-colors"
                  >
                    {j.caseTitle}
                  </Link>
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Bench / Coram: {j.bench}
                </p>
                <p className="text-sm text-[var(--ink-secondary)] mt-3 leading-relaxed">
                  {language === 'pa' && j.headnotePa
                    ? j.headnotePa
                    : language === 'hi' && j.headnoteHi
                      ? j.headnoteHi
                      : j.headnote}
                </p>
                <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                    {j.statutes.join(' · ')}
                  </p>
                  <Link
                    href={`/judgments/${j.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline whitespace-nowrap"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>Open Full Digest &amp; Sources →</span>
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Official Court Links Sidebar (M12) */}
        <aside className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-1">
              Official Court Portals (M12)
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Direct Primary Verification
            </h3>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              Always cross-check daily orders, neutral citations, and cause lists on official Indian court repositories.
            </p>
          </div>

          <ul className="divide-y divide-[var(--border-hairline)]">
            {OFFICIAL_AUTHORITATIVE_SOURCES.map((src) => (
              <li key={src.url} className="py-3">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-burgundy)]"
                >
                  <span>{src.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">{src.scope}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
