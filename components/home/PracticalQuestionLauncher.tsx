'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { PRACTICAL_QUESTIONS } from '@/lib/navigation/catalogue';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function PracticalQuestionLauncher() {
  return (
    <section
      id="where-next"
      aria-labelledby="where-next-heading"
      className="py-14 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
              Practical Question Launcher · Courtroom Orientation
            </p>
            <h2
              id="where-next-heading"
              className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
            >
              Where Does This File Go Next?
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              Entry points for real procedural bottlenecks faced by junior advocates in Punjab courts. Verified modules open directly; upcoming topics display honest pending status rather than unverified summaries.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRACTICAL_QUESTIONS.map((item) => {
            const isAvailable = item.status === 'available';
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-burgundy)] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <HelpCircle
                      className="w-4 h-4 text-[var(--link-color)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <StatusIndicator
                      kind={isAvailable ? 'available' : 'pending'}
                      label={isAvailable ? 'Verified module' : 'Content pending'}
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--link-color)] transition-colors leading-snug">
                    {item.question}
                  </h3>
                  <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)]">
                    {item.punjabiHint}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    Office path: {item.officeContext}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--ink-secondary)] truncate">{item.linkedModuleLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[var(--link-color)] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
