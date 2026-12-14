import React from 'react';
import Link from 'next/link';
import { Scale, ArrowLeft } from 'lucide-react';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[780px] px-4 sm:px-6 py-20">
      <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-8 sm:p-10 space-y-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-9 h-9 bg-[var(--accent-burgundy)] text-[#F8F4EA]"
          >
            <Scale className="w-4 h-4" />
          </span>
          <div>
            <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
              Criminal Law Practice Academy
            </p>
            <p className="text-xs text-[var(--ink-muted)]">Developed by Shergill</p>
          </div>
        </div>

        <StatusIndicator kind="warning" label="HTTP 404 · Page Not Found" />

        <h1 className="type-chapter-heading text-3xl sm:text-4xl">
          Requested Academy Record Was Not Found
        </h1>

        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          The page or directory link you requested does not exist or has not yet been published. Return to the main academy directory or inspect our Daily Judgments Portal.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] min-h-[40px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Academy Home</span>
          </Link>
          <Link
            href="/daily-judgments"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
          >
            <span>Open Daily Judgments Portal</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
