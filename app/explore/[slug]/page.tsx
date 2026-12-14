import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getExploreTopicBySlug } from '@/lib/navigation/catalogue';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { EmptyState } from '@/components/ui/States';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getExploreTopicBySlug(slug);
  if (!topic) {
    return {
      title: 'Directory Section Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${topic.title} — ${topic.category}`,
    description: topic.summary,
    robots: { index: false, follow: false },
  };
}

export default async function ExploreTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getExploreTopicBySlug(slug);
  if (!topic) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[980px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: topic.parentLabel, href: topic.parentHref },
          { label: topic.title },
        ]}
        parentHref={topic.parentHref}
        parentLabel={topic.parentLabel}
        showRoadmapReturn
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator
            kind={topic.status === 'available' ? 'available' : 'pending'}
            label={topic.status === 'available' ? 'Available' : 'Educational content pending'}
          />
          <span className="text-xs text-[var(--ink-muted)]">{topic.category}</span>
        </div>

        <h1 className="type-chapter-heading text-3xl sm:text-4xl">{topic.title}</h1>
        {topic.punjabiTitle && (
          <p lang="pa" className="type-punjabi-term text-lg">
            {topic.punjabiTitle}
          </p>
        )}
        <p className="type-explanation text-sm sm:text-base">{topic.summary}</p>
      </header>

      <section className="py-8 space-y-6">
        <EmptyState
          statusKind="pending"
          statusLabel={topic.targetPhase}
          title="Substantive Legal Content Scheduled for Upcoming Phase"
          description="In accordance with Phase 02 governance rules, Criminal Law Practice Academy does not populate unverified procedural guidance or fabricated statutory commentary just to fill a directory. This section’s navigation structure and hierarchical parent paths are verified and ready for reviewed curriculum authoring."
          actionHref={topic.relatedHref || '/#academy'}
          actionLabel={topic.relatedLabel || 'Study Active Modules (00–04)'}
        />

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--ink-primary)]">
              Want to inspect official bare acts or daily court portals now?
            </p>
            <p className="mt-0.5">
              Visit our verified Daily Judgments Entry Portal or study Modules 00–04.
            </p>
          </div>
          <Link
            href="/daily-judgments"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap"
          >
            <span>Open Daily Judgments Portal</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
