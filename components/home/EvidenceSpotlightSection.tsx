'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { EVIDENCE_SPOTLIGHT_TOPICS } from '@/lib/navigation/catalogue';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function EvidenceSpotlightSection() {
  return (
    <section
      id="evidence-spotlight"
      aria-labelledby="evidence-spotlight-heading"
      className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
              Evidence Law Spotlight · Navigation Foundation
            </p>
            <h2
              id="evidence-spotlight-heading"
              className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
            >
              Criminal Evidence Academy
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              Dedicated architectural slot for the upcoming Bharatiya Sakshya Adhiniyam (BSA 2023) &amp; Indian Evidence Act (IEA 1872) trial practice curriculum. Module 04 (Electronic Evidence s. 63 BSA) is active now; remaining topics await substantive legal review in Phases 03–06.
            </p>
          </div>
          <StatusIndicator kind="pending" label="Curriculum expansion scheduled" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EVIDENCE_SPOTLIGHT_TOPICS.map((topic) => {
            const isAvailable = topic.status === 'available';
            return (
              <Link
                key={topic.slug}
                href={topic.href}
                className="group border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-burgundy)] hover:bg-[var(--bg-surface)] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Scale className="w-4 h-4 text-[var(--link-color)] shrink-0" aria-hidden="true" />
                    <StatusIndicator
                      kind={isAvailable ? 'available' : 'pending'}
                      label={isAvailable ? 'Active module' : 'Pending'}
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--link-color)] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                    {topic.statuteAxis}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {topic.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link-color)]">
                  <span>{isAvailable ? 'Open Module 04' : 'Inspect Scope'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
