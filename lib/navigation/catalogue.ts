/**
 * Criminal Law Practice Academy (CLPA) — Navigation, Directory & Homepage Infrastructure Catalogue
 * Covers P02.16 (Sections 3, 6, 7, 12), P02.17, P02.19, P02.20, P02.21, and A02.02.
 * Preserves existing Phase 01 canonical IDs without creating duplicate directory records before Phase 03.
 */

export type FeatureAvailability =
  | 'available'
  | 'educational-content-pending'
  | 'integration-pending'
  | 'planned-phase';

export interface PracticalQuestionEntry {
  id: string;
  question: string;
  punjabiHint: string;
  officeContext: string;
  status: FeatureAvailability;
  href: string;
  linkedModuleLabel: string;
}

export interface PracticeDirectoryEntry {
  slug: string;
  title: string;
  punjabiTitle: string;
  scope: string;
  status: FeatureAvailability;
  href: string;
  existingCourseId?: string;
  targetPhase: string;
}

export interface EvidenceTopicEntry {
  slug: string;
  title: string;
  statuteAxis: string;
  summary: string;
  status: FeatureAvailability;
  href: string;
}

export interface PracticeToolEntry {
  slug: string;
  title: string;
  summary: string;
  status: FeatureAvailability;
  href: string;
  targetPhase: string;
}

export interface CommercialTierEntry {
  id: string;
  name: string;
  status: 'available' | 'proposed';
  availabilityLabel: string;
  summary: string;
  highlights: string[];
}

export interface DailyCourtPortalEntry {
  id: string;
  courtName: string;
  jurisdiction: string;
  portalUrl: string;
  sourceStatus: 'official-source-available' | 'integration-pending';
  feedStatus: 'integration-pending' | 'no-reviewed-judgments';
  lastSourceCheckLabel: string;
  scopeNote: string;
}

export const PRACTICAL_QUESTIONS: PracticalQuestionEntry[] = [
  {
    id: 'q-criminal-complaint',
    question: 'Where is a criminal complaint submitted?',
    punjabiHint: 'ਇਸਤਗਾਸਾ (Private Complaint) ਕਿੱਥੇ ਦਾਖ਼ਲ ਹੁੰਦਾ ਹੈ?',
    officeContext: 'Filing Counter / Duty Magistrate / Illaqa Magistrate (Sangrur & Sunam)',
    status: 'available',
    href: '/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam',
    linkedModuleLabel: 'Module 00 — Navigating Punjab Court Offices',
  },
  {
    id: 'q-after-fir',
    question: 'What follows registration of an FIR?',
    punjabiHint: 'ਐਫ਼.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਤੋਂ ਬਾਅਦ ਕੀ ਹੁੰਦਾ ਹੈ?',
    officeContext: 'Police Station Munshi → Illaqa Magistrate (Special Report) → Investigation',
    status: 'available',
    href: '/courses/module-1-police-investigation-remand-procedure/fir-to-remand-magistrate-production-bnss',
    linkedModuleLabel: 'Module 01 — FIR to Remand & Production',
  },
  {
    id: 'q-bail-application',
    question: 'Where does a bail application go?',
    punjabiHint: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਕਿੱਥੇ ਲੱਗਦੀ ਹੈ?',
    officeContext: 'Filing Counter → Sessions / Illaqa Magistrate → Reader & Ahlmad',
    status: 'available',
    href: '/courses/module-2-bail-practice-punjab-courts/anticipatory-regular-default-bail-bnss',
    linkedModuleLabel: 'Module 02 — Bail Practice (Sangrur & P&H HC)',
  },
  {
    id: 'q-after-challan',
    question: 'What happens after a challan is presented?',
    punjabiHint: 'ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਦਾਲਤ ਵਿੱਚ ਕੀ ਕਾਰਵਾਈ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Naib Court → Criminal Ahlmad → Supply of Copies (s. 230 BNSS / s. 207 CrPC)',
    status: 'available',
    href: '/#roadmap',
    linkedModuleLabel: 'Criminal Case Roadmap — Stages 07 to 09',
  },
  {
    id: 'q-seized-property',
    question: 'How is seized property released?',
    punjabiHint: 'ਜ਼ਬਤ ਵਾਹਨ ਜਾਂ ਸਮਾਨ ਦੀ ਸੁਪਰਦਾਰੀ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Superdari Application → Police Station Malkhana Report → Surety Bond',
    status: 'educational-content-pending',
    href: '/explore/superdari-academy',
    linkedModuleLabel: 'Superdari Academy (Scheduled for Phase 03)',
  },
  {
    id: 'q-witness-examination',
    question: 'How are witnesses examined?',
    punjabiHint: 'ਗਵਾਹਾਂ ਦੀ ਗਵਾਹੀ ਅਤੇ ਜਿਰਾਹ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Courtroom Witness Box → Examination-in-Chief → Cross-Examination → Re-examination',
    status: 'educational-content-pending',
    href: '/explore/cross-examination-academy',
    linkedModuleLabel: 'Cross-Examination Academy (Scheduled for Phase 03)',
  },
  {
    id: 'q-exhibits-identified',
    question: 'How are exhibits identified?',
    punjabiHint: 'ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ Exhibit (Ex.P / Ex.D) ਕਿਵੇਂ ਲੱਗਦੇ ਹਨ?',
    officeContext: 'Trial Court Record → Proof of Execution → Objection Recording → Exhibit Marking',
    status: 'educational-content-pending',
    href: '/explore/exhibits-and-objections',
    linkedModuleLabel: 'Evidence Academy — Exhibits & Objections (Pending)',
  },
];

export const PRACTICE_DIRECTORIES: PracticeDirectoryEntry[] = [
  {
    slug: 'bail-academy',
    title: 'Bail Academy',
    punjabiTitle: 'ਜ਼ਮਾਨਤ ਅਕੈਡਮੀ',
    scope: 'Regular, anticipatory, and statutory default bail across Magistrate, Sessions, and P&H High Court.',
    status: 'available',
    href: '/courses/module-2-bail-practice-punjab-courts/anticipatory-regular-default-bail-bnss',
    existingCourseId: 'course-m02',
    targetPhase: 'Active (Module 02) · Expanded in Phase 03',
  },
  {
    slug: 'superdari-academy',
    title: 'Superdari Academy',
    punjabiTitle: 'ਸੁਪਰਦਾਰੀ ਅਕੈਡਮੀ',
    scope: 'Release of seized vehicles, case property, Malkhana verification, and surety bonds.',
    status: 'educational-content-pending',
    href: '/explore/superdari-academy',
    targetPhase: 'Phase 03 — Canonical Curriculum Expansion',
  },
  {
    slug: 'criminal-trial-academy',
    title: 'Criminal Trial Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਕੈਡਮੀ',
    scope: 'Framing of charge, prosecution evidence, Section 351 BNSS / 313 CrPC statement, defence & final arguments.',
    status: 'educational-content-pending',
    href: '/explore/criminal-trial-academy',
    targetPhase: 'Phase 03 — Canonical Curriculum Expansion',
  },
  {
    slug: 'criminal-evidence-academy',
    title: 'Criminal Evidence Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਸਬੂਤ ਅਕੈਡਮੀ',
    scope: 'Bharatiya Sakshya Adhiniyam (BSA 2023) & Indian Evidence Act (IEA 1872) courtroom practice.',
    status: 'educational-content-pending',
    href: '/explore/criminal-evidence-academy',
    targetPhase: 'Phase 03 & Phase 06 — Evidence Academy',
  },
  {
    slug: 'cross-examination-academy',
    title: 'Cross-Examination Academy',
    punjabiTitle: 'ਜਿਰਾਹ ਅਕੈਡਮੀ',
    scope: 'Contradicting prior statements (s. 148 BSA / s. 145 IEA), IO examination, and witness credit testing.',
    status: 'educational-content-pending',
    href: '/explore/cross-examination-academy',
    targetPhase: 'Phase 06 — Examination Simulator',
  },
  {
    slug: 'police-investigation',
    title: 'Police Investigation',
    punjabiTitle: 'ਪੁਲਿਸ ਤਫ਼ਤੀਸ਼ ਪ੍ਰਕਿਰਿਆ',
    scope: 'DDR/Rapat Roznamcha, Zero FIR, arrest safeguards, police remand, and challan scrutiny.',
    status: 'available',
    href: '/courses/module-1-police-investigation-remand-procedure/fir-to-remand-magistrate-production-bnss',
    existingCourseId: 'course-m01',
    targetPhase: 'Active (Module 01) · Expanded in Phase 03',
  },
  {
    slug: 'court-ministerial-procedures',
    title: 'Court Ministerial Procedures',
    punjabiTitle: 'ਅਦਾਲਤੀ ਦਫ਼ਤਰੀ ਕਾਰਵਾਈ',
    scope: 'Reader, Criminal Ahlmad, Naib Court, Malkhana, Copying Agency, and Record Room workflows.',
    status: 'available',
    href: '/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam',
    existingCourseId: 'course-m00',
    targetPhase: 'Active (Module 00) · Expanded in Phase 03',
  },
  {
    slug: 'criminal-statutes',
    title: 'Criminal Statutes',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਸੰਹਿਤਾਵਾਂ',
    scope: 'BNS 2023, BNSS 2023, BSA 2023 and pre-01 July 2024 IPC, CrPC, IEA transitional savings (s. 531 BNSS).',
    status: 'available',
    href: '/#transitions',
    targetPhase: 'Active Transitional Matrix · Full Bare-Act Library in Phase 05',
  },
  {
    slug: 'special-criminal-laws',
    title: 'Special Criminal Laws',
    punjabiTitle: 'ਵਿਸ਼ੇਸ਼ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ',
    scope: 'NDPS Act (Section 52A sampling & commercial quantity), NI Act s. 138, Arms Act, POCSO & Excise.',
    status: 'available',
    href: '/courses/module-3-ndps-act-punjab-litigation/ndps-section-52a-sampling-bail-bar',
    existingCourseId: 'course-m03',
    targetPhase: 'Active (Module 03 NDPS) · Additional Special Laws in Phase 05',
  },
  {
    slug: 'punjab-criminal-laws',
    title: 'Punjab Criminal Laws',
    punjabiTitle: 'ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਅਤੇ ਨਿਯਮ',
    scope: 'Punjab Excise Act, High Court Rules & Orders (Criminal), and Punjab district court local practice.',
    status: 'educational-content-pending',
    href: '/explore/punjab-criminal-laws',
    targetPhase: 'Phase 05 — Punjab Local Rules & Special Laws',
  },
  {
    slug: 'medico-legal-forensic-practice',
    title: 'Medico-Legal and Forensic Practice',
    punjabiTitle: 'ਮੈਡੀਕੋ-ਲੀਗਲ ਅਤੇ ਫੋਰੈਂਸਿਕ ਅਭਿਆਸ',
    scope: 'MLR reading, Post-Mortem Reports (PMR), FSL/CFSL seal integrity, and electronic evidence certificates.',
    status: 'available',
    href: '/courses/module-4-forensic-electronic-evidence-bsa/bsa-section-63-electronic-evidence-forensics',
    existingCourseId: 'course-m04',
    targetPhase: 'Active (Module 04) · Expanded in Phase 06',
  },
  {
    slug: 'judicial-precedents',
    title: 'Judicial Precedents',
    punjabiTitle: 'ਨਿਆਂਇਕ ਫ਼ੈਸਲੇ ਅਤੇ ਨਜ਼ੀਰਾਂ',
    scope: 'Supreme Court of India and Punjab & Haryana High Court criminal jurisprudence & official portals.',
    status: 'available',
    href: '/judgments',
    targetPhase: 'Active Portal · Automated Verified Pipeline in Phase 08',
  },
  {
    slug: 'legal-drafting',
    title: 'Legal Drafting',
    punjabiTitle: 'ਕਾਨੂੰਨੀ ਡਰਾਫ਼ਟਿੰਗ ਪ੍ਰਯੋਗਸ਼ਾਲਾ',
    scope: 'Regular bail applications, Section 528 BNSS quashing petitions, and Section 138 NI Act complaints.',
    status: 'available',
    href: '/#drafting-lab',
    targetPhase: 'Active Drafting Lab · Expanded Templates in Phase 07',
  },
  {
    slug: 'advocate-toolkit',
    title: 'Advocate Toolkit',
    punjabiTitle: 'ਵਕੀਲ ਟੂਲਕਿੱਟ',
    scope: 'Chamber notebook, statutory cross-check matrix, bilingual glossary, and editable courtroom diagrams.',
    status: 'available',
    href: '/notebook',
    targetPhase: 'Active Notebook & Diagrams · Expanded in Phase 07',
  },
];

export const EVIDENCE_SPOTLIGHT_TOPICS: EvidenceTopicEntry[] = [
  {
    slug: 'bharatiya-sakshya-adhiniyam',
    title: 'Bharatiya Sakshya Adhiniyam, 2023',
    statuteAxis: 'BSA 2023 (Effective 01 Jul 2024)',
    summary: 'Structural map of modern evidentiary provisions and court applicability.',
    status: 'educational-content-pending',
    href: '/explore/bharatiya-sakshya-adhiniyam',
  },
  {
    slug: 'indian-evidence-act',
    title: 'Indian Evidence Act, 1872',
    statuteAxis: 'IEA 1872 (Pending Pre-01 Jul 2024 Trials)',
    summary: 'Transitional correspondence for trials governed under prior evidentiary rules.',
    status: 'educational-content-pending',
    href: '/explore/indian-evidence-act',
  },
  {
    slug: 'relevancy-and-admissibility',
    title: 'Relevancy and Admissibility',
    statuteAxis: 'BSA ss. 3–50 / IEA ss. 5–55',
    summary: 'Distinguishing relevant facts from legally admissible proof in criminal trials.',
    status: 'educational-content-pending',
    href: '/explore/relevancy-and-admissibility',
  },
  {
    slug: 'documentary-evidence',
    title: 'Documentary Evidence',
    statuteAxis: 'BSA ss. 56–93 / IEA ss. 61–90A',
    summary: 'Primary vs secondary proof, certified court copies, and proving public records.',
    status: 'educational-content-pending',
    href: '/explore/documentary-evidence',
  },
  {
    slug: 'electronic-evidence',
    title: 'Electronic Evidence',
    statuteAxis: 'BSA s. 63 / IEA s. 65B',
    summary: 'Hash-value verification, Part A/B certification, CCTV, CDRs, and mobile extractions.',
    status: 'available',
    href: '/courses/module-4-forensic-electronic-evidence-bsa/bsa-section-63-electronic-evidence-forensics',
  },
  {
    slug: 'examination-in-chief',
    title: 'Examination-in-Chief',
    statuteAxis: 'BSA ss. 142–143 / IEA ss. 137–138',
    summary: 'Laying chronological foundation without leading questions and tendering exhibits.',
    status: 'educational-content-pending',
    href: '/explore/examination-in-chief',
  },
  {
    slug: 'cross-examination',
    title: 'Cross-Examination',
    statuteAxis: 'BSA ss. 145–150 / IEA ss. 140–146',
    summary: 'Testing veracity, confronting Section 180 BNSS / 161 CrPC statements, and building defence.',
    status: 'educational-content-pending',
    href: '/explore/cross-examination',
  },
  {
    slug: 'exhibits-and-objections',
    title: 'Exhibits and Objections',
    statuteAxis: 'Trial Practice · Mode-of-Proof Objections',
    summary: 'Recording timely admissibility objections, Mark vs Exhibit distinction, and court orders.',
    status: 'educational-content-pending',
    href: '/explore/exhibits-and-objections',
  },
];

export const PRACTICE_TOOLS: PracticeToolEntry[] = [
  {
    slug: 'virtual-courtroom',
    title: 'Virtual Courtroom',
    summary: 'Structured courtroom etiquette, bench addressing, and procedural motion simulations.',
    status: 'planned-phase',
    href: '/explore/virtual-courtroom',
    targetPhase: 'Scheduled for Phase 06',
  },
  {
    slug: 'drafting-laboratory',
    title: 'Drafting Laboratory',
    summary: 'Interactive criminal pleading blueprints with court headings, affidavits, and verification clauses.',
    status: 'available',
    href: '/#drafting-lab',
    targetPhase: 'Available Now',
  },
  {
    slug: 'case-file-simulator',
    title: 'Case-File Simulator',
    summary: 'Guided inspection of anonymised police challan papers, zimnis, and court orders.',
    status: 'planned-phase',
    href: '/explore/case-file-simulator',
    targetPhase: 'Scheduled for Phase 06',
  },
  {
    slug: 'evidence-workbench',
    title: 'Evidence Workbench',
    summary: 'Structured admissibility checklists for BSA s. 63 certificates, FSL reports, and MLRs.',
    status: 'planned-phase',
    href: '/explore/evidence-workbench',
    targetPhase: 'Scheduled for Phase 06',
  },
  {
    slug: 'cross-examination-simulator',
    title: 'Cross-Examination Simulator',
    summary: 'Turn-by-turn witness confrontation practice against sample FIR and statement inconsistencies.',
    status: 'planned-phase',
    href: '/explore/cross-examination-simulator',
    targetPhase: 'Scheduled for Phase 06',
  },
  {
    slug: 'statutory-comparison',
    title: 'Statutory Comparison',
    summary: 'IPC/CrPC/IEA vs BNS/BNSS/BSA correspondence table with Section 531 BNSS transitional guidance.',
    status: 'available',
    href: '/#transitions',
    targetPhase: 'Available Now',
  },
  {
    slug: 'legal-research',
    title: 'Legal Research Chamber',
    summary: 'Evidence-grounded AI tutor, statutory search, and document inspection workbench.',
    status: 'available',
    href: '/#ai-chamber',
    targetPhase: 'Available Now (Free-Tier AI)',
  },
  {
    slug: 'practical-assessments',
    title: 'Practical Assessments',
    summary: 'Module-linked self-assessment MCQs with statutory explanations and canonical progress tracking.',
    status: 'available',
    href: '/#academy',
    targetPhase: 'Available Now',
  },
];

export const COMMERCIAL_TIERS_PROPOSED: CommercialTierEntry[] = [
  {
    id: 'tier-free',
    name: 'Free Educational Access',
    status: 'available',
    availabilityLabel: 'Available Now',
    summary: 'Open public reading access to published orientation modules, transitional tables, glossary, and official court links.',
    highlights: [
      'Modules 00–04 & Criminal Case Roadmap (00–17)',
      'BNS/BNSS/BSA Transitional Matrix & Punjab Glossary',
      'Official Supreme Court & P&H High Court portal links',
    ],
  },
  {
    id: 'tier-packs',
    name: 'Individual Learning Packs',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned topic-specific practice packs (Bail, NDPS, Evidence, Cross-Examination) pending curriculum completion and Owner approval.',
    highlights: [
      'No payments or subscriptions enabled in Phase 02',
      'Commercial pricing subject to separate Owner authorisation',
    ],
  },
  {
    id: 'tier-premium',
    name: 'Premium Educational Access',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned full chamber membership for future courtroom simulations and advanced drafting workshops.',
    highlights: [
      'Not purchasable during current development phase',
      'Zero compulsory paid walls on core learning foundation',
    ],
  },
  {
    id: 'tier-institutional',
    name: 'Institutional Learning Plans',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned access model for law colleges, Bar libraries, and judicial coaching cohorts.',
    highlights: [
      'Pending Phase 09+ institutional governance approval',
      'No Razorpay or payment gateway connected',
    ],
  },
];

export const DAILY_JUDGMENT_PORTALS: DailyCourtPortalEntry[] = [
  {
    id: 'portal-sci',
    courtName: 'Supreme Court of India',
    jurisdiction: 'National Appellate & Constitutional Criminal Jurisdiction',
    portalUrl: 'https://www.sci.gov.in/',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Not yet automated (Manual verification only — Phase 08)',
    scopeNote: 'Official judgments, daily orders, neutral citations, and constitution bench pronouncements.',
  },
  {
    id: 'portal-phhc',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    jurisdiction: 'Punjab, Haryana & U.T. Chandigarh High Court',
    portalUrl: 'https://highcourtchd.gov.in/',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Not yet automated (Manual verification only — Phase 08)',
    scopeNote: 'Official criminal bail orders, Section 528 BNSS / 482 CrPC quashing judgments, NDPS rulings, and cause lists.',
  },
  {
    id: 'portal-ecourts',
    courtName: 'eCourts India Services Portal',
    jurisdiction: 'District & Taluka Criminal Courts Across India',
    portalUrl: 'https://ecourts.gov.in/',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Not yet automated (Manual verification only — Phase 08)',
    scopeNote: 'CNR status lookup, daily zimni orders, and district court cause lists.',
  },
  {
    id: 'portal-sangrur',
    courtName: 'District Courts, Sangrur (incl. Sunam Sub-Division)',
    jurisdiction: 'Sangrur District & Sessions Division, Punjab',
    portalUrl: 'https://sangrur.dcourts.gov.in/',
    sourceStatus: 'official-source-available',
    feedStatus: 'no-reviewed-judgments',
    lastSourceCheckLabel: 'Not yet automated (Direct official reference link)',
    scopeNote: 'Official district court notices, court complex roster, and judicial officer postings for Sangrur & Sunam.',
  },
];

export interface ExploreTopicLookup {
  slug: string;
  title: string;
  punjabiTitle?: string;
  category: string;
  parentHref: string;
  parentLabel: string;
  status: FeatureAvailability;
  summary: string;
  targetPhase: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export function getExploreTopicBySlug(slug: string): ExploreTopicLookup | null {
  const dir = PRACTICE_DIRECTORIES.find((d) => d.slug === slug);
  if (dir) {
    return {
      slug: dir.slug,
      title: dir.title,
      punjabiTitle: dir.punjabiTitle,
      category: 'Practice Directory',
      parentHref: '/#practice-directories',
      parentLabel: 'Frequently Used Practice Directories',
      status: dir.status,
      summary: dir.scope,
      targetPhase: dir.targetPhase,
      relatedHref: dir.status === 'available' ? dir.href : '/#academy',
      relatedLabel: dir.status === 'available' ? 'Open Available Module' : 'Browse Available Modules (00–04)',
    };
  }

  const ev = EVIDENCE_SPOTLIGHT_TOPICS.find((t) => t.slug === slug);
  if (ev) {
    return {
      slug: ev.slug,
      title: ev.title,
      category: `Criminal Evidence Academy · ${ev.statuteAxis}`,
      parentHref: '/#evidence-spotlight',
      parentLabel: 'Criminal Evidence Academy Spotlight',
      status: ev.status,
      summary: ev.summary,
      targetPhase: 'Phase 03 & Phase 06 — Criminal Evidence Academy',
      relatedHref: '/courses/module-4-forensic-electronic-evidence-bsa/bsa-section-63-electronic-evidence-forensics',
      relatedLabel: 'Study Available Module 04 (BSA s. 63 Electronic Evidence)',
    };
  }

  const tool = PRACTICE_TOOLS.find((t) => t.slug === slug);
  if (tool) {
    return {
      slug: tool.slug,
      title: tool.title,
      category: 'Professional Practice Tool',
      parentHref: '/#practice-tools',
      parentLabel: 'Professional Practice Tools',
      status: tool.status,
      summary: tool.summary,
      targetPhase: tool.targetPhase,
      relatedHref: '/#drafting-lab',
      relatedLabel: 'Open Available Legal Drafting Laboratory',
    };
  }

  return null;
}
