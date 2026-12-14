import type { Metadata } from 'next';
import { JudgmentsPortalClient } from '@/components/JudgmentsPortalClient';

export const metadata: Metadata = {
  title: 'Daily Judgments Portal',
  description:
    'Search verified Indian criminal law judgments, neutral citations, statutory sections (BNS, BNSS, BSA, NDPS, NI Act), and trilingual headnotes from the Supreme Court of India and Punjab & Haryana High Court.',
};

export default function JudgmentsPage() {
  return <JudgmentsPortalClient />;
}
