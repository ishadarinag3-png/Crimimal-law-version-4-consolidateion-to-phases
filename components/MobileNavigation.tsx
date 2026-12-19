'use client';

import React, { useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Search,
  Bookmark,
  GraduationCap,
  X,
  ArrowRight,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { getUiStrings } from '@/lib/i18n/ui-strings';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { useModalFocusTrap } from '@/components/ui/useModalFocusTrap';

const SECONDARY_DESTINATIONS: Array<{
  href: string;
  label: string;
  status: 'available' | 'pending';
}> = [
  { href: '/development-roadmap', label: '40-phase Development Roadmap', status: 'available' },
  { href: '/advanced-practice', label: 'Advanced Punjab Practice · Phases 20–30', status: 'available' },
  { href: '/practice-lab', label: 'Punjab Practice Lab (Tracker, Drafting & Courtroom)', status: 'available' },
  { href: '/drafting-studio', label: 'Intelligent Legal Drafting Studio (Phase 56)', status: 'available' },
  { href: '/advocate-diary', label: 'Digital Advocate Diary (Phase 57)', status: 'available' },
  { href: '/chamber-workspace', label: 'Chamber, Folders & Tiers (Phase 45/61/64)', status: 'available' },
  { href: '/courtroom-simulator', label: 'Virtual Courtroom Simulator (Phase 60)', status: 'available' },
  { href: '/evidence-workbench', label: 'Evidence Workbench (BSA 2023 & IEA 1872)', status: 'available' },
  { href: '/fir-evidence-analysis', label: 'FIR & Evidence Analysis (Phase 58–59)', status: 'available' },
  { href: '/law-comparison', label: 'IPC/BNS · CrPC/BNSS · IEA/BSA Comparison', status: 'available' as const },
  { href: '/special-statutes', label: 'Special Criminal Statutes (18 Subjects)', status: 'available' as const },
  { href: '/courses', label: 'Criminal Practice Modules (00–10)', status: 'available' as const },
  { href: '/#roadmap', label: 'Criminal Case Roadmap (00–17)', status: 'available' as const },
  { href: '/judgment-search', label: 'Judgment & Citation Search (Phase 42)', status: 'available' as const },
  { href: '/precedent-intelligence', label: 'Precedent Intelligence (Phase 43)', status: 'available' as const },
  { href: '/legal-updates', label: 'Punjab Legal Updates (Phase 46)', status: 'available' as const },
  { href: '/legal-digests', label: 'Legal Digests & Punjabi-English Hub (Phase 47–48)', status: 'available' as const },
  { href: '/practice-hub', label: 'Unified Search & Topic Hubs (Phase 50–51)', status: 'available' as const },
  { href: '/court-workflows', label: 'Citation Alerts & Court Workflows (Phase 44 & 62)', status: 'available' as const },
  { href: '/practice-tutor', label: 'Practice Tutor & Study Analytics (Phase 63 & 52)', status: 'available' as const },
  { href: '/verification-audit', label: 'Verification Audit & Editorial Queue (Phase 53 & 54)', status: 'available' as const },
  { href: '/release-readiness', label: 'Release Readiness Gate (Phase 55 & 65)', status: 'available' as const },
  { href: '/daily-judgments', label: 'Daily Judgments & Official Court Portals', status: 'available' as const },
  { href: '/precedents', label: 'Precedent Library, Citation Inspector & Sources', status: 'available' as const },
  { href: '/judgments', label: 'Judgments Digest Archive', status: 'available' as const },
  { href: '/#glossary', label: 'Multilingual Legal Terminology Glossary', status: 'available' as const },
  { href: '/settings', label: 'Display Modes, Language & Motion Settings', status: 'available' as const },
  { href: '/design-system', label: 'Roman Design System Reference', status: 'available' as const },
  { href: '/legal/notices', label: 'Educational Use, Privacy & Accessibility', status: 'available' as const },
];

export function MobileNavigation() {
  const pathname = usePathname();
  const {
    language,
    setSearchOpen,
    exploreSheetOpen,
    setExploreSheetOpen,
    isOwner,
  } = useAcademy();
  const strings = getUiStrings(language);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const handleCloseDrawer = useCallback(() => {
    setExploreSheetOpen(false);
  }, [setExploreSheetOpen]);

  useModalFocusTrap({
    open: exploreSheetOpen,
    containerRef: drawerRef,
    initialFocusRef: closeBtnRef,
    onClose: handleCloseDrawer,
  });

  return (
    <>
      {/* Secondary Explore Drawer for narrow mobile screens (P02.19) */}
      {exploreSheetOpen && (
        <div
          ref={drawerRef}
          tabIndex={-1}
          className="lg:hidden fixed inset-0 z-50 bg-black/55 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clpa-explore-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseDrawer();
          }}
        >
          <div className="bg-[var(--bg-surface)] border-t-2 border-[var(--border-ornamental)] max-h-[78vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--border-hairline)]">
              <div>
                <h2
                  id="clpa-explore-drawer-title"
                  className="font-display text-lg font-semibold text-[var(--ink-primary)]"
                >
                  Explore Academy
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  All directories, statutes, tools, and preferences
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close explore menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-hairline)] text-[var(--ink-primary)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Secondary Mobile Navigation" className="overflow-y-auto divide-y divide-[var(--border-hairline)] px-4 pb-6">
              {SECONDARY_DESTINATIONS.map((dest) => (
                <Link
                  key={dest.href}
                  href={dest.href}
                  onClick={() => setExploreSheetOpen(false)}
                  className="py-3.5 flex items-center justify-between gap-3 text-sm text-[var(--ink-primary)] min-h-[44px]"
                >
                  <span className="font-medium">{dest.label}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {dest.status === 'pending' && (
                      <StatusIndicator kind="pending" label="Pending" />
                    )}
                    <ArrowRight className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
                  </div>
                </Link>
              ))}

              {isOwner && (
                <Link
                  href="/admin"
                  onClick={() => setExploreSheetOpen(false)}
                  className="py-3.5 flex items-center justify-between gap-3 text-sm font-semibold text-[var(--link-color)] min-h-[44px]"
                >
                  <span>Owner Administration Studio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Compact 5-Destination Bottom Navigation Bar (P02.19) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] pb-safe-bottom"
      >
        <div className="grid grid-cols-5 h-14">
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors ${
              pathname === '/'
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.home}</span>
          </Link>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setExploreSheetOpen(true)}
            aria-expanded={exploreSheetOpen}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors ${
              exploreSheetOpen
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.explore}</span>
          </button>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] min-h-[44px] transition-colors"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.search}</span>
          </button>

          <Link
            href="/notebook"
            aria-current={pathname.startsWith('/notebook') ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors ${
              pathname.startsWith('/notebook')
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">Saved</span>
          </Link>

          <Link
            href="/#continue-learning"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] min-h-[44px] transition-colors"
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">Learning</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
