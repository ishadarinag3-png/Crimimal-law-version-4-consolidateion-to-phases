'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import {
  Search,
  ExternalLink,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Calendar,
  X,
  RotateCcw,
  AlertTriangle,
  FileText,
  ArrowUpDown,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import {
  SAMPLE_JUDGMENTS,
  OFFICIAL_AUTHORITATIVE_SOURCES,
  type JudgmentRecord,
} from '@/lib/legal-data';
import {
  DEFAULT_JUDGMENT_FILTER,
  BNS_CUTOFF_ISO_DATE,
  PRE_BNS_END_ISO_DATE,
  countAdvancedFilters,
  filterAndSortJudgments,
  getActiveFilterDescriptors,
  isStrictIsoDate,
  resolveDatePresetRange,
  serializeJudgmentFilterToSearchParams,
  type ActiveFilterDescriptor,
  type JudgmentDatePresetId,
  type JudgmentSearchFilter,
  type JudgmentSortOption,
  type JudgmentVerificationFilter,
} from '@/lib/judgments-search';
import { PrecedentInspectorPanel } from '@/components/PrecedentInspectorPanel';

const BASE_COURT_FILTERS = [
  'All Courts',
  'Supreme Court of India',
  'Punjab and Haryana High Court, Chandigarh',
  'Sessions Court Sangrur',
];

const DATE_PRESETS: Array<{ id: JudgmentDatePresetId; label: string }> = [
  { id: 'all', label: 'All Dates' },
  { id: 'pre-bns-cutoff', label: 'Pre-01 Jul 2024 (IPC/CrPC/IEA)' },
  { id: 'post-bns-cutoff', label: 'Post-01 Jul 2024 (BNS/BNSS/BSA)' },
  { id: 'last-30-days', label: 'Last 30 Days' },
  { id: 'last-90-days', label: 'Last 90 Days' },
  { id: 'current-year', label: 'This Year' },
];

const SORT_LABELS: Record<JudgmentSortOption, string> = {
  'date-desc': 'Newest Decision First',
  'date-asc': 'Oldest Decision First',
  relevance: 'Best Match / Relevance',
  'title-asc': 'Case Title (A–Z)',
};

interface JudgmentsPortalClientProps {
  initialFilter?: Partial<JudgmentSearchFilter>;
}

function resolveInitialDatePreset(
  filter: JudgmentSearchFilter
): JudgmentDatePresetId | 'custom' {
  if (filter.dateFrom === BNS_CUTOFF_ISO_DATE && !filter.dateTo) {
    return 'post-bns-cutoff';
  }
  if (!filter.dateFrom && filter.dateTo === PRE_BNS_END_ISO_DATE) {
    return 'pre-bns-cutoff';
  }
  if (filter.dateFrom || filter.dateTo) {
    return 'custom';
  }
  return 'all';
}

export function JudgmentsPortalClient({ initialFilter }: JudgmentsPortalClientProps = {}) {
  const { language, isOwner } = useAcademy();
  const [judgments, setJudgments] = useState<JudgmentRecord[]>(SAMPLE_JUDGMENTS);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<JudgmentSearchFilter>(() => ({
    ...DEFAULT_JUDGMENT_FILTER,
    ...initialFilter,
  }));
  const [showAdvanced, setShowAdvanced] = useState<boolean>(
    () => countAdvancedFilters({ ...DEFAULT_JUDGMENT_FILTER, ...initialFilter }) > 0
  );
  const [activeDatePreset, setActiveDatePreset] = useState<JudgmentDatePresetId | 'custom'>(() =>
    resolveInitialDatePreset({ ...DEFAULT_JUDGMENT_FILTER, ...initialFilter })
  );

  // Keep URL query string cleanly synchronized for shareable/bookmarkable searches
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = serializeJudgmentFilterToSearchParams(filter);
    const nextSearch = params.toString();
    const currentSearch = window.location.search.replace(/^\?/, '');
    if (nextSearch === currentSearch) return;
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [filter]);

  // Single bounded Firestore read for published judgments on mount
  useEffect(() => {
    const loadPublished = async () => {
      try {
        const q = query(
          collection(db, 'judgments'),
          where('status', '==', 'published'),
          limit(100)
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

        const liveSlugs = new Set(liveItems.map((i) => i.slug));
        const combined = [
          ...liveItems.sort((a, b) => b.decisionDate.localeCompare(a.decisionDate)),
          ...SAMPLE_JUDGMENTS.filter((s) => !liveSlugs.has(s.slug)),
        ];
        setJudgments(combined);
      } catch (error) {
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

  const courtOptions = useMemo(() => {
    const set = new Set<string>(BASE_COURT_FILTERS);
    for (const j of judgments) {
      if (j.courtName.trim()) {
        set.add(j.courtName.trim());
      }
    }
    return Array.from(set);
  }, [judgments]);

  const allStatutes = useMemo(
    () => Array.from(new Set(judgments.flatMap((j) => j.statutes))).sort((a, b) => a.localeCompare(b)),
    [judgments]
  );

  const evaluation = useMemo(
    () => filterAndSortJudgments(judgments, filter),
    [judgments, filter]
  );

  const activeFilters = useMemo(() => getActiveFilterDescriptors(filter), [filter]);
  const advancedFilterCount = useMemo(() => countAdvancedFilters(filter), [filter]);

  const updateFilter = <K extends keyof JudgmentSearchFilter>(
    key: K,
    value: JudgmentSearchFilter[K]
  ) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const applyDatePreset = (preset: JudgmentDatePresetId) => {
    const range = resolveDatePresetRange(preset);
    setActiveDatePreset(preset);
    setFilter((prev) => ({
      ...prev,
      dateFrom: range.dateFrom,
      dateTo: range.dateTo,
    }));
  };

  const handleDateInputChange = (field: 'dateFrom' | 'dateTo', value: string) => {
    setActiveDatePreset(value || (field === 'dateFrom' ? filter.dateTo : filter.dateFrom) ? 'custom' : 'all');
    updateFilter(field, value);
  };

  const swapInvertedDates = () => {
    setFilter((prev) => ({
      ...prev,
      dateFrom: prev.dateTo,
      dateTo: prev.dateFrom,
    }));
    setActiveDatePreset('custom');
  };

  const clearSingleFilter = (descriptorKey: ActiveFilterDescriptor['key']) => {
    if (descriptorKey === 'dateRange') {
      setActiveDatePreset('all');
      setFilter((prev) => ({ ...prev, dateFrom: '', dateTo: '' }));
      return;
    }
    setFilter((prev) => ({
      ...prev,
      [descriptorKey]: DEFAULT_JUDGMENT_FILTER[descriptorKey],
    }));
  };

  const resetAllFilters = () => {
    setFilter(DEFAULT_JUDGMENT_FILTER);
    setActiveDatePreset('all');
  };

  const canSwapDates =
    Boolean(evaluation.dateRangeError) &&
    isStrictIsoDate(filter.dateFrom) &&
    isStrictIsoDate(filter.dateTo) &&
    filter.dateFrom > filter.dateTo;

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
            Filter verified rulings by court, statutory section (BNS, BNSS, BSA, NDPS, NI Act), case title, neutral citation, bench, multilingual headnote, and decision date range. Preview records remain explicitly marked until replaced by the Sole Owner.
          </p>
        </div>

        {isOwner && (
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap shrink-0 self-start"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Publish Judgment in Owner Studio</span>
          </Link>
        )}
      </div>

      {/* Primary + Advanced Multi-Field Search & Date Range Panel */}
      <section
        aria-label="Daily Judgments Archive Search and Filters"
        className="my-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="p-5 space-y-4">
          {/* Primary Search & Facet Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="relative md:col-span-5">
              <Search
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Keyword search across all judgment fields"
                value={filter.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                placeholder='Search title, citation, bench, section, or EN/PA/HI headnote (use "exact phrase")...'
                className="w-full pl-10 pr-9 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[42px]"
              />
              {filter.query && (
                <button
                  type="button"
                  aria-label="Clear keyword search"
                  onClick={() => updateFilter('query', '')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by court"
                value={filter.courtFilter}
                onChange={(e) => updateFilter('courtFilter', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                {courtOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by statutory section"
                value={filter.statuteFilter}
                onChange={(e) => updateFilter('statuteFilter', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                <option value="All">All Statutory Sections</option>
                {allStatutes.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by verification status"
                value={filter.verificationFilter}
                onChange={(e) =>
                  updateFilter(
                    'verificationFilter',
                    e.target.value as JudgmentVerificationFilter
                  )
                }
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                <option value="all">All Records</option>
                <option value="verified">Owner Verified Only</option>
                <option value="sample">Sample Previews Only</option>
              </select>
            </div>
          </div>

          {/* Secondary Toolbar: Advanced Search Toggle, Sort Selector & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                aria-expanded={showAdvanced}
                aria-controls="judgments-advanced-filters"
                onClick={() => setShowAdvanced((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                  showAdvanced || advancedFilterCount > 0
                    ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {showAdvanced ? 'Hide Multi-Field & Date Filters' : 'Multi-Field Search & Date Range'}
                  {advancedFilterCount > 0 ? ` (${advancedFilterCount})` : ''}
                </span>
              </button>

              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-navy)] transition-colors min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset All ({activeFilters.length})</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
              <label htmlFor="judgments-sort" className="text-xs text-[var(--ink-muted)] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="judgments-sort"
                aria-label="Sort judgments"
                value={filter.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value as JudgmentSortOption)}
                className="px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
              >
                {Object.entries(SORT_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Advanced Multi-Field Search & Decision Date Range Drawer */}
        {showAdvanced && (
          <div
            id="judgments-advanced-filters"
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-6"
          >
            {/* Part 1: Multi-Field Legal Criteria */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                  Multi-Field Legal Search
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  All populated fields combine with AND logic; wrap phrases in quotes for exact matches.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="filter-case-title"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Case Title / Parties
                  </label>
                  <input
                    id="filter-case-title"
                    type="text"
                    value={filter.titleQuery}
                    onChange={(e) => updateFilter('titleQuery', e.target.value)}
                    placeholder="e.g., State of Punjab, Grounds of Arrest..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-citation"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Neutral / Reporter Citation
                  </label>
                  <input
                    id="filter-citation"
                    type="text"
                    value={filter.citationQuery}
                    onChange={(e) => updateFilter('citationQuery', e.target.value)}
                    placeholder="e.g., 2024 INSC, 2025:PHHC, SCC..."
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-bench"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Bench / Coram
                  </label>
                  <input
                    id="filter-bench"
                    type="text"
                    value={filter.benchQuery}
                    onChange={(e) => updateFilter('benchQuery', e.target.value)}
                    placeholder="e.g., Hon'ble Justice, Division Bench..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-statute-query"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Statute / Section Free-Text
                  </label>
                  <input
                    id="filter-statute-query"
                    type="text"
                    value={filter.statuteQuery}
                    onChange={(e) => updateFilter('statuteQuery', e.target.value)}
                    placeholder="e.g., 52A NDPS, 531 BNSS, Article 22(1)..."
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="filter-headnote"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Headnote / Ratio &amp; Full Summary (English, ਪੰਜਾਬੀ Gurmukhi, हिन्दी)
                  </label>
                  <input
                    id="filter-headnote"
                    type="text"
                    value={filter.headnoteQuery}
                    onChange={(e) => updateFilter('headnoteQuery', e.target.value)}
                    placeholder="e.g., representative sampling, ਧਾਰਾ 531, लंबित, chain of custody..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>
              </div>
            </div>

            {/* Part 2: Decision Date Range & Statutory Era Presets */}
            <div className="pt-5 border-t border-[var(--border-hairline)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                    Decision Date Range &amp; Statutory Era
                  </h2>
                </div>
                <span className="text-xs text-[var(--ink-muted)]">
                  01 July 2024 marks the BNS / BNSS / BSA commencement boundary
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-3">
                  <label
                    htmlFor="filter-date-from"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Decision Date From
                  </label>
                  <input
                    id="filter-date-from"
                    type="date"
                    value={filter.dateFrom}
                    onChange={(e) => handleDateInputChange('dateFrom', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="filter-date-to"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Decision Date To
                  </label>
                  <input
                    id="filter-date-to"
                    type="date"
                    value={filter.dateTo}
                    onChange={(e) => handleDateInputChange('dateTo', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-6 flex items-center justify-start lg:justify-end">
                  <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[var(--ink-primary)] cursor-pointer py-2 min-h-[40px]">
                    <input
                      type="checkbox"
                      checked={filter.hasPdfOnly}
                      onChange={(e) => updateFilter('hasPdfOnly', e.target.checked)}
                      className="w-4 h-4 accent-[var(--accent-burgundy)]"
                    />
                    <span>Show only judgments with an attached official PDF link</span>
                  </label>
                </div>
              </div>

              {/* Quick Date & Era Presets */}
              <div
                role="group"
                aria-label="Quick decision date range presets"
                className="flex flex-wrap items-center gap-2"
              >
                {DATE_PRESETS.map((preset) => {
                  const isActive = activeDatePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => applyDatePreset(preset.id)}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors min-h-[36px] ${
                        isActive
                          ? 'border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-navy)]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Inline Date Range Validation Alert */}
              {evaluation.dateRangeError && (
                <div
                  role="alert"
                  className="p-3.5 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--accent-burgundy)]"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{evaluation.dateRangeError}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {canSwapDates && (
                      <button
                        type="button"
                        onClick={swapInvertedDates}
                        className="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                      >
                        Swap Start &amp; End Dates
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => clearSingleFilter('dateRange')}
                      className="px-3 py-1.5 text-xs font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--bg-canvas)]"
                    >
                      Clear Dates
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Phase 05 Precedent & Neutral Citation Inspector */}
      <PrecedentInspectorPanel />

      {/* Main List + Official Links Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Results Summary & Removable Active Filter Controls */}
          <div className="flex flex-col gap-3 pb-3 border-b border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <p aria-live="polite">
                Showing{' '}
                <span className="font-semibold text-[var(--ink-primary)]">
                  {evaluation.items.length}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-[var(--ink-primary)]">
                  {evaluation.totalCount}
                </span>{' '}
                records
                <span aria-hidden="true"> · </span>
                <span>{SORT_LABELS[filter.sortBy]}</span>
              </p>
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-[var(--link-color)] hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {activeFilters.length > 0 && (
              <div
                aria-label="Active search filters"
                className="flex flex-wrap items-center gap-2"
              >
                {activeFilters.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => clearSingleFilter(item.key)}
                    aria-label={`Remove ${item.label} filter: ${item.value}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{item.label}:</span>
                    <span className="font-medium max-w-[200px] truncate">{item.value}</span>
                    <X className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-44 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse"
                />
              ))}
            </div>
          ) : evaluation.dateRangeError ? (
            <div className="p-8 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-center space-y-3">
              <p className="font-display text-xl text-[var(--ink-primary)]">
                Invalid Decision Date Range
              </p>
              <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto">
                {evaluation.dateRangeError}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {canSwapDates && (
                  <button
                    type="button"
                    onClick={swapInvertedDates}
                    className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                  >
                    Swap Start &amp; End Dates
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => clearSingleFilter('dateRange')}
                  className="px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
                >
                  Clear Date Range
                </button>
              </div>
            </div>
          ) : evaluation.items.length === 0 ? (
            <div className="p-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center">
              <p className="font-display text-xl text-[var(--ink-primary)]">
                No Judgments Match Your Filter
              </p>
              <p className="text-sm text-[var(--ink-muted)] mt-2">
                Adjust or clear one of your active search fields, statutory filters, or decision date bounds to inspect published judgments.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            evaluation.items.map(({ judgment: j, matchedFields }) => (
              <article
                key={j.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <p className="text-xs text-[var(--ink-muted)]">
                  {j.courtName} · Decided {j.decisionDate} · {j.citation}
                  {j.isSample ? ' · Sample Preview Record' : ' · Owner Verified'}
                  {j.pdfUrl ? ' · PDF Attached' : ''}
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
                {language === 'bilingual' && j.headnotePa && (
                  <p className="text-sm text-[var(--ink-secondary)] mt-2 pt-2 border-t border-dashed border-[var(--border-hairline)] leading-relaxed font-gurmukhi">
                    {j.headnotePa}
                  </p>
                )}

                {matchedFields.length > 0 && (
                  <p className="mt-3 text-xs text-[var(--link-color)]">
                    Matched in: {matchedFields.join(' · ')}
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                    {j.statutes.join(' · ')}
                  </p>
                  <div className="flex items-center gap-4">
                    {j.pdfUrl && (
                      <a
                        href={j.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-burgundy)] whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                    <Link
                      href={`/judgments/${j.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline whitespace-nowrap"
                    >
                      <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Full Digest &amp; Sources →</span>
                    </Link>
                  </div>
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
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
