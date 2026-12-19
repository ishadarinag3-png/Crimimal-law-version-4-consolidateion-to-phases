'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Gavel,
  BookOpen,
  Scale,
  Newspaper,
  Search,
  GitBranch,
  FileSignature,
  FileSearch,
  CalendarDays,
  ClipboardCheck,
  Languages,
  Layers,
  Bookmark,
  FolderKanban,
  GraduationCap,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { getUiStrings } from '@/lib/i18n/ui-strings';

export function DesktopSidebar() {
  const pathname = usePathname();
  const { language, sidebarCollapsed, setSidebarCollapsed, isOwner } = useAcademy();
  const strings = getUiStrings(language);

  const items = [
    { href: '/', label: strings.nav.home, icon: Home, matchExact: true },
    { href: '/development-roadmap', label: '40-phase Roadmap', icon: Compass, matchPrefix: ['/development-roadmap'] },
    { href: '/advanced-practice', label: 'Advanced Practice 20–30', icon: GraduationCap, matchPrefix: ['/advanced-practice'] },
    { href: '/practice-lab', label: 'Punjab Practice Lab', icon: FileSignature, matchPrefix: ['/practice-lab'] },
    { href: '/drafting-studio', label: 'Drafting Studio', icon: FileSignature, matchPrefix: ['/drafting-studio'] },
    { href: '/advocate-diary', label: 'Advocate Diary', icon: CalendarDays, matchPrefix: ['/advocate-diary'] },
    { href: '/chamber-workspace', label: 'Chamber & Folders', icon: FolderKanban, matchPrefix: ['/chamber-workspace'] },
    { href: '/courtroom-simulator', label: 'Courtroom Simulator', icon: Gavel, matchPrefix: ['/courtroom-simulator'] },
    { href: '/evidence-workbench', label: strings.nav.evidenceAcademy, icon: Scale, matchPrefix: ['/evidence-workbench'] },
    { href: '/fir-evidence-analysis', label: 'FIR & Evidence', icon: FileSearch, matchPrefix: ['/fir-evidence-analysis'] },
    { href: '/law-comparison', label: strings.nav.criminalStatutes, icon: BookOpen, matchPrefix: ['/law-comparison'] },
    { href: '/special-statutes', label: '18 Special Statutes', icon: Compass, matchPrefix: ['/special-statutes'] },
    { href: '/courses', label: strings.nav.criminalPractice, icon: Gavel, matchPrefix: ['/courses'] },
    { href: '/judgment-search', label: 'Judgment Search', icon: Search, matchPrefix: ['/judgment-search'] },
    { href: '/precedent-intelligence', label: 'Precedent Intelligence', icon: GitBranch, matchPrefix: ['/precedent-intelligence'] },
    { href: '/legal-updates', label: 'Legal Updates', icon: Newspaper, matchPrefix: ['/legal-updates'] },
    { href: '/legal-digests', label: 'Digests & Bilingual', icon: Languages, matchPrefix: ['/legal-digests'] },
    { href: '/practice-hub', label: 'Practice Hub & Search', icon: Layers, matchPrefix: ['/practice-hub'] },
    { href: '/court-workflows', label: 'Alerts & Workflows', icon: ClipboardCheck, matchPrefix: ['/court-workflows'] },
    { href: '/practice-tutor', label: 'Practice Tutor & Analytics', icon: GraduationCap, matchPrefix: ['/practice-tutor'] },
    { href: '/verification-audit', label: 'Verification Audit', icon: ShieldCheck, matchPrefix: ['/verification-audit'] },
    { href: '/release-readiness', label: 'Release Readiness', icon: ShieldCheck, matchPrefix: ['/release-readiness'] },
    { href: '/daily-judgments', label: strings.nav.judgments, icon: Newspaper, matchPrefix: ['/daily-judgments', '/judgments'] },
    { href: '/precedents', label: 'Precedents & Sources', icon: Scale, matchPrefix: ['/precedents'] },
    { href: '/#glossary', label: strings.nav.terminology, icon: Languages },
    { href: '/notebook', label: strings.nav.savedMaterials, icon: Bookmark, matchPrefix: ['/notebook'] },
    { href: '/#continue-learning', label: strings.nav.myLearning, icon: GraduationCap },
    { href: '/settings', label: strings.nav.settings, icon: Settings, matchPrefix: ['/settings'] },
  ];

  return (
    <aside
      aria-label="Academy directory navigation"
      className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-[width] duration-200 ${
        sidebarCollapsed ? 'w-[72px]' : 'w-60'
      }`}
    >
      <div className="sticky top-16 flex flex-col justify-between h-[calc(100vh-4rem)] overflow-y-auto py-4 px-2.5">
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[var(--border-hairline)]">
            {!sidebarCollapsed && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Navigation
              </span>
            )}
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-expanded={!sidebarCollapsed}
              aria-label={sidebarCollapsed ? 'Expand sidebar navigation' : 'Collapse sidebar navigation'}
              className="inline-flex items-center justify-center w-8 h-8 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] transition-colors ml-auto"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <nav aria-label="Sidebar Primary Navigation" className="space-y-0.5">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = item.matchExact
                ? pathname === '/'
                : item.matchPrefix
                  ? item.matchPrefix.some((p) => pathname.startsWith(p))
                  : false;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={sidebarCollapsed ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-2.5 py-2.5 text-xs font-medium transition-colors min-h-[40px] ${
                    isActive
                      ? 'bg-[var(--accent-burgundy)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]/65'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-3 mt-3 border-t border-[var(--border-hairline)] space-y-1">
          <Link
            href="/design-system"
            title={sidebarCollapsed ? strings.nav.designSystem : undefined}
            aria-current={pathname === '/design-system' ? 'page' : undefined}
            className={`flex items-center gap-3 px-2.5 py-2 text-xs font-medium transition-colors min-h-[38px] ${
              pathname === '/design-system'
                ? 'bg-[var(--accent-navy)] text-white'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]/65'
            }`}
          >
            <Palette className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span className="truncate">{strings.nav.designSystem}</span>}
          </Link>

          {isOwner && (
            <Link
              href="/admin"
              title={sidebarCollapsed ? 'Owner Admin Studio' : undefined}
              aria-current={pathname === '/admin' ? 'page' : undefined}
              className={`flex items-center gap-3 px-2.5 py-2 text-xs font-medium transition-colors min-h-[38px] ${
                pathname === '/admin'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'text-[var(--link-color)] hover:bg-[var(--bg-subtle)]/65'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span className="truncate">Owner Studio</span>}
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
