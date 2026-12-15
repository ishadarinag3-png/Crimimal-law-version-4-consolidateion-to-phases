import type { Metadata } from 'next';
import Link from 'next/link';
import { ACADEMY_COURSES } from '@/lib/legal-data';
import { CourseOverviewClient } from '@/components/CourseOverviewClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course) {
    return {
      title: 'Curriculum Module Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${course.title} — Criminal Law Practice Academy`,
    description: `${course.summary} Focus: ${course.jurisdictionFocus}.`,
    robots: { index: false, follow: false },
  };
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);

  if (!course) {
    return (
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
          Curriculum Module Not Found
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          Browse the directory-first curriculum to open any active Criminal Law Practice Academy module.
        </p>
        <Link
          href="/courses"
          className="inline-block mt-6 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white"
        >
          Open Curriculum Directory
        </Link>
      </div>
    );
  }

  return <CourseOverviewClient course={course} />;
}
