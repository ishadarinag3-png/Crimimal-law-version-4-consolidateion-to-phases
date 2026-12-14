import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Scale, ArrowRight } from 'lucide-react';
import { DAILY_JUDGMENT_PORTALS } from '@/lib/navigation/catalogue';
import { OFFICIAL_AUTHORITATIVE_SOURCES } from '@/lib/legal-data';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { EmptyState } from '@/components/ui/States';

export const metadata: Metadata = {
  title: 'Daily Judgments Entry Portal',
  description:
    'Verified official portal links for the Supreme Court of India, Punjab and Haryana High Court, and eCourts services with honest ingestion status indicators.',
  robots: { index: false, follow: false },
};

export default function DailyJudgmentsEntryPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Daily Judgments Entry Portal' },
        ]}
        parentHref="/"
        parentLabel="Academy Home"
        showRoadmapReturn
      />

      <header className="pb-8 border-b border-[var(--border-hairline)] space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator kind="source-available" label="Official court portals verified" />
          <StatusIndicator kind="integration-pending" label="Automated feed scheduled for Phase 08" />
        </div>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl lg:text-5xl">
          Daily Judgments &amp; Official Court Sources
        </h1>
        <p className="type-explanation text-sm sm:text-base">
          Direct links to official Indian judicial repositories for daily criminal orders, neutral citations, and cause lists. Automated ingestion and editorial verification belong to Phase 08; no unauthorised scraping or simulated live judgments are displayed here.
        </p>
      </header>

      {/* Verified Primary Court Portals (P02.21) */}
      <section aria-labelledby="official-portals-heading" className="py-10 border-b border-[var(--border-hairline)]">
        <h2 id="official-portals-heading" className="type-chapter-heading text-2xl mb-6">
          Primary Court Portals &amp; Source Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DAILY_JUDGMENT_PORTALS.map((portal) => (
            <article
              key={portal.id}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusIndicator kind="source-available" label="Official source available" />
                  <StatusIndicator
                    kind={portal.feedStatus === 'integration-pending' ? 'integration-pending' : 'pending'}
                    label={
                      portal.feedStatus === 'integration-pending'
                        ? 'Integration pending'
                        : 'No reviewed judgments available'
                    }
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {portal.courtName}
                </h3>
                <p className="text-xs font-medium text-[var(--ink-muted)]">{portal.jurisdiction}</p>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {portal.scopeNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <dt className="text-[var(--ink-muted)]">Judgment Date</dt>
                    <dd className="font-mono-legal text-[var(--ink-primary)]">Per Official Order</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--ink-muted)]">Upload Date</dt>
                    <dd className="font-mono-legal text-[var(--ink-primary)]">Not Imported</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--ink-muted)]">Last Source Check</dt>
                    <dd className="text-[var(--ink-secondary)]">{portal.lastSourceCheckLabel}</dd>
                  </div>
                </dl>

                <a
                  href={portal.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors min-h-[40px]"
                >
                  <span>Open Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Truthful Reviewed Feed Empty State */}
      <section aria-labelledby="reviewed-feed-heading" className="py-10 border-b border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <h2 id="reviewed-feed-heading" className="type-chapter-heading text-2xl">
              Academy-Reviewed Daily Digests
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              Distinguishes court judgment date, academy upload date, and last successful source verification.
            </p>
          </div>
          <Link
            href="/judgments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline"
          >
            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Searchable Judgments Archive &amp; Sample Templates</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <EmptyState
          statusKind="integration-pending"
          statusLabel="No reviewed daily judgments published yet"
          title="Verified Daily Digest Pipeline Scheduled for Phase 08"
          description="No unverified daily rulings or scraped summaries are displayed. Use the verified official Supreme Court, Punjab & Haryana High Court, and eCourts links above for live cause lists and orders, or browse our structured judgment schema previews in the Judgments Archive."
          actionHref="/judgments"
          actionLabel="Open Judgments Archive"
        />
      </section>

      {/* Statutory & Legislative Primary Portals */}
      <section aria-labelledby="statutory-portals-heading" className="py-10">
        <h2 id="statutory-portals-heading" className="type-chapter-heading text-xl mb-4">
          Verified Statutory &amp; Legal Research Repositories
        </h2>
        <ul className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {OFFICIAL_AUTHORITATIVE_SOURCES.map((src) => (
            <li key={src.url} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">{src.name}</p>
                <p className="text-xs text-[var(--ink-muted)]">{src.scope}</p>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{src.url.replace('https://', '').replace(/\/$/, '')}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
