import type { Metadata } from 'next';
import Link from 'next/link';
import { ACADEMY_COURSES } from '@/lib/legal-data';
import { LessonDetailClient } from '@/components/LessonDetailClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  const lesson = course?.lessons.find((l) => l.slug === lessonSlug);
  if (!course || !lesson) {
    return {
      title: 'Lesson Not Found',
    };
  }
  return {
    title: `${lesson.title} — ${course.title}`,
    description: `${lesson.summary} Governing Statute: ${lesson.governingStatute}.`,
  };
}

export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  const lesson = course?.lessons.find((l) => l.slug === lessonSlug);

  if (!course || !lesson) {
    return (
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
          Curriculum Lesson Not Found
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          Return to the directory-first curriculum to open an approved Criminal Law Practice Academy module.
        </p>
        <Link
          href="/#academy"
          className="inline-block mt-6 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white"
        >
          Return to Academy
        </Link>
      </div>
    );
  }

  return <LessonDetailClient course={course} lesson={lesson} />;
}
