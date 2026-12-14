'use client';

import React from 'react';
import { ReadingToolbar } from '@/components/ui/ReadingToolbar';
import { HeroSection } from '@/components/home/HeroSection';
import { PracticalQuestionLauncher } from '@/components/home/PracticalQuestionLauncher';
import { ContinueLearningSection } from '@/components/home/ContinueLearningSection';
import { CriminalRoadmapSection } from '@/components/CriminalRoadmapSection';
import { PracticeDirectoriesSection } from '@/components/home/PracticeDirectoriesSection';
import { EvidenceSpotlightSection } from '@/components/home/EvidenceSpotlightSection';
import { JudgmentsHomeSection } from '@/components/home/JudgmentsHomeSection';
import { TerminologyOfDaySection } from '@/components/home/TerminologyOfDaySection';
import { DashboardAndToolsSection } from '@/components/home/DashboardAndToolsSection';
import { StatuteTransitionSection } from '@/components/home/StatuteTransitionSection';
import { AiChamberSection } from '@/components/AiChamberSection';
import { EditableDiagramStudio } from '@/components/EditableDiagramStudio';
import { DraftingLabSection } from '@/components/DraftingLabSection';

/**
 * Modular Phase 02 Homepage Orchestrator (P02.16, E02.01)
 * Preserves all Phase 01 interactive workbenches while delivering the complete
 * 13-section Roman legal academy homepage architecture.
 */
export function HomeWorkbenchClient() {
  return (
    <div>
      {/* Persistent Language, Display Mode & Focused Reading Ergonomics Bar */}
      <ReadingToolbar showJurisdiction />

      {/* Section 2: Roman Hero with Original Lady Justice Artwork & Animated Bronze Scales */}
      <HeroSection />

      {/* Section 3: Practical Question Launcher — "Where Does This File Go Next?" */}
      <PracticalQuestionLauncher />

      {/* Section 4: Continue Learning (Truthful Empty State / Real Progress) */}
      <ContinueLearningSection />

      {/* Section 5: Criminal Case Lifecycle Roadmap (00–17) — Preserved & Accessible */}
      <CriminalRoadmapSection />

      {/* Section 6: 14 Frequently Used Practice Directories + Active Modules 00–04 */}
      <PracticeDirectoriesSection />

      {/* Section 7: Evidence Law Spotlight (BSA / IEA / Cross-Examination / Exhibits) */}
      <EvidenceSpotlightSection />

      {/* Sections 8 & 9: Landmark Judgments & Daily Judgments (Official Court Portals) */}
      <JudgmentsHomeSection />

      {/* Section 10: Legal Terminology of the Day & Punjab Criminal Court Glossary */}
      <TerminologyOfDaySection />

      {/* Sections 11 & 12: Learning Dashboard Preview, 8 Practice Tools, Julius Caesar Cultural Visual & Proposed Access Models */}
      <DashboardAndToolsSection />

      {/* Preserved Interactive Workbenches (M02 Continuity) */}
      <StatuteTransitionSection />
      <AiChamberSection />
      <EditableDiagramStudio />
      <DraftingLabSection />
    </div>
  );
}
