import { PHASE_03_ACADEMY_COURSES } from './curriculum-phase03';

export type LanguageMode = 'en' | 'pa' | 'hi' | 'bilingual';
export type ThemeMode = 'classical' | 'imperial' | 'reading';

export interface McqItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  statuteRef: string;
}

export interface PracticalLesson {
  id: string;
  slug: string;
  courseSlug: string;
  title: string;
  titlePa: string;
  titleHi: string;
  summary: string;
  summaryPa: string;
  whoPerforms: string;
  whichOffice: string;
  requiredDocument: string;
  governingStatute: string;
  nextStep: string;
  commonObjections: string;
  remedyProcedure: string;
  checklist: string[];
  bareActRefs: { oldLaw: string; newLaw: string; note: string }[];
  contentEn: string;
  contentPa: string;
  contentHi: string;
  mcqs: McqItem[];
}

export interface AcademyCourse {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  titlePa: string;
  titleHi: string;
  subjectTag: string;
  jurisdictionFocus: string;
  summary: string;
  summaryPa: string;
  lessons: PracticalLesson[];
}

export interface RoadmapStageItem {
  id: string;
  stageCode: string;
  orderIndex: number;
  phaseGroup: 'Pre-Trial & Police' | 'Magistrate & Committal' | 'Trial & Evidence' | 'Judgment & Remedies';
  title: string;
  titlePa: string;
  titleHi: string;
  officeResponsible: string;
  whoPerforms: string;
  keyStatuteOld: string;
  keyStatuteNew: string;
  requiredDocument: string;
  nextAction: string;
  commonObjection: string;
  remedyProcedure: string;
  practicalTip: string;
}

export type JudgmentDocumentClass =
  | 'judgment'
  | 'daily_order'
  | 'circular'
  | 'statutory_amendment'
  | 'commencement_notification';

export interface JudgmentRecord {
  id: string;
  slug: string;
  caseTitle: string;
  citation: string;
  courtName: string;
  bench: string;
  decisionDate: string;
  statutes: string[];
  headnote: string;
  headnotePa: string;
  headnoteHi: string;
  fullSummary: string;
  pdfUrl?: string;
  officialSourceUrl: string;
  status: 'draft' | 'published' | 'archived';
  isSample: boolean;
  documentClass?: JudgmentDocumentClass;
  caseNumbers?: string[];
  orderSeries?: string;
  sourcePostingDate?: string;
  academyPublicationDate?: string;
  gazettePublicationDate?: string;
  commencementDate?: string;
  effectiveDate?: string;
  contentHash?: string;
  revisionNumber?: number;
  affectedLessonSlugs?: string[];
  withdrawalReason?: string;
}

export interface StatuteTransitionRow {
  topic: string;
  oldCode: string;
  oldSection: string;
  newCode: string;
  newSection: string;
  applicabilityNote: string;
  category: 'Substantive (IPC/BNS)' | 'Procedural (CrPC/BNSS)' | 'Evidentiary (IEA/BSA)';
}

export interface CourtGlossaryTerm {
  id: string;
  romanPunjabi: string;
  gurmukhi: string;
  devanagari: string;
  englishLegal: string;
  officeContext: string;
  practicalUsage: string;
}

export interface AuthoritativeSource {
  name: string;
  category: string;
  url: string;
  scope: string;
}

export interface DraftingTemplate {
  id: string;
  title: string;
  titlePa: string;
  courtLevel: string;
  statuteRef: string;
  officeCounter: string;
  requiredAnnexures: string[];
  fields: { key: string; label: string; placeholder: string }[];
  templateBody: string;
}

export const OFFICIAL_AUTHORITATIVE_SOURCES: AuthoritativeSource[] = [
  {
    name: 'India Code (Legislative Department)',
    category: 'Central Bare Acts & Commencement Notifications',
    url: 'https://www.indiacode.nic.in/',
    scope: 'Official text of BNS 2023, BNSS 2023, BSA 2023, IPC 1860, CrPC 1973, NDPS Act, NI Act.',
  },
  {
    name: 'Supreme Court of India',
    category: 'Apex Precedents & Daily Orders',
    url: 'https://www.sci.gov.in/',
    scope: 'Authoritative judgments, Neutral Citations, e-SCR reports, and practice directions.',
  },
  {
    name: 'Punjab and Haryana High Court, Chandigarh',
    category: 'High Court Rules, Orders & Judgments',
    url: 'https://highcourtchd.gov.in/',
    scope: 'High Court Rules & Orders (Vol. III & IV Criminal), cause lists, bail orders, and roster.',
  },
  {
    name: 'District Court Sangrur (eCourts)',
    category: 'District & Sessions Division',
    url: 'https://sangrur.dcourts.gov.in/',
    scope: 'Sessions & Judicial Magistrate courts, Sunam & Dhuri sub-divisions, daily cause lists.',
  },
  {
    name: 'eCourts India Services',
    category: 'Case Status & Orders Verification',
    url: 'https://services.ecourts.gov.in/',
    scope: 'CNR verification, order sheet downloads, and court complex schedules across Punjab.',
  },
  {
    name: 'eGazette of India',
    category: 'Statutory Notifications',
    url: 'https://egazette.gov.in/',
    scope: 'Commencement notifications (01 July 2024 criminal law commencement) and amendments.',
  },
];

export const STATUTE_TRANSITION_TABLE: StatuteTransitionRow[] = [
  {
    topic: 'First Information Report (Cognizable Offence)',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 154',
    newCode: 'BNSS 2023',
    newSection: 'Section 173',
    applicabilityNote: 'Introduces Zero FIR & e-FIR signature within 3 days. Check FIR registration date (on/after 01.07.2024).',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Magistrate Direction to Register FIR / Investigate',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 156(3)',
    newCode: 'BNSS 2023',
    newSection: 'Section 175(3)',
    applicabilityNote: 'Requires prior application to SP under Sec. 173(4) BNSS + affidavit; Magistrate considers submissions of police officer.',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Police Remand & Default Bail (60 / 90 Days)',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 167',
    newCode: 'BNSS 2023',
    newSection: 'Section 187',
    applicabilityNote: 'Staggered 15-day police custody permitted within first 40/60 days of judicial custody; indefeasible statutory bail preserved.',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Final Report / Challan Submission',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 173',
    newCode: 'BNSS 2023',
    newSection: 'Section 193',
    applicabilityNote: 'Requires electronic communication of progress to informant within 90 days; mandatory supply of copies.',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Anticipatory Bail',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 438',
    newCode: 'BNSS 2023',
    newSection: 'Section 482',
    applicabilityNote: 'Concurrent jurisdiction of Sessions Court (Sangrur) and Punjab & Haryana High Court.',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Regular Bail (Sessions / High Court)',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 439',
    newCode: 'BNSS 2023',
    newSection: 'Section 483',
    applicabilityNote: 'For Magistrate regular bail in non-bailable cases, see Sec. 480 BNSS (old Sec. 437 CrPC).',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Inherent Powers of High Court (Quashing)',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 482',
    newCode: 'BNSS 2023',
    newSection: 'Section 528',
    applicabilityNote: 'Exercised exclusively by High Court (e.g., Punjab & Haryana High Court at Chandigarh).',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Transitional Savings for Pending Proceedings',
    oldCode: 'CrPC 1973',
    oldSection: 'Section 484',
    newCode: 'BNSS 2023',
    newSection: 'Section 531',
    applicabilityNote: 'Crucial: Appeals, applications, trials, inquiries or investigations pending immediately before 01.07.2024 continue under CrPC 1973.',
    category: 'Procedural (CrPC/BNSS)',
  },
  {
    topic: 'Murder (Punishment)',
    oldCode: 'IPC 1860',
    oldSection: 'Section 302',
    newCode: 'BNS 2023',
    newSection: 'Section 103',
    applicabilityNote: 'Substantive law depends on DATE OF OFFENCE (Article 20(1) Constitution). Offences prior to 01.07.2024 remain under IPC.',
    category: 'Substantive (IPC/BNS)',
  },
  {
    topic: 'Cheating and Dishonestly Inducing Delivery of Property',
    oldCode: 'IPC 1860',
    oldSection: 'Section 420',
    newCode: 'BNS 2023',
    newSection: 'Section 318(4)',
    applicabilityNote: 'Verify date of alleged inducement before applying IPC 420 vs BNS 318(4).',
    category: 'Substantive (IPC/BNS)',
  },
  {
    topic: 'Admissibility of Electronic Records',
    oldCode: 'IEA 1872',
    oldSection: 'Section 65B',
    newCode: 'BSA 2023',
    newSection: 'Section 63',
    applicabilityNote: 'Mandates Hash Value verification and prescribed Schedule Certificate signed by person in charge & expert where applicable.',
    category: 'Evidentiary (IEA/BSA)',
  },
  {
    topic: 'Confession to Police & Discovery Statement',
    oldCode: 'IEA 1872',
    oldSection: 'Sections 25–27',
    newCode: 'BSA 2023',
    newSection: 'Section 23',
    applicabilityNote: 'Consolidates bar on police confessions and the proviso for discovery of fact pursuant to disclosure memo (Fard Inkishaf).',
    category: 'Evidentiary (IEA/BSA)',
  },
];

export const PUNJAB_COURT_GLOSSARY: CourtGlossaryTerm[] = [
  {
    id: 'term-challan',
    romanPunjabi: 'Challan / Final Report',
    gurmukhi: 'ਚਲਾਨ (ਅੰਤਿਮ ਰਿਪੋਰਟ)',
    devanagari: 'चालान (अंतिम रिपोर्ट)',
    englishLegal: 'Police Report under Sec. 193 BNSS / Sec. 173 CrPC',
    officeContext: 'Filed by Investigating Officer through Prosecution Branch / Naib Court before Illaqa Magistrate (Sunam / Sangrur).',
    practicalUsage: 'Always verify whether the challan is complete (including FSL report in NDPS cases) to assess default bail rights under Sec. 187 BNSS.',
  },
  {
    id: 'term-ahlmad',
    romanPunjabi: 'Ahlmad (Criminal)',
    gurmukhi: 'ਅਹਿਲਮਦ (ਫੌਜਦਾਰੀ)',
    devanagari: 'अहलमद (फौजदारी)',
    englishLegal: 'Criminal Record Clerk attached to each Court',
    officeContext: 'Maintains physical judicial files, peshi registers, bail bonds, and consignments to Record Room (Sangrur / Sunam).',
    practicalUsage: 'File inspection applications (Muaina) and check summon service reports through the court Ahlmad.',
  },
  {
    id: 'term-naib-court',
    romanPunjabi: 'Naib Court',
    gurmukhi: 'ਨਾਇਬ ਕੋਰਟ',
    devanagari: 'नायब कोर्ट',
    englishLegal: 'Police Liaison Officer deputed to a Criminal Court',
    officeContext: 'Coordinates between Police Station Malkhana/SHO and the Judicial Magistrate for remand papers, Zimnis, and case property.',
    practicalUsage: 'Confirm receipt of police file (Zimni) and bail notice with the Naib Court before bail arguments.',
  },
  {
    id: 'term-roznamcha',
    romanPunjabi: 'Roznamcha / DDR',
    gurmukhi: 'ਰੋਜ਼ਨਾਮਚਾ (ਰਪਟ)',
    devanagari: 'रोजनामचा (दैनिक डायरी)',
    englishLegal: 'Daily Diary Register (Punjab Police Rules 22.48)',
    officeContext: 'Maintained at Police Station by Munshi (MHC). Records departure/arrival (Rawangi/Amad) and non-cognizable reports.',
    practicalUsage: 'Critical in cross-examination to test alibi, timing of police raid, and compliance in NDPS / Excise recoveries.',
  },
  {
    id: 'term-ruqa',
    romanPunjabi: 'Ruqa',
    gurmukhi: 'ਰੁੱਕਾ',
    devanagari: 'रुक्का',
    englishLegal: 'Written Intimation sent from spot by IO to Police Station for FIR registration',
    officeContext: 'Dispatched from scene of occurrence/recovery to Police Station MHC to register formal FIR.',
    practicalUsage: 'Compare exact timestamp on Ruqa against FIR registration time and Special Report receipt by Illaqa Magistrate.',
  },
  {
    id: 'term-fard',
    romanPunjabi: 'Fard (Baramadgi / Inkishaf / Jamatalashi)',
    gurmukhi: 'ਫਰਦ (ਬਰਾਮਦਗੀ / ਇੰਕਿਸ਼ਾਫ਼)',
    devanagari: 'फ़र्द (बरामदगी / प्रकटीकरण)',
    englishLegal: 'Recovery Memo / Disclosure Statement / Personal Search Memo',
    officeContext: 'Prepared on spot during investigation under Sec. 23 BSA (old Sec. 27 IEA) and Sec. 105 BNSS audio-video recording.',
    practicalUsage: 'Check whether FIR number was written on top of recovery memo before FIR registration—a classic defence contradiction.',
  },
  {
    id: 'term-supurdari',
    romanPunjabi: 'Supurdari',
    gurmukhi: 'ਸੁਪਰਦਾਰੀ',
    devanagari: 'सुपुर्दगी',
    englishLegal: 'Interim Custody of Seized Vehicle / Case Property (Sec. 497/503 BNSS)',
    officeContext: 'Application moved before Illaqa Magistrate / Special Court; requires Police Report, RC verification, and Supurdarinama bond.',
    practicalUsage: 'Attach original Registration Certificate, insurance, Aadhaar, and surety bond after court allows release.',
  },
  {
    id: 'term-malkhana',
    romanPunjabi: 'Malkhana (Police / Judicial)',
    gurmukhi: 'ਮਾਲਖਾਨਾ',
    devanagari: 'मालखाना',
    englishLegal: 'Case Property & Evidence Store Room (Register No. 19)',
    officeContext: 'Managed by MHC at Police Station and Nazir/Judicial Malkhana at District Court Complex.',
    practicalUsage: 'Cross-examine MHC on Register No. 19 entries and Road Certificate (RC) to prove or challenge chain of custody.',
  },
  {
    id: 'term-zamanat',
    romanPunjabi: 'Zamanat & Muchalka',
    gurmukhi: 'ਜ਼ਮਾਨਤ ਅਤੇ ਮੁਚਲਕਾ',
    devanagari: 'ज़मानत और मुचलका',
    englishLegal: 'Bail Bond & Personal Recognizance Bond',
    officeContext: 'Furnished before Illaqa Magistrate / Duty Magistrate after bail order; verified via Jamabandi/Fard or RC/FDR.',
    practicalUsage: 'Check surety solvency proof, Aadhaar, and ensure Robkar (release warrant) reaches District Jail Sangrur promptly.',
  },
  {
    id: 'term-ishtehar',
    romanPunjabi: 'Ishtehar / PO Proceedings',
    gurmukhi: 'ਇਸ਼ਤਿਹਾਰ (ਭਗੌੜਾ ਕਾਰਵਾਈ)',
    devanagari: 'इश्तेहार (उद्घोषणा)',
    englishLegal: 'Proclamation for Absconding Accused (Sec. 84 BNSS / Sec. 82 CrPC)',
    officeContext: 'Executed by serving constable; mandatory 30 clear days gap between publication and appearance date.',
    practicalUsage: 'Defective proclamation without 30 clear days or public reading in village is a primary ground to quash PO order in P&H High Court.',
  },
];

export const CRIMINAL_CASE_ROADMAP: RoadmapStageItem[] = [
  {
    id: 'stage-00',
    stageCode: '00',
    orderIndex: 0,
    phaseGroup: 'Pre-Trial & Police',
    title: 'Occurrence, DDR (Roznamcha) & Preliminary Inquiry',
    titlePa: 'ਘਟਨਾ, ਰੋਜ਼ਨਾਮਚਾ (DDR) ਅਤੇ ਮੁੱਢਲੀ ਜਾਂਚ',
    titleHi: 'घटना, रोजनामचा (DDR) एवं प्रारंभिक जांच',
    officeResponsible: 'Police Station (Munshi / MHC & SHO) — Punjab Police',
    whoPerforms: 'Station House Officer (SHO) / Duty Officer / Munshi (MHC)',
    keyStatuteOld: 'Sec. 154 / 155 CrPC & Punjab Police Rules Ch. 22',
    keyStatuteNew: 'Sec. 173(3) & 174 BNSS 2023 (14-day preliminary inquiry for 3–7 yr offences)',
    requiredDocument: 'Written Complaint / Application, DDR (Rapat Roznamcha) Copy, MLR (if injury)',
    nextAction: 'Registration of FIR (if cognizable) or NCR entry and referral to Magistrate (if non-cognizable).',
    commonObjection: 'Delay in reporting occurrence or refusal of Police Station to receive written complaint.',
    remedyProcedure: 'Send complaint by Registered Post to SSP Sangrur u/s 173(4) BNSS, then approach Illaqa Magistrate u/s 175(3) BNSS.',
    practicalTip: 'Always obtain a dated diary receipt / Saanjh Kendra token number when submitting a police complaint in Punjab.',
  },
  {
    id: 'stage-01',
    stageCode: '01',
    orderIndex: 1,
    phaseGroup: 'Pre-Trial & Police',
    title: 'Registration of FIR, Zero FIR & Special Report',
    titlePa: 'ਐਫ.ਆਈ.ਆਰ. (FIR), ਜ਼ੀਰੋ FIR ਅਤੇ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ',
    titleHi: 'प्राथमिकी (FIR), ज़ीरो FIR एवं विशेष रिपोर्ट',
    officeResponsible: 'Police Station & Illaqa Magistrate (Sunam / Sangrur)',
    whoPerforms: 'SHO / Investigating Officer & Special Messenger Constable',
    keyStatuteOld: 'Sec. 154 & 157 CrPC 1973',
    keyStatuteNew: 'Sec. 173 & 176 BNSS 2023',
    requiredDocument: 'Ruqa, Formal FIR (CCTNS copy), Special Report endorsement by Magistrate',
    nextAction: 'Dispatch of Special Report to Illaqa Magistrate forthwith and commencement of spot investigation.',
    commonObjection: 'Ante-timed FIR or unexplained delay in delivery of Special Report to Illaqa Magistrate.',
    remedyProcedure: 'Inspect Judicial File at Ahlmad desk to note exact date/hour written by Magistrate on Special Report.',
    practicalTip: 'In heinous offences, the Magistrate’s handwritten time endorsement on the Special Report is vital defence material.',
  },
  {
    id: 'stage-02',
    stageCode: '02',
    orderIndex: 2,
    phaseGroup: 'Pre-Trial & Police',
    title: 'Arrest, Notice of Appearance & Anticipatory Bail Window',
    titlePa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ, ਨੋਟਿਸ ਅਤੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ',
    titleHi: 'गिरफ्तारी, उपस्थिति नोटिस एवं अग्रिम ज़मानत',
    officeResponsible: 'Investigating Officer / Sessions Court Sangrur / P&H High Court',
    whoPerforms: 'Investigating Officer; Defence Advocate filing Anticipatory Bail',
    keyStatuteOld: 'Sec. 41, 41A, 50 & 438 CrPC 1973',
    keyStatuteNew: 'Sec. 35, 47, 48 & 482 BNSS 2023',
    requiredDocument: 'Notice u/s 35(3) BNSS, Arrest Memo (Fard Giraftari), Grounds of Arrest in writing',
    nextAction: 'Production of arrested accused before Magistrate within 24 hours OR Anticipatory Bail hearing.',
    commonObjection: 'Mechanical arrest in offences punishable up to 7 years without serving Sec. 35(3) BNSS notice.',
    remedyProcedure: 'Challenge illegal arrest at first remand before Magistrate citing statutory mandate and written grounds of arrest.',
    practicalTip: 'Verify whether written Grounds of Arrest were supplied to the accused and intimated to family/nominated person.',
  },
  {
    id: 'stage-03',
    stageCode: '03',
    orderIndex: 3,
    phaseGroup: 'Pre-Trial & Police',
    title: 'Search, Seizure, Forensic Collection & Audio-Video Recording',
    titlePa: 'ਤਲਾਸ਼ੀ, ਜ਼ਬਤੀ, ਫੋਰੈਂਸਿਕ ਸਬੂਤ ਅਤੇ ਵੀਡੀਓਗ੍ਰਾਫੀ',
    titleHi: 'तलाशी, ज़ब्ती, फॉरेंसिक साक्ष्य एवं वीडियोग्राफी',
    officeResponsible: 'Scene of Crime / Police Station Malkhana / FSL Mohali',
    whoPerforms: 'Investigating Officer, Forensic Expert (mandatory for >=7 yr offences u/s 176(3) BNSS)',
    keyStatuteOld: 'Sec. 100 & 165 CrPC; Sec. 27 IEA',
    keyStatuteNew: 'Sec. 105, 176(3), 185 BNSS 2023; Sec. 23 BSA 2023',
    requiredDocument: 'Fard Baramadgi, Site Plan (Naksha Mauka), Audio-Video Recording Hash, Form 29 (NDPS)',
    nextAction: 'Deposit of sealed parcels in Police Malkhana (Register No. 19) and forwarding to FSL.',
    commonObjection: 'Non-compliance with mandatory audio-video recording u/s 105 BNSS or broken seal / delayed FSL dispatch.',
    remedyProcedure: 'Move application to preserve CCTV / CDR / Tower Location / e-Sakshya metadata early during investigation.',
    practicalTip: 'Under BNSS Sec. 105, audio-video recording of search and seizure forwarded without delay to the Magistrate is a key statutory safeguard.',
  },
  {
    id: 'stage-04',
    stageCode: '04',
    orderIndex: 4,
    phaseGroup: 'Magistrate & Committal',
    title: 'First Production & Police / Judicial Remand',
    titlePa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਅਤੇ ਪੁਲਿਸ / ਜੁਡੀਸ਼ੀਅਲ ਰਿਮਾਂਡ',
    titleHi: 'प्रथम पेशी एवं पुलिस / न्यायिक रिमांड',
    officeResponsible: 'Illaqa Magistrate / Duty Magistrate (Sunam / Sangrur)',
    whoPerforms: 'Judicial Magistrate First Class (JMIC) / SDJM / CJM',
    keyStatuteOld: 'Sec. 167 CrPC 1973',
    keyStatuteNew: 'Sec. 187 BNSS 2023',
    requiredDocument: 'Remand Application, Case Diary (Zimni), Medical Examination Report, Arrest Memo',
    nextAction: 'Grant of Police Custody (max 15 days in aggregate) or Judicial Custody (District Jail Sangrur).',
    commonObjection: 'Police seeking custody without specific recovery justification or after illegal detention beyond 24 hours.',
    remedyProcedure: 'File written Remand Opposition + Application for Independent Medical Board if custodial torture is alleged.',
    practicalTip: 'Always inspect the arrest time in the Case Diary vs actual time of picking up the accused.',
  },
  {
    id: 'stage-05',
    stageCode: '05',
    orderIndex: 5,
    phaseGroup: 'Magistrate & Committal',
    title: 'Statements u/s 180 & 183 BNSS (Old 161 & 164 CrPC)',
    titlePa: 'ਬਿਆਨ ਧਾਰਾ 180 ਅਤੇ 183 BNSS (161/164 CrPC)',
    titleHi: 'बयान धारा 180 एवं 183 BNSS (161/164 CrPC)',
    officeResponsible: 'Investigating Officer (180) & Judicial Magistrate Chamber (183)',
    whoPerforms: 'IO records Sec. 180 statements; Magistrate records Sec. 183 confessions/statements',
    keyStatuteOld: 'Sec. 161, 162 & 164 CrPC 1973',
    keyStatuteNew: 'Sec. 180, 181 & 183 BNSS 2023',
    requiredDocument: 'Unsigned Police Statements (180 BNSS) & Magistrate Recorded Statement/Audio-Video (183 BNSS)',
    nextAction: 'Compilation into Challan file; copies supplied to accused after filing.',
    commonObjection: 'Unexplained delay in recording eyewitness statement u/s 180 BNSS or tutoring before Sec. 183 statement.',
    remedyProcedure: 'Confront witness during cross-examination with omissions and contradictions under Sec. 148 BSA (old Sec. 145 IEA).',
    practicalTip: 'Remember: Sec. 180 BNSS statements are NEVER signed by the witness and can only be used for contradiction, not corroboration.',
  },
  {
    id: 'stage-06',
    stageCode: '06',
    orderIndex: 6,
    phaseGroup: 'Magistrate & Committal',
    title: 'Regular Bail, Default Bail & Bail Bond / Robkar',
    titlePa: 'ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ, ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਤੇ ਰੋਬਕਾਰ',
    titleHi: 'नियमित ज़मानत, डिफ़ॉल्ट ज़मानत एवं रोबकार',
    officeResponsible: 'JMIC / Sessions Judge Sangrur / P&H High Court / Ahlmad',
    whoPerforms: 'Presiding Judge, Defence Counsel, Public Prosecutor, Ahlmad (Bond Verification)',
    keyStatuteOld: 'Sec. 167(2), 437, 439 & 441 CrPC 1973',
    keyStatuteNew: 'Sec. 187(3), 480, 483 & 484 BNSS 2023',
    requiredDocument: 'Bail Application, Custody Certificate, Surety Bonds (Jamabandi/RC), Release Warrant (Robkar)',
    nextAction: 'Verification of surety bonds and dispatch of Robkar to Jail Superintendent for release.',
    commonObjection: 'Incomplete challan filed on 60th/90th/180th day (e.g., without FSL report in NDPS cases).',
    remedyProcedure: 'File Default Bail application immediately upon expiry of statutory period before complete challan is filed.',
    practicalTip: 'Track the exact custody day count from the date of FIRST remand (not arrest date) on a calendar.',
  },
  {
    id: 'stage-07',
    stageCode: '07',
    orderIndex: 7,
    phaseGroup: 'Magistrate & Committal',
    title: 'Filing of Challan (Final Report), Scrutiny & Supply of Copies',
    titlePa: 'ਚਲਾਨ ਪੇਸ਼ ਕਰਨਾ, ਜਾਂਚ ਅਤੇ ਨਕਲਾਂ ਦੀ ਸਪਲਾਈ',
    titleHi: 'चालान प्रस्तुति, जांच एवं प्रतियों की आपूर्ति',
    officeResponsible: 'Prosecution Branch (DA Legal) & Illaqa Magistrate Ahlmad',
    whoPerforms: 'Investigating Officer, Assistant Public Prosecutor (APP), Court Ahlmad',
    keyStatuteOld: 'Sec. 173, 190 & 207 CrPC 1973',
    keyStatuteNew: 'Sec. 193, 210 & 230 BNSS 2023 (Supply within 14 days)',
    requiredDocument: 'Complete Challan Set, List of Witnesses, Seizure Memos, Electronic Evidence Copies',
    nextAction: 'Cognizance by Magistrate, supply of free challan copies to accused (and victim), and committal if Sessions triable.',
    commonObjection: 'Missing relied-upon documents, illegible copies, or non-supply of electronic CCTV/audio exhibits.',
    remedyProcedure: 'File application u/s 230 BNSS (old 207 CrPC) for deficient copies & Sec. 94 BNSS (old 91 CrPC) for un-relied exculpatory material.',
    practicalTip: 'Never rush into arguments on Charge before tallying every page of your supplied Challan copy against the judicial file.',
  },
  {
    id: 'stage-08',
    stageCode: '08',
    orderIndex: 8,
    phaseGroup: 'Magistrate & Committal',
    title: 'Committal to Court of Session (Sessions Triable Offences)',
    titlePa: 'ਸੈਸ਼ਨ ਕੋਰਟ (ਸੰਗਰੂਰ) ਨੂੰ ਕੇਸ ਸਪੁਰਦ ਕਰਨਾ',
    titleHi: 'सत्र न्यायालय को मामला सुपुर्द करना',
    officeResponsible: 'Illaqa Magistrate (Sunam/Sangrur) -> District & Sessions Judge, Sangrur',
    whoPerforms: 'Committing Magistrate & Sessions Filing/Entrustment Branch',
    keyStatuteOld: 'Sec. 209 CrPC 1973',
    keyStatuteNew: 'Sec. 232 BNSS 2023 (Within 90 days, extendable to 180 days)',
    requiredDocument: 'Committal Order, Complete Judicial File, Notice to Public Prosecutor',
    nextAction: 'Allocation of Sessions Case (SC) number and entrustment to Sessions / Additional Sessions Judge.',
    commonObjection: 'Non-supply of copies prior to committal or co-accused absconding delaying committal.',
    remedyProcedure: 'Request split trial / prompt committal within the 90-day BNSS timeline if accused is in custody.',
    practicalTip: 'Note the new Sessions Case (SC) number and check whether the file is entrusted to ASJ Sangrur or Camp Court.',
  },
  {
    id: 'stage-09',
    stageCode: '09',
    orderIndex: 9,
    phaseGroup: 'Trial & Evidence',
    title: 'Arguments on Charge & Discharge Application',
    titlePa: 'ਦੋਸ਼ ਆਇਦ (Charge) ਅਤੇ ਡਿਸਚਾਰਜ ਬਹਿਸ',
    titleHi: 'आरोप विरचन एवं उन्मोचन (Discharge) बहस',
    officeResponsible: 'Trial Court (JMIC / CJM / Sessions Judge)',
    whoPerforms: 'Public Prosecutor opens case; Defence argues for Discharge; Judge frames Charge',
    keyStatuteOld: 'Sec. 227–228 (Sessions) & 239–240 (Warrant) CrPC',
    keyStatuteNew: 'Sec. 250–251 (Sessions, 60-day discharge window) & 262–263 BNSS',
    requiredDocument: 'Written Discharge Application, Formal Charge Sheet read over to accused',
    nextAction: 'Plea of accused ("Pleads not guilty and claims trial") and issuance of summons to Prosecution Witnesses.',
    commonObjection: 'Framing of grave charges without prima facie ingredients or grave suspicion on record.',
    remedyProcedure: 'Challenge erroneous Charge Order via Criminal Revision u/s 438 BNSS (old 397 CrPC) before Sessions / High Court.',
    practicalTip: 'Note the new BNSS Sec. 250(1) timeframe: Discharge application in Sessions trials may be preferred within 60 days from committal.',
  },
  {
    id: 'stage-10',
    stageCode: '10',
    orderIndex: 10,
    phaseGroup: 'Trial & Evidence',
    title: 'Prosecution Evidence (Examination-in-Chief)',
    titlePa: 'ਇਸਤਗਾਸਾ ਗਵਾਹੀ (ਮੁੱਖ ਪੁੱਛਗਿੱਛ)',
    titleHi: 'अभियोजन साक्ष्य (मुख्य परीक्षा)',
    officeResponsible: 'Trial Courtroom (Reader, Stenographer, APP/PP)',
    whoPerforms: 'Public Prosecutor examines PW-1, PW-2...; Court exhibits documents & case property',
    keyStatuteOld: 'Sec. 231, 242 CrPC & Sec. 137–138 IEA',
    keyStatuteNew: 'Sec. 254, 265 BNSS & Sec. 142–143 BSA 2023 (Audio-Video testimony allowed)',
    requiredDocument: 'Witness Summons, Exhibited Documents (Ex. P1, Ex. PA), Sec. 63 BSA Certificate',
    nextAction: 'Immediate Cross-Examination by Defence Counsel.',
    commonObjection: 'Leading questions by prosecutor in chief, or marking inadmissible secondary/electronic documents without Sec. 63 BSA certificate.',
    remedyProcedure: 'Raise objection IMMEDIATELY on record ("Objected to as to mode of proof and admissibility") before exhibit number is marked.',
    practicalTip: 'Never stay silent while documents are exhibited; an unobjected mode-of-proof defect can become irreversible in appeal.',
  },
  {
    id: 'stage-11',
    stageCode: '11',
    orderIndex: 11,
    phaseGroup: 'Trial & Evidence',
    title: 'Cross-Examination & Contradiction Technique',
    titlePa: 'ਜਿਰਾਹ (Cross-Examination) ਅਤੇ ਵਿਰੋਧਾਭਾਸ',
    titleHi: 'प्रतिपरीक्षा (Cross-Examination) एवं विरोधाभास',
    officeResponsible: 'Trial Courtroom',
    whoPerforms: 'Defence Advocate cross-examining Complainant, Recovery Witnesses, Doctor, IO',
    keyStatuteOld: 'Sec. 138, 145, 146 & 155 IEA 1872',
    keyStatuteNew: 'Sec. 143, 148, 149 & 158 BSA 2023',
    requiredDocument: 'Marked Sec. 180 BNSS statements, MLR, Site Plan, Roznamcha extracts, FSL Report',
    nextAction: 'Re-examination (if any) and discharge of witness; application u/s 348 BNSS (old 311 CrPC) if recall needed.',
    commonObjection: 'Improper confrontation without drawing witness attention to exact previous written statement.',
    remedyProcedure: 'First elicit omission/contradiction from witness, confront with marked portion (Ex. DA), then prove omission through IO.',
    practicalTip: 'Put your specific defence suggestions clearly at the end of cross-examination; stop as soon as you extract the favourable admission.',
  },
  {
    id: 'stage-12',
    stageCode: '12',
    orderIndex: 12,
    phaseGroup: 'Trial & Evidence',
    title: 'Statement of Accused u/s 351 BNSS (Old Sec. 313 CrPC)',
    titlePa: 'ਮੁਲਜ਼ਮ ਦੇ ਬਿਆਨ ਧਾਰਾ 351 BNSS (313 CrPC)',
    titleHi: 'अभियुक्त का बयान धारा 351 BNSS (313 CrPC)',
    officeResponsible: 'Trial Courtroom',
    whoPerforms: 'Trial Judge puts every incriminating circumstance personally to the accused (without oath)',
    keyStatuteOld: 'Sec. 313 CrPC 1973',
    keyStatuteNew: 'Sec. 351 BNSS 2023',
    requiredDocument: 'Question-Answer Statement signed by Accused & Judge + Written Statement u/s 351(5) BNSS',
    nextAction: 'Opportunity to lead Defence Evidence (or stage of Final Arguments if no DE).',
    commonObjection: 'Incriminating circumstance not put to accused during 351/313 examination cannot be used for conviction.',
    remedyProcedure: 'File a concise, well-crafted Written Statement u/s 351(5) BNSS explaining false implication / alibi clearly.',
    practicalTip: 'Review every question drafted by the stenographer before the accused signs; verify if accused wants to examine defence witnesses.',
  },
  {
    id: 'stage-13',
    stageCode: '13',
    orderIndex: 13,
    phaseGroup: 'Trial & Evidence',
    title: 'Defence Evidence (DW) & Summoning Official Records',
    titlePa: 'ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹੀ (Defence Evidence)',
    titleHi: 'बचाव पक्ष का साक्ष्य (Defence Evidence)',
    officeResponsible: 'Trial Court & Summoning Agency',
    whoPerforms: 'Defence Counsel examining DWs, Nodal Officers (CDR), Hospital/DDR Clerks',
    keyStatuteOld: 'Sec. 233, 243 & 315 CrPC 1973',
    keyStatuteNew: 'Sec. 256, 266 & 353 BNSS 2023',
    requiredDocument: 'List of Defence Witnesses, Diet Money Deposit Receipt, Certified Official Records',
    nextAction: 'Closure of Defence Evidence and listing for Final Arguments.',
    commonObjection: 'Refusal to summon defence documents or failure to deposit witness process fee / diet money in time.',
    remedyProcedure: 'Deposit diet money promptly with Nazir/Ahlmad and seek court assistance u/s 256(3) / 266(2) BNSS.',
    practicalTip: 'Only put the accused in the witness box u/s 353 BNSS (old 315 CrPC) after carefully weighing cross-examination exposure.',
  },
  {
    id: 'stage-14',
    stageCode: '14',
    orderIndex: 14,
    phaseGroup: 'Trial & Evidence',
    title: 'Final Arguments & Written Memorandum of Arguments',
    titlePa: 'ਅੰਤਿਮ ਬਹਿਸ ਅਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ',
    titleHi: 'अंतिम बहस एवं लिखित तर्क ज्ञापन',
    officeResponsible: 'Trial Courtroom',
    whoPerforms: 'Public Prosecutor (opens) & Defence Advocate (replies)',
    keyStatuteOld: 'Sec. 234 & 314 CrPC 1973',
    keyStatuteNew: 'Sec. 257 & 352 BNSS 2023',
    requiredDocument: 'Chronological Synopsis, Contradiction Chart, Verified Precedent Compendium, Written Arguments u/s 352 BNSS',
    nextAction: 'Reservation of case for Judgment (BNSS Sec. 258 prescribes judgment within 30 days, extendable to 45 days).',
    commonObjection: 'Reliance on overruled judgments or unproved police statements.',
    remedyProcedure: 'Always verify subsequent judicial treatment of cited judgments before handing copies to the Bench.',
    practicalTip: 'Submit a 2-page Date-and-Exhibit Synopsis under Sec. 352 BNSS so your core points remain permanently on the judicial file.',
  },
  {
    id: 'stage-15',
    stageCode: '15',
    orderIndex: 15,
    phaseGroup: 'Judgment & Remedies',
    title: 'Pronouncement of Judgment & Hearing on Quantum of Sentence',
    titlePa: 'ਫੈਸਲਾ ਸੁਣਾਉਣਾ ਅਤੇ ਸਜ਼ਾ ਬਾਰੇ ਸੁਣਵਾਈ',
    titleHi: 'निर्णय की उद्घोषणा एवं दंड पर सुनवाई',
    officeResponsible: 'Trial Courtroom & Copying Agency',
    whoPerforms: 'Trial Judge; Counsel arguing mitigating factors / Probation of Offenders Act',
    keyStatuteOld: 'Sec. 235, 353, 354 & 360 CrPC 1973',
    keyStatuteNew: 'Sec. 258, 392, 393 & 401 BNSS 2023',
    requiredDocument: 'Signed Judgment Copy (free to accused immediately), Bail Bonds u/s 481 BNSS (old 437A CrPC) on acquittal',
    nextAction: 'Acquittal release OR Conviction & Sentence Hearing (or Probation / Suspension of Sentence u/s 430(3) BNSS).',
    commonObjection: 'Denial of meaningful separate hearing on sentence or failure to consider Probation of Offenders Act, 1958.',
    remedyProcedure: 'If sentence is up to 3 years and accused was on bail, immediately apply for interim bail u/s 430(3) BNSS (old 389(3) CrPC) to file appeal.',
    practicalTip: 'On acquittal, keep surety ready for bail bonds u/s 481 BNSS (old 437A CrPC) valid for 6 months.',
  },
  {
    id: 'stage-16',
    stageCode: '16',
    orderIndex: 16,
    phaseGroup: 'Judgment & Remedies',
    title: 'Certified Copies, Appeal, Revision & Suspension of Sentence',
    titlePa: 'ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ, ਅਪੀਲ, ਰਿਵੀਜ਼ਨ ਅਤੇ ਸਜ਼ਾ ਮੁਅੱਤਲੀ',
    titleHi: 'प्रमाणित प्रति, अपील, पुनरीक्षण एवं दंड स्थगन',
    officeResponsible: 'Copying Agency (Sangrur/Sunam) -> Sessions Court / P&H High Court',
    whoPerforms: 'Appellate Advocate, Copying Agency Clerk, High Court Filing Registry',
    keyStatuteOld: 'Sec. 374, 378, 389 & 397–401 CrPC 1973',
    keyStatuteNew: 'Sec. 415, 419, 430 & 438–442 BNSS 2023',
    requiredDocument: 'Certified Copy of Judgment, Grounds of Appeal, Application for Suspension of Sentence & Custody Certificate',
    nextAction: 'Admission of appeal, summoning of Lower Court Record (LCR), and hearing on suspension of sentence.',
    commonObjection: 'Limitation expiry (30 days to Sessions / 60 days to High Court under Limitation Act Art. 115) or filing under wrong code.',
    remedyProcedure: 'Apply for certified copy on day of judgment (time taken by Copying Agency is excluded u/s 12 Limitation Act); file Sec. 5 condonation if delayed.',
    practicalTip: 'Check transitional law under Sec. 531 BNSS carefully when deciding whether an appeal from a pre-July 2024 trial lies under CrPC or BNSS.',
  },
  {
    id: 'stage-17',
    stageCode: '17',
    orderIndex: 17,
    phaseGroup: 'Judgment & Remedies',
    title: 'Quashing (Sec. 528 BNSS / 482 CrPC), Compromise & Execution',
    titlePa: 'ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨਾ (528 BNSS / 482 CrPC) ਅਤੇ ਅਮਲ',
    titleHi: 'प्राथमिकी निरस्तीकरण (528 BNSS / 482 CrPC) एवं निष्पादन',
    officeResponsible: 'Punjab & Haryana High Court (CRM-M Branch) / Executing Trial Court',
    whoPerforms: 'High Court Advocate; Trial Court records compromise statements if directed by High Court',
    keyStatuteOld: 'Sec. 320, 482 & Ch. XXXII CrPC 1973',
    keyStatuteNew: 'Sec. 359, 528 & Ch. XXXIV BNSS 2023',
    requiredDocument: 'CRM-M Petition, Compromise Deed, Affidavit of Complainant, Illaqa Magistrate Report on voluntariness',
    nextAction: 'Statement recording before Sunam/Sangrur Magistrate pursuant to P&H High Court order -> Final Quashing Order.',
    commonObjection: 'Non-compoundable heinous offences (rape, murder, NDPS commercial) cannot be quashed merely on private compromise.',
    remedyProcedure: 'Check whether offence is predominantly civil/matrimonial/private in nature and disclose all accused & PO status truthfully.',
    practicalTip: 'In Punjab & Haryana High Court compromise quashing (CRM-M), always verify whether ANY accused has been declared a Proclaimed Offender before drafting.',
  },
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course-m00',
    slug: 'module-0-orientation-punjab-criminal-courts',
    moduleNumber: 0,
    title: 'Module 0: Junior Advocate Chamber Orientation & Punjab Court Hierarchy',
    titlePa: 'ਮੋਡੀਊਲ 0: ਜੂਨੀਅਰ ਵਕੀਲ ਚੈਂਬਰ ਅਤੇ ਪੰਜਾਬ ਅਦਾਲਤੀ ਢਾਂਚਾ',
    titleHi: 'मॉड्यूल 0: कनिष्ठ अधिवक्ता चैंबर एवं पंजाब न्यायालय संरचना',
    subjectTag: 'Court Administration & Orientation',
    jurisdictionFocus: 'Sangrur District Courts, Sunam Sub-Division & P&H High Court',
    summary: 'Master courtroom etiquette, file indexing, Vakalatnama filing, Ahlmad/Reader/Naib Court workflows, and navigating Sunam and Sangrur court complexes.',
    summaryPa: 'ਸੁਨਾਮ ਅਤੇ ਸੰਗਰੂਰ ਅਦਾਲਤਾਂ ਵਿੱਚ ਵਕਾਲਤਨਾਮਾ, ਅਹਿਲਮਦ, ਰੀਡਰ, ਨਾਇਬ ਕੋਰਟ ਅਤੇ ਫਾਈਲ ਮੁਆਇਨਾ ਦੀ ਅਮਲੀ ਕਾਰਵਾਈ ਸਿੱਖੋ।',
    lessons: [
      {
        id: 'm00-l01',
        slug: 'navigating-court-offices-sangrur-sunam',
        courseSlug: 'module-0-orientation-punjab-criminal-courts',
        title: 'Who Does What: Reader, Ahlmad, Naib Court, Nazir & Copying Agency',
        titlePa: 'ਅਦਾਲਤੀ ਅਮਲਾ: ਰੀਡਰ, ਅਹਿਲਮਦ, ਨਾਇਬ ਕੋਰਟ, ਨਾਜ਼ਿਰ ਅਤੇ ਨਕਲ ਬ੍ਰਾਂਚ',
        titleHi: 'न्यायालय कर्मचारी: रीडर, अहलमद, नायब कोर्ट, नाज़िर एवं नकल शाखा',
        summary: 'Practical guide to ministerial offices inside Punjab District & Sub-Divisional Criminal Courts.',
        summaryPa: 'ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸਬ-ਡਿਵੀਜ਼ਨ ਅਦਾਲਤਾਂ ਦੇ ਅਮਲੇ ਦੀਆਂ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਦੀ ਸਪੱਸ਼ਟ ਜਾਣਕਾਰੀ।',
        whoPerforms: 'Court Reader (peshi & zimni orders), Criminal Ahlmad (files & summons), Naib Court (police liaison), Nazir (fine & diet money), Copying Clerk (certified copies).',
        whichOffice: 'Respective Court Room & Judicial Service Centre (Suwidha / Copying Branch), Sunam Court Complex & Sangrur District Courts.',
        requiredDocument: 'Memo of Appearance / Vakalatnama (with Welfare Stamp), Inspection Slip (Muaina Form), Certified Copy Application (CA Form).',
        governingStatute: 'Punjab and Haryana High Court Rules and Orders (Volume III & IV — Criminal).',
        nextStep: 'Verify next date of hearing (Peshi) on eCourts & Cause List and confirm whether summons were actually dispatched by the Ahlmad.',
        commonObjections: 'Missing Bar Welfare Stamp on Vakalatnama, wrong FIR/CNR number on inspection form, or approaching the wrong branch for surety verification.',
        remedyProcedure: 'Affix the Bar Welfare Wakalatnama stamp noted in the Sangrur District Court Objections Check List, verify the case particulars and CNR on eCourts, and make a written inspection application that distinctly specifies the record (P&H High Court Rules and Orders, Vol. IV, Ch. 16, Part C, Rule 4). Counter timings: PENDING LOCAL VERIFICATION.',
        checklist: [
          'Verify Court Room number & Presiding Officer designation (JMIC / SDJM / CJM / ASJ / Sessions Judge) on the official District Court list of judges.',
          'Check Daily Cause List outside courtroom and on eCourts Services portal.',
          'Affix proper court fee & Punjab Advocates Welfare Fund stamp on Vakalatnama.',
          'Inspect Zimni orders with Ahlmad before entering appearances on a transferred brief.',
          'Note exact stage of case (Appearance / Copies / Charge / PE / 351 BNSS / DE / Arguments).',
          'Required by Rules: written inspection application distinctly specifying the record (Vol. IV, Ch. 16, Part C, Rule 4).',
          'Required by Rules: copy application with full particulars to trace the record, as far as possible in Form C.D. I (Vol. IV, Ch. 17, Rule 9(1)); keep the C.D. 10 receipt.',
          'Commonly used practice documents (Sangrur District Court forms page): Vakalatnama, Memorandum of Appearance, Fard Talbana. Additional local requirements: PENDING LOCAL VERIFICATION.',
          'Status: Draft — Legal Verification Pending (Sole-Owner review required).',
        ],
        bareActRefs: [
          { oldLaw: 'P&H HC Rules & Orders Vol. III', newLaw: 'P&H HC Rules & Orders Vol. III & IV (Active)', note: 'Governs criminal court registers, inspection, bail bonds, and copying.' },
          { oldLaw: 'Sec. 303 CrPC 1973', newLaw: 'Sec. 340 BNSS 2023', note: 'Right of person against whom proceedings are instituted to be defended by a pleader. VERIFICATION PENDING — official India Code text not retrieved in this run.' },
          { oldLaw: 'P&H HC Rules & Orders Vol. IV, Ch. 16, Part C', newLaw: 'P&H HC Rules & Orders Vol. IV, Ch. 16, Part C (Inspection of Judicial Records)', note: 'Written application specifying the record; pending records open to parties, pleaders or agents; pencil notes only.' },
          { oldLaw: 'P&H HC Rules & Orders Vol. IV, Ch. 17 (Copies Rules, 1965)', newLaw: 'P&H HC Rules & Orders Vol. IV, Ch. 17 (Copies Rules, 1965, as amended up to correction slip no. 197 dated 09.05.2025)', note: 'Copying Agency procedure: Form C.D. I, receipt C.D. 10, Ahlmad (pending) or Record Keeper (decided), ordinarily ready by the third working day (Rule 24).' },
          { oldLaw: 'Indian Evidence Act 1872, Sec. 76 (cited in Vol. IV, Ch. 17, Rule 29)', newLaw: 'BSA 2023 corresponding provision — VERIFICATION PENDING', note: 'Examiner endorses certified copies as authorised by section 76 of the Indian Evidence Act, 1872.' },
        ],
        contentEn: `> **Draft — Legal Verification Pending.** This chapter is an educational draft prepared on 20 December 2026. It awaits Sole-Owner legal review and publication approval. It is not legal advice and must not be relied on for any live matter.

## Level 1 — Beginner: a plain-English picture of a criminal court office

Think of a criminal court as two parts working together. The **Presiding Officer** (the Magistrate or Judge) hears the case and passes orders. Around the Presiding Officer is a small **ministerial establishment** — court staff who keep the files, call the cases, prepare processes, keep money and property safe, and supply copies. A junior advocate who knows which official holds which record saves time and avoids mistakes.

In plain words:

- **The Reader** sits beside the Presiding Officer in the courtroom. The Reader deals with the files fixed for hearing that day and helps keep the courtroom record in order.
- **The Ahlmad** is the custodian of the pending files of that court. The official High Court Rules describe the Ahlmad as responsible for the safe custody of records.
- **The Naib Court** is commonly understood in Punjab trial-court practice as the police official attached to a criminal court who liaises between the court and the police. **PENDING LOCAL VERIFICATION:** no official rule retrieved in this run defines the Naib Court's duties.
- **The Nazir** handles property and money entrusted to the court establishment, including property made over to the Nazir and the custody arrangements for it.
- **The Copying Agency** prepares and supplies certified copies of court records.

Other offices you will meet: the **Filing Branch** (receives new cases and papers), the **Record Room** (keeps decided files), the **Process Serving Agency / Nazarat** (serves summons and warrants), the **Malkhana** (store for case property), the **Court Manager** (administrative support), and the **Prosecuting Officers** (Public Prosecutors / Assistant Public Prosecutors who conduct the prosecution for the State). Responsibilities vary across establishments, and the exact desk, counter or room for each office in Sangrur or Sunam is **PENDING LOCAL VERIFICATION**.

## A. Overview and learning objectives

This chapter introduces the ministerial offices of the criminal courts of the Sangrur Sessions Division, including the Sub-Division at Sunam, and explains how a file, an application or a request for a copy moves between them.

By the end of this chapter you should be able to:

1. Name the main court-office designations and describe, in plain language, what each one does.
2. Identify which duties are supported by the Punjab and Haryana High Court Rules and Orders, and which are matters of local practice that still need verification.
3. Follow the movement of a pending criminal file between the Ahlmad, the Reader, the Copying Agency, the Inspection Clerk and the Record Room.
4. Prepare a written application for inspection of a record and an application for a certified copy, using the requirements stated in the Rules.
5. Recognise common mistakes made by law students and junior advocates, and know the correct procedural approach.
6. Know when to raise a difficulty before the Presiding Officer or the District and Sessions Judge.

## B. Why this matters in daily practice

Most delays that a junior advocate experiences in the first months of practice are not about legal argument. They are about not knowing where a file is, who can show it, who can issue a certified copy, and what a written application must contain. Understanding the court office is therefore the first practical skill of criminal practice.

## C. Meaning of each designation

- **Reader (Peshkar):** the courtroom official attached to the Presiding Officer. The Rules refer to the Reader of the court in connection with the peshi register (the register of dates fixed for hearing), the fine register, documents produced during hearing, and attestation of certain free copies.
- **Ahlmad:** the official in custody of the pending judicial records of a court. The Rules list Ahlmads among the officials who hold charge of pending judicial records, and state that the Ahlmad is responsible for the safe custody of records.
- **Inspection Clerk:** an official mentioned in the Rules alongside the Ahlmad in the context of inspection of records.
- **Naib Court:** in common Punjab trial-court usage, a police official deputed to a criminal court. **PENDING LOCAL VERIFICATION** — the official Rules retrieved in this run do not define this post.
- **Nazir / Nazarat:** the official and office responsible for money and property entrusted to the establishment, and, on the civil side, the ministerial head of the process-serving establishment.
- **Copying Agency:** the agency under the control of the District and Sessions Judge that prepares and supplies copies of records of civil and criminal courts.
- **Record Keeper / Record Room:** the official and place that receive decided records consigned by the courts.
- **Process Server:** a registered official who serves court processes.
- **Malkhana:** the store-room for property; the Rules refer to the Nazir's store-room and to civil courts' Malkhanas.
- **Filing Branch, Court Manager, Prosecuting Officers:** offices that a junior advocate deals with regularly. **PENDING LOCAL VERIFICATION** for their exact organisation and duties in Sangrur and Sunam; no official document retrieved in this run describes them for these establishments.

## D. Statutory and regulatory framework

### D.1 Punjab and Haryana High Court Rules and Orders (official compilation on highcourtchd.gov.in, retrieved 20 December 2026)

The Rules and Orders are published on the official High Court website in volumes. The parts most relevant to this chapter are:

- **Volume IV, Chapter 16, Part C — Inspection of Judicial Records.** Rules made under Article 227 of the Constitution regulating inspection in courts subordinate to the High Court.
- **Volume IV, Chapter 16, Part D — Custody of Judicial Records.** Names the officials who hold charge of pending judicial records, including Ahlmads, and prescribes handover of charge.
- **Volume IV, Chapter 17 — Punjab Civil and Criminal Courts Preparation and Supply of Copies of Records Rules, 1965.** Governs copying agencies under the control of the District and Sessions Judges.
- **Volume IV, Chapter 19, Part A — directions on preservation and maintenance of record**, including the duties of the Reader and the Ahlmad and responsibility for lost records.
- **Volume IV, Chapter 6, Part A — Process-Serving Establishment.**
- **Volume IV, Chapter 10, Part A — Forfeited and Unclaimed Property and Malkhanas.**
- **Volume III, Chapter 11, Part E — Custody of Property Sent in by the Police.**
- **Volume III, Chapter 9, Part B — Nazarat and diet and road money of witnesses.**
- **Volume III, Chapter 1, Part A —** refers to the peshi register being made over to the Reader of the court.

### D.2 Statutory provisions

- The Rules themselves refer to older Codes. For example, Volume IV, Chapter 17, Rule 29 requires the endorsement "Authorised by section 76 of Indian Evidence Act, 1872" on a certified copy, and Rule 4(2) refers to copies supplied to the accused under section 371 of the Code of Criminal Procedure, 1898.
- **VERIFICATION PENDING — official primary statute text retrieval pending:** the bare-act text of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), the Bharatiya Sakshya Adhiniyam, 2023 (BSA) and the Code of Criminal Procedure, 1973 (CrPC) could not be retrieved from India Code in this run (the pages require JavaScript rendering). The BNSS/CrPC correspondence for the right of the accused to be defended by a pleader, supply of copies to the accused, and custody of case property is therefore **not quoted** here and must be checked against the official text by the Sole Owner.

### D.3 Four-way distinction (old law, new law, transitional position, local rule)

1. **Old law:** the Rules compilation still cites the CrPC of 1898 or 1973 and the Indian Evidence Act, 1872 in several places.
2. **New law:** the BNSS 2023 and BSA 2023 are the current criminal procedure and evidence codes — official text **VERIFICATION PENDING**.
3. **Transitional position:** which Code governs a particular proceeding depends on the date and nature of the proceeding — **VERIFICATION PENDING** against the official commencement and savings provisions.
4. **Local rule:** the High Court Rules and Orders and any District Court instructions govern office procedure — local Sangrur/Sunam instructions **PENDING LOCAL VERIFICATION**.

## Level 2 — Law student: the rules foundation

### E. Inspection of judicial records (Volume IV, Chapter 16, Part C)

- **Rule 1:** records of decided cases are open to inspection by the public, subject to the general control of the head of the office.
- **Rule 2:** records of pending cases are open to inspection by the parties or their pleaders or agents alone, subject to the general control of the Judge of the court. Inspection by petition-writers is absolutely forbidden, and legal practitioners' clerks may inspect only when the legal practitioner is present. A proviso allows a stranger, for sufficient reasons, to inspect a pending record. Inspection is not allowed on the day fixed for hearing without the special permission of the presiding Judge and payment of the urgent fee, except in challan cases, which may be inspected at ordinary fees even on the date of hearing.
- **Rule 3:** inspection is made at such time, place and in the presence of such official as the proper authority directs.
- **Rule 4:** an application for inspection must be in writing and must distinctly specify the record to be inspected.
- **Rule 5:** the inspection fee is stated as Rs. 2 for ordinary and Rs. 3 for urgent inspections (as substituted in 1978). **PENDING LOCAL VERIFICATION:** confirm the fee currently charged at the Sangrur and Sunam counters.
- **Rule 6:** a separate application and fee for each record, unless the records are closely connected.
- **Rule 7:** no mark may be made on the record; copying in pen and ink is prohibited, but pencil copies may be made by counsel or, under counsel's supervision and presence, by the clerk.
- **Rule 9:** counsel may, with prior written permission of the Presiding Officer and in the presence of a court official, inspect the civil or criminal registers of the court free of charge.

Volume IV, Chapter 19, Part A adds: the Ahlmad should permit inspection only in his presence or that of the Inspection Clerk (para 14); inspection is to be by counsel, or a clerk accompanied by counsel, or the party or its attorney (para 15); sealed documents are inspected only with specific written permission of the Presiding Officer (para 16).

### F. Certified copies (Volume IV, Chapter 17, Rules of 1965)

- **Rule 3(1):** any party to a civil or criminal case is entitled, at any stage, to obtain copies of the record, including documents exhibited and accepted as evidence. "Complaints" include challans.
- **Rule 3(2):** a stranger may, after judgment, obtain copies of specified papers, and of any judgment or order after it is passed, subject to limits on exhibits.
- **Rule 3(2A):** a stranger has no right to copies in matrimonial matters, POCSO cases, sexual offences against women, rape cases and contempt matters.
- **Rule 5:** an application may be made personally, through an agent, or by post.
- **Rule 9(1):** every application shall, as far as possible, be in Form C.D. I. The applicant must give full particulars so the record can be traced; no application shall be returned unless it fails to give the minimum information required to trace the record.
- **Rule 11:** charges are paid as prescribed; the rule was substituted by correction slip no. 196 dated 05.05.2025, providing for an advance of Rs. 100 along with the application with contact details of the authorised person.
- **Rule 15:** the receiving officer endorses the date (and time for urgent applications), issues a receipt in Form C.D. 10, registers the application in Form C.D. 2, and sends it to the Record Keeper (decided case) or the Ahlmad (pending case).
- **Rule 16:** the Record Keeper or Ahlmad must make the record over to the senior copyist on the same day or by the morning of the next working day.
- **Rule 23(f):** the copy must state the cause of delay if completed after the third day from the date of application.
- **Rule 24(1):** a copy shall ordinarily be ready by the third working day; an urgent copy shall be ready before the close of the same day if possible, provided the urgent application is presented within the first two hours of that day.
- **Rule 29:** the Examiner endorses "Certified to be a true Copy", signs, dates and adds the official designation and the Evidence Act authorisation, and causes the seal to be affixed.
- **Rule 30:** a defective copy is cancelled and a fresh copy made without further charge.
- **Rule 41–43:** the District and Sessions Judge is responsible for supply of copies; there is an officer-in-charge, a Copying Supervisor and Examiner, and the senior copyist acts as Copying Agent.
- **Rule 51:** the District and Sessions Judge examines the registers of the copying department once a month, including whether copies are supplied within the time in Rule 24.
- **Schedule:** the Schedule of fees is to be displayed on notice boards outside Copying Agencies, Court Rooms and Bar Rooms; the urgent fee is stated as Rs. 5 extra for each copy.

Sangrur District Court's official website lists a "Form to apply Copy in Copying Agency" among its downloadable forms (https://sangrur.dcourts.gov.in/forms/).

### G. Custody of records and accountability

- **Volume IV, Chapter 16, Part D, Rule 1:** Ahlmads are listed among the officials holding custody of pending judicial records in the courts of District and Sessions Judges and Additional District and Sessions Judges.
- **Rules 2–3:** on permanent transfer or long leave, the official makes over charge; the relieving official checks records leaf by leaf with the indices.
- **Rule 4:** if a document is later found missing, the Presiding Officer takes action for recovery or reconstruction and fixes responsibility.
- **Volume IV, Chapter 19, Part A, para 11:** the Ahlmad is responsible for the safe custody of records and must report any loss in writing to the Presiding Officer.
- **Para 6:** a document produced during hearing is entered by the Reader, or by the Ahlmad in the Reader's presence, in the index.
- **Para 7:** subordinate staff should not take judicial records outside court premises without prior written permission of the Presiding Officer.
- **Para 26:** the Ahlmad is prima facie responsible for safe custody; if the Ahlmad shows the record was sent to the Reader, copying agency or Inspection Clerk, the role of those officials may be inquired into.
- **Paras 21–25:** lost records are entered in a register, parties and advocates are asked to furnish copies, and reconstruction may use the peshi register, disposal register, cause lists, copyists' records and other sources.

## Level 3 — Junior advocate: daily workflows

### H. Punjab-specific practical procedure

1. **Start of day — cause list.** Check the daily cause list. The Sangrur District Court website links to case status, court orders and cause list services (https://sangrur.dcourts.gov.in/). The physical display arrangements at each court are **PENDING LOCAL VERIFICATION**.
2. **Courtroom — Reader.** When your matter is called, the Reader is the official beside the Presiding Officer. Ask politely about the stage of the case and the next date, and note the order passed.
3. **File — Ahlmad.** For inspection of a pending file, make a written application specifying the record (Rule 4 of Volume IV, Chapter 16, Part C). Inspection takes place in the presence of the Ahlmad or Inspection Clerk.
4. **Copies — Copying Agency.** Apply on the prescribed form (Form C.D. I as far as possible), keep the receipt (C.D. 10), and note the application number in register C.D. 2.
5. **Process — Nazarat / Process Serving Agency.** Process fee papers (such as the Fard Talbana form listed on the Sangrur website) relate to issue of process.
6. **Case property — Nazir / Malkhana.** Property sent by the police is dealt with under Volume III, Chapter 11, Part E and Volume IV, Chapter 10.
7. **Decided files — Record Room.** After disposal, files are consigned to the record room; copy applications for decided cases go to the Record Keeper (Rule 15(f)).

**PENDING LOCAL VERIFICATION:** counter timings, room numbers of offices, local register names, and any Sangrur or Sunam desk practice not stated in the Rules above.

### I. Court-office workflow (responsibilities vary across establishments)

- **Filing Branch** — receives newly filed cases, complaints and applications. *(Local organisation PENDING LOCAL VERIFICATION.)*
- **Ahlmad** — custody of pending files; receives copy applications for pending cases; supervises inspection.
- **Reader** — courtroom; peshi register; entries of documents produced at hearing; checks compliance when record comes for hearing.
- **Naib Court** — police liaison attached to the criminal court. *(PENDING LOCAL VERIFICATION.)*
- **Nazir / Nazarat** — money and property entrusted to the establishment; process-serving establishment on the civil side.
- **Process Serving Agency** — service of summons and warrants by registered process servers.
- **Copying Agency** — certified copies; Copying Agent, Copying Supervisor, Examiner.
- **Record Room / Record Keeper** — decided records; copy applications for decided cases.
- **Malkhana** — storage of case property.
- **Court Manager** — administrative support. *(PENDING LOCAL VERIFICATION.)*
- **Prosecuting Officers** — conduct prosecution for the State; Volume III, Chapter 29 deals with Public Prosecutors.

### P. Document-movement diagram

~~~
Filing Branch (new case / application)
        |
        v
     AHLMAD  <---- pending file in custody
     /    |    \
    /     |     \
   v      v      v
READER  INSPECTION  COPYING AGENCY
(hearing) (Ahlmad /   (senior copyist ->
          Inspection   Examiner certifies)
          Clerk)
    \     |     /
     \    |    /
      v   v   v
     AHLMAD  ---- after disposal ---->  RECORD ROOM (Record Keeper)
                                            |
                                            v
                                      COPYING AGENCY (decided cases)

Police <----> Naib Court <----> Court        Case property ----> Nazir / Malkhana
~~~

## J. Practical document checklist

**Requirements stated in the official Rules (mandatory in the sense of the Rules):**

- Inspection application in writing, distinctly specifying the record (Volume IV, Chapter 16, Part C, Rule 4).
- Copy application giving full particulars so that the record can be traced, as far as possible in Form C.D. I (Volume IV, Chapter 17, Rule 9(1)).
- Court fee as prescribed by the applicable rule (confirm current amount locally).
- Authority: a clerk may inspect only when the legal practitioner is present (inspection rules).

**Commonly used practice documents (listed on the Sangrur District Court forms page):**

- Vakalatnama; Memorandum of Appearance; Fard Talbana; Index Form for Case Filing; Objections Check List. The Objections Check List includes the item "Bar Welfare Wakalatnama should be filed in each case."

**PENDING LOCAL VERIFICATION:** any additional local requirement such as stamp values, identity documents or number of copies.

## K. Fictional educational drafting specimens

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, numbers and dates below are invented for training.

### K.1 Fictional inspection application

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

IN THE COURT OF THE FICTIONAL JUDICIAL MAGISTRATE, SUNAM (TRAINING)
State v. Fictional Accused "A" — FIR No. 000/2026 (fictional), PS Fictional

APPLICATION FOR INSPECTION OF RECORD

1. The applicant is the counsel for the fictional accused and has filed a Vakalatnama.
2. The applicant seeks inspection of the judicial record of the above pending case.
3. The inspection is sought on a date other than the date fixed for hearing.
4. The applicant undertakes to inspect the record in the presence of the Ahlmad or Inspection Clerk and not to make any mark on it.

Prayer: The applicant prays that inspection of the record may be allowed.

Place: Sunam (fictional)          Fictional Advocate
Date: 00.00.2026
~~~

Paragraph-by-paragraph explanation:

- Heading: identifies the court and case so the record can be traced (Rule 4 requires the record to be distinctly specified).
- Para 1: shows the applicant's standing as counsel for a party (Rule 2 limits inspection of pending records to parties, pleaders or agents).
- Para 2: specifies the record.
- Para 3: indicates whether the inspection is on the hearing date, which affects whether special permission is needed (Rule 2).
- Para 4: reflects Rule 7 (no marks) and Chapter 19, Part A, para 14 (inspection in presence of Ahlmad or Inspection Clerk).

### K.2 Fictional certified copy application

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

TO THE COPYING AGENCY, FICTIONAL DISTRICT AND SESSIONS DIVISION (TRAINING)
URGENT / ORDINARY: ORDINARY

1. Name of parties: State v. Fictional Accused "A"
2. Class of case: Criminal — original
3. Court: Fictional Judicial Magistrate, Sunam
4. Date of order: 00.00.2026
5. Detail of copies required: Certified copy of the order dated 00.00.2026
6. Purpose: For filing a fictional bail application (training only)
7. Contact details of authorised person: fictional

Fictional Applicant
~~~

Paragraph-by-paragraph explanation:

- "Urgent/Ordinary" reflects the distinction in Rules 17 and 24 and the urgent fee in the Schedule.
- Items 1–4 give the particulars needed to trace the record (Rule 9(1), Note (i)).
- Item 5 identifies the exact paper required; Rule 10 allows one application for several papers in the same record.
- Item 6 states the purpose, a column in Form C.D. I.
- Item 7 reflects the contact-detail requirement in Rule 11 as substituted in 2025.

## L. Verified judicial authorities

**VERIFICATION PENDING — official primary judgment retrieval pending.** No Supreme Court or Punjab and Haryana High Court judgment on court-record maintenance, certified copies or Malkhana accountability was retrieved and verified from an official source in this run. No judgment is therefore cited. Judgments will be added only after official retrieval and Sole-Owner verification.

## Level 4 — Practising advocate: objections, missing records and remedies

### M. Complicated practical situations (SYNTHETIC training scenarios)

**Scenario 1 (straightforward, SYNTHETIC):** A junior advocate in fictional Sunam needs the order sheet of a pending case for a bail application. Correct approach: apply to the Copying Agency with full particulars; keep the receipt; if urgent, present the urgent application within the first two hours of the day (Rule 24(1)).

**Scenario 2 (complicated, SYNTHETIC):** The certified copy has not been delivered by the third working day and the client must file an appeal soon. Correct approach: check Rule 23(f), which requires the cause of delay to be stated if the copy is completed after the third day; Rule 24(2) allows a complaint in writing to the Officer-in-charge; Rule 51 requires the District and Sessions Judge to examine copying registers monthly.

**Scenario 3 (complicated, SYNTHETIC):** During inspection, a document listed in the index cannot be found. Correct approach: the Ahlmad must report loss in writing to the Presiding Officer (Chapter 19, Part A, para 11); reconstruction procedure follows paras 21–25. The advocate should make a written note and, if needed, request the court's directions.

**Scenario 4 (complicated, SYNTHETIC):** A clerk goes alone to inspect a pending file and is refused. Correct approach: Rule 2 of Chapter 16, Part C says legal practitioners' clerks may inspect only when the legal practitioner concerned is present.

### N. Common mistakes and the correct approach

- **Mistake:** asking orally to see a pending file. **Correct:** make a written application specifying the record (Rule 4).
- **Mistake:** writing on the record in ink. **Correct:** pencil notes only (Rule 7).
- **Mistake:** copy application without enough particulars. **Correct:** give full particulars; the Rules say an application is not returned unless it fails to give the minimum information to trace the record (Rule 9(1)).
- **Mistake:** losing the copy receipt. **Correct:** keep the receipt in Form C.D. 10 and note the C.D. 2 number.
- **Mistake:** assuming local counter timings or fees. **Correct:** check the notice board (the Schedule must be displayed) and confirm locally.
- **Mistake:** treating informal assurances from staff as court orders. **Correct:** rely on written orders of the Presiding Officer.

### O. Practical advocacy guidance

Educational guidance only; it is not case-specific legal advice. Be courteous and precise with court staff. Put requests in writing. Keep receipts and copies of applications. When a record is missing or a copy is delayed, raise the matter respectfully before the Presiding Officer, who supervises the staff of the court; matters concerning the copying agency fall under the responsibility of the District and Sessions Judge (Rules 41 and 51).

## Level 5 — Advanced research

### Q. Research exercises and revision

1. Compare Volume IV, Chapter 16, Part C (subordinate courts) with Volume V, Chapter 5, Part A (High Court inspection) and list three differences.
2. Trace the path of a copy application for a pending case and for a decided case under Rule 15(f) of Chapter 17.
3. Read Chapter 19, Part A, paras 21–26 and prepare a note on reconstruction and fixation of responsibility.
4. Identify every place in the Rules where an older Code is cited, and check the corresponding BNSS/BSA provision against the official text (**VERIFICATION PENDING**).

**Revision notes:**

- Ahlmad = custodian of pending records.
- Reader = courtroom official beside the Presiding Officer.
- Copying Agency = certified copies; ordinarily ready by the third working day.
- Inspection of pending records = parties, pleaders or agents; written application.
- Local Sangrur/Sunam desk practice = **PENDING LOCAL VERIFICATION**.

Short/problem question: A copy applied for on Monday (ordinary) is delivered the following Monday. What should the copy show, and to whom may a written complaint be made? (See Rules 23(f) and 24.)

## R. References and verification record

- Punjab and Haryana High Court Rules and Orders, Volume IV, Chapter 16, Parts C and D: https://highcourtchd.gov.in/?mod=high_court_rules (chapter PDFs under /sub_pages/left_menu/Rules_orders/high_court_rules/)
- Volume IV, Chapter 17 (Copies Rules, 1965) and Chapter 17-A; Chapter 19, Part A; Chapter 6, Part A; Chapter 10, Part A — same official index.
- Volume III, Chapter 11, Part E; Chapter 9, Part B; Chapter 1, Part A — same official index.
- District Court Sangrur: https://sangrur.dcourts.gov.in/ ; forms: https://sangrur.dcourts.gov.in/forms/ ; list of judges: https://sangrur.dcourts.gov.in/list-of-judges/ ; history (records Sunam as a Sub-Division): https://sangrur.dcourts.gov.in/about-department/history/
- India Code (https://www.indiacode.nic.in/) — **VERIFICATION PENDING**, pages not retrievable in this run.
- Judgments — **VERIFICATION PENDING — official primary judgment retrieval pending.**
- **Date of verification:** 20 December 2026.
- **Jurisdiction:** India / Punjab / Sangrur Sessions Division / Sunam Sub-Division.
- **Status:** Draft — Legal Verification Pending.
- **Outstanding verification issues:** official BNSS/BSA/CrPC text; judgments; Naib Court, Filing Branch and Court Manager duties; current fees and counter timings; room numbers and desk practices in Sangrur and Sunam; native Punjabi and Hindi editorial review. Punjabi and Hindi versions below are educational translations.`,
        contentPa: `> **ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ (Draft — Legal Verification Pending).** ਇਹ ਅਧਿਆਇ 20 ਦਸੰਬਰ 2026 ਨੂੰ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਵਿਦਿਅਕ ਡਰਾਫਟ ਹੈ. ਇਹ ਇਕੱਲੇ ਮਾਲਕ (Sole-Owner) ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ. ਇਹ ਅੰਗਰੇਜ਼ੀ ਪਾਠ ਦਾ ਵਿਦਿਅਕ ਅਨੁਵਾਦ ਹੈ; ਅਸਲ ਕਾਨੂੰਨੀ ਅਤੇ ਦਫ਼ਤਰੀ ਸ਼ਬਦ ਨਾਲ ਰੱਖੇ ਗਏ ਹਨ.

## ਪੱਧਰ 1 — ਸ਼ੁਰੂਆਤੀ: ਫੌਜਦਾਰੀ ਅਦਾਲਤ ਦੇ ਦਫ਼ਤਰ ਦੀ ਸੌਖੀ ਤਸਵੀਰ

ਫੌਜਦਾਰੀ ਅਦਾਲਤ ਨੂੰ ਦੋ ਹਿੱਸਿਆਂ ਵਿੱਚ ਸੋਚੋ ਜੋ ਮਿਲ ਕੇ ਕੰਮ ਕਰਦੇ ਹਨ. **ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ (Presiding Officer)** — ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ ਜੱਜ — ਕੇਸ ਸੁਣਦਾ ਹੈ ਅਤੇ ਹੁਕਮ ਦਿੰਦਾ ਹੈ. ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ **ਅਦਾਲਤੀ ਅਮਲਾ (ministerial establishment)** ਹੁੰਦਾ ਹੈ — ਉਹ ਕਰਮਚਾਰੀ ਜੋ ਫਾਈਲਾਂ ਸੰਭਾਲਦੇ ਹਨ, ਕੇਸ ਪੁਕਾਰਦੇ ਹਨ, ਸੰਮਨ ਤਿਆਰ ਕਰਦੇ ਹਨ, ਪੈਸੇ ਅਤੇ ਜਾਇਦਾਦ ਸੁਰੱਖਿਅਤ ਰੱਖਦੇ ਹਨ ਅਤੇ ਨਕਲਾਂ ਦਿੰਦੇ ਹਨ.

ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ:

- **ਰੀਡਰ (Reader):** ਅਦਾਲਤੀ ਕਮਰੇ ਵਿੱਚ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਦੇ ਨਾਲ ਬੈਠਦਾ ਹੈ. ਉਹ ਉਸ ਦਿਨ ਪੇਸ਼ੀ ਲਈ ਲੱਗੀਆਂ ਫਾਈਲਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਕੰਮ ਕਰਦਾ ਹੈ.
- **ਅਹਿਲਮਦ (Ahlmad):** ਉਸ ਅਦਾਲਤ ਦੀਆਂ ਚੱਲ ਰਹੀਆਂ ਫਾਈਲਾਂ ਦਾ ਰਖਵਾਲਾ. ਹਾਈ ਕੋਰਟ ਦੇ ਨਿਯਮ ਅਹਿਲਮਦ ਨੂੰ ਰਿਕਾਰਡ ਦੀ ਸੁਰੱਖਿਅਤ ਸੰਭਾਲ ਲਈ ਜ਼ਿੰਮੇਵਾਰ ਦੱਸਦੇ ਹਨ.
- **ਨਾਇਬ ਕੋਰਟ (Naib Court):** ਪੰਜਾਬ ਦੀ ਟ੍ਰਾਇਲ ਅਦਾਲਤੀ ਪ੍ਰਥਾ ਵਿੱਚ ਆਮ ਤੌਰ ਤੇ ਫੌਜਦਾਰੀ ਅਦਾਲਤ ਨਾਲ ਲੱਗਾ ਪੁਲਿਸ ਕਰਮਚਾਰੀ ਸਮਝਿਆ ਜਾਂਦਾ ਹੈ. **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ (PENDING LOCAL VERIFICATION):** ਇਸ ਵਾਰ ਪ੍ਰਾਪਤ ਕਿਸੇ ਸਰਕਾਰੀ ਨਿਯਮ ਵਿੱਚ ਨਾਇਬ ਕੋਰਟ ਦੇ ਫ਼ਰਜ਼ ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਮਿਲੇ.
- **ਨਾਜ਼ਿਰ (Nazir):** ਅਦਾਲਤੀ ਅਮਲੇ ਨੂੰ ਸੌਂਪੀ ਜਾਇਦਾਦ ਅਤੇ ਪੈਸੇ ਸੰਭਾਲਦਾ ਹੈ.
- **ਨਕਲ ਬ੍ਰਾਂਚ (Copying Agency):** ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ (certified copies) ਤਿਆਰ ਕਰਕੇ ਦਿੰਦੀ ਹੈ.

ਹੋਰ ਦਫ਼ਤਰ: **ਫਾਈਲਿੰਗ ਸ਼ਾਖਾ (Filing Branch)**, **ਰਿਕਾਰਡ ਰੂਮ (Record Room)**, **ਸੰਮਨ-ਤਾਮੀਲ ਅਮਲਾ (Process Serving Agency / Nazarat)**, **ਮਾਲਖਾਨਾ (Malkhana)**, **ਕੋਰਟ ਮੈਨੇਜਰ (Court Manager)** ਅਤੇ **ਪ੍ਰਾਸੀਕਿਊਸ਼ਨ ਅਧਿਕਾਰੀ (Prosecuting Officers)**. ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਵੱਖ-ਵੱਖ ਅਦਾਲਤਾਂ ਵਿੱਚ ਵੱਖਰੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ, ਅਤੇ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਵਿੱਚ ਹਰ ਦਫ਼ਤਰ ਦਾ ਸਹੀ ਕਮਰਾ ਜਾਂ ਕਾਊਂਟਰ **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ** ਹੈ.

## A. ਸੰਖੇਪ ਅਤੇ ਸਿੱਖਣ ਦੇ ਉਦੇਸ਼

ਇਹ ਅਧਿਆਇ ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡਵੀਜ਼ਨ, ਜਿਸ ਵਿੱਚ ਸੁਨਾਮ ਸਬ-ਡਵੀਜ਼ਨ ਸ਼ਾਮਲ ਹੈ, ਦੀਆਂ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਦੇ ਅਮਲੇ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ.

ਇਸ ਅਧਿਆਇ ਦੇ ਅੰਤ ਤੱਕ ਤੁਸੀਂ:

1. ਮੁੱਖ ਅਦਾਲਤੀ ਅਹੁਦਿਆਂ ਦੇ ਨਾਂ ਦੱਸ ਸਕੋਗੇ ਅਤੇ ਹਰ ਇੱਕ ਦਾ ਕੰਮ ਸਮਝਾ ਸਕੋਗੇ.
2. ਪਛਾਣ ਸਕੋਗੇ ਕਿ ਕਿਹੜੇ ਫ਼ਰਜ਼ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੇ ਨਿਯਮਾਂ ਅਤੇ ਆਦੇਸ਼ਾਂ (Rules and Orders) ਨਾਲ ਸਮਰਥਿਤ ਹਨ ਅਤੇ ਕਿਹੜੇ ਸਥਾਨਕ ਪ੍ਰਥਾ ਦੇ ਮਾਮਲੇ ਹਨ.
3. ਅਹਿਲਮਦ, ਰੀਡਰ, ਨਕਲ ਬ੍ਰਾਂਚ, ਮੁਆਇਨਾ ਕਲਰਕ ਅਤੇ ਰਿਕਾਰਡ ਰੂਮ ਵਿਚਕਾਰ ਫਾਈਲ ਦੀ ਚਾਲ ਸਮਝ ਸਕੋਗੇ.
4. ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਮੁਆਇਨਾ (inspection) ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਲਈ ਲਿਖਤੀ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰ ਸਕੋਗੇ.
5. ਆਮ ਗਲਤੀਆਂ ਪਛਾਣ ਸਕੋਗੇ ਅਤੇ ਸਹੀ ਤਰੀਕਾ ਜਾਣ ਸਕੋਗੇ.
6. ਜਾਣ ਸਕੋਗੇ ਕਿ ਮੁਸ਼ਕਲ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਜਾਂ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਅੱਗੇ ਕਦੋਂ ਰੱਖਣੀ ਹੈ.

## B. ਰੋਜ਼ਾਨਾ ਪ੍ਰੈਕਟਿਸ ਵਿੱਚ ਇਹ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ

ਨਵੇਂ ਵਕੀਲ ਨੂੰ ਸ਼ੁਰੂਆਤੀ ਮਹੀਨਿਆਂ ਵਿੱਚ ਜ਼ਿਆਦਾਤਰ ਦੇਰੀ ਕਾਨੂੰਨੀ ਬਹਿਸ ਕਰਕੇ ਨਹੀਂ, ਸਗੋਂ ਇਹ ਨਾ ਪਤਾ ਹੋਣ ਕਰਕੇ ਹੁੰਦੀ ਹੈ ਕਿ ਫਾਈਲ ਕਿੱਥੇ ਹੈ, ਕੌਣ ਵਿਖਾ ਸਕਦਾ ਹੈ ਅਤੇ ਨਕਲ ਕੌਣ ਦੇ ਸਕਦਾ ਹੈ.

## C. ਹਰ ਅਹੁਦੇ ਦਾ ਅਰਥ

- **ਰੀਡਰ (Reader / Peshkar):** ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਨਾਲ ਜੁੜਿਆ ਅਦਾਲਤੀ ਕਰਮਚਾਰੀ. ਨਿਯਮ ਰੀਡਰ ਦਾ ਜ਼ਿਕਰ ਪੇਸ਼ੀ ਰਜਿਸਟਰ, ਜੁਰਮਾਨਾ ਰਜਿਸਟਰ, ਸੁਣਵਾਈ ਦੌਰਾਨ ਪੇਸ਼ ਦਸਤਾਵੇਜ਼ਾਂ ਅਤੇ ਕੁਝ ਮੁਫ਼ਤ ਨਕਲਾਂ ਦੀ ਤਸਦੀਕ ਦੇ ਸੰਬੰਧ ਵਿੱਚ ਕਰਦੇ ਹਨ.
- **ਅਹਿਲਮਦ (Ahlmad):** ਚੱਲ ਰਹੇ ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਦੀ ਸੰਭਾਲ ਕਰਨ ਵਾਲਾ ਕਰਮਚਾਰੀ.
- **ਮੁਆਇਨਾ ਕਲਰਕ (Inspection Clerk):** ਨਿਯਮਾਂ ਵਿੱਚ ਮੁਆਇਨੇ ਦੇ ਸੰਬੰਧ ਵਿੱਚ ਅਹਿਲਮਦ ਨਾਲ ਜ਼ਿਕਰ ਕੀਤਾ ਗਿਆ ਕਰਮਚਾਰੀ.
- **ਨਾਇਬ ਕੋਰਟ (Naib Court):** **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ** — ਪ੍ਰਾਪਤ ਸਰਕਾਰੀ ਨਿਯਮਾਂ ਵਿੱਚ ਇਹ ਅਹੁਦਾ ਪਰਿਭਾਸ਼ਿਤ ਨਹੀਂ ਮਿਲਿਆ.
- **ਨਾਜ਼ਿਰ / ਨਜ਼ਾਰਤ (Nazir / Nazarat):** ਅਮਲੇ ਨੂੰ ਸੌਂਪੇ ਪੈਸੇ ਅਤੇ ਜਾਇਦਾਦ ਲਈ ਜ਼ਿੰਮੇਵਾਰ.
- **ਨਕਲ ਬ੍ਰਾਂਚ (Copying Agency):** ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਦੇ ਨਿਯੰਤਰਣ ਹੇਠ ਨਕਲਾਂ ਤਿਆਰ ਕਰਨ ਵਾਲੀ ਏਜੰਸੀ.
- **ਰਿਕਾਰਡ ਕੀਪਰ / ਰਿਕਾਰਡ ਰੂਮ (Record Keeper / Record Room):** ਫੈਸਲਾ ਹੋ ਚੁੱਕੇ ਰਿਕਾਰਡ ਸੰਭਾਲਦਾ ਹੈ.
- **ਪ੍ਰੋਸੈਸ ਸਰਵਰ (Process Server):** ਰਜਿਸਟਰਡ ਕਰਮਚਾਰੀ ਜੋ ਅਦਾਲਤੀ ਸੰਮਨ ਅਤੇ ਵਾਰੰਟ ਤਾਮੀਲ ਕਰਦਾ ਹੈ.
- **ਮਾਲਖਾਨਾ (Malkhana):** ਕੇਸ ਜਾਇਦਾਦ ਰੱਖਣ ਦਾ ਸਟੋਰ.
- **ਫਾਈਲਿੰਗ ਸ਼ਾਖਾ, ਕੋਰਟ ਮੈਨੇਜਰ, ਪ੍ਰਾਸੀਕਿਊਸ਼ਨ ਅਧਿਕਾਰੀ:** ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਇਹਨਾਂ ਦਾ ਸਹੀ ਢਾਂਚਾ **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ** ਹੈ.

## D. ਕਾਨੂੰਨੀ ਅਤੇ ਨਿਯਮਕ ਢਾਂਚਾ

### D.1 ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼ (highcourtchd.gov.in, 20 ਦਸੰਬਰ 2026 ਨੂੰ ਪ੍ਰਾਪਤ)

- **ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ C — ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਦਾ ਮੁਆਇਨਾ (Inspection of Judicial Records).**
- **ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ D — ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਦੀ ਸੰਭਾਲ (Custody of Judicial Records).**
- **ਜਿਲਦ IV, ਅਧਿਆਇ 17 — ਪੰਜਾਬ ਸਿਵਲ ਅਤੇ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਰਿਕਾਰਡ ਦੀਆਂ ਨਕਲਾਂ ਦੀ ਤਿਆਰੀ ਅਤੇ ਸਪਲਾਈ ਨਿਯਮ, 1965.**
- **ਜਿਲਦ IV, ਅਧਿਆਇ 19, ਭਾਗ A — ਰਿਕਾਰਡ ਦੀ ਸੰਭਾਲ ਬਾਰੇ ਹਦਾਇਤਾਂ.**
- **ਜਿਲਦ IV, ਅਧਿਆਇ 6, ਭਾਗ A — ਸੰਮਨ-ਤਾਮੀਲ ਅਮਲਾ.**
- **ਜਿਲਦ IV, ਅਧਿਆਇ 10, ਭਾਗ A — ਜ਼ਬਤ ਅਤੇ ਲਾਵਾਰਿਸ ਜਾਇਦਾਦ ਅਤੇ ਮਾਲਖਾਨੇ.**
- **ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ E — ਪੁਲਿਸ ਵੱਲੋਂ ਭੇਜੀ ਜਾਇਦਾਦ ਦੀ ਸੰਭਾਲ.**
- **ਜਿਲਦ III, ਅਧਿਆਇ 9, ਭਾਗ B — ਨਜ਼ਾਰਤ ਅਤੇ ਗਵਾਹਾਂ ਦਾ ਖ਼ੁਰਾਕੀ ਭੱਤਾ.**
- **ਜਿਲਦ III, ਅਧਿਆਇ 1, ਭਾਗ A —** ਪੇਸ਼ੀ ਰਜਿਸਟਰ ਰੀਡਰ ਨੂੰ ਦਿੱਤੇ ਜਾਣ ਦਾ ਜ਼ਿਕਰ.

### D.2 ਕਾਨੂੰਨੀ ਉਪਬੰਧ

- ਨਿਯਮ ਖ਼ੁਦ ਪੁਰਾਣੇ ਕੋਡਾਂ ਦਾ ਹਵਾਲਾ ਦਿੰਦੇ ਹਨ. ਉਦਾਹਰਨ ਲਈ, ਜਿਲਦ IV, ਅਧਿਆਇ 17, ਨਿਯਮ 29 ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਉੱਤੇ "Authorised by section 76 of Indian Evidence Act, 1872" ਲਿਖਣ ਦੀ ਲੋੜ ਦੱਸਦਾ ਹੈ.
- **ਤਸਦੀਕ ਬਾਕੀ (VERIFICATION PENDING):** BNSS 2023, BSA 2023 ਅਤੇ CrPC 1973 ਦਾ ਅਧਿਕਾਰਤ ਪਾਠ ਇਸ ਵਾਰ India Code ਤੋਂ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕਿਆ. ਇਸ ਲਈ ਇੱਥੇ ਉਹਨਾਂ ਦੀਆਂ ਧਾਰਾਵਾਂ ਨਹੀਂ ਦਿੱਤੀਆਂ ਗਈਆਂ.

### D.3 ਚਾਰ-ਪੱਖੀ ਫ਼ਰਕ

1. **ਪੁਰਾਣਾ ਕਾਨੂੰਨ:** ਨਿਯਮਾਂ ਦਾ ਸੰਗ੍ਰਹਿ ਕਈ ਥਾਵਾਂ ਤੇ 1898 ਜਾਂ 1973 ਦੀ CrPC ਅਤੇ 1872 ਦੇ ਭਾਰਤੀ ਸਬੂਤ ਕਾਨੂੰਨ ਦਾ ਹਵਾਲਾ ਦਿੰਦਾ ਹੈ.
2. **ਨਵਾਂ ਕਾਨੂੰਨ:** BNSS 2023 ਅਤੇ BSA 2023 — ਅਧਿਕਾਰਤ ਪਾਠ **ਤਸਦੀਕ ਬਾਕੀ**.
3. **ਪਰਿਵਰਤਨਕਾਲੀ ਸਥਿਤੀ:** **ਤਸਦੀਕ ਬਾਕੀ**.
4. **ਸਥਾਨਕ ਨਿਯਮ:** ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੀਆਂ ਹਦਾਇਤਾਂ — ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀਆਂ ਸਥਾਨਕ ਹਦਾਇਤਾਂ **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ**.

## ਪੱਧਰ 2 — ਕਾਨੂੰਨ ਦਾ ਵਿਦਿਆਰਥੀ: ਨਿਯਮਾਂ ਦੀ ਬੁਨਿਆਦ

### E. ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਦਾ ਮੁਆਇਨਾ (ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ C)

- **ਨਿਯਮ 1:** ਫੈਸਲਾ ਹੋ ਚੁੱਕੇ ਕੇਸਾਂ ਦਾ ਰਿਕਾਰਡ ਜਨਤਾ ਦੇ ਮੁਆਇਨੇ ਲਈ ਖੁੱਲ੍ਹਾ ਹੈ, ਦਫ਼ਤਰ ਦੇ ਮੁਖੀ ਦੇ ਆਮ ਨਿਯੰਤਰਣ ਅਧੀਨ.
- **ਨਿਯਮ 2:** ਚੱਲ ਰਹੇ ਕੇਸਾਂ ਦਾ ਰਿਕਾਰਡ ਸਿਰਫ਼ ਧਿਰਾਂ ਜਾਂ ਉਹਨਾਂ ਦੇ ਵਕੀਲਾਂ ਜਾਂ ਏਜੰਟਾਂ ਦੇ ਮੁਆਇਨੇ ਲਈ ਖੁੱਲ੍ਹਾ ਹੈ. ਅਰਜ਼ੀ-ਨਵੀਸਾਂ ਵੱਲੋਂ ਮੁਆਇਨਾ ਬਿਲਕੁਲ ਮਨ੍ਹਾ ਹੈ, ਅਤੇ ਵਕੀਲ ਦੇ ਕਲਰਕ ਸਿਰਫ਼ ਵਕੀਲ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਮੁਆਇਨਾ ਕਰ ਸਕਦੇ ਹਨ. ਪੇਸ਼ੀ ਵਾਲੇ ਦਿਨ ਪੀਠਾਸੀਨ ਜੱਜ ਦੀ ਵਿਸ਼ੇਸ਼ ਇਜਾਜ਼ਤ ਅਤੇ ਅਰਜੈਂਟ ਫੀਸ ਤੋਂ ਬਿਨਾਂ ਮੁਆਇਨਾ ਨਹੀਂ ਹੁੰਦਾ, ਸਿਵਾਏ ਚਲਾਨ ਕੇਸਾਂ ਦੇ.
- **ਨਿਯਮ 3:** ਮੁਆਇਨਾ ਉਸ ਸਮੇਂ, ਥਾਂ ਅਤੇ ਕਰਮਚਾਰੀ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਹੁੰਦਾ ਹੈ ਜੋ ਸੰਬੰਧਿਤ ਅਧਿਕਾਰੀ ਨਿਰਧਾਰਤ ਕਰੇ.
- **ਨਿਯਮ 4:** ਮੁਆਇਨੇ ਦੀ ਅਰਜ਼ੀ ਲਿਖਤੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਰਿਕਾਰਡ ਸਪਸ਼ਟ ਦੱਸਣਾ ਚਾਹੀਦਾ ਹੈ.
- **ਨਿਯਮ 5:** ਆਮ ਮੁਆਇਨਾ 2 ਰੁਪਏ ਅਤੇ ਅਰਜੈਂਟ ਮੁਆਇਨਾ 3 ਰੁਪਏ (1978 ਦੀ ਸੋਧ ਅਨੁਸਾਰ). **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ:** ਮੌਜੂਦਾ ਫੀਸ ਸਥਾਨਕ ਤੌਰ ਤੇ ਪੁਸ਼ਟੀ ਕਰੋ.
- **ਨਿਯਮ 6:** ਹਰ ਰਿਕਾਰਡ ਲਈ ਵੱਖਰੀ ਅਰਜ਼ੀ ਅਤੇ ਫੀਸ, ਜੇ ਰਿਕਾਰਡ ਆਪਸ ਵਿੱਚ ਨੇੜਿਓਂ ਜੁੜੇ ਨਾ ਹੋਣ.
- **ਨਿਯਮ 7:** ਰਿਕਾਰਡ ਉੱਤੇ ਕੋਈ ਨਿਸ਼ਾਨ ਨਹੀਂ ਲਾਇਆ ਜਾ ਸਕਦਾ; ਸਿਆਹੀ ਨਾਲ ਨਕਲ ਮਨ੍ਹਾ ਹੈ, ਪਰ ਪੈਨਸਿਲ ਨਾਲ ਨਕਲ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ.
- **ਨਿਯਮ 9:** ਵਕੀਲ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਦੀ ਪਹਿਲਾਂ ਲਿਖਤੀ ਇਜਾਜ਼ਤ ਨਾਲ ਅਤੇ ਕਰਮਚਾਰੀ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਰਜਿਸਟਰ ਮੁਫ਼ਤ ਵੇਖ ਸਕਦਾ ਹੈ.

ਜਿਲਦ IV, ਅਧਿਆਇ 19, ਭਾਗ A: ਅਹਿਲਮਦ ਸਿਰਫ਼ ਆਪਣੀ ਜਾਂ ਮੁਆਇਨਾ ਕਲਰਕ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਮੁਆਇਨਾ ਕਰਨ ਦੇਵੇ (ਪੈਰਾ 14); ਸੀਲਬੰਦ ਦਸਤਾਵੇਜ਼ ਸਿਰਫ਼ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਦੀ ਲਿਖਤੀ ਇਜਾਜ਼ਤ ਨਾਲ ਵੇਖੇ ਜਾਣ (ਪੈਰਾ 16).

### F. ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ (ਜਿਲਦ IV, ਅਧਿਆਇ 17, 1965 ਦੇ ਨਿਯਮ)

- **ਨਿਯਮ 3(1):** ਸਿਵਲ ਜਾਂ ਫੌਜਦਾਰੀ ਕੇਸ ਦੀ ਕੋਈ ਵੀ ਧਿਰ ਕਿਸੇ ਵੀ ਪੜਾਅ ਤੇ ਰਿਕਾਰਡ ਦੀਆਂ ਨਕਲਾਂ ਲੈ ਸਕਦੀ ਹੈ. "ਸ਼ਿਕਾਇਤਾਂ" ਵਿੱਚ ਚਲਾਨ ਸ਼ਾਮਲ ਹਨ.
- **ਨਿਯਮ 3(2):** ਤੀਜੀ ਧਿਰ ਫੈਸਲੇ ਤੋਂ ਬਾਅਦ ਕੁਝ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਨਕਲਾਂ ਲੈ ਸਕਦੀ ਹੈ.
- **ਨਿਯਮ 3(2A):** ਵਿਆਹੁਤਾ ਮਾਮਲਿਆਂ, POCSO, ਔਰਤਾਂ ਵਿਰੁੱਧ ਜਿਨਸੀ ਅਪਰਾਧ, ਬਲਾਤਕਾਰ ਅਤੇ ਅਦਾਲਤੀ ਨਿਰਾਦਰ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਤੀਜੀ ਧਿਰ ਨੂੰ ਨਕਲ ਦਾ ਅਧਿਕਾਰ ਨਹੀਂ.
- **ਨਿਯਮ 5:** ਅਰਜ਼ੀ ਖ਼ੁਦ, ਏਜੰਟ ਰਾਹੀਂ ਜਾਂ ਡਾਕ ਰਾਹੀਂ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ.
- **ਨਿਯਮ 9(1):** ਅਰਜ਼ੀ ਜਿੱਥੋਂ ਤੱਕ ਹੋ ਸਕੇ ਫਾਰਮ C.D. I ਵਿੱਚ ਹੋਵੇ; ਰਿਕਾਰਡ ਲੱਭਣ ਲਈ ਪੂਰੇ ਵੇਰਵੇ ਦਿੱਤੇ ਜਾਣ.
- **ਨਿਯਮ 11:** 05.05.2025 ਦੀ ਸੋਧ ਅਨੁਸਾਰ ਅਰਜ਼ੀ ਨਾਲ 100 ਰੁਪਏ ਪੇਸ਼ਗੀ ਅਤੇ ਅਧਿਕਾਰਤ ਵਿਅਕਤੀ ਦੇ ਸੰਪਰਕ ਵੇਰਵੇ.
- **ਨਿਯਮ 15:** ਅਰਜ਼ੀ ਲੈਣ ਵਾਲਾ ਅਧਿਕਾਰੀ ਮਿਤੀ ਦਰਜ ਕਰਦਾ ਹੈ, C.D. 10 ਰਸੀਦ ਦਿੰਦਾ ਹੈ, C.D. 2 ਰਜਿਸਟਰ ਵਿੱਚ ਦਰਜ ਕਰਦਾ ਹੈ, ਅਤੇ ਅਰਜ਼ੀ ਫੈਸਲਾ ਹੋ ਚੁੱਕੇ ਕੇਸ ਵਿੱਚ ਰਿਕਾਰਡ ਕੀਪਰ ਨੂੰ ਅਤੇ ਚੱਲ ਰਹੇ ਕੇਸ ਵਿੱਚ ਅਹਿਲਮਦ ਨੂੰ ਭੇਜਦਾ ਹੈ.
- **ਨਿਯਮ 16:** ਰਿਕਾਰਡ ਕੀਪਰ ਜਾਂ ਅਹਿਲਮਦ ਉਸੇ ਦਿਨ ਜਾਂ ਅਗਲੇ ਕੰਮਕਾਜੀ ਦਿਨ ਦੀ ਸਵੇਰ ਤੱਕ ਰਿਕਾਰਡ ਸੀਨੀਅਰ ਨਕਲਨਵੀਸ ਨੂੰ ਦੇਵੇ.
- **ਨਿਯਮ 23(f):** ਜੇ ਨਕਲ ਅਰਜ਼ੀ ਦੇ ਤੀਜੇ ਦਿਨ ਤੋਂ ਬਾਅਦ ਪੂਰੀ ਹੋਵੇ ਤਾਂ ਦੇਰੀ ਦਾ ਕਾਰਨ ਲਿਖਿਆ ਜਾਵੇ.
- **ਨਿਯਮ 24(1):** ਆਮ ਨਕਲ ਆਮ ਤੌਰ ਤੇ ਤੀਜੇ ਕੰਮਕਾਜੀ ਦਿਨ ਤੱਕ ਤਿਆਰ ਹੋਵੇ; ਅਰਜੈਂਟ ਨਕਲ ਜੇ ਸੰਭਵ ਹੋਵੇ ਉਸੇ ਦਿਨ, ਜੇ ਅਰਜ਼ੀ ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਵਿੱਚ ਦਿੱਤੀ ਜਾਵੇ.
- **ਨਿਯਮ 29:** ਪ੍ਰੀਖਿਅਕ (Examiner) "Certified to be a true Copy" ਲਿਖਦਾ ਹੈ, ਦਸਤਖ਼ਤ ਅਤੇ ਮੋਹਰ ਲਾਉਂਦਾ ਹੈ.
- **ਨਿਯਮ 30:** ਨੁਕਸਦਾਰ ਨਕਲ ਰੱਦ ਕਰਕੇ ਬਿਨਾਂ ਹੋਰ ਖ਼ਰਚੇ ਨਵੀਂ ਨਕਲ ਬਣਾਈ ਜਾਂਦੀ ਹੈ.
- **ਨਿਯਮ 41–43:** ਨਕਲਾਂ ਦੀ ਸਪਲਾਈ ਲਈ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਜ਼ਿੰਮੇਵਾਰ ਹੈ.
- **ਨਿਯਮ 51:** ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਮਹੀਨੇ ਵਿੱਚ ਇੱਕ ਵਾਰ ਨਕਲ ਵਿਭਾਗ ਦੇ ਰਜਿਸਟਰ ਵੇਖਦਾ ਹੈ.
- **ਅਨੁਸੂਚੀ:** ਫੀਸਾਂ ਦੀ ਅਨੁਸੂਚੀ ਨਕਲ ਬ੍ਰਾਂਚਾਂ, ਅਦਾਲਤੀ ਕਮਰਿਆਂ ਅਤੇ ਬਾਰ ਕਮਰਿਆਂ ਬਾਹਰ ਨੋਟਿਸ ਬੋਰਡਾਂ ਤੇ ਲਾਈ ਜਾਵੇ.

ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੀ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਤੇ "Form to apply Copy in Copying Agency" ਫਾਰਮ ਉਪਲਬਧ ਹੈ (https://sangrur.dcourts.gov.in/forms/).

### G. ਰਿਕਾਰਡ ਦੀ ਸੰਭਾਲ ਅਤੇ ਜਵਾਬਦੇਹੀ

- **ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ D, ਨਿਯਮ 1:** ਅਹਿਲਮਦ ਚੱਲ ਰਹੇ ਰਿਕਾਰਡ ਦੀ ਸੰਭਾਲ ਵਾਲੇ ਕਰਮਚਾਰੀਆਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ.
- **ਨਿਯਮ 2–3:** ਤਬਾਦਲੇ ਜਾਂ ਲੰਮੀ ਛੁੱਟੀ ਤੇ ਚਾਰਜ ਸੌਂਪਿਆ ਜਾਂਦਾ ਹੈ; ਨਵਾਂ ਕਰਮਚਾਰੀ ਰਿਕਾਰਡ ਪੰਨਾ-ਦਰ-ਪੰਨਾ ਜਾਂਚਦਾ ਹੈ.
- **ਨਿਯਮ 4:** ਦਸਤਾਵੇਜ਼ ਗੁੰਮ ਮਿਲੇ ਤਾਂ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਮੁੜ-ਪ੍ਰਾਪਤੀ ਜਾਂ ਪੁਨਰ-ਨਿਰਮਾਣ ਲਈ ਕਾਰਵਾਈ ਕਰੇ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀ ਤੈਅ ਕਰੇ.
- **ਅਧਿਆਇ 19, ਭਾਗ A, ਪੈਰਾ 11:** ਅਹਿਲਮਦ ਰਿਕਾਰਡ ਦੀ ਸੁਰੱਖਿਅਤ ਸੰਭਾਲ ਲਈ ਜ਼ਿੰਮੇਵਾਰ ਹੈ ਅਤੇ ਗੁੰਮ ਹੋਣ ਦੀ ਲਿਖਤੀ ਰਿਪੋਰਟ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਨੂੰ ਦੇਵੇ.
- **ਪੈਰਾ 6:** ਸੁਣਵਾਈ ਦੌਰਾਨ ਪੇਸ਼ ਦਸਤਾਵੇਜ਼ ਰੀਡਰ ਖ਼ੁਦ ਜਾਂ ਉਸ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਅਹਿਲਮਦ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਕਰੇ.
- **ਪੈਰਾ 7:** ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਦੀ ਲਿਖਤੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਰਿਕਾਰਡ ਅਦਾਲਤੀ ਅਹਾਤੇ ਤੋਂ ਬਾਹਰ ਨਾ ਲਿਜਾਇਆ ਜਾਵੇ.
- **ਪੈਰਾ 26:** ਗੁੰਮ ਰਿਕਾਰਡ ਲਈ ਪਹਿਲੀ ਨਜ਼ਰੇ ਅਹਿਲਮਦ ਜ਼ਿੰਮੇਵਾਰ ਹੈ.
- **ਪੈਰਾ 21–25:** ਗੁੰਮ ਰਿਕਾਰਡ ਰਜਿਸਟਰ ਵਿੱਚ ਦਰਜ ਹੁੰਦਾ ਹੈ ਅਤੇ ਪੁਨਰ-ਨਿਰਮਾਣ ਕੀਤਾ ਜਾਂਦਾ ਹੈ.

## ਪੱਧਰ 3 — ਜੂਨੀਅਰ ਵਕੀਲ: ਰੋਜ਼ਾਨਾ ਕਾਰਜ-ਪ੍ਰਵਾਹ

### H. ਪੰਜਾਬ-ਵਿਸ਼ੇਸ਼ ਅਮਲੀ ਤਰੀਕਾ

1. **ਦਿਨ ਦੀ ਸ਼ੁਰੂਆਤ — ਕਾਰਨ ਸੂਚੀ (cause list):** ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੀ ਵੈੱਬਸਾਈਟ ਕੇਸ ਸਥਿਤੀ, ਅਦਾਲਤੀ ਹੁਕਮ ਅਤੇ ਕਾਰਨ ਸੂਚੀ ਸੇਵਾਵਾਂ ਨਾਲ ਜੋੜਦੀ ਹੈ. ਹਰ ਅਦਾਲਤ ਵਿੱਚ ਭੌਤਿਕ ਪ੍ਰਦਰਸ਼ਨ ਦਾ ਤਰੀਕਾ **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ** ਹੈ.
2. **ਅਦਾਲਤੀ ਕਮਰਾ — ਰੀਡਰ:** ਕੇਸ ਦਾ ਪੜਾਅ ਅਤੇ ਅਗਲੀ ਤਾਰੀਖ਼ ਨੋਟ ਕਰੋ.
3. **ਫਾਈਲ — ਅਹਿਲਮਦ:** ਚੱਲ ਰਹੀ ਫਾਈਲ ਦੇ ਮੁਆਇਨੇ ਲਈ ਰਿਕਾਰਡ ਦੱਸਦੀ ਲਿਖਤੀ ਅਰਜ਼ੀ ਦਿਓ.
4. **ਨਕਲਾਂ — ਨਕਲ ਬ੍ਰਾਂਚ:** ਨਿਰਧਾਰਤ ਫਾਰਮ ਤੇ ਅਰਜ਼ੀ ਦਿਓ ਅਤੇ ਰਸੀਦ ਸੰਭਾਲੋ.
5. **ਸੰਮਨ — ਨਜ਼ਾਰਤ:** ਫ਼ਰਦ ਤਲਬਾਨਾ ਫਾਰਮ ਸੰਗਰੂਰ ਵੈੱਬਸਾਈਟ ਤੇ ਸੂਚੀਬੱਧ ਹੈ.
6. **ਕੇਸ ਜਾਇਦਾਦ — ਨਾਜ਼ਿਰ / ਮਾਲਖਾਨਾ.**
7. **ਫੈਸਲਾ ਹੋ ਚੁੱਕੀਆਂ ਫਾਈਲਾਂ — ਰਿਕਾਰਡ ਰੂਮ.**

**ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ:** ਕਾਊਂਟਰ ਦੇ ਸਮੇਂ, ਦਫ਼ਤਰਾਂ ਦੇ ਕਮਰਾ ਨੰਬਰ, ਸਥਾਨਕ ਰਜਿਸਟਰਾਂ ਦੇ ਨਾਂ ਅਤੇ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੀ ਕੋਈ ਵੀ ਡੈਸਕ ਪ੍ਰਥਾ ਜੋ ਉਪਰੋਕਤ ਨਿਯਮਾਂ ਵਿੱਚ ਨਹੀਂ ਹੈ.

### I. ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਕਾਰਜ-ਪ੍ਰਵਾਹ (ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਵੱਖ-ਵੱਖ ਹੋ ਸਕਦੀਆਂ ਹਨ)

- **ਫਾਈਲਿੰਗ ਸ਼ਾਖਾ** — ਨਵੇਂ ਕੇਸ ਅਤੇ ਅਰਜ਼ੀਆਂ ਲੈਂਦੀ ਹੈ. *(ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ)*
- **ਅਹਿਲਮਦ** — ਚੱਲ ਰਹੀਆਂ ਫਾਈਲਾਂ ਦੀ ਸੰਭਾਲ; ਚੱਲ ਰਹੇ ਕੇਸਾਂ ਦੀਆਂ ਨਕਲ ਅਰਜ਼ੀਆਂ; ਮੁਆਇਨਾ.
- **ਰੀਡਰ** — ਅਦਾਲਤੀ ਕਮਰਾ; ਪੇਸ਼ੀ ਰਜਿਸਟਰ; ਸੁਣਵਾਈ ਤੇ ਪੇਸ਼ ਦਸਤਾਵੇਜ਼.
- **ਨਾਇਬ ਕੋਰਟ** — ਪੁਲਿਸ ਨਾਲ ਤਾਲਮੇਲ. *(ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ)*
- **ਨਾਜ਼ਿਰ / ਨਜ਼ਾਰਤ** — ਪੈਸਾ ਅਤੇ ਜਾਇਦਾਦ.
- **ਸੰਮਨ-ਤਾਮੀਲ ਅਮਲਾ** — ਸੰਮਨ ਅਤੇ ਵਾਰੰਟ ਦੀ ਤਾਮੀਲ.
- **ਨਕਲ ਬ੍ਰਾਂਚ** — ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ.
- **ਰਿਕਾਰਡ ਰੂਮ / ਰਿਕਾਰਡ ਕੀਪਰ** — ਫੈਸਲਾ ਹੋ ਚੁੱਕੇ ਰਿਕਾਰਡ.
- **ਮਾਲਖਾਨਾ** — ਕੇਸ ਜਾਇਦਾਦ ਦਾ ਭੰਡਾਰ.
- **ਕੋਰਟ ਮੈਨੇਜਰ** — ਪ੍ਰਸ਼ਾਸਕੀ ਸਹਾਇਤਾ. *(ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ)*
- **ਪ੍ਰਾਸੀਕਿਊਸ਼ਨ ਅਧਿਕਾਰੀ** — ਰਾਜ ਵੱਲੋਂ ਮੁਕੱਦਮਾ ਚਲਾਉਂਦੇ ਹਨ.

### P. ਦਸਤਾਵੇਜ਼-ਚਾਲ ਚਿੱਤਰ

~~~
Filing Branch (new case / application)
        |
        v
     AHLMAD  <---- pending file in custody
     /    |    \
    /     |     \
   v      v      v
READER  INSPECTION  COPYING AGENCY
(hearing) (Ahlmad /   (senior copyist ->
          Inspection   Examiner certifies)
          Clerk)
    \     |     /
     \    |    /
      v   v   v
     AHLMAD  ---- after disposal ---->  RECORD ROOM (Record Keeper)
                                            |
                                            v
                                      COPYING AGENCY (decided cases)

Police <----> Naib Court <----> Court        Case property ----> Nazir / Malkhana
~~~

## J. ਅਮਲੀ ਦਸਤਾਵੇਜ਼ ਜਾਂਚ-ਸੂਚੀ

**ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਵਿੱਚ ਦੱਸੀਆਂ ਲੋੜਾਂ:**

- ਲਿਖਤੀ ਮੁਆਇਨਾ ਅਰਜ਼ੀ, ਜੋ ਰਿਕਾਰਡ ਸਪਸ਼ਟ ਦੱਸੇ (ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ C, ਨਿਯਮ 4).
- ਨਕਲ ਅਰਜ਼ੀ ਜਿਸ ਵਿੱਚ ਰਿਕਾਰਡ ਲੱਭਣ ਲਈ ਪੂਰੇ ਵੇਰਵੇ ਹੋਣ, ਜਿੱਥੋਂ ਤੱਕ ਹੋ ਸਕੇ ਫਾਰਮ C.D. I ਵਿੱਚ (ਅਧਿਆਇ 17, ਨਿਯਮ 9(1)).
- ਲਾਗੂ ਨਿਯਮ ਅਨੁਸਾਰ ਕੋਰਟ ਫੀਸ (ਮੌਜੂਦਾ ਰਕਮ ਸਥਾਨਕ ਤੌਰ ਤੇ ਪੁਸ਼ਟੀ ਕਰੋ).
- ਕਲਰਕ ਸਿਰਫ਼ ਵਕੀਲ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਮੁਆਇਨਾ ਕਰ ਸਕਦਾ ਹੈ.

**ਆਮ ਵਰਤੇ ਜਾਂਦੇ ਪ੍ਰੈਕਟਿਸ ਦਸਤਾਵੇਜ਼ (ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੇ ਫਾਰਮ ਪੰਨੇ ਤੇ):**

- ਵਕਾਲਤਨਾਮਾ (Vakalatnama); ਮੈਮੋਰੰਡਮ ਆਫ਼ ਅਪੀਅਰੈਂਸ (Memorandum of Appearance); ਫ਼ਰਦ ਤਲਬਾਨਾ (Fard Talbana); ਫਾਈਲਿੰਗ ਲਈ ਸੂਚੀ ਫਾਰਮ; ਇਤਰਾਜ਼ ਜਾਂਚ-ਸੂਚੀ. ਇਤਰਾਜ਼ ਜਾਂਚ-ਸੂਚੀ ਵਿੱਚ "Bar Welfare Wakalatnama should be filed in each case" ਸ਼ਾਮਲ ਹੈ.

**ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ:** ਕੋਈ ਹੋਰ ਸਥਾਨਕ ਲੋੜ.

## K. ਕਾਲਪਨਿਕ ਵਿਦਿਅਕ ਡਰਾਫਟਿੰਗ ਨਮੂਨੇ

> **ਕਾਲਪਨਿਕ ਵਿਦਿਅਕ ਨਮੂਨਾ · ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਹੀਂ (FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE).** ਸਾਰੇ ਨਾਂ, ਨੰਬਰ ਅਤੇ ਮਿਤੀਆਂ ਸਿਖਲਾਈ ਲਈ ਘੜੀਆਂ ਗਈਆਂ ਹਨ.

### K.1 ਕਾਲਪਨਿਕ ਮੁਆਇਨਾ ਅਰਜ਼ੀ

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

IN THE COURT OF THE FICTIONAL JUDICIAL MAGISTRATE, SUNAM (TRAINING)
State v. Fictional Accused "A" — FIR No. 000/2026 (fictional), PS Fictional

APPLICATION FOR INSPECTION OF RECORD

1. The applicant is the counsel for the fictional accused and has filed a Vakalatnama.
2. The applicant seeks inspection of the judicial record of the above pending case.
3. The inspection is sought on a date other than the date fixed for hearing.
4. The applicant undertakes to inspect the record in the presence of the Ahlmad or Inspection Clerk and not to make any mark on it.

Prayer: The applicant prays that inspection of the record may be allowed.

Place: Sunam (fictional)          Fictional Advocate
Date: 00.00.2026
~~~

ਪੈਰਾ-ਦਰ-ਪੈਰਾ ਵਿਆਖਿਆ:

- ਸਿਰਲੇਖ: ਅਦਾਲਤ ਅਤੇ ਕੇਸ ਦੱਸਦਾ ਹੈ ਤਾਂ ਜੋ ਰਿਕਾਰਡ ਲੱਭਿਆ ਜਾ ਸਕੇ (ਨਿਯਮ 4).
- ਪੈਰਾ 1: ਬਿਨੈਕਾਰ ਦੀ ਧਿਰ ਦੇ ਵਕੀਲ ਵਜੋਂ ਹੈਸੀਅਤ (ਨਿਯਮ 2).
- ਪੈਰਾ 2: ਰਿਕਾਰਡ ਦੱਸਦਾ ਹੈ.
- ਪੈਰਾ 3: ਦੱਸਦਾ ਹੈ ਕਿ ਮੁਆਇਨਾ ਪੇਸ਼ੀ ਵਾਲੇ ਦਿਨ ਹੈ ਜਾਂ ਨਹੀਂ.
- ਪੈਰਾ 4: ਨਿਯਮ 7 ਅਤੇ ਅਧਿਆਇ 19, ਭਾਗ A, ਪੈਰਾ 14 ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ.

### K.2 ਕਾਲਪਨਿਕ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਅਰਜ਼ੀ

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

TO THE COPYING AGENCY, FICTIONAL DISTRICT AND SESSIONS DIVISION (TRAINING)
URGENT / ORDINARY: ORDINARY

1. Name of parties: State v. Fictional Accused "A"
2. Class of case: Criminal — original
3. Court: Fictional Judicial Magistrate, Sunam
4. Date of order: 00.00.2026
5. Detail of copies required: Certified copy of the order dated 00.00.2026
6. Purpose: For filing a fictional bail application (training only)
7. Contact details of authorised person: fictional

Fictional Applicant
~~~

ਪੈਰਾ-ਦਰ-ਪੈਰਾ ਵਿਆਖਿਆ:

- "Urgent/Ordinary" ਨਿਯਮ 17 ਅਤੇ 24 ਦੇ ਫ਼ਰਕ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ.
- ਮੱਦ 1–4 ਰਿਕਾਰਡ ਲੱਭਣ ਲਈ ਵੇਰਵੇ ਦਿੰਦੀਆਂ ਹਨ (ਨਿਯਮ 9(1)).
- ਮੱਦ 5 ਲੋੜੀਂਦਾ ਦਸਤਾਵੇਜ਼ ਦੱਸਦੀ ਹੈ; ਨਿਯਮ 10 ਇੱਕੋ ਰਿਕਾਰਡ ਦੇ ਕਈ ਕਾਗਜ਼ਾਂ ਲਈ ਇੱਕ ਅਰਜ਼ੀ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ.
- ਮੱਦ 6 ਮਕਸਦ ਦੱਸਦੀ ਹੈ.
- ਮੱਦ 7 2025 ਦੀ ਸੋਧ ਵਾਲੇ ਨਿਯਮ 11 ਦੀ ਸੰਪਰਕ ਲੋੜ ਦਰਸਾਉਂਦੀ ਹੈ.

## L. ਤਸਦੀਕਸ਼ੁਦਾ ਨਿਆਂਇਕ ਫ਼ੈਸਲੇ

**ਤਸਦੀਕ ਬਾਕੀ — ਅਧਿਕਾਰਤ ਮੁੱਢਲਾ ਫ਼ੈਸਲਾ ਪ੍ਰਾਪਤ ਹੋਣਾ ਬਾਕੀ (VERIFICATION PENDING — official primary judgment retrieval pending).** ਇਸ ਵਾਰ ਕੋਈ ਫ਼ੈਸਲਾ ਅਧਿਕਾਰਤ ਸਰੋਤ ਤੋਂ ਪ੍ਰਾਪਤ ਅਤੇ ਤਸਦੀਕ ਨਹੀਂ ਹੋਇਆ, ਇਸ ਲਈ ਕੋਈ ਫ਼ੈਸਲਾ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ.

## ਪੱਧਰ 4 — ਪ੍ਰੈਕਟਿਸ ਕਰਨ ਵਾਲਾ ਵਕੀਲ: ਇਤਰਾਜ਼, ਗੁੰਮ ਰਿਕਾਰਡ ਅਤੇ ਉਪਾਅ

### M. ਅਮਲੀ ਸਥਿਤੀਆਂ (SYNTHETIC ਸਿਖਲਾਈ ਦ੍ਰਿਸ਼)

**ਦ੍ਰਿਸ਼ 1 (ਸੌਖਾ, SYNTHETIC):** ਕਾਲਪਨਿਕ ਸੁਨਾਮ ਵਿੱਚ ਜੂਨੀਅਰ ਵਕੀਲ ਨੂੰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਲਈ ਚੱਲ ਰਹੇ ਕੇਸ ਦੀ ਆਡਰ ਸ਼ੀਟ ਚਾਹੀਦੀ ਹੈ. ਸਹੀ ਤਰੀਕਾ: ਪੂਰੇ ਵੇਰਵਿਆਂ ਨਾਲ ਨਕਲ ਬ੍ਰਾਂਚ ਵਿੱਚ ਅਰਜ਼ੀ ਦਿਓ; ਰਸੀਦ ਰੱਖੋ; ਅਰਜੈਂਟ ਹੋਵੇ ਤਾਂ ਪਹਿਲੇ ਦੋ ਘੰਟਿਆਂ ਵਿੱਚ ਦਿਓ (ਨਿਯਮ 24(1)).

**ਦ੍ਰਿਸ਼ 2 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** ਤੀਜੇ ਕੰਮਕਾਜੀ ਦਿਨ ਤੱਕ ਨਕਲ ਨਹੀਂ ਮਿਲੀ. ਸਹੀ ਤਰੀਕਾ: ਨਿਯਮ 23(f) ਵੇਖੋ; ਨਿਯਮ 24(2) ਅਨੁਸਾਰ ਇੰਚਾਰਜ ਅਧਿਕਾਰੀ ਨੂੰ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ; ਨਿਯਮ 51 ਅਨੁਸਾਰ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਮਹੀਨਾਵਾਰ ਰਜਿਸਟਰ ਵੇਖਦਾ ਹੈ.

**ਦ੍ਰਿਸ਼ 3 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** ਮੁਆਇਨੇ ਦੌਰਾਨ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਦਸਤਾਵੇਜ਼ ਨਹੀਂ ਮਿਲਦਾ. ਸਹੀ ਤਰੀਕਾ: ਅਹਿਲਮਦ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਨੂੰ ਲਿਖਤੀ ਰਿਪੋਰਟ ਦੇਵੇ (ਪੈਰਾ 11); ਪੁਨਰ-ਨਿਰਮਾਣ ਪੈਰਾ 21–25 ਅਨੁਸਾਰ ਹੋਵੇ.

**ਦ੍ਰਿਸ਼ 4 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** ਕਲਰਕ ਇਕੱਲਾ ਚੱਲ ਰਹੀ ਫਾਈਲ ਵੇਖਣ ਜਾਂਦਾ ਹੈ ਅਤੇ ਮਨ੍ਹਾ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ. ਸਹੀ ਤਰੀਕਾ: ਕਲਰਕ ਸਿਰਫ਼ ਵਕੀਲ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਮੁਆਇਨਾ ਕਰ ਸਕਦਾ ਹੈ (ਨਿਯਮ 2).

### N. ਆਮ ਗਲਤੀਆਂ ਅਤੇ ਸਹੀ ਤਰੀਕਾ

- **ਗਲਤੀ:** ਜ਼ੁਬਾਨੀ ਫਾਈਲ ਵੇਖਣ ਲਈ ਕਹਿਣਾ. **ਸਹੀ:** ਲਿਖਤੀ ਅਰਜ਼ੀ (ਨਿਯਮ 4).
- **ਗਲਤੀ:** ਰਿਕਾਰਡ ਤੇ ਸਿਆਹੀ ਨਾਲ ਲਿਖਣਾ. **ਸਹੀ:** ਸਿਰਫ਼ ਪੈਨਸਿਲ ਨਾਲ ਨੋਟ (ਨਿਯਮ 7).
- **ਗਲਤੀ:** ਅਧੂਰੇ ਵੇਰਵਿਆਂ ਵਾਲੀ ਨਕਲ ਅਰਜ਼ੀ. **ਸਹੀ:** ਪੂਰੇ ਵੇਰਵੇ ਦਿਓ (ਨਿਯਮ 9(1)).
- **ਗਲਤੀ:** ਨਕਲ ਦੀ ਰਸੀਦ ਗੁਆ ਦੇਣਾ. **ਸਹੀ:** C.D. 10 ਰਸੀਦ ਅਤੇ C.D. 2 ਨੰਬਰ ਸੰਭਾਲੋ.
- **ਗਲਤੀ:** ਸਥਾਨਕ ਸਮੇਂ ਜਾਂ ਫੀਸ ਮੰਨ ਲੈਣਾ. **ਸਹੀ:** ਨੋਟਿਸ ਬੋਰਡ ਵੇਖੋ ਅਤੇ ਸਥਾਨਕ ਪੁਸ਼ਟੀ ਕਰੋ.
- **ਗਲਤੀ:** ਅਮਲੇ ਦੇ ਗੈਰ-ਰਸਮੀ ਭਰੋਸੇ ਨੂੰ ਅਦਾਲਤੀ ਹੁਕਮ ਮੰਨਣਾ. **ਸਹੀ:** ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਦੇ ਲਿਖਤੀ ਹੁਕਮਾਂ ਤੇ ਭਰੋਸਾ ਕਰੋ.

### O. ਅਮਲੀ ਵਕਾਲਤ ਮਾਰਗਦਰਸ਼ਨ

ਸਿਰਫ਼ ਵਿਦਿਅਕ ਮਾਰਗਦਰਸ਼ਨ; ਇਹ ਕੇਸ-ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ. ਅਦਾਲਤੀ ਅਮਲੇ ਨਾਲ ਨਿਮਰਤਾ ਅਤੇ ਸਪਸ਼ਟਤਾ ਨਾਲ ਪੇਸ਼ ਆਓ. ਬੇਨਤੀਆਂ ਲਿਖਤੀ ਕਰੋ. ਰਸੀਦਾਂ ਸੰਭਾਲੋ. ਰਿਕਾਰਡ ਗੁੰਮ ਹੋਵੇ ਜਾਂ ਨਕਲ ਵਿੱਚ ਦੇਰੀ ਹੋਵੇ ਤਾਂ ਮਾਮਲਾ ਸਤਿਕਾਰ ਨਾਲ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਅੱਗੇ ਰੱਖੋ; ਨਕਲ ਬ੍ਰਾਂਚ ਦੇ ਮਾਮਲੇ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਹੇਠ ਆਉਂਦੇ ਹਨ (ਨਿਯਮ 41 ਅਤੇ 51).

## ਪੱਧਰ 5 — ਉੱਨਤ ਖੋਜ

### Q. ਖੋਜ ਅਭਿਆਸ ਅਤੇ ਦੁਹਰਾਈ

1. ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ C ਅਤੇ ਜਿਲਦ V, ਅਧਿਆਇ 5, ਭਾਗ A ਦੀ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਤਿੰਨ ਫ਼ਰਕ ਲਿਖੋ.
2. ਚੱਲ ਰਹੇ ਅਤੇ ਫੈਸਲਾ ਹੋ ਚੁੱਕੇ ਕੇਸ ਲਈ ਨਕਲ ਅਰਜ਼ੀ ਦਾ ਰਸਤਾ ਨਿਯਮ 15(f) ਅਨੁਸਾਰ ਲਿਖੋ.
3. ਅਧਿਆਇ 19, ਭਾਗ A, ਪੈਰਾ 21–26 ਪੜ੍ਹੋ ਅਤੇ ਪੁਨਰ-ਨਿਰਮਾਣ ਬਾਰੇ ਨੋਟ ਤਿਆਰ ਕਰੋ.
4. ਨਿਯਮਾਂ ਵਿੱਚ ਪੁਰਾਣੇ ਕੋਡ ਦੇ ਹਵਾਲੇ ਲੱਭੋ ਅਤੇ BNSS/BSA ਦੇ ਸੰਬੰਧਿਤ ਉਪਬੰਧ ਅਧਿਕਾਰਤ ਪਾਠ ਨਾਲ ਮਿਲਾਓ (**ਤਸਦੀਕ ਬਾਕੀ**).

**ਦੁਹਰਾਈ ਨੋਟ:**

- ਅਹਿਲਮਦ = ਚੱਲ ਰਹੇ ਰਿਕਾਰਡ ਦਾ ਰਖਵਾਲਾ.
- ਰੀਡਰ = ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਨਾਲ ਬੈਠਣ ਵਾਲਾ ਅਦਾਲਤੀ ਕਰਮਚਾਰੀ.
- ਨਕਲ ਬ੍ਰਾਂਚ = ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ; ਆਮ ਤੌਰ ਤੇ ਤੀਜੇ ਕੰਮਕਾਜੀ ਦਿਨ ਤੱਕ.
- ਚੱਲ ਰਹੇ ਰਿਕਾਰਡ ਦਾ ਮੁਆਇਨਾ = ਧਿਰਾਂ, ਵਕੀਲ ਜਾਂ ਏਜੰਟ; ਲਿਖਤੀ ਅਰਜ਼ੀ.
- ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀ ਸਥਾਨਕ ਡੈਸਕ ਪ੍ਰਥਾ = **ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ**.

ਸਮੱਸਿਆ ਸਵਾਲ: ਸੋਮਵਾਰ ਨੂੰ ਮੰਗੀ ਆਮ ਨਕਲ ਅਗਲੇ ਸੋਮਵਾਰ ਮਿਲਦੀ ਹੈ. ਨਕਲ ਤੇ ਕੀ ਲਿਖਿਆ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ ਕਿਸ ਨੂੰ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ? (ਨਿਯਮ 23(f) ਅਤੇ 24 ਵੇਖੋ.)

## R. ਹਵਾਲੇ ਅਤੇ ਤਸਦੀਕ ਰਿਕਾਰਡ

- ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼, ਜਿਲਦ IV, ਅਧਿਆਇ 16, ਭਾਗ C ਅਤੇ D: https://highcourtchd.gov.in/?mod=high_court_rules
- ਜਿਲਦ IV, ਅਧਿਆਇ 17, 17-A, 19 ਭਾਗ A, 6 ਭਾਗ A, 10 ਭਾਗ A — ਉਹੀ ਅਧਿਕਾਰਤ ਸੂਚੀ.
- ਜਿਲਦ III, ਅਧਿਆਇ 11 ਭਾਗ E, 9 ਭਾਗ B, 1 ਭਾਗ A — ਉਹੀ ਅਧਿਕਾਰਤ ਸੂਚੀ.
- ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ: https://sangrur.dcourts.gov.in/ ; ਫਾਰਮ: https://sangrur.dcourts.gov.in/forms/ ; ਜੱਜਾਂ ਦੀ ਸੂਚੀ: https://sangrur.dcourts.gov.in/list-of-judges/ ; ਇਤਿਹਾਸ: https://sangrur.dcourts.gov.in/about-department/history/
- India Code (https://www.indiacode.nic.in/) — **ਤਸਦੀਕ ਬਾਕੀ**.
- ਨਿਆਂਇਕ ਫ਼ੈਸਲੇ — **ਤਸਦੀਕ ਬਾਕੀ**.
- **ਤਸਦੀਕ ਦੀ ਮਿਤੀ:** 20 ਦਸੰਬਰ 2026.
- **ਅਧਿਕਾਰ ਖੇਤਰ:** ਭਾਰਤ / ਪੰਜਾਬ / ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡਵੀਜ਼ਨ / ਸੁਨਾਮ ਸਬ-ਡਵੀਜ਼ਨ.
- **ਸਥਿਤੀ:** ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.
- **ਬਾਕੀ ਤਸਦੀਕ ਮੁੱਦੇ:** BNSS/BSA/CrPC ਦਾ ਅਧਿਕਾਰਤ ਪਾਠ; ਫ਼ੈਸਲੇ; ਨਾਇਬ ਕੋਰਟ, ਫਾਈਲਿੰਗ ਸ਼ਾਖਾ ਅਤੇ ਕੋਰਟ ਮੈਨੇਜਰ ਦੇ ਫ਼ਰਜ਼; ਮੌਜੂਦਾ ਫੀਸਾਂ ਅਤੇ ਕਾਊਂਟਰ ਸਮੇਂ; ਕਮਰਾ ਨੰਬਰ ਅਤੇ ਡੈਸਕ ਪ੍ਰਥਾਵਾਂ; ਪੰਜਾਬੀ ਅਤੇ ਹਿੰਦੀ ਦੀ ਮੂਲ ਸੰਪਾਦਕੀ ਸਮੀਖਿਆ.`,
        contentHi: `> **ड्राफ्ट — विधिक सत्यापन लंबित (Draft — Legal Verification Pending).** यह अध्याय 20 दिसंबर 2026 को तैयार किया गया शैक्षिक ड्राफ्ट है। यह एकल-स्वामी (Sole-Owner) की विधिक समीक्षा और प्रकाशन स्वीकृति की प्रतीक्षा में है। यह विधिक सलाह नहीं है। यह अंग्रेज़ी पाठ का शैक्षिक अनुवाद है; मूल विधिक और कार्यालयी शब्द साथ रखे गए हैं।

## स्तर 1 — शुरुआती: फौजदारी न्यायालय कार्यालय की सरल तस्वीर

फौजदारी न्यायालय को दो भागों में सोचिए जो मिलकर काम करते हैं। **पीठासीन अधिकारी (Presiding Officer)** — मजिस्ट्रेट या न्यायाधीश — मामला सुनता है और आदेश देता है। उसके आसपास **न्यायालय कर्मचारी वर्ग (ministerial establishment)** होता है — वे कर्मचारी जो पत्रावलियाँ संभालते हैं, मामले पुकारते हैं, समन तैयार करते हैं, धन और संपत्ति सुरक्षित रखते हैं और प्रतियाँ देते हैं।

सरल शब्दों में:

- **रीडर (Reader):** न्यायालय कक्ष में पीठासीन अधिकारी के पास बैठता है और उस दिन सुनवाई के लिए नियत पत्रावलियों से संबंधित कार्य देखता है।
- **अहलमद (Ahlmad):** उस न्यायालय की लंबित पत्रावलियों का अभिरक्षक। उच्च न्यायालय के नियम अहलमद को अभिलेख की सुरक्षित अभिरक्षा के लिए उत्तरदायी बताते हैं।
- **नायब कोर्ट (Naib Court):** पंजाब की विचारण न्यायालय प्रथा में सामान्यतः फौजदारी न्यायालय से संबद्ध पुलिस कर्मचारी समझा जाता है। **स्थानीय सत्यापन लंबित (PENDING LOCAL VERIFICATION):** इस बार प्राप्त किसी सरकारी नियम में नायब कोर्ट के कर्तव्य परिभाषित नहीं मिले।
- **नाज़िर (Nazir):** न्यायालय कर्मचारी वर्ग को सौंपी गई संपत्ति और धन संभालता है।
- **नकल शाखा (Copying Agency):** न्यायालय अभिलेखों की प्रमाणित प्रतियाँ (certified copies) तैयार करके देती है।

अन्य कार्यालय: **फाइलिंग शाखा (Filing Branch)**, **अभिलेख कक्ष (Record Room)**, **समन-तामील कर्मचारी वर्ग (Process Serving Agency / Nazarat)**, **मालखाना (Malkhana)**, **कोर्ट मैनेजर (Court Manager)** और **अभियोजन अधिकारी (Prosecuting Officers)**। उत्तरदायित्व अलग-अलग स्थापनाओं में भिन्न हो सकते हैं, और संगरूर या सुनाम में प्रत्येक कार्यालय का सही कमरा या काउंटर **स्थानीय सत्यापन लंबित** है।

## A. अवलोकन और सीखने के उद्देश्य

यह अध्याय संगरूर सेशन डिवीज़न, जिसमें सुनाम उप-मंडल शामिल है, के फौजदारी न्यायालयों के कर्मचारी वर्ग का परिचय देता है।

इस अध्याय के अंत तक आप:

1. मुख्य न्यायालय पदों के नाम बता सकेंगे और प्रत्येक का कार्य समझा सकेंगे।
2. पहचान सकेंगे कि कौन से कर्तव्य पंजाब एवं हरियाणा उच्च न्यायालय के नियमों और आदेशों (Rules and Orders) से समर्थित हैं और कौन से स्थानीय प्रथा के विषय हैं।
3. अहलमद, रीडर, नकल शाखा, निरीक्षण क्लर्क और अभिलेख कक्ष के बीच पत्रावली की गति समझ सकेंगे।
4. नियमों के अनुसार निरीक्षण (inspection) और प्रमाणित प्रति के लिए लिखित आवेदन तैयार कर सकेंगे।
5. सामान्य गलतियाँ पहचान सकेंगे और सही तरीका जान सकेंगे।
6. जान सकेंगे कि कठिनाई पीठासीन अधिकारी या जिला एवं सेशन न्यायाधीश के समक्ष कब रखनी है।

## B. दैनिक प्रैक्टिस में यह क्यों महत्वपूर्ण है

नए अधिवक्ता को शुरुआती महीनों में अधिकांश देरी विधिक बहस के कारण नहीं, बल्कि यह न जानने के कारण होती है कि पत्रावली कहाँ है, कौन दिखा सकता है और प्रति कौन दे सकता है।

## C. प्रत्येक पद का अर्थ

- **रीडर (Reader / Peshkar):** पीठासीन अधिकारी से जुड़ा न्यायालय कर्मचारी। नियम रीडर का उल्लेख पेशी रजिस्टर, जुर्माना रजिस्टर, सुनवाई के दौरान प्रस्तुत दस्तावेज़ों और कुछ निःशुल्क प्रतियों के सत्यापन के संबंध में करते हैं।
- **अहलमद (Ahlmad):** न्यायालय के लंबित न्यायिक अभिलेखों की अभिरक्षा करने वाला कर्मचारी।
- **निरीक्षण क्लर्क (Inspection Clerk):** नियमों में निरीक्षण के संबंध में अहलमद के साथ उल्लिखित कर्मचारी।
- **नायब कोर्ट (Naib Court):** **स्थानीय सत्यापन लंबित** — प्राप्त सरकारी नियमों में यह पद परिभाषित नहीं मिला।
- **नाज़िर / नज़ारत (Nazir / Nazarat):** कर्मचारी वर्ग को सौंपे गए धन और संपत्ति के लिए उत्तरदायी।
- **नकल शाखा (Copying Agency):** जिला एवं सेशन न्यायाधीश के नियंत्रण में प्रतियाँ तैयार करने वाली एजेंसी।
- **रिकॉर्ड कीपर / अभिलेख कक्ष (Record Keeper / Record Room):** निर्णीत अभिलेख संभालता है।
- **प्रोसेस सर्वर (Process Server):** पंजीकृत कर्मचारी जो न्यायालय के समन और वारंट तामील करता है।
- **मालखाना (Malkhana):** केस संपत्ति रखने का भंडार।
- **फाइलिंग शाखा, कोर्ट मैनेजर, अभियोजन अधिकारी:** संगरूर और सुनाम में इनका सटीक ढाँचा **स्थानीय सत्यापन लंबित** है।

## D. कानूनी और नियामक ढाँचा

### D.1 पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश (highcourtchd.gov.in, 20 दिसंबर 2026 को प्राप्त)

- **खंड IV, अध्याय 16, भाग C — न्यायिक अभिलेखों का निरीक्षण (Inspection of Judicial Records)।**
- **खंड IV, अध्याय 16, भाग D — न्यायिक अभिलेखों की अभिरक्षा (Custody of Judicial Records)।**
- **खंड IV, अध्याय 17 — पंजाब सिविल एवं फौजदारी न्यायालय अभिलेख प्रतियों की तैयारी और आपूर्ति नियम, 1965।**
- **खंड IV, अध्याय 19, भाग A — अभिलेख के संरक्षण और रखरखाव संबंधी निर्देश।**
- **खंड IV, अध्याय 6, भाग A — समन-तामील कर्मचारी वर्ग।**
- **खंड IV, अध्याय 10, भाग A — जब्त और लावारिस संपत्ति तथा मालखाने।**
- **खंड III, अध्याय 11, भाग E — पुलिस द्वारा भेजी गई संपत्ति की अभिरक्षा।**
- **खंड III, अध्याय 9, भाग B — नज़ारत और गवाहों का खुराकी भत्ता।**
- **खंड III, अध्याय 1, भाग A —** पेशी रजिस्टर रीडर को सौंपे जाने का उल्लेख।

### D.2 कानूनी प्रावधान

- नियम स्वयं पुरानी संहिताओं का उल्लेख करते हैं। उदाहरण के लिए, खंड IV, अध्याय 17, नियम 29 प्रमाणित प्रति पर "Authorised by section 76 of Indian Evidence Act, 1872" लिखने की अपेक्षा करता है।
- **सत्यापन लंबित (VERIFICATION PENDING):** BNSS 2023, BSA 2023 और CrPC 1973 का आधिकारिक पाठ इस बार India Code से प्राप्त नहीं हो सका। इसलिए यहाँ उनकी धाराएँ उद्धृत नहीं की गई हैं।

### D.3 चार-तरफ़ा भेद

1. **पुराना कानून:** नियमों का संकलन कई स्थानों पर 1898 या 1973 की CrPC और 1872 के भारतीय साक्ष्य अधिनियम का उल्लेख करता है।
2. **नया कानून:** BNSS 2023 और BSA 2023 — आधिकारिक पाठ **सत्यापन लंबित**।
3. **संक्रमणकालीन स्थिति:** **सत्यापन लंबित**।
4. **स्थानीय नियम:** उच्च न्यायालय नियम और जिला न्यायालय के निर्देश — संगरूर/सुनाम के स्थानीय निर्देश **स्थानीय सत्यापन लंबित**।

## स्तर 2 — विधि छात्र: नियमों की नींव

### E. न्यायिक अभिलेखों का निरीक्षण (खंड IV, अध्याय 16, भाग C)

- **नियम 1:** निर्णीत मामलों के अभिलेख जनता के निरीक्षण के लिए खुले हैं, कार्यालय प्रमुख के सामान्य नियंत्रण के अधीन।
- **नियम 2:** लंबित मामलों के अभिलेख केवल पक्षकारों या उनके अधिवक्ताओं या एजेंटों के निरीक्षण के लिए खुले हैं। अर्ज़ी-नवीसों द्वारा निरीक्षण पूर्णतः वर्जित है, और अधिवक्ता के क्लर्क केवल अधिवक्ता की उपस्थिति में निरीक्षण कर सकते हैं। सुनवाई की नियत तिथि पर पीठासीन न्यायाधीश की विशेष अनुमति और अर्जेंट शुल्क के बिना निरीक्षण नहीं होता, सिवाय चालान मामलों के।
- **नियम 3:** निरीक्षण उस समय, स्थान और कर्मचारी की उपस्थिति में होता है जो संबंधित प्राधिकारी निर्धारित करे।
- **नियम 4:** निरीक्षण का आवेदन लिखित होना चाहिए और अभिलेख स्पष्ट रूप से बताना चाहिए।
- **नियम 5:** सामान्य निरीक्षण 2 रुपये और अर्जेंट निरीक्षण 3 रुपये (1978 के संशोधन के अनुसार)। **स्थानीय सत्यापन लंबित:** वर्तमान शुल्क स्थानीय रूप से पुष्ट करें।
- **नियम 6:** प्रत्येक अभिलेख के लिए अलग आवेदन और शुल्क, जब तक अभिलेख आपस में निकटता से जुड़े न हों।
- **नियम 7:** अभिलेख पर कोई निशान नहीं लगाया जा सकता; स्याही से नकल वर्जित है, पर पेंसिल से नकल की जा सकती है।
- **नियम 9:** अधिवक्ता पीठासीन अधिकारी की पूर्व लिखित अनुमति से और कर्मचारी की उपस्थिति में रजिस्टर निःशुल्क देख सकता है।

खंड IV, अध्याय 19, भाग A: अहलमद केवल अपनी या निरीक्षण क्लर्क की उपस्थिति में निरीक्षण की अनुमति दे (पैरा 14); सीलबंद दस्तावेज़ केवल पीठासीन अधिकारी की लिखित अनुमति से देखे जाएँ (पैरा 16)।

### F. प्रमाणित प्रतियाँ (खंड IV, अध्याय 17, 1965 के नियम)

- **नियम 3(1):** सिविल या फौजदारी मामले का कोई भी पक्षकार किसी भी चरण पर अभिलेख की प्रतियाँ प्राप्त कर सकता है। "शिकायतों" में चालान शामिल हैं।
- **नियम 3(2):** तीसरा व्यक्ति निर्णय के बाद कुछ दस्तावेज़ों की प्रतियाँ प्राप्त कर सकता है।
- **नियम 3(2A):** वैवाहिक मामलों, POCSO, महिलाओं के विरुद्ध यौन अपराध, बलात्कार और न्यायालय अवमानना के मामलों में तीसरे व्यक्ति को प्रति का अधिकार नहीं है।
- **नियम 5:** आवेदन स्वयं, एजेंट के माध्यम से या डाक से दिया जा सकता है।
- **नियम 9(1):** आवेदन यथासंभव फॉर्म C.D. I में हो; अभिलेख खोजने के लिए पूरे विवरण दिए जाएँ।
- **नियम 11:** 05.05.2025 के संशोधन के अनुसार आवेदन के साथ 100 रुपये अग्रिम और अधिकृत व्यक्ति के संपर्क विवरण।
- **नियम 15:** आवेदन लेने वाला अधिकारी तिथि अंकित करता है, C.D. 10 रसीद देता है, C.D. 2 रजिस्टर में दर्ज करता है, और आवेदन निर्णीत मामले में रिकॉर्ड कीपर को तथा लंबित मामले में अहलमद को भेजता है।
- **नियम 16:** रिकॉर्ड कीपर या अहलमद उसी दिन या अगले कार्य दिवस की सुबह तक अभिलेख वरिष्ठ नकल नवीस को दे।
- **नियम 23(f):** यदि प्रति आवेदन के तीसरे दिन के बाद पूरी हो तो विलंब का कारण लिखा जाए।
- **नियम 24(1):** सामान्य प्रति सामान्यतः तीसरे कार्य दिवस तक तैयार हो; अर्जेंट प्रति यदि संभव हो उसी दिन, यदि आवेदन पहले दो घंटों में दिया जाए।
- **नियम 29:** परीक्षक (Examiner) "Certified to be a true Copy" लिखता है, हस्ताक्षर और मुहर लगाता है।
- **नियम 30:** दोषपूर्ण प्रति रद्द करके बिना अतिरिक्त शुल्क नई प्रति बनाई जाती है।
- **नियम 41–43:** प्रतियों की आपूर्ति के लिए जिला एवं सेशन न्यायाधीश उत्तरदायी है।
- **नियम 51:** जिला एवं सेशन न्यायाधीश महीने में एक बार नकल विभाग के रजिस्टर देखता है।
- **अनुसूची:** शुल्क अनुसूची नकल शाखाओं, न्यायालय कक्षों और बार कक्षों के बाहर नोटिस बोर्डों पर लगाई जाए।

संगरूर जिला न्यायालय की आधिकारिक वेबसाइट पर "Form to apply Copy in Copying Agency" फॉर्म उपलब्ध है (https://sangrur.dcourts.gov.in/forms/)।

### G. अभिलेख की अभिरक्षा और जवाबदेही

- **खंड IV, अध्याय 16, भाग D, नियम 1:** अहलमद लंबित अभिलेखों की अभिरक्षा वाले कर्मचारियों में शामिल हैं।
- **नियम 2–3:** स्थानांतरण या लंबी छुट्टी पर प्रभार सौंपा जाता है; नया कर्मचारी अभिलेख पन्ना-दर-पन्ना जाँचता है।
- **नियम 4:** दस्तावेज़ बाद में गुम मिले तो पीठासीन अधिकारी पुनर्प्राप्ति या पुनर्निर्माण के लिए कार्रवाई करे और उत्तरदायित्व तय करे।
- **अध्याय 19, भाग A, पैरा 11:** अहलमद अभिलेख की सुरक्षित अभिरक्षा के लिए उत्तरदायी है और गुम होने की लिखित रिपोर्ट पीठासीन अधिकारी को दे।
- **पैरा 6:** सुनवाई के दौरान प्रस्तुत दस्तावेज़ रीडर स्वयं या उसकी उपस्थिति में अहलमद सूची में दर्ज करे।
- **पैरा 7:** पीठासीन अधिकारी की लिखित अनुमति के बिना अभिलेख न्यायालय परिसर से बाहर न ले जाया जाए।
- **पैरा 26:** गुम अभिलेख के लिए प्रथम दृष्टया अहलमद उत्तरदायी है।
- **पैरा 21–25:** गुम अभिलेख रजिस्टर में दर्ज होता है और पुनर्निर्माण किया जाता है।

## स्तर 3 — कनिष्ठ अधिवक्ता: दैनिक कार्यप्रवाह

### H. पंजाब-विशिष्ट व्यावहारिक प्रक्रिया

1. **दिन की शुरुआत — वाद-सूची (cause list):** संगरूर जिला न्यायालय की वेबसाइट केस स्थिति, न्यायालय आदेश और वाद-सूची सेवाओं से जुड़ती है। प्रत्येक न्यायालय में भौतिक प्रदर्शन की व्यवस्था **स्थानीय सत्यापन लंबित** है।
2. **न्यायालय कक्ष — रीडर:** मामले का चरण और अगली तिथि नोट करें।
3. **पत्रावली — अहलमद:** लंबित पत्रावली के निरीक्षण के लिए अभिलेख बताने वाला लिखित आवेदन दें।
4. **प्रतियाँ — नकल शाखा:** निर्धारित फॉर्म पर आवेदन दें और रसीद संभालें।
5. **समन — नज़ारत:** फर्द तलबाना फॉर्म संगरूर वेबसाइट पर सूचीबद्ध है।
6. **केस संपत्ति — नाज़िर / मालखाना।**
7. **निर्णीत पत्रावलियाँ — अभिलेख कक्ष।**

**स्थानीय सत्यापन लंबित:** काउंटर के समय, कार्यालयों के कमरा नंबर, स्थानीय रजिस्टरों के नाम और संगरूर या सुनाम की कोई भी डेस्क प्रथा जो उपरोक्त नियमों में नहीं है।

### I. न्यायालय कार्यालय कार्यप्रवाह (उत्तरदायित्व भिन्न हो सकते हैं)

- **फाइलिंग शाखा** — नए मामले और आवेदन लेती है। *(स्थानीय सत्यापन लंबित)*
- **अहलमद** — लंबित पत्रावलियों की अभिरक्षा; लंबित मामलों के प्रति आवेदन; निरीक्षण।
- **रीडर** — न्यायालय कक्ष; पेशी रजिस्टर; सुनवाई पर प्रस्तुत दस्तावेज़।
- **नायब कोर्ट** — पुलिस से समन्वय। *(स्थानीय सत्यापन लंबित)*
- **नाज़िर / नज़ारत** — धन और संपत्ति।
- **समन-तामील कर्मचारी वर्ग** — समन और वारंट की तामील।
- **नकल शाखा** — प्रमाणित प्रतियाँ।
- **अभिलेख कक्ष / रिकॉर्ड कीपर** — निर्णीत अभिलेख।
- **मालखाना** — केस संपत्ति का भंडार।
- **कोर्ट मैनेजर** — प्रशासनिक सहायता। *(स्थानीय सत्यापन लंबित)*
- **अभियोजन अधिकारी** — राज्य की ओर से अभियोजन चलाते हैं।

### P. दस्तावेज़-गति चित्र

~~~
Filing Branch (new case / application)
        |
        v
     AHLMAD  <---- pending file in custody
     /    |    \
    /     |     \
   v      v      v
READER  INSPECTION  COPYING AGENCY
(hearing) (Ahlmad /   (senior copyist ->
          Inspection   Examiner certifies)
          Clerk)
    \     |     /
     \    |    /
      v   v   v
     AHLMAD  ---- after disposal ---->  RECORD ROOM (Record Keeper)
                                            |
                                            v
                                      COPYING AGENCY (decided cases)

Police <----> Naib Court <----> Court        Case property ----> Nazir / Malkhana
~~~

## J. व्यावहारिक दस्तावेज़ जाँच-सूची

**आधिकारिक नियमों में बताई गई आवश्यकताएँ:**

- लिखित निरीक्षण आवेदन, जो अभिलेख स्पष्ट रूप से बताए (खंड IV, अध्याय 16, भाग C, नियम 4)।
- प्रति आवेदन जिसमें अभिलेख खोजने के लिए पूरे विवरण हों, यथासंभव फॉर्म C.D. I में (अध्याय 17, नियम 9(1))।
- लागू नियम के अनुसार न्यायालय शुल्क (वर्तमान राशि स्थानीय रूप से पुष्ट करें)।
- क्लर्क केवल अधिवक्ता की उपस्थिति में निरीक्षण कर सकता है।

**सामान्यतः उपयोग किए जाने वाले प्रैक्टिस दस्तावेज़ (संगरूर जिला न्यायालय के फॉर्म पृष्ठ पर):**

- वकालतनामा (Vakalatnama); मेमोरेन्डम ऑफ अपीयरेंस (Memorandum of Appearance); फर्द तलबाना (Fard Talbana); फाइलिंग के लिए सूची फॉर्म; आपत्ति जाँच-सूची। आपत्ति जाँच-सूची में "Bar Welfare Wakalatnama should be filed in each case" शामिल है।

**स्थानीय सत्यापन लंबित:** कोई अन्य स्थानीय आवश्यकता।

## K. काल्पनिक शैक्षिक प्रारूपण नमूने

> **काल्पनिक शैक्षिक नमूना · दाखिल करने योग्य नहीं (FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE).** सभी नाम, संख्याएँ और तिथियाँ प्रशिक्षण के लिए गढ़ी गई हैं।

### K.1 काल्पनिक निरीक्षण आवेदन

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

IN THE COURT OF THE FICTIONAL JUDICIAL MAGISTRATE, SUNAM (TRAINING)
State v. Fictional Accused "A" — FIR No. 000/2026 (fictional), PS Fictional

APPLICATION FOR INSPECTION OF RECORD

1. The applicant is the counsel for the fictional accused and has filed a Vakalatnama.
2. The applicant seeks inspection of the judicial record of the above pending case.
3. The inspection is sought on a date other than the date fixed for hearing.
4. The applicant undertakes to inspect the record in the presence of the Ahlmad or Inspection Clerk and not to make any mark on it.

Prayer: The applicant prays that inspection of the record may be allowed.

Place: Sunam (fictional)          Fictional Advocate
Date: 00.00.2026
~~~

अनुच्छेद-वार व्याख्या:

- शीर्षक: न्यायालय और मामला बताता है ताकि अभिलेख खोजा जा सके (नियम 4)।
- पैरा 1: आवेदक की पक्षकार के अधिवक्ता के रूप में हैसियत (नियम 2)।
- पैरा 2: अभिलेख बताता है।
- पैरा 3: बताता है कि निरीक्षण सुनवाई की तिथि पर है या नहीं।
- पैरा 4: नियम 7 और अध्याय 19, भाग A, पैरा 14 को दर्शाता है।

### K.2 काल्पनिक प्रमाणित प्रति आवेदन

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

TO THE COPYING AGENCY, FICTIONAL DISTRICT AND SESSIONS DIVISION (TRAINING)
URGENT / ORDINARY: ORDINARY

1. Name of parties: State v. Fictional Accused "A"
2. Class of case: Criminal — original
3. Court: Fictional Judicial Magistrate, Sunam
4. Date of order: 00.00.2026
5. Detail of copies required: Certified copy of the order dated 00.00.2026
6. Purpose: For filing a fictional bail application (training only)
7. Contact details of authorised person: fictional

Fictional Applicant
~~~

अनुच्छेद-वार व्याख्या:

- "Urgent/Ordinary" नियम 17 और 24 के भेद को दर्शाता है।
- मद 1–4 अभिलेख खोजने के लिए विवरण देती हैं (नियम 9(1))।
- मद 5 अपेक्षित दस्तावेज़ बताती है; नियम 10 एक ही अभिलेख के कई कागज़ों के लिए एक आवेदन की अनुमति देता है।
- मद 6 उद्देश्य बताती है।
- मद 7 2025 के संशोधित नियम 11 की संपर्क आवश्यकता दर्शाती है।

## L. सत्यापित न्यायिक निर्णय

**सत्यापन लंबित — आधिकारिक प्राथमिक निर्णय प्राप्ति लंबित (VERIFICATION PENDING — official primary judgment retrieval pending).** इस बार कोई निर्णय आधिकारिक स्रोत से प्राप्त और सत्यापित नहीं हुआ, इसलिए कोई निर्णय उद्धृत नहीं किया गया।

## स्तर 4 — प्रैक्टिस करने वाला अधिवक्ता: आपत्तियाँ, गुम अभिलेख और उपचार

### M. व्यावहारिक स्थितियाँ (SYNTHETIC प्रशिक्षण परिदृश्य)

**परिदृश्य 1 (सरल, SYNTHETIC):** काल्पनिक सुनाम में कनिष्ठ अधिवक्ता को ज़मानत आवेदन के लिए लंबित मामले की आदेश-पत्रक चाहिए। सही तरीका: पूरे विवरण के साथ नकल शाखा में आवेदन दें; रसीद रखें; अर्जेंट हो तो पहले दो घंटों में दें (नियम 24(1))।

**परिदृश्य 2 (जटिल, SYNTHETIC):** तीसरे कार्य दिवस तक प्रति नहीं मिली। सही तरीका: नियम 23(f) देखें; नियम 24(2) के अनुसार प्रभारी अधिकारी को लिखित शिकायत की जा सकती है; नियम 51 के अनुसार जिला एवं सेशन न्यायाधीश मासिक रजिस्टर देखता है।

**परिदृश्य 3 (जटिल, SYNTHETIC):** निरीक्षण के दौरान सूची में दर्ज दस्तावेज़ नहीं मिलता। सही तरीका: अहलमद पीठासीन अधिकारी को लिखित रिपोर्ट दे (पैरा 11); पुनर्निर्माण पैरा 21–25 के अनुसार हो।

**परिदृश्य 4 (जटिल, SYNTHETIC):** क्लर्क अकेले लंबित पत्रावली देखने जाता है और मना कर दिया जाता है। सही तरीका: क्लर्क केवल अधिवक्ता की उपस्थिति में निरीक्षण कर सकता है (नियम 2)।

### N. सामान्य गलतियाँ और सही तरीका

- **गलती:** मौखिक रूप से पत्रावली देखने को कहना। **सही:** लिखित आवेदन (नियम 4)।
- **गलती:** अभिलेख पर स्याही से लिखना। **सही:** केवल पेंसिल से नोट (नियम 7)।
- **गलती:** अधूरे विवरण वाला प्रति आवेदन। **सही:** पूरे विवरण दें (नियम 9(1))।
- **गलती:** प्रति की रसीद खो देना। **सही:** C.D. 10 रसीद और C.D. 2 संख्या संभालें।
- **गलती:** स्थानीय समय या शुल्क मान लेना। **सही:** नोटिस बोर्ड देखें और स्थानीय पुष्टि करें।
- **गलती:** कर्मचारियों के अनौपचारिक आश्वासन को न्यायालय आदेश मानना। **सही:** पीठासीन अधिकारी के लिखित आदेशों पर भरोसा करें।

### O. व्यावहारिक वकालत मार्गदर्शन

केवल शैक्षिक मार्गदर्शन; यह मामला-विशिष्ट विधिक सलाह नहीं है। न्यायालय कर्मचारियों के साथ विनम्रता और स्पष्टता से पेश आएँ। अनुरोध लिखित करें। रसीदें संभालें। अभिलेख गुम हो या प्रति में देरी हो तो मामला सम्मानपूर्वक पीठासीन अधिकारी के समक्ष रखें; नकल शाखा के मामले जिला एवं सेशन न्यायाधीश के उत्तरदायित्व में आते हैं (नियम 41 और 51)।

## स्तर 5 — उन्नत शोध

### Q. शोध अभ्यास और पुनरावृत्ति

1. खंड IV, अध्याय 16, भाग C और खंड V, अध्याय 5, भाग A की तुलना करें और तीन अंतर लिखें।
2. लंबित और निर्णीत मामले के लिए प्रति आवेदन का मार्ग नियम 15(f) के अनुसार लिखें।
3. अध्याय 19, भाग A, पैरा 21–26 पढ़ें और पुनर्निर्माण पर नोट तैयार करें।
4. नियमों में पुरानी संहिता के उल्लेख खोजें और BNSS/BSA के संबंधित प्रावधान आधिकारिक पाठ से मिलाएँ (**सत्यापन लंबित**)।

**पुनरावृत्ति नोट:**

- अहलमद = लंबित अभिलेख का अभिरक्षक।
- रीडर = पीठासीन अधिकारी के पास बैठने वाला न्यायालय कर्मचारी।
- नकल शाखा = प्रमाणित प्रतियाँ; सामान्यतः तीसरे कार्य दिवस तक।
- लंबित अभिलेख का निरीक्षण = पक्षकार, अधिवक्ता या एजेंट; लिखित आवेदन।
- संगरूर/सुनाम की स्थानीय डेस्क प्रथा = **स्थानीय सत्यापन लंबित**।

समस्या प्रश्न: सोमवार को माँगी गई सामान्य प्रति अगले सोमवार को मिलती है। प्रति पर क्या लिखा होना चाहिए और लिखित शिकायत किसे की जा सकती है? (नियम 23(f) और 24 देखें।)

## R. संदर्भ और सत्यापन अभिलेख

- पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड IV, अध्याय 16, भाग C और D: https://highcourtchd.gov.in/?mod=high_court_rules
- खंड IV, अध्याय 17, 17-A, 19 भाग A, 6 भाग A, 10 भाग A — वही आधिकारिक सूची।
- खंड III, अध्याय 11 भाग E, 9 भाग B, 1 भाग A — वही आधिकारिक सूची।
- जिला न्यायालय संगरूर: https://sangrur.dcourts.gov.in/ ; फॉर्म: https://sangrur.dcourts.gov.in/forms/ ; न्यायाधीशों की सूची: https://sangrur.dcourts.gov.in/list-of-judges/ ; इतिहास: https://sangrur.dcourts.gov.in/about-department/history/
- India Code (https://www.indiacode.nic.in/) — **सत्यापन लंबित**।
- न्यायिक निर्णय — **सत्यापन लंबित**।
- **सत्यापन की तिथि:** 20 दिसंबर 2026।
- **क्षेत्राधिकार:** भारत / पंजाब / संगरूर सेशन डिवीज़न / सुनाम उप-मंडल।
- **स्थिति:** ड्राफ्ट — विधिक सत्यापन लंबित।
- **शेष सत्यापन मुद्दे:** BNSS/BSA/CrPC का आधिकारिक पाठ; निर्णय; नायब कोर्ट, फाइलिंग शाखा और कोर्ट मैनेजर के कर्तव्य; वर्तमान शुल्क और काउंटर समय; कमरा नंबर और डेस्क प्रथाएँ; पंजाबी और हिन्दी की मूल संपादकीय समीक्षा।`,
        mcqs: [
          {
            id: 'mcq-m00-1',
            question: 'Which court official maintains pending criminal judicial files and handles file inspection (Muaina) applications in Punjab trial courts?',
            options: ['Naib Court', 'Criminal Ahlmad', 'Nazir', 'Copyist'],
            correctIndex: 1,
            explanation: 'The Criminal Ahlmad is the custodian of pending criminal judicial files, summons records, and Muaina (inspection) applications.',
            statuteRef: 'P&H High Court Rules & Orders, Vol. III & IV',
          },
          {
            id: 'mcq-m00-2',
            question: 'To verify whether the Investigating Officer has brought the Police Case Diary (Zimni) for a bail hearing, which official should you check with first?',
            options: ['Copying Agency Clerk', 'District Nazir', 'Naib Court', 'Record Room Keeper'],
            correctIndex: 2,
            explanation: 'The Naib Court acts as the police liaison officer attached to the criminal court and tracks police files/Zimnis and bail notices.',
            statuteRef: 'Punjab Police Rules & Trial Court Practice',
          },
          {
            id: 'mcq-m00-3',
            question: 'Under the P&H High Court Rules and Orders, Volume IV, Chapter 17, Rule 15, a copy application relating to a pending case is made over to which official?',
            options: ['Record Keeper', 'Ahlmad', 'Nazir', 'Process Server'],
            correctIndex: 1,
            explanation: 'Rule 15(f) requires the application to be made over to the Record Keeper if it relates to a decided case, or to the Ahlmad if it relates to a pending cause.',
            statuteRef: 'P&H High Court Rules & Orders, Vol. IV, Ch. 17, Rule 15(f)',
          },
          {
            id: 'mcq-m00-4',
            question: 'Under Volume IV, Chapter 17, Rule 24(1), by when shall a certified copy ordinarily be ready?',
            options: ['The same day in every case', 'By the third working day of receipt of the application', 'Within 30 days', 'Only after disposal of the case'],
            correctIndex: 1,
            explanation: 'Rule 24(1) states that a copy shall ordinarily be ready by the third working day of the receipt of the application; an urgent copy has a shorter timeline subject to its conditions.',
            statuteRef: 'P&H High Court Rules & Orders, Vol. IV, Ch. 17, Rule 24(1)',
          },
          {
            id: 'mcq-m00-5',
            question: 'During inspection of a judicial record, which is permitted by Volume IV, Chapter 16, Part C, Rule 7?',
            options: ['Marking the record in ink', 'Copying the record in pen and ink', 'Making pencil copies of a document or portion of the record', 'Removing the file from the court premises'],
            correctIndex: 2,
            explanation: 'Rule 7 prohibits marks on the record and copying in pen and ink, but permits pencil copies by counsel or, under counsel’s supervision and in counsel’s presence, by the clerk.',
            statuteRef: 'P&H High Court Rules & Orders, Vol. IV, Ch. 16, Part C, Rule 7',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m01',
    slug: 'module-1-fir-investigation-remand-bnss',
    moduleNumber: 1,
    title: 'Module 1: FIR, Police Investigation, Arrest & Remand Practice',
    titlePa: 'ਮੋਡੀਊਲ 1: FIR, ਪੁਲਿਸ ਤਫ਼ਤੀਸ਼, ਗ੍ਰਿਫ਼ਤਾਰੀ ਅਤੇ ਰਿਮਾਂਡ',
    titleHi: 'मॉड्यूल 1: FIR, पुलिस अन्वेषण, गिरफ्तारी एवं रिमांड',
    subjectTag: 'Investigation & Pre-Trial Practice',
    jurisdictionFocus: 'Police Stations, SSP Office Sangrur & Illaqa Magistrate',
    summary: 'Step-by-step chamber mastery of Sec. 173 & 175(3) BNSS, Zero FIR, challenging illegal arrest u/s 35 BNSS, opposing police remand u/s 187 BNSS, and transitional CrPC vs BNSS rules.',
    summaryPa: 'ਧਾਰਾ 173 ਅਤੇ 175(3) BNSS, ਗੈਰ-ਕਾਨੂੰਨੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਵਿਰੁੱਧ ਇਤਰਾਜ਼ ਅਤੇ ਰਿਮਾਂਡ ਬਹਿਸ ਦੀ ਅਮਲੀ ਸਿਖਲਾਈ।',
    lessons: [
      {
        id: 'm01-l01',
        slug: 'opposing-police-remand-section-187-bnss',
        courseSlug: 'module-1-fir-investigation-remand-bnss',
        title: 'Opposing Police Remand & Verifying Arrest Legality (Sec. 35 & 187 BNSS)',
        titlePa: 'ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਕਾਨੂੰਨੀ ਜਾਂਚ',
        titleHi: 'पुलिस रिमांड का विरोध एवं गिरफ्तारी की वैधता जांच',
        summary: 'How to prepare and argue at First Production before the Illaqa / Duty Magistrate when police seek custody.',
        summaryPa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਮੌਕੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਕਾਨੂੰਨੀ ਵਿਰੋਧ ਕਿਵੇਂ ਕਰਨਾ ਹੈ।',
        whoPerforms: 'Defence Advocate appearing before Illaqa / Duty Magistrate (JMIC / SDJM) opposing IO & APP.',
        whichOffice: 'Court of Illaqa Magistrate / Duty Magistrate (Sunam / Sangrur) — including weekends/holidays at Duty Magistrate residence/court.',
        requiredDocument: 'Memo of Appearance, Written Remand Opposition Application, Medical Checkup Request (if injury alleged), Notice Compliance Checklist.',
        governingStatute: 'Sections 35, 47, 48, 53 & 187 BNSS 2023 (Old Sections 41, 41A, 50 & 167 CrPC 1973); Article 22 Constitution of India.',
        nextStep: 'If Judicial Custody is ordered, obtain Custody Warrant details and immediately prepare Regular Bail application; if Police Custody is granted, seek periodic medical exam and advocate access.',
        commonObjections: 'IO claims weapon/contraband recovery is pending without showing specific grounds in Case Diary or without serving Sec. 35(3) BNSS notice for <=7-year offences.',
        remedyProcedure: 'Ask that the FIR and case-diary copies be placed before the Magistrate (P&H High Court Rules and Orders, Vol. III, Ch. 11, Part B, para 3), that the accused be asked for objections (para 12(a)), and request the Magistrate to record any shown non-compliance with Sec. 35 BNSS, Sec. 47 BNSS (grounds communicated) and Sec. 48 BNSS, and the reasons for any police custody (Sec. 187(7) BNSS). Effect on later remedies depends on the case: VERIFICATION PENDING.',
        checklist: [
          'Check FIR date and Date of Offence to confirm whether BNSS 2023 or CrPC 1973 governs procedure (Sec. 531 BNSS).',
          'Confirm exact time of arrest vs production — must be within 24 hours excluding journey time (Art. 22(2) & Sec. 58 BNSS).',
          'Ask accused privately (with court permission) about date/time of picking up and any custodial injury.',
          'Verify whether full particulars of the offence or other grounds of arrest were communicated to the accused (Sec. 47(1) BNSS uses "communicate"; any written-grounds requirement from case law: VERIFICATION PENDING) and whether a relative/friend and the designated district police officer were informed (Sec. 48 BNSS).',
          'For offences punishable up to 7 years, check compliance with Sec. 35(3) BNSS notice.',
          'Legally required records (retrieved texts): copy of diary entries sent to the Magistrate (Sec. 187(1)); written reasons for arrest under Sec. 35(1)(b); memorandum of arrest (Sec. 36(b)); entry of who was informed (Sec. 48(3)); medical examination record (Sec. 53(2)); Magistrate reasons for police custody (Sec. 187(7)).',
          'Commonly used in practice: memo of appearance/Vakalatnama, written opposition to police remand, request for medical re-examination where injury is alleged. Local formats in Sangrur/Sunam: PENDING LOCAL VERIFICATION.',
          'Test the police-custody request against Vol. III, Ch. 11, Part B, paras 4 and 8: real necessity and an important, specific purpose; a general statement that the accused may give further information should not be accepted.',
          'Status: Draft — Legal Verification Pending (Sole-Owner review required).',
        ],
        bareActRefs: [
          { oldLaw: 'Sec. 41 & 41A CrPC 1973', newLaw: 'Sec. 35 BNSS 2023', note: 'partial_correspondence: arrest conditions and notice scheme combined in Sec. 35; Sec. 35(7) (DSP permission where the offence carries less than three years and the person is infirm or above sixty) had no counterpart in the CrPC 41/41A text read.' },
          { oldLaw: 'Sec. 167 CrPC 1973', newLaw: 'Sec. 187 BNSS 2023', note: 'partial_correspondence: CrPC 167(2) allowed detention for a term not exceeding fifteen days in the whole; BNSS 187(2) allows fifteen days in the whole, or in parts, at any time during the initial forty or sixty days of the sixty/ninety-day period. 60/90-day default bail corresponds.' },
          { oldLaw: 'Sec. 50 CrPC 1973', newLaw: 'Sec. 47 BNSS 2023', note: 'equivalent on the text read: particulars of the offence or other grounds of arrest to be communicated forthwith.' },
          { oldLaw: 'Sec. 50A CrPC 1973', newLaw: 'Sec. 48 BNSS 2023', note: 'partial_correspondence: BNSS 48(1) adds information to the designated police officer in the district; Magistrate duty to satisfy himself (48(4)) corresponds.' },
          { oldLaw: 'Sec. 54 CrPC 1973', newLaw: 'Sec. 53 BNSS 2023', note: 'partial_correspondence: BNSS 53(1) adds a proviso permitting one more examination if the medical officer considers it necessary.' },
          { oldLaw: 'Sec. 57 CrPC 1973', newLaw: 'Sec. 58 BNSS 2023', note: 'equivalent in substance on the Gazette text: twenty-four hours exclusive of journey, absent a special Magistrate order. The India Code BNSS compilation prints the Sec. 59 text under the Sec. 58 heading.' },
          { oldLaw: 'Sec. 172 CrPC 1973', newLaw: 'Sec. 192 BNSS 2023', note: 'equivalent on the text read: day-by-day investigation diary; accused not entitled to see it merely because the Court refers to it.' },
          { oldLaw: 'P&H HC Rules & Orders Vol. III, Ch. 11, Part B (cites old Code ss. 167, 344)', newLaw: 'P&H HC Rules & Orders Vol. III, Ch. 11, Part B — mapping to BNSS numbering: VERIFICATION PENDING', note: 'Local rule: police custody only in real necessity for a specific purpose; reasons recorded; accused heard before remand.' },
        ],
        contentEn: `> **Draft — Legal Verification Pending.** This chapter is an educational draft prepared on 20 December 2026. It awaits Sole-Owner legal review and publication approval. It is not legal advice and must not be relied on for any live matter.

## Level 1 — Beginner: what happens when an arrested person is first produced

When the police arrest a person without a warrant, they cannot keep that person in their own custody for as long as they like. The law fixes a short outer limit of twenty-four hours, excluding the journey to the Magistrate\'s Court (Section 58 BNSS). If the investigation cannot be finished within that time, the police must forward the arrested person to the nearest Magistrate together with a copy of the entries in the case diary (Section 187(1) BNSS).

At this **first production**, the Magistrate decides what happens next. In simple terms, the possible outcomes are:

- the person is released (for example on bail, where the law allows it);
- the person is sent to **judicial custody** (custody in jail or another authorised place, under the court's control);
- the person is sent to **police custody** (custody with the investigating police) for a limited period, if the Magistrate is satisfied that there are grounds and records the reasons.

**Police remand** is the common name for an order authorising detention in police custody. The defence advocate's job at this stage is twofold: (1) check whether the arrest itself followed the safeguards in the law, and (2) test whether the police have shown a real, specific need for police custody rather than judicial custody.

> **Status note:** This chapter explains the procedure for study. Whether any particular arrest or remand is lawful depends on the facts and records of that case and on the decision of the competent court.

## A. Overview and learning objectives

This chapter covers first production and remand practice under the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), with the corresponding provisions of the Code of Criminal Procedure, 1973 (CrPC), and the Punjab and Haryana High Court Rules and Orders, Volume III, Chapter 11, Part B (Remands to Police Custody).

By the end of this chapter you should be able to:

1. Explain, in plain language, what happens at first production and the difference between police custody and judicial custody.
2. List the arrest safeguards in Sections 35, 36, 47, 48, 53, 57 and 58 BNSS and match each to its CrPC counterpart.
3. Explain the structure of Section 187 BNSS and identify where it differs from Section 167 CrPC, using the four crosswalk categories.
4. Apply the Punjab and Haryana High Court instructions in Volume III, Chapter 11, Part B, when testing a police-custody request.
5. Prepare a structured remand-opposition note and a fictional training application.
6. Recognise common mistakes and know which points still need legal or local verification.

## B. Why this matters in daily practice

The first remand order is often the first judicial look at an arrest. The High Court instructions say that the Magistrate should examine the copies of the diaries and ascertain what previous orders, if any, have been made, and that "the longer the accused person has been in custody the stronger should be the grounds required for a further remand to police custody" (Volume III, Chapter 11, Part B, paragraph 7). A careful record made at this stage — of the time of arrest, the safeguards complied with, and the reasons given by the police — can matter later for bail and other remedies. The practical effect in any individual case depends on that case and on the court; this chapter does not promise any outcome.

## C. Key terms in plain language

- **Arrest without warrant:** an arrest made by a police officer under Section 35 BNSS without a Magistrate's warrant.
- **First production:** bringing the arrested person before the Magistrate when the investigation cannot be completed within twenty-four hours (Section 187(1) BNSS).
- **Police custody:** detention in the custody of the police. Section 187 provides that no person shall be detained otherwise than in a police station under police custody (second proviso to Section 187(5)).
- **Judicial custody:** detention under the court's authority, in prison or a place declared as prison (same proviso).
- **Case diary (zimni):** the day-by-day record of investigation kept under Section 192 BNSS. Section 192(4) allows a Criminal Court to send for the diaries and use them to aid the inquiry or trial, not as evidence; Section 192(5) provides that the accused or the accused's agents are not entitled to call for or see them merely because the Court refers to them.
- **Default bail:** release on bail when the investigation is not completed within the sixty- or ninety-day period in Section 187(3) and the accused is prepared to and does furnish bail.

## D. Statutory and constitutional framework

### D.1 Sources actually retrieved for this draft

- **BNSS 2023:** Gazette of India, Extraordinary, Part II, Section 1, No. 54, 25 December 2023, CG-DL-E-25122023-250884 (Act No. 46 of 2023), official URL https://egazette.gov.in/WriteReadData/2023/250884.pdf (retrieved on 20 December 2026 through the Internet Archive copy of that official URL, because the live Gazette site did not respond). Sections 35, 36, 47, 48, 53, 57, 58, 187, 192 and 531 were read.
- **India Code compilation of BNSS:** https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (Internet Archive copy). **Caution:** in this compilation the body printed under the heading of Section 58 repeats the text of Section 59 (reporting of apprehensions). The Gazette text of Section 58 is the operative twenty-four-hour rule and is used here.
- **CrPC 1973:** India Code compilation, https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (Internet Archive copy). Sections 41, 41A, 41B, 50, 50A, 54, 57, 167 and 172 were read.
- **P&H High Court Rules and Orders, Volume III, Chapter 11, Part B:** https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf (live, retrieved 20 December 2026).
- **Constitution of India, Article 22:** official text **VERIFICATION PENDING** — not retrieved in this run. It is referred to only as the constitutional safeguard concerning arrest and detention; no wording is quoted.

### D.2 Arrest safeguards (BNSS, as read in the Gazette)

- **Section 35(1)(b):** for a cognizable offence punishable with imprisonment up to seven years, arrest without warrant requires reason to believe the person committed the offence and satisfaction that arrest is necessary for one of the listed purposes (preventing a further offence; proper investigation; preventing disappearance or tampering of evidence; preventing inducement, threat or promise to a person acquainted with the facts; ensuring presence in court). The police officer "shall record while making such arrest, his reasons in writing". The proviso requires written reasons for **not** making the arrest where arrest is not required.
- **Section 35(3)–(6):** where arrest is not required under sub-section (1), the police officer shall issue a notice directing the person to appear; a person who complies and continues to comply shall not be arrested unless, for reasons to be recorded, the police officer is of the opinion that arrest is needed.
- **Section 35(7):** no arrest shall be made without prior permission of an officer not below the rank of Deputy Superintendent of Police where the offence is punishable with imprisonment of less than three years and the person is infirm or above sixty years of age.
- **Section 36:** the arresting officer must bear clear identification of name, prepare a memorandum of arrest attested by at least one witness (a family member or a respectable member of the locality) and countersigned by the person arrested, and inform the person of the right to have a relative, friend or other named person informed, unless the memorandum is attested by a family member.
- **Section 47(1):** the arresting officer "shall forthwith communicate to him full particulars of the offence for which he is arrested or other grounds for such arrest." Section 47(2) requires information about entitlement to bail and sureties where the person is not accused of a non-bailable offence. **Correction to the earlier short draft:** the retrieved text of Section 47 uses the word "communicate"; it does not itself use the word "written". Whether a written communication of grounds is required by any judgment is **VERIFICATION PENDING** (see Section L).
- **Section 48:** information of the arrest and place of detention must be given to a relative, friend or nominated person **and also to the designated police officer in the district**; an entry of who was informed is made in a book kept at the police station; and under Section 48(4) it is "the duty of the Magistrate before whom such arrested person is produced, to satisfy himself" that the requirements of sub-sections (2) and (3) have been complied with.
- **Section 53:** medical examination soon after arrest; the record must mention injuries or marks of violence and the approximate time they may have been inflicted; a copy of the report is furnished to the arrested person or the nominated person. A proviso permits one more examination if the medical officer considers it necessary.
- **Section 57:** a person arrested without warrant is to be taken or sent, without unnecessary delay and subject to bail provisions, before a Magistrate having jurisdiction or before the officer in charge of a police station.
- **Section 58 (Gazette text):** no police officer shall detain a person arrested without warrant longer than is reasonable, and the period "shall not, in the absence of a special order of a Magistrate under section 187, exceed twenty-four hours exclusive of the time necessary for the journey from the place of arrest to the Magistrate\'s Court".

### D.3 Section 187 BNSS — structure

- **187(1):** if the investigation cannot be completed within the twenty-four hours fixed by Section 58 and there are grounds for believing the accusation or information is well-founded, the officer in charge or the investigating officer (not below the rank of sub-inspector) transmits to the nearest Magistrate a copy of the diary entries and forwards the accused.
- **187(2):** the Magistrate may, from time to time, authorise detention "in such custody as such Magistrate thinks fit, for a term not exceeding fifteen days in the whole, or in parts, at any time during the initial forty days or sixty days out of detention period of sixty days or ninety days, as the case may be". The Magistrate must also consider "whether such person has not been released on bail or his bail has been cancelled".
- **187(3):** detention beyond fifteen days may be authorised if adequate grounds exist, up to ninety days where the offence is punishable with death, life imprisonment or imprisonment for ten years or more, and sixty days otherwise; on expiry the accused "shall be released on bail if he is prepared to and does furnish bail".
- **187(4):** no police custody unless the accused is produced in person the first time and every time while in police custody; further judicial custody may be extended on production in person or through audio-video electronic means.
- **187(5):** a Magistrate of the second class not specially empowered by the High Court shall not authorise police custody.
- **187(6):** where a Magistrate is not available, the nearest Executive Magistrate on whom Magistrate's powers are conferred may authorise detention for up to seven days in the aggregate, for reasons recorded in writing.
- **187(7):** a Magistrate authorising police custody "shall record his reasons for so doing".
- **187(8):** a Magistrate other than the Chief Judicial Magistrate forwards a copy of the order with reasons to the Chief Judicial Magistrate.
- **187(9)–(10):** in a summons-case triable by a Magistrate, if investigation is not concluded within six months from arrest, further investigation is stopped unless continued for special reasons; the Sessions Judge may vacate such an order.

### D.4 Four-way crosswalk (BNSS vs CrPC)

The four categories are kept distinct: **equivalent**, **partial_correspondence**, **newly_introduced**, **repealed**.

1. **CrPC 41 and 41A → BNSS 35 — partial_correspondence.** The arrest conditions and the notice scheme are carried into one section (notice now in Section 35(3)–(6)). Section 35(7) (DSP permission for an infirm person or a person above sixty, offence under three years) has no counterpart in the CrPC Section 41/41A text read in this run; that sub-section is treated as newly introduced within Section 35, subject to Sole-Owner confirmation.
2. **CrPC 41B → BNSS 36 — equivalent** on the points read (identification, memorandum of arrest, information about the right to inform a relative or friend).
3. **CrPC 50 → BNSS 47 — equivalent** on the text read.
4. **CrPC 50A → BNSS 48 — partial_correspondence.** BNSS 48(1) adds that the information is also given "to the designated police officer in the district".
5. **CrPC 54 → BNSS 53 — partial_correspondence.** BNSS 53(1) adds a proviso allowing one more examination if the medical officer considers it necessary.
6. **CrPC 56 → BNSS 57 — equivalent** (production without unnecessary delay).
7. **CrPC 57 → BNSS 58 — equivalent** in substance on the Gazette text.
8. **CrPC 167 → BNSS 187 — partial_correspondence.** Differences read in the texts: (a) CrPC 167(2) allowed detention "for a term not exceeding fifteen days in the whole", whereas BNSS 187(2) says "fifteen days in the whole, or in parts, at any time during the initial forty days or sixty days" of the sixty- or ninety-day period; (b) CrPC 167(1) refers to the nearest **Judicial** Magistrate, BNSS 187(1) to the nearest Magistrate; (c) BNSS 187(2) expressly requires the Magistrate to consider whether the person has not been released on bail or bail has been cancelled; (d) CrPC referred to "electronic video linkage", BNSS to "audio-video electronic means". The ninety/sixty-day periods, recording of reasons, copy to the CJM and the Executive Magistrate route correspond.
9. **CrPC 172 → BNSS 192 — equivalent** on the text read (sub-sections renumbered).
10. **Transitional position:** Section 531(1) BNSS repeals the CrPC; Section 531(2)(a) provides that an appeal, application, trial, inquiry or investigation pending immediately before the commencement continues under the CrPC as if the Sanhita had not come into force. The India Code compilation footnote records commencement on 1 July 2024.
11. **Repealed:** no provision relevant to this chapter was identified as repealed without replacement; the CrPC as a whole is repealed subject to Section 531 savings.
12. **Local rule:** P&H High Court Rules and Orders, Volume III, Chapter 11, Part B. These instructions cite the old Code (for example Sections 167 and 344). How each instruction applies under the BNSS numbering is a matter for Sole-Owner review; the instructions are used here as guidance on judicial scrutiny, not as a statement of current BNSS text.

## Level 2 — Law student: judicial scrutiny of police custody

### E. The High Court instructions on remands to police custody (Volume III, Chapter 11, Part B)

The following points are taken from the official PDF of Part B:

- **Paragraph 2–3:** Magistrates should observe the distinction between remand to police custody and ordinary remand to the Magistrate's lock-up. The police must place before the Magistrate copies of the FIR and the zimnis and other necessary papers; the Magistrate "shall sign and date every page of the case diaries or copies thereof in token of his having seen them" (added by Correction Slip No. 10, dated 21.01.1966).
- **Paragraph 4:** a remand to police custody "ought only to be granted in cases of real necessity and when it is shown in the application that there is good reason to believe that the accused can point out property or otherwise assist the Police in elucidating the case."
- **Paragraph 5:** the instructions warn against police custody sought merely in the hope of extracting an admission, and say Magistrates must be careful not to facilitate this by too great a readiness in granting remands.
- **Paragraph 7:** before ordering police custody the Magistrate should be satisfied that there are grounds for believing the accusation is well founded, and that there are good and sufficient reasons for police custody instead of magisterial custody. "The person must always be produced before the Magistrate when a remand is asked for."
- **Paragraph 8:** principles include: (i) police custody only where the accused's presence is actually needed for an important and specific purpose, and "a general statement ... that the accused may be able to give further information should not be accepted"; (ii) the period should be as short as possible; (iii) in ordinary cases where time is needed to complete the inquiry, the accused should be in magisterial custody; (iv) where the object is merely verification of the prisoner's statement, magisterial custody; (v) an accused who has declined to confess, or made a statement unsatisfactory to the prosecution, should not be remanded to police custody.
- **Paragraph 9:** reasons for police custody must be recorded in the remand order.
- **Paragraph 11:** District and Sub-Divisional Magistrates should arrange that the Duty Magistrate attends office at specified hours on public holidays for remand applications. Current duty rosters in Sangrur or Sunam: **PENDING LOCAL VERIFICATION**.
- **Paragraph 12:** before a remand is granted, the Magistrate should inform the accused that he is a Magistrate and that a remand has been applied for, and ask whether the accused has any objection; the order should be written when announced, in the presence of the accused. If the accused wishes to be represented by counsel, time should be allowed for counsel to appear, and a temporary remand may be granted until arguments are heard. The accused should not be removed to a place inaccessible or unknown to friends or counsel.

### F. Reading the safeguards as a checklist for legality

A law student can organise the legality check in four questions:

1. **Power:** under which clause of Section 35(1) was the arrest made, and were written reasons recorded where required?
2. **Notice:** if arrest was not required under Section 35(1), was a notice under Section 35(3) issued, and did the person comply?
3. **Information:** were particulars or grounds communicated (Section 47), was the arrest memorandum prepared (Section 36), and was a relative or friend and the designated police officer informed (Section 48)?
4. **Time and health:** was the person produced within twenty-four hours excluding journey (Section 58), and was the medical examination recorded (Section 53)?

## Level 3 — Junior advocate: preparing for first production

### G. Before the hearing

1. Find out the **time and place of arrest** from the family and compare with the arrest memorandum and case papers available to the defence.
2. Ask for the **FIR particulars**, sections invoked, and the maximum punishment, because the seven-year threshold in Section 35(1)(b) and the sixty/ninety-day periods in Section 187(3) depend on it.
3. Check whether BNSS or CrPC applies, using Section 531(2)(a) and the date of the pending investigation.
4. Ask the client, respectfully and privately where the court permits, about injuries, medical examination, and whether anyone was informed of the arrest.
5. Prepare a short written note listing each safeguard and what is known about compliance. Whether a written opposition application is filed, or submissions are made orally, is a matter of practice: **PENDING LOCAL VERIFICATION**.

### H. Punjab-specific practical procedure

- Rely on the High Court instructions in Part B: ask that the FIR and diary copies be placed before the Magistrate (paragraph 3), that the accused be asked about objections (paragraph 12(a)), and that reasons be recorded (paragraph 9).
- Point out that police custody is for cases of real necessity and a specific purpose, not a general wish for information (paragraphs 4 and 8(i)).
- Ask the Magistrate to consider compliance with Section 48 as Section 48(4) places a duty on the Magistrate to satisfy himself.
- Local arrangements — which Magistrate is the duty Magistrate on a given day, holiday sittings, and the place of production in Sangrur or Sunam — are **PENDING LOCAL VERIFICATION**. The District Court Sangrur website lists police-station-wise Magistrates; the current allocation should be checked there before relying on it.

### I. Court-office workflow (responsibilities vary across establishments)

- **Duty / Illaqa Magistrate:** hears the production, examines the papers, decides custody and records reasons.
- **Reader:** places the papers before the Presiding Officer and notes the order (general practice; exact duties at remand: **PENDING LOCAL VERIFICATION**).
- **Ahlmad:** keeps the court's pending records.
- **Naib Court:** commonly understood as the police official attached to the court; duties **PENDING LOCAL VERIFICATION**.
- **Investigating Officer and Public Prosecutor / Assistant Public Prosecutor:** present the remand request and the case papers for the prosecution.
- **Medical Officer:** examines the arrested person under Section 53.
- Exact desks and timings in Sangrur/Sunam: **PENDING LOCAL VERIFICATION**.

### P. Remand-hearing flow diagram

~~~
Arrest without warrant (Sec. 35 BNSS)
        |
        v
Memorandum of arrest (Sec. 36) · grounds communicated (Sec. 47)
· relative/friend + designated officer informed (Sec. 48)
· medical examination (Sec. 53)
        |
        v
Within 24 hours excluding journey (Sec. 58)?
        |
        v
Investigation not complete -> accused forwarded to nearest
Magistrate with copy of diary entries (Sec. 187(1))
        |
        v
Magistrate: papers placed (FIR, diaries) -> accused informed
a remand is sought and asked for objections (Vol. III Ch. 11-B, paras 3, 12)
        |
        +--> Release on bail (where permissible)
        |
        +--> Judicial custody
        |
        +--> Police custody: only if justified; reasons recorded
             (Sec. 187(7); Vol. III Ch. 11-B, paras 7-9)
        |
        v
Later productions / extension; default bail on expiry of
60/90 days if bail is furnished (Sec. 187(3))
~~~

## J. Practical document checklist

**Legally required items (from the retrieved texts):**

- Copy of diary entries transmitted to the Magistrate with the accused (Section 187(1) BNSS).
- Written reasons recorded by the police officer for arrest under Section 35(1)(b), or for not arresting.
- Memorandum of arrest (Section 36(b)).
- Entry of who was informed of the arrest (Section 48(3)).
- Medical examination record (Section 53(2)).
- Reasons recorded by the Magistrate for police custody (Section 187(7)).

**Commonly used in practice (not confirmed as mandatory by a retrieved rule):**

- Memo of appearance / Vakalatnama.
- Written opposition to police remand.
- Request for medical re-examination where injury is alleged (Section 53(1) proviso permits one more examination if the medical officer considers it necessary).
- Copies of any Section 35(3) notice and proof of compliance, if available.

Local formats and counter practices in Sangrur/Sunam: **PENDING LOCAL VERIFICATION**.

## K. Fictional educational drafting specimen

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, numbers and dates are invented for training.

### K.1 Fictional application opposing police remand

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

IN THE COURT OF THE FICTIONAL JUDICIAL MAGISTRATE, SUNAM (TRAINING)
State v. Fictional Accused "B"
FIR No. 000/2026 (fictional), Police Station Fictional, Sections: fictional

APPLICATION ON BEHALF OF THE ACCUSED OPPOSING POLICE CUSTODY
AND REQUESTING CONSIDERATION OF JUDICIAL CUSTODY / BAIL

Respectfully submitted:

1. That the applicant was arrested on 00.00.2026 at about 00:00 hours (fictional) and is produced today.
2. That the alleged offence is punishable with imprisonment up to seven years, and no written reasons for the necessity of arrest under Section 35(1)(b) BNSS have been shown to the applicant.
3. That the particulars or grounds of arrest were not communicated to the applicant as required by Section 47 BNSS. [Fictional assertion for training.]
4. That no relative or friend of the applicant was informed of the arrest and place of detention (Section 48 BNSS). [Fictional assertion.]
5. That the applicant complains of pain in the left wrist and requests that the medical examination record under Section 53 BNSS be placed before this Court.
6. That the remand request states only that the applicant "may give further information", without a specific purpose.
7. Prayer: It is prayed that police custody be declined; that this Court record the position regarding compliance with Sections 35, 47 and 48 BNSS; and that the applicant be considered for judicial custody or bail as per law.

Fictional Counsel for the Accused
Place: Sunam (fictional)      Date: 00.00.2026
~~~

Paragraph-by-paragraph explanation:

- The heading identifies the court and case; all particulars are fictional.
- Paragraph 1 fixes the time of arrest, which matters for the twenty-four-hour limit in Section 58.
- Paragraph 2 uses the written-reasons requirement in Section 35(1)(b) for offences up to seven years.
- Paragraph 3 relies on Section 47, which requires the grounds to be "communicate[d]"; it deliberately does not claim that the section requires writing.
- Paragraph 4 relies on Section 48; the Magistrate has a duty under Section 48(4) to satisfy himself about compliance with sub-sections (2) and (3).
- Paragraph 5 uses the medical record under Section 53, which must mention injuries and their approximate time.
- Paragraph 6 mirrors the High Court instruction that a general statement that the accused may give further information should not be accepted (Volume III, Chapter 11, Part B, paragraph 8(i)).
- The prayer asks for reasons to be recorded; it does not assert any automatic consequence, which would depend on the court and on authorities not verified here.

## L. Verified judicial authorities

**VERIFICATION PENDING — official primary judgment retrieval pending.** No Supreme Court or High Court judgment on arrest legality, grounds of arrest, the Section 41/41A CrPC or Section 35 BNSS checklist, or remand scrutiny under Section 167 CrPC or Section 187 BNSS was downloaded and verified from an official source (sci.gov.in, scr.sci.gov.in or judgments.ecourts.gov.in) in this run. No judgment is therefore cited by name, citation, case number or paragraph. The earlier short draft's references to case law are not carried forward. Judgments will be added only with full metadata (title, court, case number, date, coram, bench strength, official URL, verified paragraphs, ratio and practical application) after official retrieval and Sole-Owner verification. No precedent is classified as good law.

## Level 4 — Practising advocate: objections and strategy

### M. Practical situations (SYNTHETIC training scenarios)

**Scenario 1 (straightforward, SYNTHETIC):** A fictional accused in a fictional Sunam case punishable with up to five years is arrested without any notice under Section 35(3) and the police seek seven days' police custody "for interrogation". Training approach: check the clause of Section 35(1) relied on and written reasons; ask whether a notice was issued; cite Part B paragraphs 4 and 8(i) on real necessity and specific purpose; ask for reasons to be recorded under Section 187(7).

**Scenario 2 (complicated, SYNTHETIC):** A fictional accused aged 65 is arrested for an offence punishable with less than three years. Training approach: check Section 35(7) — whether prior permission of an officer not below DSP rank was obtained; check the medical record; check the twenty-four-hour timeline.

**Scenario 3 (complicated, SYNTHETIC):** A fictional investigation pending before 1 July 2024 leads to an arrest after that date. Training approach: examine Section 531(2)(a) carefully; do not assume either code applies without checking the official text and any binding authority, which is **VERIFICATION PENDING** for this transitional question.

**Scenario 4 (complicated, SYNTHETIC):** Police custody is sought again after an earlier period in judicial custody, late in the sixty-day period. Training approach: read Section 187(2) on "in parts, at any time during the initial forty days or sixty days"; compare with the CrPC position; check Part B paragraph 7 that stronger grounds are needed the longer the accused has been in custody. The precise interpretation of the BNSS wording by courts is **VERIFICATION PENDING**.

### N. Common mistakes and the correct approach

- Treating remand as a formality and not checking the time of arrest.
- Saying Section 47 requires "written" grounds as if the section used that word; quote the actual word "communicate" and keep any further requirement marked pending.
- Relying on the India Code compilation's Section 58 text without noticing that it repeats Section 59; use the Gazette text.
- Assuming the old fifteen-day rule is unchanged; read Section 187(2) BNSS.
- Asking to see the case diary as of right; Section 192(5) limits the accused's access.
- Presenting unverified local practice as a rule.

### O. Practical advocacy guidance

Educational guidance only, not case-specific advice: be brief and structured; separate legality of arrest from necessity of police custody; ask the court to record non-compliance where shown; keep copies of orders; and advise the client factually about next steps such as bail, which is covered in Module 2. Always check the current official text before relying on any provision.

## Level 5 — Advanced research

### Q. Research exercises and revision

1. Compare Section 167(2) CrPC and Section 187(2) BNSS word by word and list every difference.
2. Trace how the High Court instructions in Part B, which cite Sections 167 and 344 of the old Code, map onto BNSS provisions; record uncertainties.
3. Retrieve official Supreme Court judgments on arrest safeguards and remand scrutiny from sci.gov.in or scr.sci.gov.in and prepare full metadata records; until then mark **VERIFICATION PENDING**.
4. Retrieve the official text of Article 22 of the Constitution and record its safeguards.
5. Check the current police-station-wise Magistrate allocation for Sangrur and Sunam on the District Court website and record the date checked.

Short revision questions: What is the outer limit in Section 58? What must the Magistrate record under Section 187(7)? Who must be informed under Section 48(1) in addition to a relative or friend?

## R. References and verification record

- BNSS 2023, Gazette of India Extraordinary, CG-DL-E-25122023-250884: https://egazette.gov.in/WriteReadData/2023/250884.pdf (via Internet Archive copy) — retrieved; Sections 35, 36, 47, 48, 53, 57, 58, 187, 192, 531 read.
- BNSS 2023, India Code compilation: https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (via Internet Archive copy) — retrieved; Section 58 body anomaly noted; commencement footnote 1 July 2024.
- CrPC 1973, India Code compilation: https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (via Internet Archive copy) — retrieved.
- P&H High Court Rules and Orders, Volume III, Chapter 11, Part B: https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf — retrieved.
- Constitution of India, Article 22 — **VERIFICATION PENDING**.
- Judgments — **VERIFICATION PENDING — official primary judgment retrieval pending.**
- **Date of verification:** 20 December 2026.
- **Jurisdiction:** India / Punjab / Sangrur Sessions Division / Sunam Sub-Division.
- **Status:** Draft — Legal Verification Pending.
- **Outstanding verification issues:** Article 22 text; all judgments; mapping of old-Code High Court instructions to BNSS; judicial interpretation of Section 187(2) "in parts"; transitional questions; duty-Magistrate rosters and local practices in Sangrur and Sunam; native Punjabi and Hindi editorial review. Punjabi and Hindi versions below are educational translations.`,
        contentPa: `> **ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ (Draft — Legal Verification Pending).** ਇਹ ਅਧਿਆਇ 20 ਦਸੰਬਰ 2026 ਨੂੰ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਵਿਦਿਅਕ ਡਰਾਫਟ ਹੈ. ਇਹ ਇਕੱਲੇ-ਮਾਲਕ (Sole-Owner) ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਕਿਸੇ ਚੱਲ ਰਹੇ ਮਾਮਲੇ ਲਈ ਇਸ ਉੱਤੇ ਭਰੋਸਾ ਨਾ ਕੀਤਾ ਜਾਵੇ. (ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਵਿਦਿਅਕ ਅਨੁਵਾਦ.)

## ਪੱਧਰ 1 — ਸ਼ੁਰੂਆਤੀ: ਜਦੋਂ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਪਹਿਲੀ ਵਾਰ ਪੇਸ਼ ਹੁੰਦਾ ਹੈ

ਜਦੋਂ ਪੁਲਿਸ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰ ਕਰਦੀ ਹੈ, ਤਾਂ ਉਹ ਉਸ ਨੂੰ ਆਪਣੀ ਹਿਰਾਸਤ ਵਿੱਚ ਜਿੰਨਾ ਚਾਹੇ ਨਹੀਂ ਰੱਖ ਸਕਦੀ. ਕਾਨੂੰਨ ਚੌਵੀ ਘੰਟਿਆਂ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਮਿਆਦ ਤੈਅ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਅਦਾਲਤ ਤੱਕ ਦੇ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਸ਼ਾਮਲ ਨਹੀਂ (ਧਾਰਾ 58 BNSS). ਜੇ ਇਹ ਤਫ਼ਤੀਸ਼ ਇਸ ਸਮੇਂ ਵਿੱਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਤਾਂ ਪੁਲਿਸ ਨੂੰ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਕੇਸ ਡਾਇਰੀ ਦੀਆਂ ਇੰਦਰਾਜਾਂ ਦੀ ਨਕਲ ਸਮੇਤ ਨਜ਼ਦੀਕੀ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਭੇਜਣਾ ਪੈਂਦਾ ਹੈ (ਧਾਰਾ 187(1) BNSS).

ਇਸ **ਪਹਿਲੀ ਪੇਸ਼ੀ** ਉੱਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ ਕਿ ਅੱਗੇ ਕੀ ਹੋਵੇਗਾ. ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸੰਭਵ ਨਤੀਜੇ ਇਹ ਹਨ:

- ਵਿਅਕਤੀ ਨੂੰ ਰਿਹਾਅ ਕੀਤਾ ਜਾਂਦਾ ਹੈ (ਉਦਾਹਰਨ ਲਈ ਜ਼ਮਾਨਤ ਉੱਤੇ, ਜਿੱਥੇ ਕਾਨੂੰਨ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ);
- ਵਿਅਕਤੀ ਨੂੰ **ਨਿਆਂਇਕ ਹਿਰਾਸਤ (judicial custody)** ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ (ਅਦਾਲਤ ਦੇ ਨਿਯੰਤਰਣ ਹੇਠ ਜੇਲ੍ਹ ਜਾਂ ਹੋਰ ਅਧਿਕਾਰਤ ਥਾਂ);
- ਜੇ ਮੈਜਿਸਟ੍ਰੇਟ ਸੰਤੁਸ਼ਟ ਹੋਵੇ ਕਿ ਆਧਾਰ ਹਨ ਅਤੇ ਕਾਰਨ ਦਰਜ ਕਰੇ, ਤਾਂ ਵਿਅਕਤੀ ਨੂੰ ਸੀਮਤ ਸਮੇਂ ਲਈ **ਪੁਲਿਸ ਹਿਰਾਸਤ (police custody)** ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ.

**ਪੁਲਿਸ ਰਿਮਾਂਡ** ਆਮ ਤੌਰ ਤੇ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਨਜ਼ਰਬੰਦੀ ਦੀ ਇਜਾਜ਼ਤ ਦੇਣ ਵਾਲੇ ਹੁਕਮ ਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ. ਇਸ ਪੜਾਅ ਉੱਤੇ ਬਚਾਅ ਪੱਖ ਦੇ ਵਕੀਲ ਦਾ ਕੰਮ ਦੋ ਤਰ੍ਹਾਂ ਦਾ ਹੈ: (1) ਜਾਂਚ ਕਰਨਾ ਕਿ ਕੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਕਾਨੂੰਨ ਦੀਆਂ ਸੁਰੱਖਿਆਵਾਂ ਅਨੁਸਾਰ ਹੋਈ, ਅਤੇ (2) ਪਰਖਣਾ ਕਿ ਕੀ ਪੁਲਿਸ ਨੇ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਦੀ ਥਾਂ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਅਸਲ ਅਤੇ ਖ਼ਾਸ ਲੋੜ ਦਿਖਾਈ ਹੈ.

> **ਸਥਿਤੀ ਨੋਟ:** ਇਹ ਅਧਿਆਇ ਪੜ੍ਹਾਈ ਲਈ ਪ੍ਰਕਿਰਿਆ ਸਮਝਾਉਂਦਾ ਹੈ. ਕੋਈ ਖ਼ਾਸ ਗ੍ਰਿਫ਼ਤਾਰੀ ਜਾਂ ਰਿਮਾਂਡ ਕਾਨੂੰਨੀ ਹੈ ਜਾਂ ਨਹੀਂ, ਇਹ ਉਸ ਮਾਮਲੇ ਦੇ ਤੱਥਾਂ ਅਤੇ ਰਿਕਾਰਡ ਅਤੇ ਸਮਰੱਥ ਅਦਾਲਤ ਦੇ ਫ਼ੈਸਲੇ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ.

## A. ਸੰਖੇਪ ਅਤੇ ਸਿੱਖਣ ਦੇ ਉਦੇਸ਼

ਇਹ ਅਧਿਆਇ ਭਾਰਤੀ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 (BNSS) ਅਧੀਨ ਪਹਿਲੀ ਪੇਸ਼ੀ ਅਤੇ ਰਿਮਾਂਡ ਦੀ ਪ੍ਰੈਕਟਿਸ, ਫ਼ੌਜਦਾਰੀ ਪ੍ਰਕਿਰਿਆ ਸੰਹਿਤਾ, 1973 (CrPC) ਦੇ ਸੰਬੰਧਿਤ ਉਪਬੰਧ, ਅਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼, ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B (ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਮਾਂਡ) ਬਾਰੇ ਹੈ.

ਇਸ ਅਧਿਆਇ ਦੇ ਅੰਤ ਤੱਕ ਤੁਸੀਂ:

1. ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਮਝਾ ਸਕੋਗੇ ਕਿ ਪਹਿਲੀ ਪੇਸ਼ੀ ਉੱਤੇ ਕੀ ਹੁੰਦਾ ਹੈ ਅਤੇ ਪੁਲਿਸ ਹਿਰਾਸਤ ਤੇ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ.
2. ਧਾਰਾ 35, 36, 47, 48, 53, 57 ਅਤੇ 58 BNSS ਦੀਆਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆਵਾਂ ਦੱਸ ਸਕੋਗੇ ਅਤੇ ਹਰ ਇੱਕ ਨੂੰ ਉਸ ਦੇ CrPC ਸਮਕਾਲੀ ਨਾਲ ਮਿਲਾ ਸਕੋਗੇ.
3. ਧਾਰਾ 187 BNSS ਦੀ ਬਣਤਰ ਸਮਝਾ ਸਕੋਗੇ ਅਤੇ ਚਾਰ ਕ੍ਰਾਸਵਾਕ ਸ਼੍ਰੇਣੀਆਂ ਵਰਤ ਕੇ ਦੱਸ ਸਕੋਗੇ ਕਿ ਇਹ ਧਾਰਾ 167 CrPC ਤੋਂ ਕਿੱਥੇ ਵੱਖਰੀ ਹੈ.
4. ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਮੰਗ ਪਰਖਣ ਵੇਲੇ ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B ਦੀਆਂ ਹਾਈ ਕੋਰਟ ਹਦਾਇਤਾਂ ਲਾਗੂ ਕਰ ਸਕੋਗੇ.
5. ਰਿਮਾਂਡ-ਵਿਰੋਧ ਦਾ ਢਾਂਚਾਗਤ ਨੋਟ ਅਤੇ ਇੱਕ ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰ ਸਕੋਗੇ.
6. ਆਮ ਗਲਤੀਆਂ ਪਛਾਣ ਸਕੋਗੇ ਅਤੇ ਜਾਣ ਸਕੋਗੇ ਕਿ ਕਿਹੜੇ ਨੁਕਤਿਆਂ ਦੀ ਕਾਨੂੰਨੀ ਜਾਂ ਸਥਾਨਕ ਤਸਦੀਕ ਅਜੇ ਬਾਕੀ ਹੈ.

## B. ਰੋਜ਼ਾਨਾ ਪ੍ਰੈਕਟਿਸ ਵਿੱਚ ਇਹ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ

ਪਹਿਲਾ ਰਿਮਾਂਡ ਹੁਕਮ ਅਕਸਰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਉੱਤੇ ਅਦਾਲਤ ਦੀ ਪਹਿਲੀ ਨਜ਼ਰ ਹੁੰਦਾ ਹੈ. ਹਾਈ ਕੋਰਟ ਦੀਆਂ ਹਦਾਇਤਾਂ ਕਹਿੰਦੀਆਂ ਹਨ ਕਿ ਮੈਜਿਸਟ੍ਰੇਟ ਡਾਇਰੀਆਂ ਦੀਆਂ ਨਕਲਾਂ ਦੀ ਜਾਂਚ ਕਰੇ ਅਤੇ ਪਤਾ ਕਰੇ ਕਿ ਪਹਿਲਾਂ ਕੋਈ ਹੁਕਮ ਹੋਇਆ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਇਹ ਕਿ ਦੋਸ਼ੀ ਜਿੰਨਾ ਲੰਮਾ ਸਮਾਂ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਹਾ ਹੋਵੇ, ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਅਗਲੇ ਰਿਮਾਂਡ ਲਈ ਓਨੇ ਹੀ ਮਜ਼ਬੂਤ ਆਧਾਰ ਚਾਹੀਦੇ ਹਨ (ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B, ਪੈਰਾ 7). ਇਸ ਪੜਾਅ ਉੱਤੇ ਬਣਾਇਆ ਧਿਆਨ ਨਾਲ ਰਿਕਾਰਡ — ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਸਮਾਂ, ਪਾਲਣਾ ਕੀਤੀਆਂ ਸੁਰੱਖਿਆਵਾਂ, ਅਤੇ ਪੁਲਿਸ ਵੱਲੋਂ ਦਿੱਤੇ ਕਾਰਨ — ਬਾਅਦ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਤੇ ਹੋਰ ਉਪਾਵਾਂ ਲਈ ਮਹੱਤਵਪੂਰਨ ਹੋ ਸਕਦਾ ਹੈ. ਕਿਸੇ ਖ਼ਾਸ ਮਾਮਲੇ ਵਿੱਚ ਅਸਲ ਅਸਰ ਉਸ ਮਾਮਲੇ ਅਤੇ ਅਦਾਲਤ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ; ਇਹ ਅਧਿਆਇ ਕਿਸੇ ਨਤੀਜੇ ਦਾ ਵਾਅਦਾ ਨਹੀਂ ਕਰਦਾ.

## C. ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਮੁੱਖ ਸ਼ਬਦ

- **ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ:** ਧਾਰਾ 35 BNSS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਵੱਲੋਂ ਕੀਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ.
- **ਪਹਿਲੀ ਪੇਸ਼ੀ:** ਜਦੋਂ ਤਫ਼ਤੀਸ਼ ਚੌਵੀ ਘੰਟਿਆਂ ਵਿੱਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਲਿਆਉਣਾ (ਧਾਰਾ 187(1) BNSS).
- **ਪੁਲਿਸ ਹਿਰਾਸਤ:** ਪੁਲਿਸ ਦੀ ਹਿਰਾਸਤ ਵਿੱਚ ਨਜ਼ਰਬੰਦੀ. ਧਾਰਾ 187 ਕਹਿੰਦੀ ਹੈ ਕਿ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਪੁਲਿਸ ਸਟੇਸ਼ਨ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਕਿਤੇ ਨਜ਼ਰਬੰਦ ਨਹੀਂ ਕੀਤਾ ਜਾਵੇਗਾ (ਧਾਰਾ 187(5) ਦੀ ਦੂਜੀ ਸ਼ਰਤ).
- **ਨਿਆਂਇਕ ਹਿਰਾਸਤ:** ਅਦਾਲਤ ਦੇ ਅਧਿਕਾਰ ਹੇਠ, ਜੇਲ੍ਹ ਜਾਂ ਜੇਲ੍ਹ ਵਜੋਂ ਘੋਸ਼ਿਤ ਥਾਂ ਵਿੱਚ ਨਜ਼ਰਬੰਦੀ (ਉਹੀ ਸ਼ਰਤ).
- **ਕੇਸ ਡਾਇਰੀ (ਜ਼ਿਮਨੀ):** ਧਾਰਾ 192 BNSS ਅਧੀਨ ਰੱਖਿਆ ਜਾਣ ਵਾਲਾ ਤਫ਼ਤੀਸ਼ ਦਾ ਰੋਜ਼ਾਨਾ ਰਿਕਾਰਡ. ਧਾਰਾ 192(4) ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਨੂੰ ਡਾਇਰੀਆਂ ਮੰਗਵਾਉਣ ਅਤੇ ਜਾਂਚ ਜਾਂ ਮੁਕੱਦਮੇ ਵਿੱਚ ਸਹਾਇਤਾ ਲਈ ਵਰਤਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ, ਸਬੂਤ ਵਜੋਂ ਨਹੀਂ; ਧਾਰਾ 192(5) ਕਹਿੰਦੀ ਹੈ ਕਿ ਸਿਰਫ਼ ਇਸ ਲਈ ਕਿ ਅਦਾਲਤ ਨੇ ਉਨ੍ਹਾਂ ਦਾ ਹਵਾਲਾ ਦਿੱਤਾ ਹੈ, ਦੋਸ਼ੀ ਜਾਂ ਉਸ ਦੇ ਏਜੰਟ ਉਨ੍ਹਾਂ ਨੂੰ ਮੰਗਣ ਜਾਂ ਦੇਖਣ ਦੇ ਹੱਕਦਾਰ ਨਹੀਂ.
- **ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ:** ਜਦੋਂ ਧਾਰਾ 187(3) ਦੀ ਸੱਠ ਜਾਂ ਨੱਬੇ ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਵਿੱਚ ਤਫ਼ਤੀਸ਼ ਪੂਰੀ ਨਹੀਂ ਹੁੰਦੀ ਅਤੇ ਦੋਸ਼ੀ ਜ਼ਮਾਨਤ ਦੇਣ ਲਈ ਤਿਆਰ ਹੈ ਅਤੇ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਈ.

## D. ਕਾਨੂੰਨੀ ਅਤੇ ਸੰਵਿਧਾਨਕ ਢਾਂਚਾ

### D.1 ਇਸ ਡਰਾਫਟ ਲਈ ਅਸਲ ਵਿੱਚ ਪ੍ਰਾਪਤ ਕੀਤੇ ਸਰੋਤ

- **BNSS 2023:** ਭਾਰਤ ਦਾ ਗਜ਼ਟ, ਅਸਾਧਾਰਨ, ਭਾਗ II, ਖੰਡ 1, ਨੰ. 54, 25 ਦਸੰਬਰ 2023, CG-DL-E-25122023-250884 (ਐਕਟ ਨੰ. 46, 2023), ਅਧਿਕਾਰਤ URL https://egazette.gov.in/WriteReadData/2023/250884.pdf (20 ਦਸੰਬਰ 2026 ਨੂੰ ਇਸ ਅਧਿਕਾਰਤ URL ਦੀ ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ ਰਾਹੀਂ ਪ੍ਰਾਪਤ, ਕਿਉਂਕਿ ਲਾਈਵ ਗਜ਼ਟ ਸਾਈਟ ਨੇ ਜਵਾਬ ਨਹੀਂ ਦਿੱਤਾ). ਧਾਰਾ 35, 36, 47, 48, 53, 57, 58, 187, 192 ਅਤੇ 531 ਪੜ੍ਹੀਆਂ ਗਈਆਂ.
- **BNSS ਦਾ ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ:** https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ). **ਸਾਵਧਾਨੀ:** ਇਸ ਸੰਕਲਨ ਵਿੱਚ ਧਾਰਾ 58 ਦੇ ਸਿਰਲੇਖ ਹੇਠ ਛਪਿਆ ਪਾਠ ਧਾਰਾ 59 (ਗ੍ਰਿਫ਼ਤਾਰੀਆਂ ਦੀ ਰਿਪੋਰਟ) ਦਾ ਪਾਠ ਦੁਹਰਾਉਂਦਾ ਹੈ. ਧਾਰਾ 58 ਦਾ ਗਜ਼ਟ ਪਾਠ ਹੀ ਚੌਵੀ ਘੰਟਿਆਂ ਵਾਲਾ ਲਾਗੂ ਨਿਯਮ ਹੈ ਅਤੇ ਇੱਥੇ ਉਹੀ ਵਰਤਿਆ ਗਿਆ ਹੈ.
- **CrPC 1973:** ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ, https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ). ਧਾਰਾ 41, 41A, 41B, 50, 50A, 54, 57, 167 ਅਤੇ 172 ਪੜ੍ਹੀਆਂ ਗਈਆਂ.
- **ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼, ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B:** https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf (ਲਾਈਵ, 20 ਦਸੰਬਰ 2026 ਨੂੰ ਪ੍ਰਾਪਤ).
- **ਭਾਰਤ ਦਾ ਸੰਵਿਧਾਨ, ਅਨੁਛੇਦ 22:** ਅਧਿਕਾਰਤ ਪਾਠ **VERIFICATION PENDING** — ਇਸ ਵਾਰ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਇਆ. ਇਸ ਦਾ ਜ਼ਿਕਰ ਸਿਰਫ਼ ਗ੍ਰਿਫ਼ਤਾਰੀ ਅਤੇ ਨਜ਼ਰਬੰਦੀ ਬਾਰੇ ਸੰਵਿਧਾਨਕ ਸੁਰੱਖਿਆ ਵਜੋਂ ਕੀਤਾ ਗਿਆ ਹੈ; ਕੋਈ ਸ਼ਬਦ ਹਵਾਲੇ ਵਜੋਂ ਨਹੀਂ ਦਿੱਤੇ ਗਏ.

### D.2 ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆਵਾਂ (BNSS, ਗਜ਼ਟ ਵਿੱਚ ਪੜ੍ਹੀਆਂ ਗਈਆਂ)

- **ਧਾਰਾ 35(1)(b):** ਸੱਤ ਸਾਲ ਤੱਕ ਦੀ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਸੰਗੀਨ ਅਪਰਾਧ ਲਈ ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਲਈ ਇਹ ਵਿਸ਼ਵਾਸ ਕਰਨ ਦਾ ਕਾਰਨ ਚਾਹੀਦਾ ਹੈ ਕਿ ਵਿਅਕਤੀ ਨੇ ਅਪਰਾਧ ਕੀਤਾ ਹੈ, ਅਤੇ ਇਹ ਤਸੱਲੀ ਕਿ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੱਸੇ ਗਏ ਮੰਤਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਲਈ ਜ਼ਰੂਰੀ ਹੈ (ਹੋਰ ਅਪਰਾਧ ਰੋਕਣਾ; ਸਹੀ ਤਫ਼ਤੀਸ਼; ਸਬੂਤ ਗਾਇਬ ਹੋਣ ਜਾਂ ਨਾਲ ਛੇੜਛਾੜ ਰੋਕਣਾ; ਤੱਥਾਂ ਤੋਂ ਜਾਣੂ ਵਿਅਕਤੀ ਨੂੰ ਲਾਲਚ, ਧਮਕੀ ਜਾਂ ਵਾਅਦਾ ਦੇਣ ਤੋਂ ਰੋਕਣਾ; ਅਦਾਲਤ ਵਿੱਚ ਹਾਜ਼ਰੀ ਯਕੀਨੀ ਬਣਾਉਣਾ). ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਅਜਿਹੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਕਰਦੇ ਸਮੇਂ ਆਪਣੇ ਕਾਰਨ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਦਰਜ ਕਰੇਗਾ. ਸ਼ਰਤ ਅਨੁਸਾਰ ਜਿੱਥੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਲੋੜੀਂਦੀ ਨਹੀਂ, ਗ੍ਰਿਫ਼ਤਾਰ **ਨਾ** ਕਰਨ ਦੇ ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਕਰਨੇ ਹੁੰਦੇ ਹਨ.
- **ਧਾਰਾ 35(3)–(6):** ਜਿੱਥੇ ਉਪ-ਧਾਰਾ (1) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਲੋੜੀਂਦੀ ਨਹੀਂ, ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਵਿਅਕਤੀ ਨੂੰ ਪੇਸ਼ ਹੋਣ ਲਈ ਨੋਟਿਸ ਜਾਰੀ ਕਰੇਗਾ; ਜੋ ਵਿਅਕਤੀ ਪਾਲਣਾ ਕਰਦਾ ਹੈ ਅਤੇ ਕਰਦਾ ਰਹਿੰਦਾ ਹੈ, ਉਸ ਨੂੰ ਗ੍ਰਿਫ਼ਤਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾਵੇਗਾ ਜਦੋਂ ਤੱਕ, ਦਰਜ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਕਾਰਨਾਂ ਕਰਕੇ, ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਦੀ ਰਾਏ ਨਾ ਹੋਵੇ ਕਿ ਗ੍ਰਿਫ਼ਤਾਰੀ ਲੋੜੀਂਦੀ ਹੈ.
- **ਧਾਰਾ 35(7):** ਜਿੱਥੇ ਅਪਰਾਧ ਤਿੰਨ ਸਾਲ ਤੋਂ ਘੱਟ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਹੈ ਅਤੇ ਵਿਅਕਤੀ ਕਮਜ਼ੋਰ/ਅਪਾਹਜ ਹੈ ਜਾਂ ਸੱਠ ਸਾਲ ਤੋਂ ਉੱਪਰ ਹੈ, ਉੱਥੇ ਡਿਪਟੀ ਸੁਪਰਡੈਂਟ ਪੁਲਿਸ ਤੋਂ ਘੱਟ ਰੈਂਕ ਨਾ ਰੱਖਣ ਵਾਲੇ ਅਧਿਕਾਰੀ ਦੀ ਪਹਿਲਾਂ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਨਹੀਂ ਕੀਤੀ ਜਾਵੇਗੀ.
- **ਧਾਰਾ 36:** ਗ੍ਰਿਫ਼ਤਾਰ ਕਰਨ ਵਾਲੇ ਅਧਿਕਾਰੀ ਕੋਲ ਨਾਂ ਦੀ ਸਪੱਸ਼ਟ ਪਛਾਣ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ, ਘੱਟੋ-ਘੱਟ ਇੱਕ ਗਵਾਹ (ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਜਾਂ ਇਲਾਕੇ ਦਾ ਸਤਿਕਾਰਯੋਗ ਵਿਅਕਤੀ) ਵੱਲੋਂ ਤਸਦੀਕ ਕੀਤਾ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਵੱਲੋਂ ਪ੍ਰਤੀ-ਹਸਤਾਖਰਿਤ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ ਤਿਆਰ ਕਰਨਾ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਜੇ ਮੈਮੋਰੰਡਮ ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਵੱਲੋਂ ਤਸਦੀਕ ਨਾ ਹੋਇਆ ਹੋਵੇ ਤਾਂ ਵਿਅਕਤੀ ਨੂੰ ਰਿਸ਼ਤੇਦਾਰ, ਦੋਸਤ ਜਾਂ ਕਿਸੇ ਹੋਰ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ ਸੂਚਿਤ ਕਰਵਾਉਣ ਦੇ ਹੱਕ ਬਾਰੇ ਦੱਸਣਾ ਹੁੰਦਾ ਹੈ.
- **ਧਾਰਾ 47(1):** ਗ੍ਰਿਫ਼ਤਾਰ ਕਰਨ ਵਾਲਾ ਅਧਿਕਾਰੀ ਵਿਅਕਤੀ ਨੂੰ ਤੁਰੰਤ ਉਸ ਅਪਰਾਧ ਦੇ ਪੂਰੇ ਵੇਰਵੇ ਜਿਸ ਲਈ ਉਹ ਗ੍ਰਿਫ਼ਤਾਰ ਹੈ ਜਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਹੋਰ ਆਧਾਰ ਦੱਸੇਗਾ ("communicate"). ਧਾਰਾ 47(2) ਅਨੁਸਾਰ ਜਿੱਥੇ ਵਿਅਕਤੀ ਉੱਤੇ ਗੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਦਾ ਦੋਸ਼ ਨਹੀਂ, ਉਸ ਨੂੰ ਜ਼ਮਾਨਤ ਅਤੇ ਜ਼ਮਾਨਤੀਆਂ ਦੇ ਹੱਕ ਬਾਰੇ ਦੱਸਿਆ ਜਾਵੇ. **ਪਹਿਲੇ ਸੰਖੇਪ ਡਰਾਫਟ ਦੀ ਸੁਧਾਈ:** ਧਾਰਾ 47 ਦਾ ਪ੍ਰਾਪਤ ਪਾਠ "communicate" ਸ਼ਬਦ ਵਰਤਦਾ ਹੈ; ਇਹ ਆਪਣੇ ਆਪ ਵਿੱਚ "written" (ਲਿਖਤੀ) ਸ਼ਬਦ ਨਹੀਂ ਵਰਤਦਾ. ਕੀ ਕਿਸੇ ਫ਼ੈਸਲੇ ਅਨੁਸਾਰ ਆਧਾਰਾਂ ਦੀ ਲਿਖਤੀ ਸੂਚਨਾ ਲੋੜੀਂਦੀ ਹੈ — **VERIFICATION PENDING** (ਭਾਗ L ਵੇਖੋ).
- **ਧਾਰਾ 48:** ਗ੍ਰਿਫ਼ਤਾਰੀ ਅਤੇ ਹਿਰਾਸਤ ਦੀ ਥਾਂ ਦੀ ਸੂਚਨਾ ਰਿਸ਼ਤੇਦਾਰ, ਦੋਸਤ ਜਾਂ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ **ਅਤੇ ਨਾਲ ਹੀ ਜ਼ਿਲ੍ਹੇ ਦੇ ਨਿਯੁਕਤ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਨੂੰ** ਦੇਣੀ ਹੁੰਦੀ ਹੈ; ਕਿਸ ਨੂੰ ਸੂਚਿਤ ਕੀਤਾ ਗਿਆ, ਇਸ ਦੀ ਇੰਦਰਾਜ ਪੁਲਿਸ ਸਟੇਸ਼ਨ ਵਿੱਚ ਰੱਖੀ ਕਿਤਾਬ ਵਿੱਚ ਕੀਤੀ ਜਾਂਦੀ ਹੈ; ਅਤੇ ਧਾਰਾ 48(4) ਅਧੀਨ ਜਿਸ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਅਜਿਹਾ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਪੇਸ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਉਸ ਦਾ ਫ਼ਰਜ਼ ਹੈ ਕਿ ਉਹ ਆਪਣੀ ਤਸੱਲੀ ਕਰੇ ਕਿ ਉਪ-ਧਾਰਾ (2) ਅਤੇ (3) ਦੀਆਂ ਲੋੜਾਂ ਪੂਰੀਆਂ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ.
- **ਧਾਰਾ 53:** ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਛੇਤੀ ਬਾਅਦ ਡਾਕਟਰੀ ਜਾਂਚ; ਰਿਕਾਰਡ ਵਿੱਚ ਸੱਟਾਂ ਜਾਂ ਹਿੰਸਾ ਦੇ ਨਿਸ਼ਾਨ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਲੱਗਭੱਗ ਸਮਾਂ ਦਰਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; ਰਿਪੋਰਟ ਦੀ ਨਕਲ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਜਾਂ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ. ਇੱਕ ਸ਼ਰਤ ਅਨੁਸਾਰ ਜੇ ਡਾਕਟਰੀ ਅਧਿਕਾਰੀ ਜ਼ਰੂਰੀ ਸਮਝੇ ਤਾਂ ਇੱਕ ਹੋਰ ਜਾਂਚ ਹੋ ਸਕਦੀ ਹੈ.
- **ਧਾਰਾ 57:** ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਬਿਨਾਂ ਬੇਲੋੜੀ ਦੇਰੀ ਅਤੇ ਜ਼ਮਾਨਤ ਦੇ ਉਪਬੰਧਾਂ ਦੇ ਅਧੀਨ, ਅਧਿਕਾਰ ਖੇਤਰ ਵਾਲੇ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ ਪੁਲਿਸ ਸਟੇਸ਼ਨ ਦੇ ਇੰਚਾਰਜ ਅਧਿਕਾਰੀ ਅੱਗੇ ਲਿਜਾਇਆ ਜਾਂ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ.
- **ਧਾਰਾ 58 (ਗਜ਼ਟ ਪਾਠ):** ਕੋਈ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਵਾਜਬ ਸਮੇਂ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਵਿੱਚ ਨਹੀਂ ਰੱਖੇਗਾ, ਅਤੇ ਧਾਰਾ 187 ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਖ਼ਾਸ ਹੁਕਮ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਵਿੱਚ ਇਹ ਮਿਆਦ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਥਾਂ ਤੋਂ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਅਦਾਲਤ ਤੱਕ ਦੇ ਸਫ਼ਰ ਲਈ ਲੋੜੀਂਦੇ ਸਮੇਂ ਨੂੰ ਛੱਡ ਕੇ ਚੌਵੀ ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋਵੇਗੀ.

### D.3 ਧਾਰਾ 187 BNSS — ਬਣਤਰ

- **187(1):** ਜੇ ਤਫ਼ਤੀਸ਼ ਧਾਰਾ 58 ਵਿੱਚ ਤੈਅ ਚੌਵੀ ਘੰਟਿਆਂ ਵਿੱਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕਦੀ ਅਤੇ ਇਹ ਮੰਨਣ ਦੇ ਆਧਾਰ ਹਨ ਕਿ ਦੋਸ਼ ਜਾਂ ਸੂਚਨਾ ਠੀਕ ਹੈ, ਤਾਂ ਥਾਣਾ ਇੰਚਾਰਜ ਜਾਂ ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ (ਸਬ-ਇੰਸਪੈਕਟਰ ਤੋਂ ਘੱਟ ਰੈਂਕ ਦਾ ਨਹੀਂ) ਨਜ਼ਦੀਕੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਡਾਇਰੀ ਇੰਦਰਾਜਾਂ ਦੀ ਨਕਲ ਭੇਜਦਾ ਹੈ ਅਤੇ ਦੋਸ਼ੀ ਨੂੰ ਅੱਗੇ ਭੇਜਦਾ ਹੈ.
- **187(2):** ਮੈਜਿਸਟ੍ਰੇਟ ਸਮੇਂ-ਸਮੇਂ ਉਸ ਹਿਰਾਸਤ ਵਿੱਚ ਨਜ਼ਰਬੰਦੀ ਦੀ ਇਜਾਜ਼ਤ ਦੇ ਸਕਦਾ ਹੈ ਜੋ ਉਹ ਠੀਕ ਸਮਝੇ, "ਕੁੱਲ ਮਿਲਾ ਕੇ ਪੰਦਰਾਂ ਦਿਨ ਤੋਂ ਵੱਧ ਨਹੀਂ, ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ, ਸੱਠ ਦਿਨ ਜਾਂ ਨੱਬੇ ਦਿਨ ਦੀ ਨਜ਼ਰਬੰਦੀ ਮਿਆਦ ਵਿੱਚੋਂ ਸ਼ੁਰੂਆਤੀ ਚਾਲੀ ਦਿਨ ਜਾਂ ਸੱਠ ਦਿਨ ਦੌਰਾਨ ਕਿਸੇ ਵੀ ਸਮੇਂ". ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਇਹ ਵੀ ਵਿਚਾਰਨਾ ਹੈ ਕਿ ਕੀ ਅਜਿਹਾ ਵਿਅਕਤੀ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਨਹੀਂ ਹੋਇਆ ਜਾਂ ਉਸ ਦੀ ਜ਼ਮਾਨਤ ਰੱਦ ਹੋਈ ਹੈ.
- **187(3):** ਜੇ ਢੁਕਵੇਂ ਆਧਾਰ ਹੋਣ ਤਾਂ ਪੰਦਰਾਂ ਦਿਨ ਤੋਂ ਵੱਧ ਨਜ਼ਰਬੰਦੀ ਦੀ ਇਜਾਜ਼ਤ ਹੋ ਸਕਦੀ ਹੈ — ਮੌਤ, ਉਮਰ ਕੈਦ ਜਾਂ ਦਸ ਸਾਲ ਜਾਂ ਵੱਧ ਦੀ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧ ਵਿੱਚ ਨੱਬੇ ਦਿਨ ਤੱਕ, ਅਤੇ ਬਾਕੀ ਵਿੱਚ ਸੱਠ ਦਿਨ ਤੱਕ; ਮਿਆਦ ਮੁੱਕਣ ਉੱਤੇ ਦੋਸ਼ੀ ਨੂੰ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇਗਾ ਜੇ ਉਹ ਤਿਆਰ ਹੈ ਅਤੇ ਜ਼ਮਾਨਤ ਦਿੰਦਾ ਹੈ.
- **187(4):** ਪੁਲਿਸ ਹਿਰਾਸਤ ਤਦ ਤੱਕ ਨਹੀਂ ਜਦੋਂ ਤੱਕ ਦੋਸ਼ੀ ਪਹਿਲੀ ਵਾਰ ਅਤੇ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੌਰਾਨ ਹਰ ਵਾਰ ਖ਼ੁਦ ਪੇਸ਼ ਨਾ ਕੀਤਾ ਜਾਵੇ; ਅਗਲੀ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਖ਼ੁਦ ਜਾਂ ਆਡੀਓ-ਵੀਡੀਓ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਾਧਨਾਂ ਰਾਹੀਂ ਪੇਸ਼ੀ ਉੱਤੇ ਵਧਾਈ ਜਾ ਸਕਦੀ ਹੈ.
- **187(5):** ਹਾਈ ਕੋਰਟ ਵੱਲੋਂ ਖ਼ਾਸ ਤੌਰ ਤੇ ਸ਼ਕਤੀ ਨਾ ਦਿੱਤਾ ਗਿਆ ਦੂਜੀ ਸ਼੍ਰੇਣੀ ਦਾ ਮੈਜਿਸਟ੍ਰੇਟ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦੇਵੇਗਾ.
- **187(6):** ਜਿੱਥੇ ਮੈਜਿਸਟ੍ਰੇਟ ਉਪਲਬਧ ਨਹੀਂ, ਮੈਜਿਸਟ੍ਰੇਟ ਦੀਆਂ ਸ਼ਕਤੀਆਂ ਵਾਲਾ ਨਜ਼ਦੀਕੀ ਕਾਰਜਕਾਰੀ ਮੈਜਿਸਟ੍ਰੇਟ ਲਿਖਤੀ ਕਾਰਨਾਂ ਨਾਲ ਕੁੱਲ ਮਿਲਾ ਕੇ ਸੱਤ ਦਿਨ ਤੱਕ ਨਜ਼ਰਬੰਦੀ ਦੀ ਇਜਾਜ਼ਤ ਦੇ ਸਕਦਾ ਹੈ.
- **187(7):** ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਇਜਾਜ਼ਤ ਦੇਣ ਵਾਲਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅਜਿਹਾ ਕਰਨ ਦੇ ਆਪਣੇ ਕਾਰਨ ਦਰਜ ਕਰੇਗਾ.
- **187(8):** ਮੁੱਖ ਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਮੈਜਿਸਟ੍ਰੇਟ ਆਪਣੇ ਹੁਕਮ ਦੀ ਨਕਲ ਕਾਰਨਾਂ ਸਮੇਤ ਮੁੱਖ ਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜਦਾ ਹੈ.
- **187(9)–(10):** ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਸੁਣਵਾਈ ਯੋਗ ਸੰਮਨ-ਕੇਸ ਵਿੱਚ ਜੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਛੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਤਫ਼ਤੀਸ਼ ਪੂਰੀ ਨਹੀਂ ਹੁੰਦੀ, ਤਾਂ ਖ਼ਾਸ ਕਾਰਨਾਂ ਤੋਂ ਬਿਨਾਂ ਅੱਗੇ ਤਫ਼ਤੀਸ਼ ਰੋਕ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ; ਸੈਸ਼ਨ ਜੱਜ ਅਜਿਹਾ ਹੁਕਮ ਰੱਦ ਕਰ ਸਕਦਾ ਹੈ.

### D.4 ਚਾਰ-ਪੱਖੀ ਕ੍ਰਾਸਵਾਕ (BNSS ਬਨਾਮ CrPC)

ਚਾਰ ਸ਼੍ਰੇਣੀਆਂ ਵੱਖ-ਵੱਖ ਰੱਖੀਆਂ ਗਈਆਂ ਹਨ: **equivalent** (ਸਮਾਨ), **partial_correspondence** (ਅੰਸ਼ਕ ਮੇਲ), **newly_introduced** (ਨਵਾਂ ਸ਼ਾਮਲ), **repealed** (ਰੱਦ).

1. **CrPC 41 ਅਤੇ 41A → BNSS 35 — partial_correspondence.** ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਨੋਟਿਸ ਪ੍ਰਣਾਲੀ ਇੱਕ ਧਾਰਾ ਵਿੱਚ ਲਿਆਂਦੀਆਂ ਗਈਆਂ ਹਨ (ਨੋਟਿਸ ਹੁਣ ਧਾਰਾ 35(3)–(6) ਵਿੱਚ). ਧਾਰਾ 35(7) (ਕਮਜ਼ੋਰ ਜਾਂ ਸੱਠ ਤੋਂ ਉੱਪਰ ਵਿਅਕਤੀ, ਤਿੰਨ ਸਾਲ ਤੋਂ ਘੱਟ ਅਪਰਾਧ ਲਈ DSP ਇਜਾਜ਼ਤ) ਦਾ ਇਸ ਵਾਰ ਪੜ੍ਹੇ CrPC ਧਾਰਾ 41/41A ਪਾਠ ਵਿੱਚ ਕੋਈ ਸਮਕਾਲੀ ਨਹੀਂ; ਇਸ ਉਪ-ਧਾਰਾ ਨੂੰ ਧਾਰਾ 35 ਵਿੱਚ ਨਵਾਂ ਸ਼ਾਮਲ ਮੰਨਿਆ ਗਿਆ ਹੈ, ਇਕੱਲੇ-ਮਾਲਕ ਦੀ ਪੁਸ਼ਟੀ ਦੇ ਅਧੀਨ.
2. **CrPC 41B → BNSS 36 — equivalent** ਪੜ੍ਹੇ ਗਏ ਨੁਕਤਿਆਂ ਉੱਤੇ (ਪਛਾਣ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ, ਰਿਸ਼ਤੇਦਾਰ ਜਾਂ ਦੋਸਤ ਨੂੰ ਸੂਚਿਤ ਕਰਨ ਦੇ ਹੱਕ ਬਾਰੇ ਜਾਣਕਾਰੀ).
3. **CrPC 50 → BNSS 47 — equivalent** ਪੜ੍ਹੇ ਗਏ ਪਾਠ ਉੱਤੇ.
4. **CrPC 50A → BNSS 48 — partial_correspondence.** BNSS 48(1) ਜੋੜਦਾ ਹੈ ਕਿ ਸੂਚਨਾ "ਜ਼ਿਲ੍ਹੇ ਦੇ ਨਿਯੁਕਤ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਨੂੰ" ਵੀ ਦਿੱਤੀ ਜਾਵੇ.
5. **CrPC 54 → BNSS 53 — partial_correspondence.** BNSS 53(1) ਇੱਕ ਸ਼ਰਤ ਜੋੜਦਾ ਹੈ ਕਿ ਜੇ ਡਾਕਟਰੀ ਅਧਿਕਾਰੀ ਜ਼ਰੂਰੀ ਸਮਝੇ ਤਾਂ ਇੱਕ ਹੋਰ ਜਾਂਚ ਹੋ ਸਕਦੀ ਹੈ.
6. **CrPC 56 → BNSS 57 — equivalent** (ਬਿਨਾਂ ਬੇਲੋੜੀ ਦੇਰੀ ਪੇਸ਼ੀ).
7. **CrPC 57 → BNSS 58 — equivalent** ਗਜ਼ਟ ਪਾਠ ਉੱਤੇ ਤੱਤ ਰੂਪ ਵਿੱਚ.
8. **CrPC 167 → BNSS 187 — partial_correspondence.** ਪਾਠਾਂ ਵਿੱਚ ਪੜ੍ਹੇ ਫ਼ਰਕ: (ੳ) CrPC 167(2) "ਕੁੱਲ ਮਿਲਾ ਕੇ ਪੰਦਰਾਂ ਦਿਨ ਤੋਂ ਵੱਧ ਨਹੀਂ" ਦੀ ਨਜ਼ਰਬੰਦੀ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਸੀ, ਜਦਕਿ BNSS 187(2) ਕਹਿੰਦਾ ਹੈ "ਕੁੱਲ ਮਿਲਾ ਕੇ ਪੰਦਰਾਂ ਦਿਨ, ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ, ਸ਼ੁਰੂਆਤੀ ਚਾਲੀ ਜਾਂ ਸੱਠ ਦਿਨਾਂ ਦੌਰਾਨ ਕਿਸੇ ਵੀ ਸਮੇਂ"; (ਅ) CrPC 167(1) ਨਜ਼ਦੀਕੀ **ਨਿਆਂਇਕ** ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ ਜ਼ਿਕਰ ਕਰਦਾ ਹੈ, BNSS 187(1) ਨਜ਼ਦੀਕੀ ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ; (ੲ) BNSS 187(2) ਸਪੱਸ਼ਟ ਤੌਰ ਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਵਿਚਾਰਨ ਲਈ ਕਹਿੰਦਾ ਹੈ ਕਿ ਕੀ ਵਿਅਕਤੀ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਨਹੀਂ ਹੋਇਆ ਜਾਂ ਜ਼ਮਾਨਤ ਰੱਦ ਹੋਈ; (ਸ) CrPC "electronic video linkage" ਕਹਿੰਦਾ ਸੀ, BNSS "audio-video electronic means" ਕਹਿੰਦਾ ਹੈ. ਨੱਬੇ/ਸੱਠ ਦਿਨ ਦੀਆਂ ਮਿਆਦਾਂ, ਕਾਰਨ ਦਰਜ ਕਰਨਾ, CJM ਨੂੰ ਨਕਲ ਅਤੇ ਕਾਰਜਕਾਰੀ ਮੈਜਿਸਟ੍ਰੇਟ ਵਾਲਾ ਰਸਤਾ ਮੇਲ ਖਾਂਦੇ ਹਨ.
9. **CrPC 172 → BNSS 192 — equivalent** ਪੜ੍ਹੇ ਗਏ ਪਾਠ ਉੱਤੇ (ਉਪ-ਧਾਰਾਵਾਂ ਦੇ ਨੰਬਰ ਬਦਲੇ).
10. **ਸੰਕ੍ਰਮਣ ਸਥਿਤੀ:** ਧਾਰਾ 531(1) BNSS, CrPC ਨੂੰ ਰੱਦ ਕਰਦੀ ਹੈ; ਧਾਰਾ 531(2)(a) ਕਹਿੰਦੀ ਹੈ ਕਿ ਲਾਗੂ ਹੋਣ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਲੰਬਿਤ ਅਪੀਲ, ਅਰਜ਼ੀ, ਮੁਕੱਦਮਾ, ਜਾਂਚ ਜਾਂ ਤਫ਼ਤੀਸ਼ CrPC ਅਧੀਨ ਜਾਰੀ ਰਹੇਗੀ ਜਿਵੇਂ ਸੰਹਿਤਾ ਲਾਗੂ ਹੀ ਨਾ ਹੋਈ ਹੋਵੇ. ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ ਦਾ ਫੁੱਟਨੋਟ 1 ਜੁਲਾਈ 2024 ਨੂੰ ਲਾਗੂ ਹੋਣਾ ਦਰਜ ਕਰਦਾ ਹੈ.
11. **ਰੱਦ:** ਇਸ ਅਧਿਆਇ ਨਾਲ ਸੰਬੰਧਿਤ ਕੋਈ ਉਪਬੰਧ ਬਿਨਾਂ ਬਦਲ ਦੇ ਰੱਦ ਹੋਇਆ ਨਹੀਂ ਮਿਲਿਆ; CrPC ਪੂਰੀ ਤਰ੍ਹਾਂ ਧਾਰਾ 531 ਦੀਆਂ ਬਚਤਾਂ ਦੇ ਅਧੀਨ ਰੱਦ ਹੈ.
12. **ਸਥਾਨਕ ਨਿਯਮ:** ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼, ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B. ਇਹ ਹਦਾਇਤਾਂ ਪੁਰਾਣੀ ਸੰਹਿਤਾ (ਜਿਵੇਂ ਧਾਰਾ 167 ਅਤੇ 344) ਦਾ ਹਵਾਲਾ ਦਿੰਦੀਆਂ ਹਨ. ਹਰ ਹਦਾਇਤ BNSS ਦੇ ਨੰਬਰਾਂ ਅਧੀਨ ਕਿਵੇਂ ਲਾਗੂ ਹੁੰਦੀ ਹੈ, ਇਹ ਇਕੱਲੇ-ਮਾਲਕ ਦੀ ਸਮੀਖਿਆ ਦਾ ਵਿਸ਼ਾ ਹੈ; ਇੱਥੇ ਇਹ ਨਿਆਂਇਕ ਜਾਂਚ ਬਾਰੇ ਮਾਰਗਦਰਸ਼ਨ ਵਜੋਂ ਵਰਤੀਆਂ ਗਈਆਂ ਹਨ, ਮੌਜੂਦਾ BNSS ਪਾਠ ਦੇ ਬਿਆਨ ਵਜੋਂ ਨਹੀਂ.

## ਪੱਧਰ 2 — ਕਾਨੂੰਨ ਦਾ ਵਿਦਿਆਰਥੀ: ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਨਿਆਂਇਕ ਜਾਂਚ

### E. ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਮਾਂਡ ਬਾਰੇ ਹਾਈ ਕੋਰਟ ਹਦਾਇਤਾਂ (ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B)

ਹੇਠ ਲਿਖੇ ਨੁਕਤੇ ਭਾਗ B ਦੀ ਅਧਿਕਾਰਤ PDF ਤੋਂ ਲਏ ਗਏ ਹਨ:

- **ਪੈਰਾ 2–3:** ਮੈਜਿਸਟ੍ਰੇਟ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਮਾਂਡ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਹਵਾਲਾਤ ਵਿੱਚ ਆਮ ਰਿਮਾਂਡ ਵਿਚਕਾਰ ਫ਼ਰਕ ਦਾ ਧਿਆਨ ਰੱਖਣ. ਪੁਲਿਸ ਨੂੰ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ FIR, ਜ਼ਿਮਨੀਆਂ ਅਤੇ ਹੋਰ ਲੋੜੀਂਦੇ ਕਾਗਜ਼ਾਂ ਦੀਆਂ ਨਕਲਾਂ ਰੱਖਣੀਆਂ ਹੁੰਦੀਆਂ ਹਨ; ਮੈਜਿਸਟ੍ਰੇਟ ਕੇਸ ਡਾਇਰੀਆਂ ਜਾਂ ਉਨ੍ਹਾਂ ਦੀਆਂ ਨਕਲਾਂ ਦੇ ਹਰ ਪੰਨੇ ਉੱਤੇ ਇਹ ਦਰਸਾਉਣ ਲਈ ਦਸਤਖ਼ਤ ਅਤੇ ਮਿਤੀ ਪਾਵੇਗਾ ਕਿ ਉਸ ਨੇ ਉਹ ਵੇਖੀਆਂ ਹਨ (ਸੁਧਾਈ ਪਰਚੀ ਨੰ. 10, ਮਿਤੀ 21.01.1966 ਰਾਹੀਂ ਜੋੜਿਆ ਗਿਆ).
- **ਪੈਰਾ 4:** ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਮਾਂਡ ਸਿਰਫ਼ ਅਸਲ ਲੋੜ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਦਿੱਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਜਦੋਂ ਅਰਜ਼ੀ ਵਿੱਚ ਦਿਖਾਇਆ ਜਾਵੇ ਕਿ ਇਹ ਮੰਨਣ ਦਾ ਚੰਗਾ ਕਾਰਨ ਹੈ ਕਿ ਦੋਸ਼ੀ ਜਾਇਦਾਦ ਦੱਸ ਸਕਦਾ ਹੈ ਜਾਂ ਹੋਰ ਤਰ੍ਹਾਂ ਮਾਮਲਾ ਸਪੱਸ਼ਟ ਕਰਨ ਵਿੱਚ ਪੁਲਿਸ ਦੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ.
- **ਪੈਰਾ 5:** ਹਦਾਇਤਾਂ ਉਸ ਪੁਲਿਸ ਹਿਰਾਸਤ ਤੋਂ ਸਾਵਧਾਨ ਕਰਦੀਆਂ ਹਨ ਜੋ ਸਿਰਫ਼ ਇਕਬਾਲ ਕਢਵਾਉਣ ਦੀ ਆਸ ਵਿੱਚ ਮੰਗੀ ਜਾਵੇ, ਅਤੇ ਕਹਿੰਦੀਆਂ ਹਨ ਕਿ ਮੈਜਿਸਟ੍ਰੇਟ ਰਿਮਾਂਡ ਦੇਣ ਵਿੱਚ ਬਹੁਤੀ ਤਿਆਰੀ ਦਿਖਾ ਕੇ ਇਸ ਵਿੱਚ ਮਦਦ ਨਾ ਕਰਨ.
- **ਪੈਰਾ 7:** ਪੁਲਿਸ ਹਿਰਾਸਤ ਦਾ ਹੁਕਮ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਤਸੱਲੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਕਿ ਦੋਸ਼ ਨੂੰ ਠੀਕ ਮੰਨਣ ਦੇ ਆਧਾਰ ਹਨ, ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਹਿਰਾਸਤ ਦੀ ਥਾਂ ਪੁਲਿਸ ਹਿਰਾਸਤ ਲਈ ਚੰਗੇ ਅਤੇ ਢੁਕਵੇਂ ਕਾਰਨ ਹਨ. "ਜਦੋਂ ਰਿਮਾਂਡ ਮੰਗਿਆ ਜਾਵੇ, ਵਿਅਕਤੀ ਨੂੰ ਹਮੇਸ਼ਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ."
- **ਪੈਰਾ 8:** ਸਿਧਾਂਤਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ: (i) ਪੁਲਿਸ ਹਿਰਾਸਤ ਸਿਰਫ਼ ਉਦੋਂ ਜਦੋਂ ਦੋਸ਼ੀ ਦੀ ਮੌਜੂਦਗੀ ਕਿਸੇ ਮਹੱਤਵਪੂਰਨ ਅਤੇ ਖ਼ਾਸ ਮੰਤਵ ਲਈ ਅਸਲ ਵਿੱਚ ਲੋੜੀਂਦੀ ਹੋਵੇ, ਅਤੇ ਰਿਮਾਂਡ ਮੰਗਣ ਵਾਲੇ ਅਧਿਕਾਰੀ ਦਾ ਆਮ ਬਿਆਨ ਕਿ ਦੋਸ਼ੀ ਹੋਰ ਜਾਣਕਾਰੀ ਦੇ ਸਕਦਾ ਹੈ, ਸਵੀਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ; (ii) ਮਿਆਦ ਜਿੰਨੀ ਛੋਟੀ ਹੋ ਸਕੇ ਹੋਵੇ; (iii) ਆਮ ਮਾਮਲਿਆਂ ਵਿੱਚ ਜਿੱਥੇ ਜਾਂਚ ਪੂਰੀ ਕਰਨ ਲਈ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ, ਦੋਸ਼ੀ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਹਿਰਾਸਤ ਵਿੱਚ ਰਹੇ; (iv) ਜਿੱਥੇ ਮੰਤਵ ਸਿਰਫ਼ ਕੈਦੀ ਦੇ ਬਿਆਨ ਦੀ ਤਸਦੀਕ ਹੋਵੇ, ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਹਿਰਾਸਤ; (v) ਜਿਸ ਦੋਸ਼ੀ ਨੇ ਇਕਬਾਲ ਕਰਨ ਤੋਂ ਇਨਕਾਰ ਕੀਤਾ ਜਾਂ ਪੱਖ ਤੋਂ ਅਸੰਤੋਸ਼ਜਨਕ ਬਿਆਨ ਦਿੱਤਾ, ਉਸ ਨੂੰ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਮਾਂਡ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ.
- **ਪੈਰਾ 9:** ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੇ ਕਾਰਨ ਰਿਮਾਂਡ ਹੁਕਮ ਵਿੱਚ ਦਰਜ ਕੀਤੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ.
- **ਪੈਰਾ 11:** ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸਬ-ਡਿਵੀਜ਼ਨਲ ਮੈਜਿਸਟ੍ਰੇਟ ਇਹ ਪ੍ਰਬੰਧ ਕਰਨ ਕਿ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਜਨਤਕ ਛੁੱਟੀਆਂ ਉੱਤੇ ਨਿਸ਼ਚਿਤ ਸਮੇਂ ਦਫ਼ਤਰ ਵਿੱਚ ਰਿਮਾਂਡ ਅਰਜ਼ੀਆਂ ਲਈ ਹਾਜ਼ਰ ਰਹੇ. ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਵਿੱਚ ਮੌਜੂਦਾ ਡਿਊਟੀ ਰੋਸਟਰ: **PENDING LOCAL VERIFICATION**.
- **ਪੈਰਾ 12:** ਰਿਮਾਂਡ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਦੋਸ਼ੀ ਨੂੰ ਦੱਸੇ ਕਿ ਉਹ ਮੈਜਿਸਟ੍ਰੇਟ ਹੈ ਅਤੇ ਰਿਮਾਂਡ ਮੰਗਿਆ ਗਿਆ ਹੈ, ਅਤੇ ਪੁੱਛੇ ਕਿ ਕੀ ਦੋਸ਼ੀ ਨੂੰ ਕੋਈ ਇਤਰਾਜ਼ ਹੈ; ਹੁਕਮ ਐਲਾਨ ਵੇਲੇ, ਦੋਸ਼ੀ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਲਿਖਿਆ ਜਾਵੇ. ਜੇ ਦੋਸ਼ੀ ਵਕੀਲ ਰਾਹੀਂ ਪੇਸ਼ ਹੋਣਾ ਚਾਹੇ, ਤਾਂ ਵਕੀਲ ਦੇ ਆਉਣ ਲਈ ਸਮਾਂ ਦਿੱਤਾ ਜਾਵੇ, ਅਤੇ ਬਹਿਸ ਸੁਣੇ ਜਾਣ ਤੱਕ ਆਰਜ਼ੀ ਰਿਮਾਂਡ ਦਿੱਤਾ ਜਾ ਸਕਦਾ ਹੈ. ਦੋਸ਼ੀ ਨੂੰ ਅਜਿਹੀ ਥਾਂ ਨਾ ਲਿਜਾਇਆ ਜਾਵੇ ਜੋ ਦੋਸਤਾਂ ਜਾਂ ਵਕੀਲ ਲਈ ਪਹੁੰਚ ਤੋਂ ਬਾਹਰ ਜਾਂ ਅਣਜਾਣ ਹੋਵੇ.

### F. ਸੁਰੱਖਿਆਵਾਂ ਨੂੰ ਕਾਨੂੰਨੀ-ਪਣ ਦੀ ਜਾਂਚ-ਸੂਚੀ ਵਜੋਂ ਪੜ੍ਹਨਾ

ਕਾਨੂੰਨ ਦਾ ਵਿਦਿਆਰਥੀ ਕਾਨੂੰਨੀ-ਪਣ ਦੀ ਜਾਂਚ ਨੂੰ ਚਾਰ ਸਵਾਲਾਂ ਵਿੱਚ ਤਰਤੀਬ ਦੇ ਸਕਦਾ ਹੈ:

1. **ਸ਼ਕਤੀ:** ਗ੍ਰਿਫ਼ਤਾਰੀ ਧਾਰਾ 35(1) ਦੀ ਕਿਸ ਧਾਰਾ/ਖੰਡ ਅਧੀਨ ਕੀਤੀ ਗਈ, ਅਤੇ ਜਿੱਥੇ ਲੋੜੀਂਦਾ ਸੀ ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਕੀਤੇ ਗਏ?
2. **ਨੋਟਿਸ:** ਜੇ ਧਾਰਾ 35(1) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਲੋੜੀਂਦੀ ਨਹੀਂ ਸੀ, ਤਾਂ ਕੀ ਧਾਰਾ 35(3) ਅਧੀਨ ਨੋਟਿਸ ਜਾਰੀ ਹੋਇਆ, ਅਤੇ ਕੀ ਵਿਅਕਤੀ ਨੇ ਪਾਲਣਾ ਕੀਤੀ?
3. **ਸੂਚਨਾ:** ਕੀ ਵੇਰਵੇ ਜਾਂ ਆਧਾਰ ਦੱਸੇ ਗਏ (ਧਾਰਾ 47), ਕੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ ਤਿਆਰ ਹੋਇਆ (ਧਾਰਾ 36), ਅਤੇ ਕੀ ਰਿਸ਼ਤੇਦਾਰ ਜਾਂ ਦੋਸਤ ਅਤੇ ਨਿਯੁਕਤ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਨੂੰ ਸੂਚਿਤ ਕੀਤਾ ਗਿਆ (ਧਾਰਾ 48)?
4. **ਸਮਾਂ ਅਤੇ ਸਿਹਤ:** ਕੀ ਵਿਅਕਤੀ ਸਫ਼ਰ ਨੂੰ ਛੱਡ ਕੇ ਚੌਵੀ ਘੰਟਿਆਂ ਵਿੱਚ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ (ਧਾਰਾ 58), ਅਤੇ ਕੀ ਡਾਕਟਰੀ ਜਾਂਚ ਦਰਜ ਹੋਈ (ਧਾਰਾ 53)?

## ਪੱਧਰ 3 — ਜੂਨੀਅਰ ਵਕੀਲ: ਪਹਿਲੀ ਪੇਸ਼ੀ ਦੀ ਤਿਆਰੀ

### G. ਸੁਣਵਾਈ ਤੋਂ ਪਹਿਲਾਂ

1. ਪਰਿਵਾਰ ਤੋਂ **ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਸਮਾਂ ਅਤੇ ਥਾਂ** ਪਤਾ ਕਰੋ ਅਤੇ ਬਚਾਅ ਪੱਖ ਨੂੰ ਉਪਲਬਧ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ ਅਤੇ ਕੇਸ ਕਾਗਜ਼ਾਂ ਨਾਲ ਮਿਲਾਓ.
2. **FIR ਦੇ ਵੇਰਵੇ**, ਲਗਾਈਆਂ ਧਾਰਾਵਾਂ ਅਤੇ ਵੱਧ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਪੁੱਛੋ, ਕਿਉਂਕਿ ਧਾਰਾ 35(1)(b) ਦੀ ਸੱਤ ਸਾਲ ਵਾਲੀ ਸੀਮਾ ਅਤੇ ਧਾਰਾ 187(3) ਦੀਆਂ ਸੱਠ/ਨੱਬੇ ਦਿਨ ਦੀਆਂ ਮਿਆਦਾਂ ਇਸ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀਆਂ ਹਨ.
3. ਧਾਰਾ 531(2)(a) ਅਤੇ ਲੰਬਿਤ ਤਫ਼ਤੀਸ਼ ਦੀ ਮਿਤੀ ਵਰਤ ਕੇ ਜਾਂਚੋ ਕਿ BNSS ਲਾਗੂ ਹੈ ਜਾਂ CrPC.
4. ਮੁਵੱਕਿਲ ਨੂੰ ਸਤਿਕਾਰ ਨਾਲ ਅਤੇ ਜਿੱਥੇ ਅਦਾਲਤ ਇਜਾਜ਼ਤ ਦੇਵੇ ਨਿੱਜੀ ਤੌਰ ਤੇ ਸੱਟਾਂ, ਡਾਕਟਰੀ ਜਾਂਚ, ਅਤੇ ਇਹ ਪੁੱਛੋ ਕਿ ਕੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਬਾਰੇ ਕਿਸੇ ਨੂੰ ਸੂਚਿਤ ਕੀਤਾ ਗਿਆ.
5. ਹਰ ਸੁਰੱਖਿਆ ਅਤੇ ਉਸ ਦੀ ਪਾਲਣਾ ਬਾਰੇ ਜੋ ਪਤਾ ਹੈ, ਉਸ ਦਾ ਛੋਟਾ ਲਿਖਤੀ ਨੋਟ ਤਿਆਰ ਕਰੋ. ਕੀ ਲਿਖਤੀ ਵਿਰੋਧ ਅਰਜ਼ੀ ਦਾਇਰ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਜਾਂ ਦਲੀਲਾਂ ਜ਼ਬਾਨੀ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਇਹ ਪ੍ਰੈਕਟਿਸ ਦਾ ਮਾਮਲਾ ਹੈ: **PENDING LOCAL VERIFICATION**.

### H. ਪੰਜਾਬ-ਵਿਸ਼ੇਸ਼ ਅਮਲੀ ਪ੍ਰਕਿਰਿਆ

- ਭਾਗ B ਦੀਆਂ ਹਾਈ ਕੋਰਟ ਹਦਾਇਤਾਂ ਉੱਤੇ ਭਰੋਸਾ ਕਰੋ: ਮੰਗ ਕਰੋ ਕਿ FIR ਅਤੇ ਡਾਇਰੀ ਦੀਆਂ ਨਕਲਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਰੱਖੀਆਂ ਜਾਣ (ਪੈਰਾ 3), ਦੋਸ਼ੀ ਤੋਂ ਇਤਰਾਜ਼ ਪੁੱਛੇ ਜਾਣ (ਪੈਰਾ 12(a)), ਅਤੇ ਕਾਰਨ ਦਰਜ ਕੀਤੇ ਜਾਣ (ਪੈਰਾ 9).
- ਦੱਸੋ ਕਿ ਪੁਲਿਸ ਹਿਰਾਸਤ ਅਸਲ ਲੋੜ ਅਤੇ ਖ਼ਾਸ ਮੰਤਵ ਲਈ ਹੈ, ਜਾਣਕਾਰੀ ਦੀ ਆਮ ਇੱਛਾ ਲਈ ਨਹੀਂ (ਪੈਰਾ 4 ਅਤੇ 8(i)).
- ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਧਾਰਾ 48 ਦੀ ਪਾਲਣਾ ਵਿਚਾਰਨ ਲਈ ਕਹੋ ਕਿਉਂਕਿ ਧਾਰਾ 48(4) ਮੈਜਿਸਟ੍ਰੇਟ ਉੱਤੇ ਆਪਣੀ ਤਸੱਲੀ ਕਰਨ ਦਾ ਫ਼ਰਜ਼ ਪਾਉਂਦੀ ਹੈ.
- ਸਥਾਨਕ ਪ੍ਰਬੰਧ — ਕਿਸੇ ਦਿਨ ਕਿਹੜਾ ਮੈਜਿਸਟ੍ਰੇਟ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਹੈ, ਛੁੱਟੀ ਵਾਲੇ ਦਿਨ ਬੈਠਕਾਂ, ਅਤੇ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਵਿੱਚ ਪੇਸ਼ੀ ਦੀ ਥਾਂ — **PENDING LOCAL VERIFICATION** ਹਨ. ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ ਦੀ ਵੈੱਬਸਾਈਟ ਥਾਣਾ-ਵਾਰ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਸੂਚੀ ਦਿੰਦੀ ਹੈ; ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਵੰਡ ਉੱਥੇ ਜਾਂਚੀ ਜਾਵੇ.

### I. ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦਾ ਕੰਮ-ਪ੍ਰਵਾਹ (ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਅਦਾਰਿਆਂ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਹੁੰਦੀਆਂ ਹਨ)

- **ਡਿਊਟੀ / ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ:** ਪੇਸ਼ੀ ਸੁਣਦਾ ਹੈ, ਕਾਗਜ਼ ਜਾਂਚਦਾ ਹੈ, ਹਿਰਾਸਤ ਦਾ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ ਅਤੇ ਕਾਰਨ ਦਰਜ ਕਰਦਾ ਹੈ.
- **ਰੀਡਰ:** ਕਾਗਜ਼ ਪੀਠਾਸੀਨ ਅਧਿਕਾਰੀ ਅੱਗੇ ਰੱਖਦਾ ਹੈ ਅਤੇ ਹੁਕਮ ਦਰਜ ਕਰਦਾ ਹੈ (ਆਮ ਪ੍ਰੈਕਟਿਸ; ਰਿਮਾਂਡ ਵੇਲੇ ਸਹੀ ਫ਼ਰਜ਼: **PENDING LOCAL VERIFICATION**).
- **ਅਹਿਲਮਦ:** ਅਦਾਲਤ ਦੇ ਲੰਬਿਤ ਰਿਕਾਰਡ ਰੱਖਦਾ ਹੈ.
- **ਨਾਇਬ ਕੋਰਟ:** ਆਮ ਤੌਰ ਤੇ ਅਦਾਲਤ ਨਾਲ ਜੁੜਿਆ ਪੁਲਿਸ ਕਰਮਚਾਰੀ ਸਮਝਿਆ ਜਾਂਦਾ ਹੈ; ਫ਼ਰਜ਼ **PENDING LOCAL VERIFICATION**.
- **ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਅਤੇ ਲੋਕ ਅਭਿਯੋਜਕ / ਸਹਾਇਕ ਲੋਕ ਅਭਿਯੋਜਕ:** ਅਭਿਯੋਜਨ ਵੱਲੋਂ ਰਿਮਾਂਡ ਦੀ ਮੰਗ ਅਤੇ ਕੇਸ ਕਾਗਜ਼ ਪੇਸ਼ ਕਰਦੇ ਹਨ.
- **ਡਾਕਟਰੀ ਅਧਿਕਾਰੀ:** ਧਾਰਾ 53 ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ.
- ਸੰਗਰੂਰ/ਸੁਨਾਮ ਵਿੱਚ ਸਹੀ ਡੈਸਕ ਅਤੇ ਸਮਾਂ: **PENDING LOCAL VERIFICATION**.

### P. ਰਿਮਾਂਡ ਸੁਣਵਾਈ ਦਾ ਪ੍ਰਵਾਹ ਚਿੱਤਰ

~~~
ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ (ਧਾਰਾ 35 BNSS)
        |
        v
ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ (ਧਾਰਾ 36) · ਆਧਾਰ ਦੱਸੇ ਗਏ (ਧਾਰਾ 47)
· ਰਿਸ਼ਤੇਦਾਰ/ਦੋਸਤ + ਨਿਯੁਕਤ ਅਧਿਕਾਰੀ ਨੂੰ ਸੂਚਨਾ (ਧਾਰਾ 48)
· ਡਾਕਟਰੀ ਜਾਂਚ (ਧਾਰਾ 53)
        |
        v
ਸਫ਼ਰ ਛੱਡ ਕੇ 24 ਘੰਟਿਆਂ ਅੰਦਰ (ਧਾਰਾ 58)?
        |
        v
ਤਫ਼ਤੀਸ਼ ਪੂਰੀ ਨਹੀਂ -> ਦੋਸ਼ੀ ਡਾਇਰੀ ਇੰਦਰਾਜਾਂ ਦੀ ਨਕਲ ਸਮੇਤ
ਨਜ਼ਦੀਕੀ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਭੇਜਿਆ ਗਿਆ (ਧਾਰਾ 187(1))
        |
        v
ਮੈਜਿਸਟ੍ਰੇਟ: ਕਾਗਜ਼ ਪੇਸ਼ (FIR, ਡਾਇਰੀਆਂ) -> ਦੋਸ਼ੀ ਨੂੰ ਦੱਸਿਆ ਗਿਆ
ਕਿ ਰਿਮਾਂਡ ਮੰਗਿਆ ਗਿਆ ਹੈ ਅਤੇ ਇਤਰਾਜ਼ ਪੁੱਛੇ ਗਏ (ਜਿਲਦ III ਅਧਿ. 11-B, ਪੈਰਾ 3, 12)
        |
        +--> ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਈ (ਜਿੱਥੇ ਇਜਾਜ਼ਤ ਹੋਵੇ)
        |
        +--> ਨਿਆਂਇਕ ਹਿਰਾਸਤ
        |
        +--> ਪੁਲਿਸ ਹਿਰਾਸਤ: ਸਿਰਫ਼ ਜੇ ਜਾਇਜ਼ ਹੋਵੇ; ਕਾਰਨ ਦਰਜ
             (ਧਾਰਾ 187(7); ਜਿਲਦ III ਅਧਿ. 11-B, ਪੈਰਾ 7-9)
        |
        v
ਬਾਅਦ ਦੀਆਂ ਪੇਸ਼ੀਆਂ / ਵਾਧਾ; 60/90 ਦਿਨ ਮੁੱਕਣ ਉੱਤੇ
ਜ਼ਮਾਨਤ ਦਿੱਤੀ ਜਾਵੇ ਤਾਂ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ (ਧਾਰਾ 187(3))
~~~

## J. ਅਮਲੀ ਦਸਤਾਵੇਜ਼ ਜਾਂਚ-ਸੂਚੀ

**ਕਾਨੂੰਨੀ ਤੌਰ ਤੇ ਲੋੜੀਂਦੀਆਂ ਚੀਜ਼ਾਂ (ਪ੍ਰਾਪਤ ਪਾਠਾਂ ਤੋਂ):**

- ਦੋਸ਼ੀ ਨਾਲ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀਆਂ ਡਾਇਰੀ ਇੰਦਰਾਜਾਂ ਦੀ ਨਕਲ (ਧਾਰਾ 187(1) BNSS).
- ਧਾਰਾ 35(1)(b) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ, ਜਾਂ ਗ੍ਰਿਫ਼ਤਾਰ ਨਾ ਕਰਨ, ਲਈ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਵੱਲੋਂ ਦਰਜ ਲਿਖਤੀ ਕਾਰਨ.
- ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋਰੰਡਮ (ਧਾਰਾ 36(b)).
- ਗ੍ਰਿਫ਼ਤਾਰੀ ਬਾਰੇ ਕਿਸ ਨੂੰ ਸੂਚਿਤ ਕੀਤਾ ਗਿਆ, ਇਸ ਦੀ ਇੰਦਰਾਜ (ਧਾਰਾ 48(3)).
- ਡਾਕਟਰੀ ਜਾਂਚ ਰਿਕਾਰਡ (ਧਾਰਾ 53(2)).
- ਪੁਲਿਸ ਹਿਰਾਸਤ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਦਰਜ ਕਾਰਨ (ਧਾਰਾ 187(7)).

**ਪ੍ਰੈਕਟਿਸ ਵਿੱਚ ਆਮ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ (ਕਿਸੇ ਪ੍ਰਾਪਤ ਨਿਯਮ ਵੱਲੋਂ ਲਾਜ਼ਮੀ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ):**

- ਪੇਸ਼ੀ ਮੈਮੋ / ਵਕਾਲਤਨਾਮਾ.
- ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਲਿਖਤੀ ਵਿਰੋਧ.
- ਜਿੱਥੇ ਸੱਟ ਦਾ ਦੋਸ਼ ਹੋਵੇ, ਦੁਬਾਰਾ ਡਾਕਟਰੀ ਜਾਂਚ ਦੀ ਬੇਨਤੀ (ਧਾਰਾ 53(1) ਦੀ ਸ਼ਰਤ ਇੱਕ ਹੋਰ ਜਾਂਚ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ ਜੇ ਡਾਕਟਰੀ ਅਧਿਕਾਰੀ ਜ਼ਰੂਰੀ ਸਮਝੇ).
- ਜੇ ਉਪਲਬਧ ਹੋਣ, ਧਾਰਾ 35(3) ਦੇ ਕਿਸੇ ਨੋਟਿਸ ਅਤੇ ਪਾਲਣਾ ਦੇ ਸਬੂਤ ਦੀਆਂ ਨਕਲਾਂ.

ਸੰਗਰੂਰ/ਸੁਨਾਮ ਵਿੱਚ ਸਥਾਨਕ ਫਾਰਮੈਟ ਅਤੇ ਕਾਊਂਟਰ ਪ੍ਰਥਾਵਾਂ: **PENDING LOCAL VERIFICATION**.

## K. ਕਾਲਪਨਿਕ ਵਿਦਿਅਕ ਡਰਾਫਟਿੰਗ ਨਮੂਨਾ

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** ਹੇਠਾਂ ਸਾਰੇ ਨਾਂ, ਨੰਬਰ ਅਤੇ ਮਿਤੀਆਂ ਸਿਖਲਾਈ ਲਈ ਘੜੇ ਗਏ ਹਨ.

### K.1 ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਕਰਨ ਵਾਲੀ ਕਾਲਪਨਿਕ ਅਰਜ਼ੀ

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

ਕਾਲਪਨਿਕ ਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਅਦਾਲਤ, ਸੁਨਾਮ (ਸਿਖਲਾਈ)
ਰਾਜ ਬਨਾਮ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ "B"
FIR ਨੰ. 000/2026 (ਕਾਲਪਨਿਕ), ਥਾਣਾ ਕਾਲਪਨਿਕ, ਧਾਰਾਵਾਂ: ਕਾਲਪਨਿਕ

ਦੋਸ਼ੀ ਵੱਲੋਂ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦਾ ਵਿਰੋਧ ਕਰਨ ਅਤੇ ਨਿਆਂਇਕ ਹਿਰਾਸਤ / ਜ਼ਮਾਨਤ
ਉੱਤੇ ਵਿਚਾਰ ਕਰਨ ਦੀ ਬੇਨਤੀ ਵਾਲੀ ਅਰਜ਼ੀ

ਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:

1. ਕਿ ਬਿਨੈਕਾਰ ਨੂੰ 00.00.2026 ਨੂੰ ਲਗਭਗ 00:00 ਵਜੇ (ਕਾਲਪਨਿਕ) ਗ੍ਰਿਫ਼ਤਾਰ ਕੀਤਾ ਗਿਆ ਅਤੇ ਅੱਜ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ.
2. ਕਿ ਕਥਿਤ ਅਪਰਾਧ ਸੱਤ ਸਾਲ ਤੱਕ ਦੀ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਹੈ, ਅਤੇ ਧਾਰਾ 35(1)(b) BNSS ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਲੋੜ ਦੇ ਕੋਈ ਲਿਖਤੀ ਕਾਰਨ ਬਿਨੈਕਾਰ ਨੂੰ ਨਹੀਂ ਦਿਖਾਏ ਗਏ.
3. ਕਿ ਧਾਰਾ 47 BNSS ਅਨੁਸਾਰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਵੇਰਵੇ ਜਾਂ ਆਧਾਰ ਬਿਨੈਕਾਰ ਨੂੰ ਨਹੀਂ ਦੱਸੇ ਗਏ. [ਸਿਖਲਾਈ ਲਈ ਕਾਲਪਨਿਕ ਦਾਅਵਾ.]
4. ਕਿ ਬਿਨੈਕਾਰ ਦੇ ਕਿਸੇ ਰਿਸ਼ਤੇਦਾਰ ਜਾਂ ਦੋਸਤ ਨੂੰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਅਤੇ ਹਿਰਾਸਤ ਦੀ ਥਾਂ ਬਾਰੇ ਸੂਚਿਤ ਨਹੀਂ ਕੀਤਾ ਗਿਆ (ਧਾਰਾ 48 BNSS). [ਕਾਲਪਨਿਕ ਦਾਅਵਾ.]
5. ਕਿ ਬਿਨੈਕਾਰ ਖੱਬੀ ਗੁੱਟ ਵਿੱਚ ਦਰਦ ਦੀ ਸ਼ਿਕਾਇਤ ਕਰਦਾ ਹੈ ਅਤੇ ਬੇਨਤੀ ਕਰਦਾ ਹੈ ਕਿ ਧਾਰਾ 53 BNSS ਅਧੀਨ ਡਾਕਟਰੀ ਜਾਂਚ ਰਿਕਾਰਡ ਇਸ ਅਦਾਲਤ ਅੱਗੇ ਰੱਖਿਆ ਜਾਵੇ.
6. ਕਿ ਰਿਮਾਂਡ ਦੀ ਮੰਗ ਸਿਰਫ਼ ਇਹ ਕਹਿੰਦੀ ਹੈ ਕਿ ਬਿਨੈਕਾਰ "ਹੋਰ ਜਾਣਕਾਰੀ ਦੇ ਸਕਦਾ ਹੈ", ਬਿਨਾਂ ਕਿਸੇ ਖ਼ਾਸ ਮੰਤਵ ਦੇ.
7. ਪ੍ਰਾਰਥਨਾ: ਬੇਨਤੀ ਹੈ ਕਿ ਪੁਲਿਸ ਹਿਰਾਸਤ ਤੋਂ ਇਨਕਾਰ ਕੀਤਾ ਜਾਵੇ; ਕਿ ਇਹ ਅਦਾਲਤ ਧਾਰਾ 35, 47 ਅਤੇ 48 BNSS ਦੀ ਪਾਲਣਾ ਬਾਰੇ ਸਥਿਤੀ ਦਰਜ ਕਰੇ; ਅਤੇ ਕਿ ਕਾਨੂੰਨ ਅਨੁਸਾਰ ਬਿਨੈਕਾਰ ਨੂੰ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਜਾਂ ਜ਼ਮਾਨਤ ਲਈ ਵਿਚਾਰਿਆ ਜਾਵੇ.

ਦੋਸ਼ੀ ਦਾ ਕਾਲਪਨਿਕ ਵਕੀਲ
ਸਥਾਨ: ਸੁਨਾਮ (ਕਾਲਪਨਿਕ)      ਮਿਤੀ: 00.00.2026
~~~

ਪੈਰਾ-ਵਾਰ ਵਿਆਖਿਆ:

- ਸਿਰਲੇਖ ਅਦਾਲਤ ਅਤੇ ਮਾਮਲੇ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ; ਸਾਰੇ ਵੇਰਵੇ ਕਾਲਪਨਿਕ ਹਨ.
- ਪੈਰਾ 1 ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਸਮਾਂ ਤੈਅ ਕਰਦਾ ਹੈ, ਜੋ ਧਾਰਾ 58 ਦੀ ਚੌਵੀ ਘੰਟਿਆਂ ਵਾਲੀ ਸੀਮਾ ਲਈ ਮਹੱਤਵਪੂਰਨ ਹੈ.
- ਪੈਰਾ 2 ਸੱਤ ਸਾਲ ਤੱਕ ਦੇ ਅਪਰਾਧਾਂ ਲਈ ਧਾਰਾ 35(1)(b) ਦੀ ਲਿਖਤੀ ਕਾਰਨਾਂ ਵਾਲੀ ਲੋੜ ਵਰਤਦਾ ਹੈ.
- ਪੈਰਾ 3 ਧਾਰਾ 47 ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ, ਜੋ ਆਧਾਰ "communicate" ਕਰਨ ਦੀ ਲੋੜ ਰੱਖਦੀ ਹੈ; ਇਹ ਜਾਣ-ਬੁੱਝ ਕੇ ਇਹ ਦਾਅਵਾ ਨਹੀਂ ਕਰਦਾ ਕਿ ਧਾਰਾ ਲਿਖਤੀ ਰੂਪ ਦੀ ਲੋੜ ਰੱਖਦੀ ਹੈ.
- ਪੈਰਾ 4 ਧਾਰਾ 48 ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ; ਧਾਰਾ 48(4) ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ ਫ਼ਰਜ਼ ਹੈ ਕਿ ਉਹ ਉਪ-ਧਾਰਾ (2) ਅਤੇ (3) ਦੀ ਪਾਲਣਾ ਬਾਰੇ ਆਪਣੀ ਤਸੱਲੀ ਕਰੇ.
- ਪੈਰਾ 5 ਧਾਰਾ 53 ਅਧੀਨ ਡਾਕਟਰੀ ਰਿਕਾਰਡ ਵਰਤਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਸੱਟਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਲੱਗਭੱਗ ਸਮਾਂ ਦਰਜ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ.
- ਪੈਰਾ 6 ਹਾਈ ਕੋਰਟ ਦੀ ਉਸ ਹਦਾਇਤ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ ਕਿ ਆਮ ਬਿਆਨ ਕਿ ਦੋਸ਼ੀ ਹੋਰ ਜਾਣਕਾਰੀ ਦੇ ਸਕਦਾ ਹੈ, ਸਵੀਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ (ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B, ਪੈਰਾ 8(i)).
- ਪ੍ਰਾਰਥਨਾ ਕਾਰਨ ਦਰਜ ਕਰਨ ਦੀ ਬੇਨਤੀ ਕਰਦੀ ਹੈ; ਇਹ ਕੋਈ ਆਪਣੇ-ਆਪ ਹੋਣ ਵਾਲਾ ਨਤੀਜਾ ਨਹੀਂ ਦੱਸਦੀ, ਜੋ ਅਦਾਲਤ ਅਤੇ ਇੱਥੇ ਤਸਦੀਕ ਨਾ ਹੋਏ ਅਧਿਕਾਰਾਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰੇਗਾ.

## L. ਤਸਦੀਕਸ਼ੁਦਾ ਨਿਆਂਇਕ ਅਥਾਰਿਟੀਆਂ

**VERIFICATION PENDING — ਅਧਿਕਾਰਤ ਮੁੱਢਲੇ ਫ਼ੈਸਲੇ ਦੀ ਪ੍ਰਾਪਤੀ ਬਾਕੀ.** ਇਸ ਵਾਰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਕਾਨੂੰਨੀ ਜਾਇਜ਼ਤਾ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ, ਧਾਰਾ 41/41A CrPC ਜਾਂ ਧਾਰਾ 35 BNSS ਦੀ ਜਾਂਚ-ਸੂਚੀ, ਜਾਂ ਧਾਰਾ 167 CrPC ਜਾਂ ਧਾਰਾ 187 BNSS ਅਧੀਨ ਰਿਮਾਂਡ ਜਾਂਚ ਬਾਰੇ ਕੋਈ ਸੁਪਰੀਮ ਕੋਰਟ ਜਾਂ ਹਾਈ ਕੋਰਟ ਫ਼ੈਸਲਾ ਅਧਿਕਾਰਤ ਸਰੋਤ (sci.gov.in, scr.sci.gov.in ਜਾਂ judgments.ecourts.gov.in) ਤੋਂ ਡਾਊਨਲੋਡ ਅਤੇ ਤਸਦੀਕ ਨਹੀਂ ਕੀਤਾ ਗਿਆ. ਇਸ ਲਈ ਕਿਸੇ ਫ਼ੈਸਲੇ ਦਾ ਨਾਂ, ਹਵਾਲਾ, ਕੇਸ ਨੰਬਰ ਜਾਂ ਪੈਰਾ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ. ਪਹਿਲੇ ਸੰਖੇਪ ਡਰਾਫਟ ਦੇ ਕੇਸ-ਕਾਨੂੰਨ ਹਵਾਲੇ ਅੱਗੇ ਨਹੀਂ ਲਿਆਂਦੇ ਗਏ. ਫ਼ੈਸਲੇ ਸਿਰਫ਼ ਅਧਿਕਾਰਤ ਪ੍ਰਾਪਤੀ ਅਤੇ ਇਕੱਲੇ-ਮਾਲਕ ਦੀ ਤਸਦੀਕ ਤੋਂ ਬਾਅਦ ਪੂਰੇ ਮੈਟਾਡਾਟਾ (ਸਿਰਲੇਖ, ਅਦਾਲਤ, ਕੇਸ ਨੰਬਰ, ਮਿਤੀ, ਕੋਰਮ, ਬੈਂਚ ਦੀ ਗਿਣਤੀ, ਅਧਿਕਾਰਤ URL, ਤਸਦੀਕਸ਼ੁਦਾ ਪੈਰੇ, ਅਨੁਪਾਤ ਅਤੇ ਅਮਲੀ ਵਰਤੋਂ) ਨਾਲ ਜੋੜੇ ਜਾਣਗੇ. ਕਿਸੇ ਮਿਸਾਲ ਨੂੰ good law ਵਜੋਂ ਵਰਗੀਕ੍ਰਿਤ ਨਹੀਂ ਕੀਤਾ ਗਿਆ.

## ਪੱਧਰ 4 — ਪ੍ਰੈਕਟਿਸ ਕਰਨ ਵਾਲਾ ਵਕੀਲ: ਇਤਰਾਜ਼ ਅਤੇ ਰਣਨੀਤੀ

### M. ਅਮਲੀ ਸਥਿਤੀਆਂ (SYNTHETIC ਸਿਖਲਾਈ ਦ੍ਰਿਸ਼)

**ਦ੍ਰਿਸ਼ 1 (ਸਿੱਧਾ, SYNTHETIC):** ਸੁਨਾਮ ਦੇ ਕਾਲਪਨਿਕ ਮਾਮਲੇ ਵਿੱਚ ਪੰਜ ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲਾ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਧਾਰਾ 35(3) ਅਧੀਨ ਕਿਸੇ ਨੋਟਿਸ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਪੁਲਿਸ "ਪੁੱਛਗਿੱਛ ਲਈ" ਸੱਤ ਦਿਨ ਦੀ ਪੁਲਿਸ ਹਿਰਾਸਤ ਮੰਗਦੀ ਹੈ. ਸਿਖਲਾਈ ਪਹੁੰਚ: ਜਾਂਚੋ ਕਿ ਧਾਰਾ 35(1) ਦਾ ਕਿਹੜਾ ਖੰਡ ਵਰਤਿਆ ਗਿਆ ਅਤੇ ਲਿਖਤੀ ਕਾਰਨ ਹਨ ਜਾਂ ਨਹੀਂ; ਪੁੱਛੋ ਕਿ ਕੀ ਨੋਟਿਸ ਜਾਰੀ ਹੋਇਆ; ਅਸਲ ਲੋੜ ਅਤੇ ਖ਼ਾਸ ਮੰਤਵ ਬਾਰੇ ਭਾਗ B ਦੇ ਪੈਰਾ 4 ਅਤੇ 8(i) ਦਾ ਹਵਾਲਾ ਦਿਓ; ਧਾਰਾ 187(7) ਅਧੀਨ ਕਾਰਨ ਦਰਜ ਕਰਨ ਦੀ ਬੇਨਤੀ ਕਰੋ.

**ਦ੍ਰਿਸ਼ 2 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** 65 ਸਾਲ ਦਾ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਤਿੰਨ ਸਾਲ ਤੋਂ ਘੱਟ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰ ਹੁੰਦਾ ਹੈ. ਸਿਖਲਾਈ ਪਹੁੰਚ: ਧਾਰਾ 35(7) ਜਾਂਚੋ — ਕੀ DSP ਰੈਂਕ ਤੋਂ ਘੱਟ ਨਾ ਰੱਖਣ ਵਾਲੇ ਅਧਿਕਾਰੀ ਦੀ ਪਹਿਲਾਂ ਇਜਾਜ਼ਤ ਲਈ ਗਈ; ਡਾਕਟਰੀ ਰਿਕਾਰਡ ਜਾਂਚੋ; ਚੌਵੀ ਘੰਟਿਆਂ ਦੀ ਸਮਾਂ-ਸੀਮਾ ਜਾਂਚੋ.

**ਦ੍ਰਿਸ਼ 3 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਲੰਬਿਤ ਕਾਲਪਨਿਕ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਉਸ ਮਿਤੀ ਤੋਂ ਬਾਅਦ ਗ੍ਰਿਫ਼ਤਾਰੀ ਹੁੰਦੀ ਹੈ. ਸਿਖਲਾਈ ਪਹੁੰਚ: ਧਾਰਾ 531(2)(a) ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ; ਅਧਿਕਾਰਤ ਪਾਠ ਅਤੇ ਕਿਸੇ ਬੰਧਨਕਾਰੀ ਅਥਾਰਿਟੀ ਦੀ ਜਾਂਚ ਤੋਂ ਬਿਨਾਂ ਇਹ ਨਾ ਮੰਨੋ ਕਿ ਕੋਈ ਇੱਕ ਸੰਹਿਤਾ ਲਾਗੂ ਹੈ, ਜੋ ਇਸ ਸੰਕ੍ਰਮਣ ਸਵਾਲ ਲਈ **VERIFICATION PENDING** ਹੈ.

**ਦ੍ਰਿਸ਼ 4 (ਗੁੰਝਲਦਾਰ, SYNTHETIC):** ਪਹਿਲਾਂ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ ਤੋਂ ਬਾਅਦ, ਸੱਠ ਦਿਨ ਦੀ ਮਿਆਦ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ, ਦੁਬਾਰਾ ਪੁਲਿਸ ਹਿਰਾਸਤ ਮੰਗੀ ਜਾਂਦੀ ਹੈ. ਸਿਖਲਾਈ ਪਹੁੰਚ: ਧਾਰਾ 187(2) ਦੇ "ਹਿੱਸਿਆਂ ਵਿੱਚ, ਸ਼ੁਰੂਆਤੀ ਚਾਲੀ ਜਾਂ ਸੱਠ ਦਿਨਾਂ ਦੌਰਾਨ ਕਿਸੇ ਵੀ ਸਮੇਂ" ਸ਼ਬਦ ਪੜ੍ਹੋ; CrPC ਸਥਿਤੀ ਨਾਲ ਤੁਲਨਾ ਕਰੋ; ਭਾਗ B ਦਾ ਪੈਰਾ 7 ਜਾਂਚੋ ਕਿ ਦੋਸ਼ੀ ਜਿੰਨਾ ਲੰਮਾ ਹਿਰਾਸਤ ਵਿੱਚ ਰਿਹਾ ਹੋਵੇ ਓਨੇ ਮਜ਼ਬੂਤ ਆਧਾਰ ਚਾਹੀਦੇ ਹਨ. ਅਦਾਲਤਾਂ ਵੱਲੋਂ BNSS ਦੇ ਸ਼ਬਦਾਂ ਦੀ ਸਹੀ ਵਿਆਖਿਆ **VERIFICATION PENDING** ਹੈ.

### N. ਆਮ ਗਲਤੀਆਂ ਅਤੇ ਸਹੀ ਤਰੀਕਾ

- ਰਿਮਾਂਡ ਨੂੰ ਰਸਮੀ ਕਾਰਵਾਈ ਸਮਝਣਾ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਸਮਾਂ ਨਾ ਜਾਂਚਣਾ.
- ਇਹ ਕਹਿਣਾ ਕਿ ਧਾਰਾ 47 "ਲਿਖਤੀ" ਆਧਾਰ ਮੰਗਦੀ ਹੈ, ਜਿਵੇਂ ਧਾਰਾ ਨੇ ਇਹ ਸ਼ਬਦ ਵਰਤਿਆ ਹੋਵੇ; ਅਸਲ ਸ਼ਬਦ "communicate" ਦਾ ਹਵਾਲਾ ਦਿਓ ਅਤੇ ਹੋਰ ਕਿਸੇ ਲੋੜ ਨੂੰ ਬਾਕੀ ਵਜੋਂ ਨਿਸ਼ਾਨਬੱਧ ਰੱਖੋ.
- ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ ਦੇ ਧਾਰਾ 58 ਪਾਠ ਉੱਤੇ ਇਹ ਵੇਖੇ ਬਿਨਾਂ ਭਰੋਸਾ ਕਰਨਾ ਕਿ ਉਹ ਧਾਰਾ 59 ਨੂੰ ਦੁਹਰਾਉਂਦਾ ਹੈ; ਗਜ਼ਟ ਪਾਠ ਵਰਤੋ.
- ਇਹ ਮੰਨ ਲੈਣਾ ਕਿ ਪੁਰਾਣਾ ਪੰਦਰਾਂ ਦਿਨ ਵਾਲਾ ਨਿਯਮ ਨਹੀਂ ਬਦਲਿਆ; ਧਾਰਾ 187(2) BNSS ਪੜ੍ਹੋ.
- ਕੇਸ ਡਾਇਰੀ ਨੂੰ ਹੱਕ ਵਜੋਂ ਦੇਖਣ ਦੀ ਮੰਗ ਕਰਨਾ; ਧਾਰਾ 192(5) ਦੋਸ਼ੀ ਦੀ ਪਹੁੰਚ ਸੀਮਤ ਕਰਦੀ ਹੈ.
- ਤਸਦੀਕ ਨਾ ਹੋਈ ਸਥਾਨਕ ਪ੍ਰਥਾ ਨੂੰ ਨਿਯਮ ਵਜੋਂ ਪੇਸ਼ ਕਰਨਾ.

### O. ਅਮਲੀ ਵਕਾਲਤ ਮਾਰਗਦਰਸ਼ਨ

ਸਿਰਫ਼ ਵਿਦਿਅਕ ਮਾਰਗਦਰਸ਼ਨ, ਕੇਸ-ਵਿਸ਼ੇਸ਼ ਸਲਾਹ ਨਹੀਂ: ਸੰਖੇਪ ਅਤੇ ਤਰਤੀਬਵਾਰ ਰਹੋ; ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਕਾਨੂੰਨੀ ਜਾਇਜ਼ਤਾ ਨੂੰ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਲੋੜ ਤੋਂ ਵੱਖ ਰੱਖੋ; ਜਿੱਥੇ ਦਿਖਾਈ ਦੇਵੇ, ਅਦਾਲਤ ਨੂੰ ਗੈਰ-ਪਾਲਣਾ ਦਰਜ ਕਰਨ ਲਈ ਕਹੋ; ਹੁਕਮਾਂ ਦੀਆਂ ਨਕਲਾਂ ਰੱਖੋ; ਅਤੇ ਮੁਵੱਕਿਲ ਨੂੰ ਜ਼ਮਾਨਤ ਵਰਗੇ ਅਗਲੇ ਕਦਮਾਂ ਬਾਰੇ ਤੱਥਾਂ ਸਹਿਤ ਦੱਸੋ, ਜੋ ਮੋਡੀਊਲ 2 ਵਿੱਚ ਹੈ. ਕਿਸੇ ਉਪਬੰਧ ਉੱਤੇ ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਮੇਸ਼ਾ ਮੌਜੂਦਾ ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚੋ.

## ਪੱਧਰ 5 — ਉੱਨਤ ਖੋਜ

### Q. ਖੋਜ ਅਭਿਆਸ ਅਤੇ ਦੁਹਰਾਈ

1. ਧਾਰਾ 167(2) CrPC ਅਤੇ ਧਾਰਾ 187(2) BNSS ਦੀ ਸ਼ਬਦ-ਦਰ-ਸ਼ਬਦ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਹਰ ਫ਼ਰਕ ਦੱਸੋ.
2. ਪਤਾ ਲਗਾਓ ਕਿ ਭਾਗ B ਦੀਆਂ ਹਾਈ ਕੋਰਟ ਹਦਾਇਤਾਂ, ਜੋ ਪੁਰਾਣੀ ਸੰਹਿਤਾ ਦੀਆਂ ਧਾਰਾ 167 ਅਤੇ 344 ਦਾ ਹਵਾਲਾ ਦਿੰਦੀਆਂ ਹਨ, BNSS ਉਪਬੰਧਾਂ ਨਾਲ ਕਿਵੇਂ ਮੇਲ ਖਾਂਦੀਆਂ ਹਨ; ਅਨਿਸ਼ਚਿਤਤਾਵਾਂ ਦਰਜ ਕਰੋ.
3. sci.gov.in ਜਾਂ scr.sci.gov.in ਤੋਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆਵਾਂ ਅਤੇ ਰਿਮਾਂਡ ਜਾਂਚ ਬਾਰੇ ਅਧਿਕਾਰਤ ਸੁਪਰੀਮ ਕੋਰਟ ਫ਼ੈਸਲੇ ਪ੍ਰਾਪਤ ਕਰੋ ਅਤੇ ਪੂਰੇ ਮੈਟਾਡਾਟਾ ਰਿਕਾਰਡ ਤਿਆਰ ਕਰੋ; ਉਦੋਂ ਤੱਕ **VERIFICATION PENDING** ਲਿਖੋ.
4. ਸੰਵਿਧਾਨ ਦੇ ਅਨੁਛੇਦ 22 ਦਾ ਅਧਿਕਾਰਤ ਪਾਠ ਪ੍ਰਾਪਤ ਕਰੋ ਅਤੇ ਉਸ ਦੀਆਂ ਸੁਰੱਖਿਆਵਾਂ ਦਰਜ ਕਰੋ.
5. ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਲਈ ਮੌਜੂਦਾ ਥਾਣਾ-ਵਾਰ ਮੈਜਿਸਟ੍ਰੇਟ ਵੰਡ ਜਾਂਚੋ ਅਤੇ ਜਾਂਚ ਦੀ ਮਿਤੀ ਦਰਜ ਕਰੋ.

ਛੋਟੇ ਦੁਹਰਾਈ ਸਵਾਲ: ਧਾਰਾ 58 ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਸੀਮਾ ਕੀ ਹੈ? ਧਾਰਾ 187(7) ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਕੀ ਦਰਜ ਕਰਨਾ ਹੁੰਦਾ ਹੈ? ਧਾਰਾ 48(1) ਅਧੀਨ ਰਿਸ਼ਤੇਦਾਰ ਜਾਂ ਦੋਸਤ ਤੋਂ ਇਲਾਵਾ ਕਿਸ ਨੂੰ ਸੂਚਿਤ ਕਰਨਾ ਹੁੰਦਾ ਹੈ?

## R. ਹਵਾਲੇ ਅਤੇ ਤਸਦੀਕ ਰਿਕਾਰਡ

- BNSS 2023, ਭਾਰਤ ਦਾ ਗਜ਼ਟ ਅਸਾਧਾਰਨ, CG-DL-E-25122023-250884: https://egazette.gov.in/WriteReadData/2023/250884.pdf (ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ ਰਾਹੀਂ) — ਪ੍ਰਾਪਤ; ਧਾਰਾ 35, 36, 47, 48, 53, 57, 58, 187, 192, 531 ਪੜ੍ਹੀਆਂ.
- BNSS 2023, ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ: https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ ਰਾਹੀਂ) — ਪ੍ਰਾਪਤ; ਧਾਰਾ 58 ਪਾਠ ਦੀ ਗੜਬੜੀ ਦਰਜ; ਲਾਗੂ ਹੋਣ ਦਾ ਫੁੱਟਨੋਟ 1 ਜੁਲਾਈ 2024.
- CrPC 1973, ਇੰਡੀਆ ਕੋਡ ਸੰਕਲਨ: https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (ਇੰਟਰਨੈੱਟ ਆਰਕਾਈਵ ਕਾਪੀ ਰਾਹੀਂ) — ਪ੍ਰਾਪਤ.
- ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼, ਜਿਲਦ III, ਅਧਿਆਇ 11, ਭਾਗ B: https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf — ਪ੍ਰਾਪਤ.
- ਭਾਰਤ ਦਾ ਸੰਵਿਧਾਨ, ਅਨੁਛੇਦ 22 — **VERIFICATION PENDING**.
- ਫ਼ੈਸਲੇ — **VERIFICATION PENDING — ਅਧਿਕਾਰਤ ਮੁੱਢਲੇ ਫ਼ੈਸਲੇ ਦੀ ਪ੍ਰਾਪਤੀ ਬਾਕੀ.**
- **ਤਸਦੀਕ ਦੀ ਮਿਤੀ:** 20 ਦਸੰਬਰ 2026.
- **ਅਧਿਕਾਰ ਖੇਤਰ:** ਭਾਰਤ / ਪੰਜਾਬ / ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡਵੀਜ਼ਨ / ਸੁਨਾਮ ਸਬ-ਡਵੀਜ਼ਨ.
- **ਸਥਿਤੀ:** ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.
- **ਬਾਕੀ ਤਸਦੀਕ ਮੁੱਦੇ:** ਅਨੁਛੇਦ 22 ਦਾ ਪਾਠ; ਸਾਰੇ ਫ਼ੈਸਲੇ; ਪੁਰਾਣੀ ਸੰਹਿਤਾ ਵਾਲੀਆਂ ਹਾਈ ਕੋਰਟ ਹਦਾਇਤਾਂ ਦਾ BNSS ਨਾਲ ਮੇਲ; ਧਾਰਾ 187(2) ਦੇ "ਹਿੱਸਿਆਂ ਵਿੱਚ" ਦੀ ਨਿਆਂਇਕ ਵਿਆਖਿਆ; ਸੰਕ੍ਰਮਣ ਸਵਾਲ; ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਰੋਸਟਰ ਅਤੇ ਸਥਾਨਕ ਪ੍ਰਥਾਵਾਂ; ਪੰਜਾਬੀ ਅਤੇ ਹਿੰਦੀ ਦੀ ਮੂਲ-ਭਾਸ਼ੀ ਸੰਪਾਦਕੀ ਸਮੀਖਿਆ. ਪੰਜਾਬੀ ਅਤੇ ਹਿੰਦੀ ਰੂਪ ਵਿਦਿਅਕ ਅਨੁਵਾਦ ਹਨ.`,
        contentHi: `> **ड्राफ्ट — विधिक सत्यापन लंबित (Draft — Legal Verification Pending).** यह अध्याय 20 दिसंबर 2026 को तैयार किया गया शैक्षिक ड्राफ्ट है। यह एकमात्र-स्वामी (Sole-Owner) की विधिक समीक्षा और प्रकाशन स्वीकृति की प्रतीक्षा में है। यह कानूनी सलाह नहीं है और किसी चल रहे मामले के लिए इस पर भरोसा न किया जाए। (अंग्रेज़ी से शैक्षिक अनुवाद।)

## स्तर 1 — शुरुआती: जब गिरफ्तार व्यक्ति पहली बार पेश होता है

जब पुलिस किसी व्यक्ति को बिना वारंट गिरफ्तार करती है, तो वह उसे अपनी हिरासत में जितना चाहे नहीं रख सकती। कानून चौबीस घंटे की अधिकतम अवधि तय करता है, जिसमें मजिस्ट्रेट के न्यायालय तक की यात्रा का समय शामिल नहीं है (धारा 58 BNSS)। यदि अन्वेषण इस समय में पूरा नहीं हो सकता, तो पुलिस को गिरफ्तार व्यक्ति को केस डायरी की प्रविष्टियों की प्रति के साथ निकटतम मजिस्ट्रेट के पास भेजना होता है (धारा 187(1) BNSS)।

इस **प्रथम पेशी** पर मजिस्ट्रेट तय करता है कि आगे क्या होगा। सरल शब्दों में संभावित परिणाम ये हैं:

- व्यक्ति को रिहा किया जाता है (उदाहरण के लिए जमानत पर, जहाँ कानून अनुमति देता है);
- व्यक्ति को **न्यायिक हिरासत (judicial custody)** में भेजा जाता है (न्यायालय के नियंत्रण में जेल या अन्य प्राधिकृत स्थान);
- यदि मजिस्ट्रेट संतुष्ट हो कि आधार हैं और कारण दर्ज करे, तो व्यक्ति को सीमित अवधि के लिए **पुलिस हिरासत (police custody)** में भेजा जाता है।

**पुलिस रिमांड** सामान्यतः पुलिस हिरासत में निरोध प्राधिकृत करने वाले आदेश को कहा जाता है। इस चरण पर बचाव पक्ष के अधिवक्ता का कार्य दो तरह का है: (1) जाँचना कि क्या गिरफ्तारी कानून की सुरक्षाओं के अनुसार हुई, और (2) परखना कि क्या पुलिस ने न्यायिक हिरासत के बजाय पुलिस हिरासत की वास्तविक और विशिष्ट आवश्यकता दिखाई है।

> **स्थिति टिप्पणी:** यह अध्याय अध्ययन के लिए प्रक्रिया समझाता है। कोई विशेष गिरफ्तारी या रिमांड वैध है या नहीं, यह उस मामले के तथ्यों और अभिलेखों तथा सक्षम न्यायालय के निर्णय पर निर्भर करता है।

## A. संक्षिप्त विवरण और सीखने के उद्देश्य

यह अध्याय भारतीय नागरिक सुरक्षा संहिता, 2023 (BNSS) के अधीन प्रथम पेशी और रिमांड की प्रैक्टिस, दंड प्रक्रिया संहिता, 1973 (CrPC) के संगत प्रावधानों, और पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड III, अध्याय 11, भाग B (पुलिस हिरासत में रिमांड) के बारे में है।

इस अध्याय के अंत तक आप:

1. सरल भाषा में समझा सकेंगे कि प्रथम पेशी पर क्या होता है और पुलिस हिरासत तथा न्यायिक हिरासत में क्या अंतर है।
2. धारा 35, 36, 47, 48, 53, 57 और 58 BNSS की गिरफ्तारी सुरक्षाएँ बता सकेंगे और प्रत्येक को उसके CrPC समकक्ष से मिला सकेंगे।
3. धारा 187 BNSS की संरचना समझा सकेंगे और चार क्रॉसवॉक श्रेणियों का उपयोग करके बता सकेंगे कि यह धारा 167 CrPC से कहाँ भिन्न है।
4. पुलिस हिरासत की माँग परखते समय खंड III, अध्याय 11, भाग B के उच्च न्यायालय अनुदेश लागू कर सकेंगे।
5. रिमांड-विरोध का संरचित नोट और एक काल्पनिक प्रशिक्षण आवेदन तैयार कर सकेंगे।
6. सामान्य गलतियाँ पहचान सकेंगे और जान सकेंगे कि किन बिंदुओं का विधिक या स्थानीय सत्यापन अभी बाकी है।

## B. दैनिक प्रैक्टिस में यह क्यों महत्वपूर्ण है

पहला रिमांड आदेश अक्सर गिरफ्तारी पर न्यायालय की पहली नजर होता है। उच्च न्यायालय के अनुदेश कहते हैं कि मजिस्ट्रेट डायरियों की प्रतियों की जाँच करे और पता लगाए कि पहले कोई आदेश हुआ है या नहीं, और यह कि अभियुक्त जितने लंबे समय हिरासत में रहा हो, पुलिस हिरासत में आगे के रिमांड के लिए उतने ही मजबूत आधार चाहिए (खंड III, अध्याय 11, भाग B, पैरा 7)। इस चरण पर सावधानी से बनाया गया अभिलेख — गिरफ्तारी का समय, पालन की गई सुरक्षाएँ, और पुलिस द्वारा दिए गए कारण — बाद में जमानत और अन्य उपचारों के लिए महत्वपूर्ण हो सकता है। किसी विशेष मामले में वास्तविक प्रभाव उस मामले और न्यायालय पर निर्भर करता है; यह अध्याय किसी परिणाम का वादा नहीं करता।

## C. सरल भाषा में मुख्य शब्द

- **बिना वारंट गिरफ्तारी:** धारा 35 BNSS के अधीन मजिस्ट्रेट के वारंट के बिना पुलिस अधिकारी द्वारा की गई गिरफ्तारी।
- **प्रथम पेशी:** जब अन्वेषण चौबीस घंटे में पूरा नहीं हो सकता, गिरफ्तार व्यक्ति को मजिस्ट्रेट के समक्ष लाना (धारा 187(1) BNSS)।
- **पुलिस हिरासत:** पुलिस की हिरासत में निरोध। धारा 187 कहती है कि पुलिस हिरासत में किसी व्यक्ति को पुलिस स्टेशन के अलावा अन्यत्र निरुद्ध नहीं किया जाएगा (धारा 187(5) का दूसरा परंतुक)।
- **न्यायिक हिरासत:** न्यायालय के प्राधिकार के अधीन, जेल या जेल के रूप में घोषित स्थान में निरोध (वही परंतुक)।
- **केस डायरी (जिम्नी):** धारा 192 BNSS के अधीन रखा जाने वाला अन्वेषण का दिन-प्रतिदिन का अभिलेख। धारा 192(4) दंड न्यायालय को डायरियाँ मँगाने और जाँच या विचारण में सहायता के लिए उपयोग करने की अनुमति देती है, साक्ष्य के रूप में नहीं; धारा 192(5) कहती है कि केवल इसलिए कि न्यायालय ने उनका उल्लेख किया है, अभियुक्त या उसके एजेंट उन्हें माँगने या देखने के हकदार नहीं हैं।
- **डिफॉल्ट जमानत:** जब धारा 187(3) की साठ या नब्बे दिन की अवधि में अन्वेषण पूरा नहीं होता और अभियुक्त जमानत देने को तैयार है और देता है, तब जमानत पर रिहाई।

## D. विधिक और संवैधानिक ढाँचा

### D.1 इस ड्राफ्ट के लिए वास्तव में प्राप्त स्रोत

- **BNSS 2023:** भारत का राजपत्र, असाधारण, भाग II, खंड 1, सं. 54, 25 दिसंबर 2023, CG-DL-E-25122023-250884 (अधिनियम सं. 46, 2023), आधिकारिक URL https://egazette.gov.in/WriteReadData/2023/250884.pdf (20 दिसंबर 2026 को इस आधिकारिक URL की इंटरनेट आर्काइव प्रति के माध्यम से प्राप्त, क्योंकि लाइव राजपत्र साइट ने उत्तर नहीं दिया)। धारा 35, 36, 47, 48, 53, 57, 58, 187, 192 और 531 पढ़ी गईं।
- **BNSS का इंडिया कोड संकलन:** https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (इंटरनेट आर्काइव प्रति)। **सावधानी:** इस संकलन में धारा 58 के शीर्षक के नीचे छपा पाठ धारा 59 (गिरफ्तारियों की रिपोर्ट) का पाठ दोहराता है। धारा 58 का राजपत्र पाठ ही चौबीस घंटे वाला लागू नियम है और यहाँ वही उपयोग किया गया है।
- **CrPC 1973:** इंडिया कोड संकलन, https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (इंटरनेट आर्काइव प्रति)। धारा 41, 41A, 41B, 50, 50A, 54, 57, 167 और 172 पढ़ी गईं।
- **पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड III, अध्याय 11, भाग B:** https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf (लाइव, 20 दिसंबर 2026 को प्राप्त)।
- **भारत का संविधान, अनुच्छेद 22:** आधिकारिक पाठ **VERIFICATION PENDING** — इस बार प्राप्त नहीं हुआ। इसका उल्लेख केवल गिरफ्तारी और निरोध संबंधी संवैधानिक सुरक्षा के रूप में किया गया है; कोई शब्द उद्धृत नहीं किए गए।

### D.2 गिरफ्तारी सुरक्षाएँ (BNSS, राजपत्र में पढ़ी गईं)

- **धारा 35(1)(b):** सात वर्ष तक के कारावास से दंडनीय संज्ञेय अपराध के लिए बिना वारंट गिरफ्तारी हेतु यह विश्वास करने का कारण चाहिए कि व्यक्ति ने अपराध किया है, और यह संतुष्टि कि गिरफ्तारी बताए गए प्रयोजनों में से किसी के लिए आवश्यक है (आगे अपराध रोकना; उचित अन्वेषण; साक्ष्य गायब होने या उससे छेड़छाड़ रोकना; तथ्यों से परिचित व्यक्ति को उत्प्रेरण, धमकी या वचन देने से रोकना; न्यायालय में उपस्थिति सुनिश्चित करना)। पुलिस अधिकारी ऐसी गिरफ्तारी करते समय अपने कारण लिखित रूप में दर्ज करेगा। परंतुक के अनुसार जहाँ गिरफ्तारी अपेक्षित नहीं है, गिरफ्तार **न** करने के लिखित कारण दर्ज करने होते हैं।
- **धारा 35(3)–(6):** जहाँ उप-धारा (1) के अधीन गिरफ्तारी अपेक्षित नहीं है, पुलिस अधिकारी व्यक्ति को उपस्थित होने का नोटिस जारी करेगा; जो व्यक्ति पालन करता है और करता रहता है, उसे गिरफ्तार नहीं किया जाएगा जब तक, दर्ज किए जाने वाले कारणों से, पुलिस अधिकारी की राय न हो कि गिरफ्तारी आवश्यक है।
- **धारा 35(7):** जहाँ अपराध तीन वर्ष से कम के कारावास से दंडनीय है और व्यक्ति दुर्बल/अशक्त है या साठ वर्ष से अधिक आयु का है, वहाँ उप पुलिस अधीक्षक से अनिम्न रैंक के अधिकारी की पूर्व अनुमति के बिना गिरफ्तारी नहीं की जाएगी।
- **धारा 36:** गिरफ्तार करने वाले अधिकारी के पास नाम की स्पष्ट पहचान होनी चाहिए, कम से कम एक साक्षी (परिवार का सदस्य या इलाके का सम्मानित व्यक्ति) द्वारा अनुप्रमाणित और गिरफ्तार व्यक्ति द्वारा प्रतिहस्ताक्षरित गिरफ्तारी ज्ञापन तैयार करना होता है, और यदि ज्ञापन परिवार के सदस्य द्वारा अनुप्रमाणित न हो तो व्यक्ति को रिश्तेदार, मित्र या अन्य नामित व्यक्ति को सूचित करवाने के अधिकार के बारे में बताना होता है।
- **धारा 47(1):** गिरफ्तार करने वाला अधिकारी व्यक्ति को तत्काल उस अपराध के पूर्ण विवरण जिसके लिए वह गिरफ्तार है या गिरफ्तारी के अन्य आधार संसूचित करेगा ("communicate")। धारा 47(2) के अनुसार जहाँ व्यक्ति पर गैर-जमानती अपराध का आरोप नहीं है, उसे जमानत और प्रतिभुओं के अधिकार के बारे में बताया जाए। **पहले के संक्षिप्त ड्राफ्ट का सुधार:** धारा 47 का प्राप्त पाठ "communicate" शब्द उपयोग करता है; यह स्वयं "written" (लिखित) शब्द उपयोग नहीं करता। क्या किसी निर्णय के अनुसार आधारों की लिखित सूचना आवश्यक है — **VERIFICATION PENDING** (भाग L देखें)।
- **धारा 48:** गिरफ्तारी और हिरासत के स्थान की सूचना रिश्तेदार, मित्र या नामित व्यक्ति को **और साथ ही जिले के नामनिर्दिष्ट पुलिस अधिकारी को** देनी होती है; किसे सूचित किया गया, इसकी प्रविष्टि पुलिस स्टेशन में रखी पुस्तक में की जाती है; और धारा 48(4) के अधीन जिस मजिस्ट्रेट के समक्ष ऐसा गिरफ्तार व्यक्ति पेश किया जाता है, उसका कर्तव्य है कि वह स्वयं समाधान करे कि उप-धारा (2) और (3) की अपेक्षाएँ पूरी की गई हैं।
- **धारा 53:** गिरफ्तारी के शीघ्र बाद चिकित्सीय परीक्षण; अभिलेख में चोटें या हिंसा के निशान और उनका अनुमानित समय दर्ज होना चाहिए; रिपोर्ट की प्रति गिरफ्तार व्यक्ति या नामित व्यक्ति को दी जाती है। एक परंतुक के अनुसार यदि चिकित्सा अधिकारी आवश्यक समझे तो एक और परीक्षण हो सकता है।
- **धारा 57:** बिना वारंट गिरफ्तार व्यक्ति को अनावश्यक विलंब के बिना और जमानत के प्रावधानों के अधीन, अधिकारिता वाले मजिस्ट्रेट या पुलिस स्टेशन के भारसाधक अधिकारी के समक्ष ले जाया या भेजा जाता है।
- **धारा 58 (राजपत्र पाठ):** कोई पुलिस अधिकारी बिना वारंट गिरफ्तार व्यक्ति को उचित अवधि से अधिक हिरासत में नहीं रखेगा, और धारा 187 के अधीन मजिस्ट्रेट के विशेष आदेश के अभाव में यह अवधि गिरफ्तारी के स्थान से मजिस्ट्रेट के न्यायालय तक की यात्रा के लिए आवश्यक समय को छोड़कर चौबीस घंटे से अधिक नहीं होगी।

### D.3 धारा 187 BNSS — संरचना

- **187(1):** यदि अन्वेषण धारा 58 में नियत चौबीस घंटे में पूरा नहीं हो सकता और यह मानने के आधार हैं कि आरोप या सूचना सही है, तो थाना भारसाधक या अन्वेषण अधिकारी (उप-निरीक्षक से अनिम्न रैंक) निकटतम मजिस्ट्रेट को डायरी प्रविष्टियों की प्रति भेजता है और अभियुक्त को अग्रेषित करता है।
- **187(2):** मजिस्ट्रेट समय-समय पर उस हिरासत में निरोध प्राधिकृत कर सकता है जो वह उचित समझे, "कुल मिलाकर पंद्रह दिन से अनधिक, या भागों में, साठ दिन या नब्बे दिन की निरोध अवधि में से प्रारंभिक चालीस दिन या साठ दिन के दौरान किसी भी समय"। मजिस्ट्रेट को यह भी विचार करना है कि क्या ऐसा व्यक्ति जमानत पर रिहा नहीं हुआ है या उसकी जमानत रद्द हुई है।
- **187(3):** यदि पर्याप्त आधार हों तो पंद्रह दिन से अधिक निरोध प्राधिकृत हो सकता है — मृत्यु, आजीवन कारावास या दस वर्ष या अधिक के कारावास से दंडनीय अपराध में नब्बे दिन तक, और अन्य में साठ दिन तक; अवधि समाप्त होने पर अभियुक्त को जमानत पर रिहा किया जाएगा यदि वह तैयार है और जमानत देता है।
- **187(4):** पुलिस हिरासत तब तक नहीं जब तक अभियुक्त पहली बार और पुलिस हिरासत के दौरान हर बार स्वयं पेश न किया जाए; आगे की न्यायिक हिरासत स्वयं या ऑडियो-वीडियो इलेक्ट्रॉनिक साधनों के माध्यम से पेशी पर बढ़ाई जा सकती है।
- **187(5):** उच्च न्यायालय द्वारा विशेष रूप से सशक्त न किया गया द्वितीय वर्ग मजिस्ट्रेट पुलिस हिरासत प्राधिकृत नहीं करेगा।
- **187(6):** जहाँ मजिस्ट्रेट उपलब्ध नहीं है, मजिस्ट्रेट की शक्तियों वाला निकटतम कार्यपालक मजिस्ट्रेट लिखित कारणों से कुल मिलाकर सात दिन तक निरोध प्राधिकृत कर सकता है।
- **187(7):** पुलिस हिरासत प्राधिकृत करने वाला मजिस्ट्रेट ऐसा करने के अपने कारण दर्ज करेगा।
- **187(8):** मुख्य न्यायिक मजिस्ट्रेट के अलावा अन्य मजिस्ट्रेट अपने आदेश की प्रति कारणों सहित मुख्य न्यायिक मजिस्ट्रेट को भेजता है।
- **187(9)–(10):** मजिस्ट्रेट द्वारा विचारणीय समन-मामले में यदि गिरफ्तारी से छह माह में अन्वेषण पूरा नहीं होता, तो विशेष कारणों के बिना आगे का अन्वेषण रोक दिया जाता है; सेशन न्यायाधीश ऐसा आदेश रद्द कर सकता है।

### D.4 चार-आयामी क्रॉसवॉक (BNSS बनाम CrPC)

चार श्रेणियाँ अलग-अलग रखी गई हैं: **equivalent** (समकक्ष), **partial_correspondence** (आंशिक मेल), **newly_introduced** (नया शामिल), **repealed** (निरसित)।

1. **CrPC 41 और 41A → BNSS 35 — partial_correspondence।** गिरफ्तारी की शर्तें और नोटिस व्यवस्था एक धारा में लाई गई हैं (नोटिस अब धारा 35(3)–(6) में)। धारा 35(7) (दुर्बल या साठ से अधिक आयु का व्यक्ति, तीन वर्ष से कम का अपराध, DSP अनुमति) का इस बार पढ़े CrPC धारा 41/41A पाठ में कोई समकक्ष नहीं है; इस उप-धारा को धारा 35 में नया शामिल माना गया है, एकमात्र-स्वामी की पुष्टि के अधीन।
2. **CrPC 41B → BNSS 36 — equivalent** पढ़े गए बिंदुओं पर (पहचान, गिरफ्तारी ज्ञापन, रिश्तेदार या मित्र को सूचित करने के अधिकार की जानकारी)।
3. **CrPC 50 → BNSS 47 — equivalent** पढ़े गए पाठ पर।
4. **CrPC 50A → BNSS 48 — partial_correspondence।** BNSS 48(1) जोड़ता है कि सूचना "जिले के नामनिर्दिष्ट पुलिस अधिकारी को" भी दी जाए।
5. **CrPC 54 → BNSS 53 — partial_correspondence।** BNSS 53(1) एक परंतुक जोड़ता है कि यदि चिकित्सा अधिकारी आवश्यक समझे तो एक और परीक्षण हो सकता है।
6. **CrPC 56 → BNSS 57 — equivalent** (बिना अनावश्यक विलंब पेशी)।
7. **CrPC 57 → BNSS 58 — equivalent** राजपत्र पाठ पर सारतः।
8. **CrPC 167 → BNSS 187 — partial_correspondence।** पाठों में पढ़े गए अंतर: (क) CrPC 167(2) "कुल मिलाकर पंद्रह दिन से अनधिक" निरोध की अनुमति देता था, जबकि BNSS 187(2) कहता है "कुल मिलाकर पंद्रह दिन, या भागों में, प्रारंभिक चालीस या साठ दिनों के दौरान किसी भी समय"; (ख) CrPC 167(1) निकटतम **न्यायिक** मजिस्ट्रेट का उल्लेख करता है, BNSS 187(1) निकटतम मजिस्ट्रेट का; (ग) BNSS 187(2) स्पष्ट रूप से मजिस्ट्रेट से विचार करने को कहता है कि क्या व्यक्ति जमानत पर रिहा नहीं हुआ या जमानत रद्द हुई; (घ) CrPC "electronic video linkage" कहता था, BNSS "audio-video electronic means" कहता है। नब्बे/साठ दिन की अवधियाँ, कारण दर्ज करना, CJM को प्रति और कार्यपालक मजिस्ट्रेट वाला मार्ग मेल खाते हैं।
9. **CrPC 172 → BNSS 192 — equivalent** पढ़े गए पाठ पर (उप-धाराओं की संख्या बदली)।
10. **संक्रमण स्थिति:** धारा 531(1) BNSS, CrPC को निरसित करती है; धारा 531(2)(a) कहती है कि लागू होने से ठीक पहले लंबित अपील, आवेदन, विचारण, जाँच या अन्वेषण CrPC के अधीन जारी रहेगा मानो संहिता लागू ही न हुई हो। इंडिया कोड संकलन का फुटनोट 1 जुलाई 2024 को लागू होना दर्ज करता है।
11. **निरसित:** इस अध्याय से संबंधित कोई प्रावधान बिना प्रतिस्थापन के निरसित नहीं मिला; CrPC पूर्णतः धारा 531 की व्यावृत्तियों के अधीन निरसित है।
12. **स्थानीय नियम:** पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड III, अध्याय 11, भाग B। ये अनुदेश पुरानी संहिता (जैसे धारा 167 और 344) का उल्लेख करते हैं। प्रत्येक अनुदेश BNSS की संख्याओं के अधीन कैसे लागू होता है, यह एकमात्र-स्वामी की समीक्षा का विषय है; यहाँ ये न्यायिक जाँच पर मार्गदर्शन के रूप में उपयोग किए गए हैं, वर्तमान BNSS पाठ के कथन के रूप में नहीं।

## स्तर 2 — विधि छात्र: पुलिस हिरासत की न्यायिक जाँच

### E. पुलिस हिरासत में रिमांड पर उच्च न्यायालय अनुदेश (खंड III, अध्याय 11, भाग B)

निम्नलिखित बिंदु भाग B की आधिकारिक PDF से लिए गए हैं:

- **पैरा 2–3:** मजिस्ट्रेट पुलिस हिरासत में रिमांड और मजिस्ट्रेट की हवालात में सामान्य रिमांड के बीच अंतर का ध्यान रखें। पुलिस को मजिस्ट्रेट के समक्ष FIR, जिम्नियों और अन्य आवश्यक कागजात की प्रतियाँ रखनी होती हैं; मजिस्ट्रेट केस डायरियों या उनकी प्रतियों के प्रत्येक पृष्ठ पर यह दर्शाने के लिए हस्ताक्षर और तिथि डालेगा कि उसने उन्हें देखा है (शुद्धि पर्ची सं. 10, दिनांक 21.01.1966 द्वारा जोड़ा गया)।
- **पैरा 4:** पुलिस हिरासत में रिमांड केवल वास्तविक आवश्यकता के मामलों में दिया जाना चाहिए और जब आवेदन में दिखाया जाए कि यह मानने का अच्छा कारण है कि अभियुक्त संपत्ति बता सकता है या अन्यथा मामले को स्पष्ट करने में पुलिस की सहायता कर सकता है।
- **पैरा 5:** अनुदेश उस पुलिस हिरासत से सावधान करते हैं जो केवल स्वीकारोक्ति निकलवाने की आशा में माँगी जाए, और कहते हैं कि मजिस्ट्रेट रिमांड देने में अत्यधिक तत्परता दिखाकर इसमें सहायता न करें।
- **पैरा 7:** पुलिस हिरासत का आदेश देने से पहले मजिस्ट्रेट को संतुष्ट होना चाहिए कि आरोप को सही मानने के आधार हैं, और मजिस्ट्रेट की हिरासत के बजाय पुलिस हिरासत के लिए अच्छे और पर्याप्त कारण हैं। "जब रिमांड माँगा जाए, व्यक्ति को हमेशा मजिस्ट्रेट के समक्ष पेश किया जाना चाहिए।"
- **पैरा 8:** सिद्धांतों में शामिल हैं: (i) पुलिस हिरासत केवल तब जब अभियुक्त की उपस्थिति किसी महत्वपूर्ण और विशिष्ट प्रयोजन के लिए वास्तव में आवश्यक हो, और रिमांड माँगने वाले अधिकारी का सामान्य कथन कि अभियुक्त और जानकारी दे सकता है, स्वीकार नहीं किया जाना चाहिए; (ii) अवधि यथासंभव छोटी हो; (iii) सामान्य मामलों में जहाँ जाँच पूरी करने के लिए समय चाहिए, अभियुक्त मजिस्ट्रेट की हिरासत में रहे; (iv) जहाँ उद्देश्य केवल कैदी के कथन का सत्यापन हो, मजिस्ट्रेट की हिरासत; (v) जिस अभियुक्त ने स्वीकारोक्ति से इनकार किया या अभियोजन की दृष्टि से असंतोषजनक कथन दिया, उसे पुलिस हिरासत में रिमांड नहीं किया जाना चाहिए।
- **पैरा 9:** पुलिस हिरासत के कारण रिमांड आदेश में दर्ज किए जाने चाहिए।
- **पैरा 11:** जिला और उप-खंड मजिस्ट्रेट यह व्यवस्था करें कि ड्यूटी मजिस्ट्रेट सार्वजनिक अवकाशों पर निर्दिष्ट समय पर कार्यालय में रिमांड आवेदनों के लिए उपस्थित रहे। संगरूर या सुनाम में वर्तमान ड्यूटी रोस्टर: **PENDING LOCAL VERIFICATION**।
- **पैरा 12:** रिमांड देने से पहले मजिस्ट्रेट अभियुक्त को बताए कि वह मजिस्ट्रेट है और रिमांड माँगा गया है, और पूछे कि क्या अभियुक्त को कोई आपत्ति है; आदेश घोषणा के समय, अभियुक्त की उपस्थिति में लिखा जाए। यदि अभियुक्त अधिवक्ता के माध्यम से पेश होना चाहे, तो अधिवक्ता के आने के लिए समय दिया जाए, और बहस सुने जाने तक अस्थायी रिमांड दिया जा सकता है। अभियुक्त को ऐसे स्थान पर न ले जाया जाए जो मित्रों या अधिवक्ता के लिए अगम्य या अज्ञात हो।

### F. सुरक्षाओं को वैधता की जाँच-सूची के रूप में पढ़ना

विधि छात्र वैधता की जाँच को चार प्रश्नों में व्यवस्थित कर सकता है:

1. **शक्ति:** गिरफ्तारी धारा 35(1) के किस खंड के अधीन की गई, और जहाँ अपेक्षित था वहाँ लिखित कारण दर्ज किए गए?
2. **नोटिस:** यदि धारा 35(1) के अधीन गिरफ्तारी अपेक्षित नहीं थी, तो क्या धारा 35(3) के अधीन नोटिस जारी हुआ, और क्या व्यक्ति ने पालन किया?
3. **सूचना:** क्या विवरण या आधार संसूचित किए गए (धारा 47), क्या गिरफ्तारी ज्ञापन तैयार हुआ (धारा 36), और क्या रिश्तेदार या मित्र तथा नामनिर्दिष्ट पुलिस अधिकारी को सूचित किया गया (धारा 48)?
4. **समय और स्वास्थ्य:** क्या व्यक्ति यात्रा छोड़कर चौबीस घंटे में पेश किया गया (धारा 58), और क्या चिकित्सीय परीक्षण दर्ज हुआ (धारा 53)?

## स्तर 3 — कनिष्ठ अधिवक्ता: प्रथम पेशी की तैयारी

### G. सुनवाई से पहले

1. परिवार से **गिरफ्तारी का समय और स्थान** पता करें और बचाव पक्ष को उपलब्ध गिरफ्तारी ज्ञापन और केस कागजात से मिलाएँ।
2. **FIR का विवरण**, लगाई गई धाराएँ और अधिकतम दंड पूछें, क्योंकि धारा 35(1)(b) की सात वर्ष वाली सीमा और धारा 187(3) की साठ/नब्बे दिन की अवधियाँ इस पर निर्भर करती हैं।
3. धारा 531(2)(a) और लंबित अन्वेषण की तिथि का उपयोग करके जाँचें कि BNSS लागू है या CrPC।
4. मुवक्किल से सम्मानपूर्वक और जहाँ न्यायालय अनुमति दे निजी तौर पर चोटों, चिकित्सीय परीक्षण, और यह पूछें कि क्या गिरफ्तारी के बारे में किसी को सूचित किया गया।
5. प्रत्येक सुरक्षा और उसके पालन के बारे में जो ज्ञात है, उसका छोटा लिखित नोट तैयार करें। क्या लिखित विरोध आवेदन दायर किया जाता है या तर्क मौखिक दिए जाते हैं, यह प्रैक्टिस का विषय है: **PENDING LOCAL VERIFICATION**।

### H. पंजाब-विशिष्ट व्यावहारिक प्रक्रिया

- भाग B के उच्च न्यायालय अनुदेशों पर भरोसा करें: माँग करें कि FIR और डायरी की प्रतियाँ मजिस्ट्रेट के समक्ष रखी जाएँ (पैरा 3), अभियुक्त से आपत्तियाँ पूछी जाएँ (पैरा 12(a)), और कारण दर्ज किए जाएँ (पैरा 9)।
- बताएँ कि पुलिस हिरासत वास्तविक आवश्यकता और विशिष्ट प्रयोजन के लिए है, जानकारी की सामान्य इच्छा के लिए नहीं (पैरा 4 और 8(i))।
- मजिस्ट्रेट से धारा 48 के पालन पर विचार करने को कहें क्योंकि धारा 48(4) मजिस्ट्रेट पर स्वयं समाधान करने का कर्तव्य डालती है।
- स्थानीय व्यवस्थाएँ — किसी दिन कौन सा मजिस्ट्रेट ड्यूटी मजिस्ट्रेट है, अवकाश के दिन बैठकें, और संगरूर या सुनाम में पेशी का स्थान — **PENDING LOCAL VERIFICATION** हैं। जिला न्यायालय संगरूर की वेबसाइट थाना-वार मजिस्ट्रेट की सूची देती है; भरोसा करने से पहले वर्तमान आवंटन वहाँ जाँचा जाए।

### I. न्यायालय कार्यालय का कार्य-प्रवाह (जिम्मेदारियाँ प्रतिष्ठानों में भिन्न होती हैं)

- **ड्यूटी / इलाका मजिस्ट्रेट:** पेशी सुनता है, कागज जाँचता है, हिरासत का निर्णय करता है और कारण दर्ज करता है।
- **रीडर:** कागज पीठासीन अधिकारी के समक्ष रखता है और आदेश दर्ज करता है (सामान्य प्रैक्टिस; रिमांड के समय सटीक कर्तव्य: **PENDING LOCAL VERIFICATION**)।
- **अहलमद:** न्यायालय के लंबित अभिलेख रखता है।
- **नायब कोर्ट:** सामान्यतः न्यायालय से जुड़ा पुलिस कर्मचारी समझा जाता है; कर्तव्य **PENDING LOCAL VERIFICATION**।
- **अन्वेषण अधिकारी और लोक अभियोजक / सहायक लोक अभियोजक:** अभियोजन की ओर से रिमांड की माँग और केस कागज पेश करते हैं।
- **चिकित्सा अधिकारी:** धारा 53 के अधीन गिरफ्तार व्यक्ति का परीक्षण करता है।
- संगरूर/सुनाम में सटीक डेस्क और समय: **PENDING LOCAL VERIFICATION**।

### P. रिमांड सुनवाई का प्रवाह चित्र

~~~
बिना वारंट गिरफ्तारी (धारा 35 BNSS)
        |
        v
गिरफ्तारी ज्ञापन (धारा 36) · आधार संसूचित (धारा 47)
· रिश्तेदार/मित्र + नामनिर्दिष्ट अधिकारी को सूचना (धारा 48)
· चिकित्सीय परीक्षण (धारा 53)
        |
        v
यात्रा छोड़कर 24 घंटे के भीतर (धारा 58)?
        |
        v
अन्वेषण पूरा नहीं -> अभियुक्त डायरी प्रविष्टियों की प्रति सहित
निकटतम मजिस्ट्रेट के पास भेजा गया (धारा 187(1))
        |
        v
मजिस्ट्रेट: कागज पेश (FIR, डायरियाँ) -> अभियुक्त को बताया गया
कि रिमांड माँगा गया है और आपत्तियाँ पूछी गईं (खंड III अधि. 11-B, पैरा 3, 12)
        |
        +--> जमानत पर रिहाई (जहाँ अनुमत हो)
        |
        +--> न्यायिक हिरासत
        |
        +--> पुलिस हिरासत: केवल यदि न्यायोचित हो; कारण दर्ज
             (धारा 187(7); खंड III अधि. 11-B, पैरा 7-9)
        |
        v
बाद की पेशियाँ / विस्तार; 60/90 दिन समाप्त होने पर
जमानत दी जाए तो डिफॉल्ट जमानत (धारा 187(3))
~~~

## J. व्यावहारिक दस्तावेज जाँच-सूची

**विधिक रूप से अपेक्षित वस्तुएँ (प्राप्त पाठों से):**

- अभियुक्त के साथ मजिस्ट्रेट को भेजी गई डायरी प्रविष्टियों की प्रति (धारा 187(1) BNSS)।
- धारा 35(1)(b) के अधीन गिरफ्तारी, या गिरफ्तार न करने, के लिए पुलिस अधिकारी द्वारा दर्ज लिखित कारण।
- गिरफ्तारी ज्ञापन (धारा 36(b))।
- गिरफ्तारी के बारे में किसे सूचित किया गया, इसकी प्रविष्टि (धारा 48(3))।
- चिकित्सीय परीक्षण अभिलेख (धारा 53(2))।
- पुलिस हिरासत के लिए मजिस्ट्रेट द्वारा दर्ज कारण (धारा 187(7))।

**प्रैक्टिस में सामान्यतः उपयोग की जाने वाली (किसी प्राप्त नियम द्वारा अनिवार्य होने की पुष्टि नहीं):**

- पेशी ज्ञापन / वकालतनामा।
- पुलिस रिमांड का लिखित विरोध।
- जहाँ चोट का आरोप हो, पुनः चिकित्सीय परीक्षण का अनुरोध (धारा 53(1) का परंतुक एक और परीक्षण की अनुमति देता है यदि चिकित्सा अधिकारी आवश्यक समझे)।
- यदि उपलब्ध हों, धारा 35(3) के किसी नोटिस और पालन के प्रमाण की प्रतियाँ।

संगरूर/सुनाम में स्थानीय प्रारूप और काउंटर प्रथाएँ: **PENDING LOCAL VERIFICATION**।

## K. काल्पनिक शैक्षिक ड्राफ्टिंग नमूना

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** नीचे सभी नाम, संख्याएँ और तिथियाँ प्रशिक्षण के लिए गढ़ी गई हैं।

### K.1 पुलिस रिमांड का विरोध करने वाला काल्पनिक आवेदन

~~~
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

काल्पनिक न्यायिक मजिस्ट्रेट का न्यायालय, सुनाम (प्रशिक्षण)
राज्य बनाम काल्पनिक अभियुक्त "B"
FIR सं. 000/2026 (काल्पनिक), थाना काल्पनिक, धाराएँ: काल्पनिक

अभियुक्त की ओर से पुलिस हिरासत का विरोध करने और न्यायिक हिरासत / जमानत
पर विचार करने के अनुरोध वाला आवेदन

सादर निवेदन है:

1. कि आवेदक को 00.00.2026 को लगभग 00:00 बजे (काल्पनिक) गिरफ्तार किया गया और आज पेश किया गया है।
2. कि कथित अपराध सात वर्ष तक के कारावास से दंडनीय है, और धारा 35(1)(b) BNSS के अधीन गिरफ्तारी की आवश्यकता के कोई लिखित कारण आवेदक को नहीं दिखाए गए।
3. कि धारा 47 BNSS के अनुसार गिरफ्तारी के विवरण या आधार आवेदक को संसूचित नहीं किए गए। [प्रशिक्षण के लिए काल्पनिक दावा।]
4. कि आवेदक के किसी रिश्तेदार या मित्र को गिरफ्तारी और हिरासत के स्थान के बारे में सूचित नहीं किया गया (धारा 48 BNSS)। [काल्पनिक दावा।]
5. कि आवेदक बाईं कलाई में दर्द की शिकायत करता है और अनुरोध करता है कि धारा 53 BNSS के अधीन चिकित्सीय परीक्षण अभिलेख इस न्यायालय के समक्ष रखा जाए।
6. कि रिमांड की माँग केवल यह कहती है कि आवेदक "और जानकारी दे सकता है", बिना किसी विशिष्ट प्रयोजन के।
7. प्रार्थना: अनुरोध है कि पुलिस हिरासत से इनकार किया जाए; कि यह न्यायालय धारा 35, 47 और 48 BNSS के पालन के बारे में स्थिति दर्ज करे; और कि कानून के अनुसार आवेदक को न्यायिक हिरासत या जमानत के लिए विचार किया जाए।

अभियुक्त का काल्पनिक अधिवक्ता
स्थान: सुनाम (काल्पनिक)      दिनांक: 00.00.2026
~~~

पैरा-वार व्याख्या:

- शीर्षक न्यायालय और मामले की पहचान करता है; सभी विवरण काल्पनिक हैं।
- पैरा 1 गिरफ्तारी का समय तय करता है, जो धारा 58 की चौबीस घंटे वाली सीमा के लिए महत्वपूर्ण है।
- पैरा 2 सात वर्ष तक के अपराधों के लिए धारा 35(1)(b) की लिखित कारणों वाली अपेक्षा उपयोग करता है।
- पैरा 3 धारा 47 पर आधारित है, जो आधार "communicate" करने की अपेक्षा रखती है; यह जानबूझकर यह दावा नहीं करता कि धारा लिखित रूप की अपेक्षा रखती है।
- पैरा 4 धारा 48 पर आधारित है; धारा 48(4) के अधीन मजिस्ट्रेट का कर्तव्य है कि वह उप-धारा (2) और (3) के पालन के बारे में स्वयं समाधान करे।
- पैरा 5 धारा 53 के अधीन चिकित्सीय अभिलेख उपयोग करता है, जिसमें चोटें और उनका अनुमानित समय दर्ज होना चाहिए।
- पैरा 6 उच्च न्यायालय के उस अनुदेश से मेल खाता है कि सामान्य कथन कि अभियुक्त और जानकारी दे सकता है, स्वीकार नहीं किया जाना चाहिए (खंड III, अध्याय 11, भाग B, पैरा 8(i))।
- प्रार्थना कारण दर्ज करने का अनुरोध करती है; यह कोई स्वतः होने वाला परिणाम नहीं बताती, जो न्यायालय और यहाँ सत्यापित न हुए प्राधिकारों पर निर्भर करेगा।

## L. सत्यापित न्यायिक प्राधिकार

**VERIFICATION PENDING — आधिकारिक प्राथमिक निर्णय की प्राप्ति लंबित।** इस बार गिरफ्तारी की वैधता, गिरफ्तारी के आधार, धारा 41/41A CrPC या धारा 35 BNSS की जाँच-सूची, या धारा 167 CrPC या धारा 187 BNSS के अधीन रिमांड जाँच पर कोई उच्चतम न्यायालय या उच्च न्यायालय निर्णय आधिकारिक स्रोत (sci.gov.in, scr.sci.gov.in या judgments.ecourts.gov.in) से डाउनलोड और सत्यापित नहीं किया गया। इसलिए किसी निर्णय का नाम, उद्धरण, केस संख्या या पैरा नहीं दिया गया। पहले के संक्षिप्त ड्राफ्ट के केस-लॉ संदर्भ आगे नहीं लाए गए। निर्णय केवल आधिकारिक प्राप्ति और एकमात्र-स्वामी के सत्यापन के बाद पूर्ण मेटाडेटा (शीर्षक, न्यायालय, केस संख्या, तिथि, कोरम, पीठ संख्या, आधिकारिक URL, सत्यापित पैरा, अनुपात और व्यावहारिक उपयोग) के साथ जोड़े जाएँगे। किसी नजीर को good law के रूप में वर्गीकृत नहीं किया गया।

## स्तर 4 — प्रैक्टिस करने वाला अधिवक्ता: आपत्तियाँ और रणनीति

### M. व्यावहारिक स्थितियाँ (SYNTHETIC प्रशिक्षण परिदृश्य)

**परिदृश्य 1 (सरल, SYNTHETIC):** सुनाम के काल्पनिक मामले में पाँच वर्ष तक के दंड वाला काल्पनिक अभियुक्त धारा 35(3) के अधीन किसी नोटिस के बिना गिरफ्तार किया जाता है और पुलिस "पूछताछ के लिए" सात दिन की पुलिस हिरासत माँगती है। प्रशिक्षण दृष्टिकोण: जाँचें कि धारा 35(1) का कौन सा खंड उपयोग हुआ और लिखित कारण हैं या नहीं; पूछें कि क्या नोटिस जारी हुआ; वास्तविक आवश्यकता और विशिष्ट प्रयोजन पर भाग B के पैरा 4 और 8(i) का उल्लेख करें; धारा 187(7) के अधीन कारण दर्ज करने का अनुरोध करें।

**परिदृश्य 2 (जटिल, SYNTHETIC):** 65 वर्ष का काल्पनिक अभियुक्त तीन वर्ष से कम के कारावास से दंडनीय अपराध के लिए गिरफ्तार होता है। प्रशिक्षण दृष्टिकोण: धारा 35(7) जाँचें — क्या DSP रैंक से अनिम्न अधिकारी की पूर्व अनुमति ली गई; चिकित्सीय अभिलेख जाँचें; चौबीस घंटे की समय-सीमा जाँचें।

**परिदृश्य 3 (जटिल, SYNTHETIC):** 1 जुलाई 2024 से पहले लंबित काल्पनिक अन्वेषण में उस तिथि के बाद गिरफ्तारी होती है। प्रशिक्षण दृष्टिकोण: धारा 531(2)(a) ध्यान से पढ़ें; आधिकारिक पाठ और किसी बाध्यकारी प्राधिकार की जाँच के बिना यह न मानें कि कोई एक संहिता लागू है, जो इस संक्रमण प्रश्न के लिए **VERIFICATION PENDING** है।

**परिदृश्य 4 (जटिल, SYNTHETIC):** पहले न्यायिक हिरासत की अवधि के बाद, साठ दिन की अवधि के अंत में, फिर से पुलिस हिरासत माँगी जाती है। प्रशिक्षण दृष्टिकोण: धारा 187(2) के "भागों में, प्रारंभिक चालीस या साठ दिनों के दौरान किसी भी समय" शब्द पढ़ें; CrPC स्थिति से तुलना करें; भाग B का पैरा 7 जाँचें कि अभियुक्त जितना लंबा हिरासत में रहा हो उतने मजबूत आधार चाहिए। न्यायालयों द्वारा BNSS के शब्दों की सटीक व्याख्या **VERIFICATION PENDING** है।

### N. सामान्य गलतियाँ और सही तरीका

- रिमांड को औपचारिकता समझना और गिरफ्तारी का समय न जाँचना।
- यह कहना कि धारा 47 "लिखित" आधार माँगती है, मानो धारा ने यह शब्द उपयोग किया हो; वास्तविक शब्द "communicate" का उल्लेख करें और किसी अन्य अपेक्षा को लंबित के रूप में चिह्नित रखें।
- इंडिया कोड संकलन के धारा 58 पाठ पर यह देखे बिना भरोसा करना कि वह धारा 59 को दोहराता है; राजपत्र पाठ उपयोग करें।
- यह मान लेना कि पुराना पंद्रह दिन वाला नियम नहीं बदला; धारा 187(2) BNSS पढ़ें।
- केस डायरी को अधिकार के रूप में देखने की माँग करना; धारा 192(5) अभियुक्त की पहुँच सीमित करती है।
- असत्यापित स्थानीय प्रथा को नियम के रूप में प्रस्तुत करना।

### O. व्यावहारिक अधिवक्ता मार्गदर्शन

केवल शैक्षिक मार्गदर्शन, केस-विशिष्ट सलाह नहीं: संक्षिप्त और व्यवस्थित रहें; गिरफ्तारी की वैधता को पुलिस हिरासत की आवश्यकता से अलग रखें; जहाँ दिखे, न्यायालय से अपालन दर्ज करने को कहें; आदेशों की प्रतियाँ रखें; और मुवक्किल को जमानत जैसे अगले कदमों के बारे में तथ्यात्मक रूप से बताएँ, जो मॉड्यूल 2 में है। किसी प्रावधान पर भरोसा करने से पहले हमेशा वर्तमान आधिकारिक पाठ जाँचें।

## स्तर 5 — उन्नत शोध

### Q. शोध अभ्यास और पुनरावृत्ति

1. धारा 167(2) CrPC और धारा 187(2) BNSS की शब्द-दर-शब्द तुलना करें और हर अंतर बताएँ।
2. पता लगाएँ कि भाग B के उच्च न्यायालय अनुदेश, जो पुरानी संहिता की धारा 167 और 344 का उल्लेख करते हैं, BNSS प्रावधानों से कैसे मेल खाते हैं; अनिश्चितताएँ दर्ज करें।
3. sci.gov.in या scr.sci.gov.in से गिरफ्तारी सुरक्षाओं और रिमांड जाँच पर आधिकारिक उच्चतम न्यायालय निर्णय प्राप्त करें और पूर्ण मेटाडेटा अभिलेख तैयार करें; तब तक **VERIFICATION PENDING** लिखें।
4. संविधान के अनुच्छेद 22 का आधिकारिक पाठ प्राप्त करें और उसकी सुरक्षाएँ दर्ज करें।
5. जिला न्यायालय की वेबसाइट पर संगरूर और सुनाम के लिए वर्तमान थाना-वार मजिस्ट्रेट आवंटन जाँचें और जाँच की तिथि दर्ज करें।

छोटे पुनरावृत्ति प्रश्न: धारा 58 में अधिकतम सीमा क्या है? धारा 187(7) के अधीन मजिस्ट्रेट को क्या दर्ज करना होता है? धारा 48(1) के अधीन रिश्तेदार या मित्र के अलावा किसे सूचित करना होता है?

## R. संदर्भ और सत्यापन अभिलेख

- BNSS 2023, भारत का राजपत्र असाधारण, CG-DL-E-25122023-250884: https://egazette.gov.in/WriteReadData/2023/250884.pdf (इंटरनेट आर्काइव प्रति के माध्यम से) — प्राप्त; धारा 35, 36, 47, 48, 53, 57, 58, 187, 192, 531 पढ़ी गईं।
- BNSS 2023, इंडिया कोड संकलन: https://www.indiacode.nic.in/bitstream/123456789/21544/1/the_bharatiya_nagarik_suraksha_sanhita,_2023.pdf (इंटरनेट आर्काइव प्रति के माध्यम से) — प्राप्त; धारा 58 पाठ की विसंगति दर्ज; लागू होने का फुटनोट 1 जुलाई 2024।
- CrPC 1973, इंडिया कोड संकलन: https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (इंटरनेट आर्काइव प्रति के माध्यम से) — प्राप्त।
- पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड III, अध्याय 11, भाग B: https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap11partB.pdf — प्राप्त।
- भारत का संविधान, अनुच्छेद 22 — **VERIFICATION PENDING**।
- निर्णय — **VERIFICATION PENDING — आधिकारिक प्राथमिक निर्णय की प्राप्ति लंबित।**
- **सत्यापन की तिथि:** 20 दिसंबर 2026।
- **अधिकारिता:** भारत / पंजाब / संगरूर सेशन खंड / सुनाम उप-खंड।
- **स्थिति:** ड्राफ्ट — विधिक सत्यापन लंबित।
- **शेष सत्यापन मुद्दे:** अनुच्छेद 22 का पाठ; सभी निर्णय; पुरानी संहिता वाले उच्च न्यायालय अनुदेशों का BNSS से मेल; धारा 187(2) के "भागों में" की न्यायिक व्याख्या; संक्रमण प्रश्न; संगरूर और सुनाम में ड्यूटी मजिस्ट्रेट रोस्टर और स्थानीय प्रथाएँ; पंजाबी और हिंदी की मूल-भाषी संपादकीय समीक्षा। पंजाबी और हिंदी रूप शैक्षिक अनुवाद हैं।`,
        mcqs: [
          {
            id: 'mcq-m01-1',
            question: 'Under Section 531 of BNSS 2023, which procedural code governs an investigation or trial that was already pending immediately before 01 July 2024?',
            options: [
              'BNSS 2023 automatically replaces CrPC for all pending trials',
              'The Code of Criminal Procedure, 1973 continues to govern the pending proceeding',
              'The Investigating Officer may choose either code',
              'Only BNS 2023 applies without any procedural code',
            ],
            correctIndex: 1,
            explanation: 'Section 531(2)(a) BNSS explicitly saves pending appeals, applications, trials, inquiries, and investigations pending immediately before 01 July 2024 to be disposed of in accordance with CrPC 1973.',
            statuteRef: 'Section 531(2)(a), BNSS 2023',
          },
          {
            id: 'mcq-m01-2',
            question: 'According to the Gazette text of Section 58 BNSS, how long may a person arrested without warrant be detained in the absence of a special order of a Magistrate under Section 187?',
            options: ['Up to 48 hours', 'Not exceeding twenty-four hours exclusive of the time necessary for the journey from the place of arrest to the Magistrate\'s Court', 'Up to seven days', 'Until the investigation is complete'],
            correctIndex: 1,
            explanation: 'Section 58 BNSS (Gazette text) limits detention to what is reasonable, not exceeding twenty-four hours exclusive of the journey to the Magistrate\'s Court, unless a special order under Section 187 is made.',
            statuteRef: 'Section 58, BNSS 2023 (Gazette CG-DL-E-25122023-250884)',
          },
          {
            id: 'mcq-m01-3',
            question: 'Under Section 187(7) BNSS, what must a Magistrate do when authorising detention in the custody of the police?',
            options: ['Obtain the consent of the accused', 'Record his reasons for so doing', 'Send the accused for a confession', 'Refer the matter to the High Court'],
            correctIndex: 1,
            explanation: 'Section 187(7) BNSS states that a Magistrate authorising detention in the custody of the police shall record his reasons for so doing. Volume III, Chapter 11, Part B, paragraph 9 of the High Court instructions is to the same effect.',
            statuteRef: 'Section 187(7), BNSS 2023',
          },
          {
            id: 'mcq-m01-4',
            question: 'Which description best fits the relationship between Section 167 CrPC and Section 187 BNSS as read in the official texts?',
            options: ['equivalent — no change in wording', 'partial_correspondence — BNSS 187(2) allows fifteen days in the whole, or in parts, during the initial forty or sixty days, unlike the CrPC wording "fifteen days in the whole"', 'newly_introduced — CrPC had no remand provision', 'repealed — remand was abolished'],
            correctIndex: 1,
            explanation: 'The CrPC text allowed detention "for a term not exceeding fifteen days in the whole"; BNSS 187(2) says "fifteen days in the whole, or in parts, at any time during the initial forty days or sixty days" of the sixty- or ninety-day period. Other elements correspond, so the relationship is partial correspondence.',
            statuteRef: 'Section 167(2), CrPC 1973; Section 187(2), BNSS 2023',
          },
          {
            id: 'mcq-m01-5',
            question: 'Under Volume III, Chapter 11, Part B, paragraph 8(i) of the P&H High Court Rules and Orders, how should a Magistrate treat a general statement by the officer applying for remand that the accused may be able to give further information?',
            options: ['Accept it as sufficient', 'It should not be accepted; police custody requires an important and specific purpose', 'Treat it as a confession', 'Forward it to the copying agency'],
            correctIndex: 1,
            explanation: 'Paragraph 8(i) states that under no circumstances should an accused be remanded to police custody unless it is clear that his presence is actually needed for some important and specific purpose, and that a general statement that the accused may be able to give further information should not be accepted.',
            statuteRef: 'P&H High Court Rules & Orders, Vol. III, Ch. 11, Part B, para 8(i)',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m02',
    slug: 'module-2-bail-jurisprudence-punjab-practice',
    moduleNumber: 2,
    title: 'Module 2: Regular, Anticipatory & Default Bail Practice (Sessions & P&H HC)',
    titlePa: 'ਮੋਡੀਊਲ 2: ਰੈਗੂਲਰ, ਅਗਾਊਂ ਅਤੇ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਭਿਆਸ',
    titleHi: 'मॉड्यूल 2: नियमित, अग्रिम एवं डिफ़ॉल्ट ज़मानत अभ्यास',
    subjectTag: 'Bail & Liberty Remedies',
    jurisdictionFocus: 'Sessions Court Sangrur & Punjab and Haryana High Court',
    summary: 'Drafting persuasive bail petitions, structuring custody & parity arguments, securing default bail u/s 187(3) BNSS, and handling surety bond & Robkar clearance.',
    summaryPa: 'ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ, ਪੈਰਿਟੀ ਦਲੀਲਾਂ ਅਤੇ ਰੋਬਕਾਰ ਕਾਰਵਾਈ।',
    lessons: [
      {
        id: 'm02-l01',
        slug: 'bail-drafting-and-surety-robkar-workflow',
        courseSlug: 'module-2-bail-jurisprudence-punjab-practice',
        title: 'Structuring Bail Arguments, Parity, Custody & Robkar Release Workflow',
        titlePa: 'ਜ਼ਮਾਨਤ ਬਹਿਸ, ਸਮਾਨਤਾ (Parity), ਹਿਰਾਸਤ ਅਤੇ ਰੋਬਕਾਰ ਰਿਹਾਈ ਪ੍ਰਕਿਰਿਆ',
        titleHi: 'ज़मानत तर्क, समानता (Parity), हिरासत एवं रोबकार रिहाई प्रक्रिया',
        summary: 'Complete end-to-end courtroom guide from bail filing (BNSS ss. 187(3), 478–496) to surety verification and Robkar release from District Jail Sangrur (Draft — Legal Verification Pending).',
        summaryPa: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ (BNSS ਧਾਰਾ 187(3), 478–496) ਤੋਂ ਲੈ ਕੇ ਜ਼ਾਮਨ ਤਸਦੀਕ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਤੋਂ ਰੋਬਕਾਰ ਰਿਹਾਈ ਤੱਕ ਦੀ ਪੂਰੀ ਪ੍ਰਕਿਰਿਆ (ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ).',
        whoPerforms: 'Defence Advocate, Public Prosecutor / APP, Sessions / High Court Judge, Illaqa / Duty Magistrate (for bonds & Robkar), Surety, Ahlmad (local role: PENDING LOCAL VERIFICATION), Jail Superintendent (Sec. 479(3) & Sec. 487 BNSS).',
        whichOffice: 'District & Sessions Court Sangrur, CJM Sangrur, Taluka Courts (Sunam, Moonak, Dhuri), CRM-M Registry P&H High Court, and District Jail Sangrur (local Robkar desk & cut-off timings: PENDING LOCAL VERIFICATION).',
        requiredDocument: 'Bail Petition with FIR copy, Custody/Remand details, Lower Court Rejection Order, Co-accused Bail Order (for parity), Official Sangrur Bail Bond & Address Form, Vakalatnama, Sec. 486 Surety Declaration, Solvency Affidavit (Sec. 485(4)), and Rule 9A Photos/ID for NDPS/>10-yr cases.',
        governingStatute: 'Sections 2(1)(b),(d),(e), 187(3), 478–496 & 531 BNSS 2023 (Old Sections 167(2), 436–450 CrPC 1973; note Sec. 484 BNSS = Sec. 440 CrPC and Sec. 485 BNSS = Sec. 441 CrPC); P&H HC Rules & Orders Vol. III, Ch. 10 (Rules 1–16, incl. Rule 9A & Rule 15).',
        nextStep: 'Obtain bail order copy on date of pronouncement (P&H HC Rules Vol. III, Ch. 10, Rule 15(iii)), audit every penal section, execute bonds & Sec. 486 declaration before concerned Magistrate, obtain signed Robkar (Sec. 487 BNSS), and track transmission to District Jail Sangrur (local timings: PENDING LOCAL VERIFICATION).',
        commonObjections: 'Suppression of prior bail petitions or pending FIRs; moving High Court without first approaching Sessions Court (Vol. III, Ch. 10, Note (2) to Rule 14); missing added penal sections on bail order blocking Robkar release under Sec. 487(2) BNSS; bogus/stock surety objection; filing default bail after challan presentation.',
        remedyProcedure: 'Include mandatory non-pendency and antecedent disclosures; annex certified Sessions rejection order; invoke Rule 15(ii)–(iii) for status report copy and 3–7 day disposal; move urgent section-correction before Robkar issue; tender genuine surety with Sec. 486 declaration, Sec. 485(4) affidavit (Rule 9), and Rule 9A photos/ID.',
        checklist: [
          'Verify whether BNSS 2023 or CrPC 1973 applies under Sec. 531 BNSS (noting Sec. 479 BNSS applies retrospectively to pending pre-1-July-2024 undertrials per SC Order dated 19.11.2024).',
          'Check statutory bars before drafting: Sec. 482(4) BNSS (BNS ss. 65, 70(2)), Sec. 37 NDPS (commercial quantity), or Sec. 18 SC/ST Act (verify special-statute text separately).',
          'State exact date of arrest, judicial custody period, trial stage (Challan, Charges, PWs examined), and candidly disclose all prior bail applications and pending FIRs.',
          'Check default bail (Sec. 187(3) BNSS: 60 days for offences punishable up to 10 years per Rakesh Kumar Paul; 90 days for death/life/minimum 10+ years) and Sec. 479 BNSS (1/3rd first-time offender; 1/2 others; check Sec. 479(2) multiple-case bar).',
          'Highlight specific role attribution and annex certified co-accused bail order for disciplined parity analysis (Tarun Kumar, 2023 INSC 1006).',
          'Exhaust Sessions Court remedy before approaching P&H High Court (Vol. III, Ch. 10, Note (2) below Rule 14) and invoke Rule 15(ii)–(iii) for prosecution reply copy, 3–7 day disposal, and same-day order copy.',
          'Before tendering bonds, audit accused name, parentage, FIR details, and every added penal section on the bail order so Jail Superintendent does not refuse release under Sec. 487(2) BNSS.',
          'Assemble official Sangrur Bail Bond & Address Form, Sec. 486 surety declaration, Sec. 485(4)/Rule 9 solvency affidavit, and Rule 9A 2 photos (<6 months) + photo ID for NDPS/>10-yr cases (local Jamabandi/RC/FDR thresholds & Jail Robkar timings: PENDING LOCAL VERIFICATION).',
          'Status: Draft — Legal Verification Pending (Sole-Owner review required).',
        ],
        bareActRefs: [
          { oldLaw: 'No counterpart in Sec. 2 CrPC 1973', newLaw: 'Sec. 2(1)(b), (d), (e) BNSS 2023', note: 'newly_introduced: explicit statutory definitions of "bail", "bail bond" (with surety), and "bond" (personal bond without surety).' },
          { oldLaw: 'Sec. 167(2) proviso (a) CrPC 1973', newLaw: 'Sec. 187(3) BNSS 2023', note: 'partial_correspondence: 90/60-day default bail corresponds, while Sec. 187(2) BNSS introduces staggered police custody within the initial 40/60 days.' },
          { oldLaw: 'Sec. 436 CrPC 1973', newLaw: 'Sec. 478 BNSS 2023', note: 'equivalent: bail as a right in bailable offences; 1-week indigency presumption for release on personal bond without sureties.' },
          { oldLaw: 'Sec. 436A CrPC 1973', newLaw: 'Sec. 479 BNSS 2023', note: 'partial_correspondence: retains 1/2 maximum-sentence rule; adds 1/3rd first-time offender proviso, Sec. 479(2) multiple-offence/multiple-case bar, and Sec. 479(3) Jail Superintendent written-application duty.' },
          { oldLaw: 'Sec. 437 CrPC 1973', newLaw: 'Sec. 480 BNSS 2023', note: 'partial_correspondence: replaces "under 16 years" with "child" in 1st proviso and adds "or for police custody beyond the first fifteen days" to 3rd proviso; 60-day Magisterial trial rule retained in sub-s. (6).' },
          { oldLaw: 'Sec. 438 CrPC 1973', newLaw: 'Sec. 482 BNSS 2023', note: 'partial_correspondence: anticipatory bail; omits 2005-inserted factors and sub-ss. (1A)/(1B); bars BNS ss. 65 and 70(2) in sub-s. (4).' },
          { oldLaw: 'Sec. 439 CrPC 1973', newLaw: 'Sec. 483 BNSS 2023', note: 'partial_correspondence: special bail & cancellation powers of High Court / Court of Session; mandatory 15-day PP notice & obligatory informant presence for BNS ss. 65 and 70(2).' },
          { oldLaw: 'Sec. 440, 441 & 441A CrPC 1973', newLaw: 'Sec. 484, 485 & 486 BNSS 2023', note: 'equivalent: non-excessive bond & reduction (s. 484 = s. 440 CrPC, NOT s. 441); bond of accused & sureties + affidavit proof (s. 485 = s. 441); mandatory surety declaration (s. 486 = s. 441A).' },
          { oldLaw: 'Sec. 442 CrPC 1973', newLaw: 'Sec. 487 BNSS 2023', note: 'equivalent: discharge from custody — statutory basis for the Court issuing the Robkar (release order) to the Officer in Charge of the Jail.' },
          { oldLaw: 'CrPC 1973 (whole Code)', newLaw: 'Sec. 531 BNSS 2023', note: 'repealed: repeals CrPC 1973 while saving pending appeals, applications, trials, inquiries, and investigations immediately before 1 July 2024.' },
        ],
        contentEn: `> **Draft — Legal Verification Pending.** This chapter is an educational draft prepared on 20 December 2026 under CLPAV4 Directives 2 and 3. It awaits Sole-Owner legal review and publication approval. It is not legal advice and must not be relied on for any live matter.

### A. Chapter Identity, Scope and Research Guardrails

This chapter develops Module 02, Chapter 01 (\`m02-l01\`) — **Structuring Bail Arguments, Parity, Custody & Robkar Release Workflow** — for criminal litigation practice in Punjab District Courts (with particular attention to the Sangrur Sessions Division) and the Punjab and Haryana High Court at Chandigarh under the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS 2023; Act No. 46 of 2023, Gazette of India Extraordinary \`CG-DL-E-25122023-250884\`) and the repealed Code of Criminal Procedure, 1973 (CrPC 1973) as saved for pending proceedings under Section 531 BNSS.

Every statutory rule, High Court instruction, and Supreme Court ratio in this chapter is verified against official primary sources: the BNSS 2023 Gazette text, the India Code CrPC 1973 text, Punjab and Haryana High Court Rules and Orders Volume III Chapter 10 (*Bail and recognizance*, Rules 1–16 including Rule 9A inserted vide Correction Slip No. 32 Rules/II.D4 dated 6 September 2007 and Rule 15 amended vide Correction Slip No. 40 Rules/II.D4 dated 10 December 2021), District Court Sangrur official portal listings (\`https://sangrur.dcourts.gov.in/forms/\`), and seven official Supreme Court of India PDFs retrieved directly from \`api.sci.gov.in\`. Any judgment not retrieved as a standalone official PDF is explicitly marked **VERIFICATION PENDING — official primary source retrieval pending**, and any unverified Sangrur/Sunam desk routine or District Jail Sangrur Robkar timing is explicitly marked **PENDING LOCAL VERIFICATION**.

---

## Level 1 — Beginner: Understanding Bail, Custody and Release from Jail

When a person is accused of an offence, bail is the legal mechanism by which the person is released from the custody of law upon conditions fixed by a police officer or Court, backed by a personal undertaking (**bond**) or an undertaking with sureties (**bail bond**). For the first time in Indian criminal procedure, Section 2(1)(b), (d), and (e) BNSS 2023 expressly define **"bail"**, **"bail bond"** (an undertaking for release with surety), and **"bond"** (a personal bond or undertaking for release without surety).

At the beginner level, four foundational ideas govern every bail matter:

- **Bailable vs. Non-Bailable Offences:** In a bailable offence (First Schedule BNSS or declared bailable by special statute), bail is a matter of right under Section 478 BNSS (old Section 436 CrPC) and P&H High Court Rules and Orders Vol. III, Ch. 10, Rule 1 ("for every bailable offence bail is a right not a favour"). In a non-bailable offence, bail is governed by judicial discretion under Sections 480 and 483 BNSS (old Sections 437 and 439 CrPC), unless an indefeasible statutory right arises under Section 187(3) BNSS (default bail) or Section 479 BNSS (maximum undertrial detention).
- **Custody vs. Pre-Arrest Protection:** Regular bail (Sections 480 and 483 BNSS) is sought when the accused is already in custody (or surrenders before the Court). Anticipatory bail (Section 482 BNSS, old Section 438 CrPC) is sought before arrest when a person has reason to believe they may be arrested on an accusation of a non-bailable offence.
- **Court Hierarchy in Punjab:** A bail application in a Magisterial non-bailable case may first be moved before the Illaqa/Trial Magistrate under Section 480 BNSS; where refused or where the offence is Sessions-triable or carries death/life imprisonment, the accused moves the Court of Session under Section 483 BNSS, and thereafter the Punjab and Haryana High Court at Chandigarh under Section 483 BNSS. Under P&H High Court Rules and Orders Vol. III, Ch. 10, Note (2) below Rule 14, except in very special cases, High Court Judges decline to entertain bail applications unless the Sessions Judge or the Court trying the case has already been applied to and has rejected the application.
- **A Bail Order Alone Does Not Open the Jail Gate:** Winning bail in the Sessions Court or High Court is only half the work. Release from District Jail Sangrur requires executing the personal bond and solvent surety bond before the concerned Magistrate (Section 485 BNSS), obtaining judicial acceptance of the surety, and getting the signed release order — locally called the **Robkar** (Section 487 BNSS, old Section 442 CrPC) — transmitted to the Officer in Charge of the Jail.

---

### B. Governing Statutory Framework (BNSS 2023 — Gazette Verified)

Every section below has been verified directly against the official Gazette of India Extraordinary text of BNSS 2023 (\`CG-DL-E-25122023-250884\`):

1. **Section 2(1)(b), (c), (d), (e) BNSS 2023 (Statutory Definitions — Newly Introduced):**
   - **Section 2(1)(b):** *"bail"* means release of a person accused of or suspected of commission of an offence from the custody of law upon certain conditions imposed by an officer or Court on execution by such person of a bond or a bail bond.
   - **Section 2(1)(d):** *"bail bond"* means an undertaking for release with surety.
   - **Section 2(1)(e):** *"bond"* means a personal bond or an undertaking for release without surety.
2. **Section 187(3) BNSS 2023 (Default / Statutory Bail):** No Magistrate shall authorise detention of the accused in custody under Section 187(3) for a total period exceeding **(i) ninety days**, where the investigation relates to an offence punishable with death, imprisonment for life, or imprisonment for a term of ten years or more; or **(ii) sixty days**, where the investigation relates to any other offence. On expiry of the 90-day or 60-day period without completion of investigation (filing of police report/challan), the accused person **shall be released on bail** if he is prepared to and does furnish bail, and every person so released is deemed released under Chapter XXXV.
3. **Section 478 BNSS 2023 (Bail in Bailable Offences):** A person accused of a bailable offence who is arrested/detained without warrant or appears/is brought before a Court and is prepared to give bail shall be released on bail. If the officer or Court thinks fit, and **shall** if the person is indigent and unable to furnish surety, release him on execution of a bond for appearance without sureties. Under the Explanation to Section 478(1), inability to give bail within **one week** of arrest is sufficient ground to presume indigency.
4. **Section 479 BNSS 2023 (Maximum Period for Which Undertrial Prisoner Can Be Detained):**
   - **Sub-section (1) & First Proviso:** An undertrial detained for an offence not punishable with death or life imprisonment who has undergone detention extending up to **one-half** of the maximum prescribed imprisonment shall be released on bail. Under the newly added **first proviso**, a **first-time offender** (who has never been convicted of any offence in the past) shall be released on **bond** by the Court upon undergoing detention extending up to **one-third** of the maximum prescribed imprisonment. Under the second proviso, after hearing the Public Prosecutor and recording written reasons, the Court may order continued detention beyond one-half or release on bail bond instead of personal bond. Under the third proviso, no undertrial shall in any case be detained during investigation, inquiry, or trial for more than the maximum period of imprisonment provided for the offence.
   - **Explanation:** Detention passed due to delay in proceedings caused by the accused is excluded when computing the detention period.
   - **Sub-section (2) (Multiple-Case Bar):** Notwithstanding sub-section (1), and subject to the third proviso, where an investigation, inquiry, or trial in **more than one offence or in multiple cases** are pending against a person, he shall not be released on bail by the Court under Section 479.
   - **Sub-section (3) (Jail Superintendent's Statutory Duty):** The Superintendent of jail where the accused is detained, on completion of one-half or one-third of the period mentioned in sub-section (1), as the case may be, **shall forthwith make an application in writing to the Court** to proceed under sub-section (1) for the release of such person on bail.
5. **Section 480 BNSS 2023 (Bail in Non-Bailable Offences Before Courts Other Than High Court or Court of Session):**
   - **Sub-section (1):** Prohibits a Magistrate from releasing an accused if (i) there appear reasonable grounds for believing he has been guilty of an offence punishable with death or imprisonment for life, or (ii) the offence is cognizable and he has prior convictions of the specified gravity (death/life/7+ years, or two or more convictions of cognizable offences carrying 3 to under 7 years).
   - **First Proviso:** Allows release even in clauses (i) or (ii) if the person is a **child** (expanded from "under the age of sixteen years" in CrPC s. 437(1)), a **woman**, or **sick or infirm**.
   - **Third Proviso (Crucial BNSS Addition):** The mere fact that an accused may be required for being identified by witnesses during investigation **or for police custody beyond the first fifteen days** shall not be sufficient ground for refusing bail if he is otherwise entitled to bail and gives an undertaking to comply with Court directions.
   - **Fourth Proviso:** Mandatory opportunity of hearing to the Public Prosecutor where the alleged offence is punishable with death, imprisonment for life, or imprisonment for seven years or more.
   - **Sub-sections (3), (5), (6), (7):** Mandatory conditions under sub-s. (3) for offences punishable with 7+ years or specified chapters; power of the Court which granted bail to cancel it and commit the person to custody under sub-s. (5); **60-day Magisterial trial bail rule** under sub-s. (6) (if trial of a non-bailable offence triable by a Magistrate is not concluded within 60 days from the first date fixed for taking evidence and the accused remained in custody throughout, he shall be released on bail unless the Magistrate records written reasons otherwise); and post-trial pre-judgment release under sub-s. (7).
6. **Section 481 BNSS 2023 (Bail to Appear Before Next Appellate Court):** Requires execution of a bond or bail bond before conclusion of trial or disposal of appeal, remaining in force for **six months**.
7. **Section 482 BNSS 2023 (Direction for Grant of Bail to Person Apprehending Arrest — Anticipatory Bail):**
   - **Sub-section (1):** Any person with reason to believe he may be arrested on an accusation of a non-bailable offence may apply to the High Court or Court of Session for a direction that in the event of arrest he shall be released on bail. Unlike amended CrPC Section 438(1), (1A), and (1B), BNSS Section 482(1) omits the statutory list of four factors and the interim-order / mandatory-presence-at-final-hearing sub-sections.
   - **Sub-section (2):** Authorises conditions including availability for police interrogation, non-inducement/non-threat to witnesses, not leaving India without previous permission of the Court, and conditions under Section 480(3).
   - **Sub-section (3):** Directs release upon arrest without warrant if prepared to give bail, and mandates a bailable warrant in the first instance if a Magistrate taking cognizance decides to issue a warrant.
   - **Sub-section (4):** Express statutory bar — Section 482 does not apply to accusations under **Section 65** or **Section 70(2)** of the Bharatiya Nyaya Sanhita, 2023 (BNS 2023).
8. **Section 483 BNSS 2023 (Special Powers of High Court or Court of Session Regarding Bail):**
   - **Sub-section (1):** Empowers the High Court or Court of Session to direct release on bail of any person accused of an offence and in custody, impose conditions under Section 480(3), or set aside/modify any condition imposed by a Magistrate. First proviso mandates notice to the Public Prosecutor for Sessions-triable or life-imprisonment offences unless written reasons record impracticability; second proviso mandates notice to the Public Prosecutor within 15 days for BNS Section 65 or Section 70(2) offences.
   - **Sub-section (2):** Presence of the informant or an authorised person is **obligatory** at the hearing of a bail application for BNS Section 65 or Section 70(2) offences.
   - **Sub-section (3):** Cancellation of bail — High Court or Court of Session may direct that any person released on bail under Chapter XXXV be arrested and committed to custody.
9. **Sections 484–496 BNSS 2023 (Bonds, Sureties, Release Order / Robkar & Forfeiture — Exact Gazette Mapping):**
   - **Section 484:** Amount of bond shall be fixed with due regard to circumstances and **shall not be excessive**; High Court or Court of Session may direct reduction of bail required by a police officer or Magistrate. *(Critical correction: Section 484 BNSS corresponds to old Section 440 CrPC, NOT Section 441 CrPC.)*
   - **Section 485:** Bond of accused and sureties before release; under **Section 485(4)**, the Court may accept **affidavits** in proof of fitness or sufficiency of sureties, or hold an inquiry itself or through a subordinate Magistrate. *(Corresponds to old Section 441 CrPC.)*
   - **Section 486:** Mandatory **declaration by sureties** stating the number of persons to whom the surety has stood surety including the accused, with all relevant particulars. *(Corresponds to old Section 441A CrPC.)*
   - **Section 487:** **Discharge from custody (Statutory basis of the Robkar)** — as soon as the bond or bail bond is executed, the person shall be released, and when he is in jail, the Court admitting him to bail **shall issue an order of release to the officer in charge of the jail**, who on receipt of the order shall release him (unless liable to be detained for some other matter under Section 487(2)). *(Corresponds to old Section 442 CrPC.)*
   - **Sections 488–496:** Insufficient sureties (s. 488), discharge of sureties on application (s. 489), cash or Government promissory note deposit in lieu of recognizance except good-behaviour bonds (s. 490), forfeiture procedure (s. 491), cancellation of bond on forfeiture (s. 492), insolvency/death of surety (s. 493), bond required from a **child** executed by surety alone (s. 494, updated from "minor" in CrPC s. 448), appeal from forfeiture orders (s. 495), and power to direct levy of amount due (s. 496).
10. **Section 531 BNSS 2023 (Repeal and Savings):** Section 531(1) repeals CrPC 1973; Section 531(2)(a) saves any appeal, application, trial, inquiry, or investigation pending immediately before commencement (1 July 2024) to be disposed of, continued, held, or made in accordance with CrPC 1973. Note, however, that the Supreme Court has expressly held that the beneficial undertrial provision of **Section 479 BNSS** applies retrospectively to all undertrials in pending cases registered prior to 1 July 2024 (*In Re: Inhuman Conditions in 1382 Prisons*, W.P.(C) No. 406/2013, Order dated 19 November 2024).

---

## Level 2 — Law Student: Statutory Crosswalk, Transitional Law and Bail Categories

### C. Four-Way Statutory Crosswalk (CrPC 1973 to BNSS 2023)

All four crosswalk classifications are kept strictly distinct — \`equivalent\`, \`partial_correspondence\`, \`newly_introduced\`, and \`repealed\` — and verified against the BNSS 2023 Gazette and India Code CrPC 1973:

- **Newly Introduced (\`newly_introduced\`):** Section 2(1)(b), (d), (e) BNSS 2023 — explicit definitions of *"bail"*, *"bail bond"* (with surety), and *"bond"* (without surety), which had no counterpart in Section 2 CrPC 1973.
- **Partial Correspondence (\`partial_correspondence\`):**
  - **Section 167(2) proviso (a) CrPC 1973 -> Section 187(3) BNSS 2023:** 90-day / 60-day default bail limits correspond, but Section 187(2) BNSS introduces "in parts" police custody within the initial 40/60 days of the 60/90-day detention period.
  - **Section 436A CrPC 1973 -> Section 479 BNSS 2023:** Retains the 1/2 maximum-sentence rule, adds the newly introduced **1/3rd first-time offender** rule, adds the **sub-section (2) multiple-offence / multiple-case bar**, and adds the **sub-section (3) Jail Superintendent written-application duty**.
  - **Section 437 CrPC 1973 -> Section 480 BNSS 2023:** Replaces "under the age of sixteen years" with **"child"** in the first proviso, and adds **"or for police custody beyond the first fifteen days"** to the third proviso so that potential staggered police custody cannot by itself be used to deny bail.
  - **Section 438 CrPC 1973 -> Section 482 BNSS 2023:** Omits the 2005-inserted four statutory factors of CrPC s. 438(1)(i)–(iv) and omits CrPC s. 438(1A) and (1B); updates the statutory bar in sub-section (4) to BNS Sections 65 and 70(2).
  - **Section 439 CrPC 1973 -> Section 483 BNSS 2023:** Substantially corresponds while updating mandatory PP notice and obligatory informant presence to BNS Sections 65 and 70(2).
  - **Section 448 CrPC 1973 -> Section 494 BNSS 2023:** Replaces "minor" with **"child"**.
- **Equivalent (\`equivalent\`):**
  - Section 436 CrPC -> Section 478 BNSS (bailable offences & 1-week indigency presumption).
  - Section 437A CrPC -> Section 481 BNSS (6-month appellate appearance bond).
  - Section 440 CrPC -> Section 484 BNSS (non-excessive bond amount & reduction).
  - Section 441 CrPC -> Section 485 BNSS (bond of accused and sureties; affidavit proof under s. 485(4)).
  - Section 441A CrPC -> Section 486 BNSS (declaration by sureties).
  - Section 442 CrPC -> Section 487 BNSS (discharge from custody / release order to jail officer).
  - Sections 443–447, 449–450 CrPC -> Sections 488–493, 495–496 BNSS (insufficient sureties, discharge of sureties, cash deposit in lieu, forfeiture, cancellation of bond, insolvency/death, appeals, levy).
- **Repealed (\`repealed\`):** CrPC 1973 as a whole is repealed by Section 531(1) BNSS 2023, subject to the pending-proceedings savings clause in Section 531(2)(a).

### D. Five-Level Learning Progression Summary

This chapter is structured across all five progressive levels:
- **Level 1 — Beginner:** Core concepts of bail, bond vs. bail bond, court hierarchy, and why a Robkar is needed after a bail order.
- **Level 2 — Law Student:** Exact BNSS–CrPC crosswalk, Section 531 transitional rule, and doctrinal separation of regular, anticipatory, default, interim bail, and cancellation.
- **Level 3 — Junior Advocate:** Parity analysis, custody computation, the 7-step oral and written bail structure, P&H High Court Rules and Orders Vol. III Ch. 10, and Sangrur bail-bond / Robkar workflow.
- **Level 4 — Practising Advocate:** Directly verified Supreme Court judgments, handling objections and defects, and executing fictional drafting & Robkar specimens.
- **Level 5 — Advanced Research:** Statutory edge cases (Section 479(2) multiple-case bar vs. Article 21, Section 480(1) third proviso vs. Section 187(2) staggered police custody, cancellation vs. setting aside perverse bail, and the verification roadmap).

### E. Separate Doctrinal and Practical Treatment of Bail Categories

Students and practitioners must never conflate distinct bail remedies in one loosely worded petition:

1. **Regular Bail (Sections 480 and 483 BNSS; old Sections 437 and 439 CrPC):** Applies only when the accused is in custody. Evaluate (a) prima facie involvement and specific role attribution, (b) severity of punishment and statutory bars (such as Section 37 NDPS Act for commercial quantity, where applicable — verify exact special-statute text separately), (c) custody undergone and stage of investigation/trial (challan filed, charges framed, prosecution witnesses examined), (d) flight risk, witness tampering, and criminal antecedents, and (e) compliance with arrest safeguards under Section 35(3) BNSS (old Section 41A CrPC) for offences punishable up to seven years.
2. **Anticipatory Bail (Section 482 BNSS; old Section 438 CrPC):** Pre-arrest protection sought before the Court of Session or High Court on reasonable apprehension of arrest in a non-bailable offence. Check statutory bars immediately: Section 482(4) BNSS (BNS ss. 65 and 70(2)), and special-statute bars such as Section 18 of the SC/ST (Prevention of Atrocities) Act, 1989 (verify special-statute text separately). As held by the 5-Judge Constitution Bench in *Sushila Aggarwal v. State (NCT of Delhi)* (29 January 2020), anticipatory bail protection need not invariably be limited to a fixed period and can ordinarily continue till the end of trial unless special circumstances warrant restriction.
3. **Default / Statutory Bail (Section 187(3) BNSS; old Section 167(2) CrPC):** An indefeasible statutory right independent of the merits of the accusation once the 60-day or 90-day investigation limit expires without filing of the police report, provided the accused **avails** the right by applying and offering to furnish bail before the challan is actually filed (*Rakesh Kumar Paul v. State of Assam*, 16 August 2017). Remember the critical 10-year boundary from *Rakesh Kumar Paul*: offences punishable *"up to 10 years"* fall in the **60-day** bracket; the **90-day** bracket requires a statutory minimum punishment of at least 10 years (or death/life imprisonment).
4. **Interim Bail:** Temporary release granted pending final disposal of a regular or anticipatory bail application (or for urgent humanitarian/medical grounds or to enable joining investigation), subject to strict compliance with interim conditions and subsequent confirmation or surrender.
5. **Cancellation of Bail vs. Setting Aside a Perverse Bail Order (Section 480(5) and Section 483(3) BNSS; old Sections 437(5) and 439(2) CrPC):** As clarified by the 3-Judge Bench in *Deepak Yadav v. State of U.P.* (20 May 2022), **cancellation of bail** ordinarily hinges on supervening circumstances after release (misuse of liberty, threatening witnesses, absconding, committing a fresh offence), whereas a superior Court may **set aside** an order granting bail even without supervening misconduct if the lower Court ignored relevant material, relied on irrelevant considerations, or passed a perverse/unreasoned order.

---

## Level 3 — Junior Advocate: Parity, Custody, Courtroom Advocacy & Punjab Robkar Workflow

### F. Parity with Co-Accused and Custody Computation

1. **Disciplined Parity Analysis:** Parity is a persuasive principle rooted in consistency, never an automatic entitlement. As reaffirmed in *Tarun Kumar v. Assistant Director, Directorate of Enforcement* (\`2023 INSC 1006\`, 20 November 2023), a Court must examine the **exact role** attributed to the applicant compared with the co-accused already released on bail, the nature of recovery or incriminating material, and whether the co-accused's bail order was passed on comparable merits rather than an irrelevant or erroneous concession. Always annex a certified/authenticated copy of the co-accused's bail order and set out a side-by-side factual comparison (FIR role, recovery, injury attribution, disclosure-statement dependence, custody period, and antecedents).
2. **Accurate Custody Computation:**
   - **For Regular Bail:** State exact date of arrest, date of first production, total days/months in judicial custody, and whether a custody certificate from District Jail Sangrur is available on record.
   - **For Default Bail (Section 187(3) BNSS):** Count from the date of first judicial remand (verify exact day-one counting rule against Supreme Court case law: **VERIFICATION PENDING**), check the exact maximum/minimum sentence of every invoked penal section, and verify with the Ahlmad/eCourts portal whether the challan has been presented before filing the default-bail application at the opening of Court on Day 61 or Day 91.
   - **For Section 479 BNSS Undertrial Release:** Compute 1/3rd (first-time offender) or 1/2 (other eligible undertrial) of the maximum prescribed sentence, deduct any period of delay demonstrably caused by the accused (Explanation to Section 479(1)), and verify that no second offence or multiple case is pending (Section 479(2) bar).

### G. Structuring Oral and Written Bail Arguments (7-Step Architecture)

Whether drafting a regular bail petition before the Sessions Judge, Sangrur, or a CRM-M petition before the Punjab and Haryana High Court, organise both the petition and your 3-minute oral opening in seven crisp steps:

1. **Jurisdiction, Maintainability & Candid Disclosures:** State the exact section (e.g., Section 483 BNSS), whether it is the 1st/2nd/subsequent bail application, the fate and date of any earlier Sessions/High Court rejection order (annexed), and complete disclosure of pending FIRs or clean antecedents.
2. **Chronology & Statutory Gateways:** FIR number, date, police station, invoked sections, date of arrest, total custody undergone, challan/charge/PW stage, and whether any statutory bar (e.g., Section 37 NDPS, Section 482(4) BNSS) applies or is inapplicable.
3. **Specific Role Attribution & Evidentiary Fragility:** Distinguish the applicant from principal assailants; highlight absence of recovery, delay in FIR, or sole reliance on a co-accused's disclosure statement without independent corroboration.
4. **Arrest-Safeguard & Procedural Non-Compliance:** For offences punishable up to 7 years, demonstrate any breach of Section 35(3) BNSS (old Section 41A CrPC) as reinforced by *Satender Kumar Antil v. CBI* (11 July 2022 and \`2026 INSC 115\`, 15 January 2026).
5. **Parity with Co-Accused:** Show identical or lesser role than the bailed co-accused, annexing the co-accused's bail order.
6. **Custody, Trial Delay & Undertrial Rights:** Quantify custody undergone against likely trial duration (number of cited vs. examined prosecution witnesses), Section 480(6) 60-day Magisterial trial rule, or Section 479 BNSS thresholds.
7. **Roots in Community, No Flight Risk & Undertaking:** Establish permanent residence, family ties, solvency to furnish bonds/sureties, and explicit undertaking to appear on every date and not influence witnesses.

## Level 4 — Practising Advocate: Verified Supreme Court Precedents, Objections & Specimens

### H. Leading Supreme Court Judgments (Verified Directly from Official \`api.sci.gov.in\` PDFs)

Every judgment numbered 1–7 below was downloaded and verified directly from its official \`api.sci.gov.in\` PDF (coram, case number, date, and ratio verified from the primary PDF). Judgments not yet retrieved as standalone official PDFs are explicitly separated at the end and marked **VERIFICATION PENDING**:

1. **Sushila Aggarwal and others v. State (NCT of Delhi) and another**
   - **Court & Case No.:** Supreme Court of India · SLP (Criminal) Nos. 7281–7282/2017 · **Date:** 29 January 2020
   - **Coram & Bench Strength:** 5-Judge Constitution Bench — Arun Mishra, Indira Banerjee, Vineet Saran, M.R. Shah, and S. Ravindra Bhat, JJ.
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2017/28027/28027_2017_3_1501_20088_Judgement_29-Jan-2020.pdf\`
   - **Verified Ratio:** Overruled earlier decisions limiting anticipatory bail to a fixed time period; held that protection granted under Section 438 CrPC (now Section 482 BNSS) should not invariably be limited to a fixed period and should normally continue till the end of trial, while Courts retain discretion to impose appropriate conditions or restrict duration in special circumstances.
2. **Satender Kumar Antil v. Central Bureau of Investigation & Anr. (2022 Judgment)**
   - **Court & Case No.:** Supreme Court of India · M.A. No. 1849 of 2021 in SLP (Crl.) No. 5191 of 2021 · **Date:** 11 July 2022
   - **Coram & Bench Strength:** 2-Judge Bench — Sanjay Kishan Kaul, J. and M.M. Sundresh, J. (authored by M.M. Sundresh, J.)
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2021/27955/27955_2021_5_1505_36261_Judgement_11-Jul-2022.pdf\`
   - **Verified Ratio:** Emphasised personal liberty, presumption of innocence, and strict compliance with Section 41 and Section 41A CrPC; directed that non-compliance entitles the accused to bail and urged timely disposal of bail applications and avoidance of unnecessary custody.
3. **Satender Kumar Antil v. Central Bureau of Investigation & Anr. (2026 BNSS Section 35 Order)**
   - **Court & Case No.:** Supreme Court of India · M.A. No. 2034 of 2022 in M.A. No. 1849 of 2021 in SLP (Crl.) No. 5191 of 2021 (with M.A. No. 2035 of 2022) · **Neutral Citation:** \`2026 INSC 115\` · **Date:** 15 January 2026
   - **Coram & Bench Strength:** 2-Judge Bench — M.M. Sundresh, J. and Nongmeikapam Kotiswar Singh, J.
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2022/37889/37889_2022_5_2_67463_Judgement_15-Jan-2026.pdf\`
   - **Verified Ratio:** Clarified that the power of arrest under Section 35(6) read with Section 35(1)(b) BNSS 2023 pursuant to a notice under Section 35(3) BNSS is **not a matter of routine but an exception**, and police officers must be circumspect and slow in exercising arrest power unless absolutely warranted.
4. **Rakesh Kumar Paul v. State of Assam**
   - **Court & Case No.:** Supreme Court of India · SLP (Crl.) No. 2009 of 2017 with SLP (Crl.) No. 2176 of 2017 · **Date:** 16 August 2017
   - **Coram & Bench Strength:** 3-Judge Bench — Madan B. Lokur, J., Deepak Gupta, J. (concurring on 60/90-day construction and indefeasible right), and Prafulla C. Pant, J. (dissenting in part)
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2017/7091/7091_2017_Judgement_16-Aug-2017.pdf\`
   - **Verified Ratio:** Majority held that the 90-day default bail period applies only where the offence carries a minimum punishment of not less than 10 years (or death/life imprisonment); offences punishable *"up to 10 years"* fall in the **60-day** category, and default bail is an indefeasible right that must be exercised by the accused offering to furnish bail before the challan is filed.
5. **Deepak Yadav v. State of U.P. & Anr.**
   - **Court & Case No.:** Supreme Court of India · Criminal Appeal No. 861 of 2022 (arising out of SLP (Crl.) No. 9655 of 2021) · **Date:** 20 May 2022
   - **Coram & Bench Strength:** 3-Judge Bench — N.V. Ramana, CJI, Krishna Murari, J. (author), and Hima Kohli, J.
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2021/28186/28186_2021_6_1502_36038_Judgement_20-May-2022.pdf\`
   - **Verified Ratio:** Distinguished between cancellation of bail for supervening post-release misconduct and setting aside a perverse/unjustified bail order where the Court failed to consider material factors such as gravity of offence, role, and antecedents.
6. **Tarun Kumar v. Assistant Director, Directorate of Enforcement**
   - **Court & Case No.:** Supreme Court of India · Criminal Appeal arising out of SLP (Crl.) No. 9431 of 2023 · **Neutral Citation:** \`2023 INSC 1006\` · **Date:** 20 November 2023
   - **Coram & Bench Strength:** 2-Judge Bench — Aniruddha Bose, J. and Bela M. Trivedi, J. (authored by Bela M. Trivedi, J.)
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2023/29998/29998_2023_17_1501_48447_Judgement_20-Nov-2023.pdf\`
   - **Verified Ratio:** Held that parity is not the sole or mechanical ground for granting bail; Courts must compare the exact role and material against each accused, while also emphasising speedy trial under Article 21 when detention continues.
7. **In Re: Inhuman Conditions in 1382 Prisons (Section 479 BNSS Retroactive Application Order)**
   - **Court & Case No.:** Supreme Court of India · Writ Petition (Civil) No. 406/2013 · **Date:** 19 November 2024
   - **Coram & Bench Strength:** 2-Judge Bench — Hrishikesh Roy, J. and S.V.N. Bhatti, J.
   - **Official Source:** \`https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf\`
   - **Verified Ratio:** Reaffirmed that the beneficial provisions of Section 479 BNSS 2023 (including the 1/3rd first-time offender threshold and Jail Superintendent's duty under Section 479(3)) apply retrospectively to all eligible undertrials in pending cases registered prior to 1 July 2024.

**Standalone Primary PDF Retrieval Pending (Do Not Cite Specific Case Numbers / Paragraphs Without Opening Official PDFs):**
- *Gurbaksh Singh Sibbia v. State of Punjab* (anticipatory bail foundational principles) — **VERIFICATION PENDING — official primary source retrieval pending**.
- *Arnesh Kumar v. State of Bihar* (arrest necessity in offences up to 7 years) — **VERIFICATION PENDING — official primary source retrieval pending**.
- *Dolat Ram v. State of Haryana* (cancellation of bail principles) — **VERIFICATION PENDING — official primary source retrieval pending**.
- *Sanjay Chandra v. CBI* (bail as rule, jail as exception in economic offences) — **VERIFICATION PENDING — official primary source retrieval pending**.
- *Bikramjit Singh v. State of Punjab* (indefeasible right to default bail upon filing application before challan) — **VERIFICATION PENDING — official primary source retrieval pending** (the \`pdfdate/index1.php\` link did not return a valid PDF on direct retrieval).

### I. Punjab Practice: Punjab and Haryana High Court Rules and Orders (Vol. III, Ch. 10 — Verified)

All rules below are verified directly from the official text of **Punjab and Haryana High Court Rules and Orders, Volume III, Chapter 10 (*Bail and recognizance*)**:

- **Rule 1 (Principles governing grant of bail):** For every bailable offence, bail is a **right, not a favour**. Magistrates must bear in mind the social status of the accused and fix bail that is **not excessive**. The amount of bail and the offence charged with section must be stated on the face of any order detaining the accused in lock-up in default of furnishing bail.
- **Rule 2 & Rule 4 (Personal recognizance & cash deposit):** Courts may release on personal bond without sureties in bailable cases (Rule 2) and may accept cash or Government promissory notes in lieu of bail except good-behaviour bonds (Rule 4; now Section 490 BNSS).
- **Rule 5 (Promptness):** *"It is a hardship to detain parties under trial in prison an hour longer than the law requires."*
- **Rules 7 & 8 (Holidays & absence of Sessions Judge):** Sessions Judges should allow urgent bail applications to be presented at their residence on holidays at a fixed hour when unavoidable (Rule 7), and arrange for hearing urgent bail applications when unavoidably absent from station (Rule 8).
- **Rule 9 (Inquiry about sufficiency of bonds):** Expressly deprecates needless police inquiries that keep the accused in custody pending verification; highlights that the Court may accept **affidavits** to determine surety sufficiency (now Section 485(4) BNSS) while satisfying itself that the surety is a person of substance.
- **Rule 9A (Anti-bogus / anti-stock surety rule — inserted vide Correction Slip No. 32 Rules/II.D4, dated 6 September 2007):** In all cases under the **NDPS Act**, serious offences carrying **more than 10 years imprisonment**, or special enactments, the surety **shall furnish two copies of his latest passport-size photograph** (not older than **six months** — one retained in the Court record, one sent to the concerned police station) along with one of the prescribed identity documents: (1) Passport, (2) Election Commission of India Voter ID, (3) PAN Card, (4) photo ATM/Debit/Credit Card of a nationalised or standing private bank, (5) Government/Public Statutory Corporation ID, or (6) another authority-issued identity/address document accepted by the Judge/Magistrate for recorded reasons — failing which police verification of identity and address is ordered under Clause 7.
- **Note (2) below Rule 14 (Exhaustion of Sessions remedy):** Except in very special cases, High Court Judges decline to entertain bail applications unless the Sessions Judge or trying Court has already been applied to and rejected the application.
- **Rule 15 (Bail applications to be treated as urgent — amended vide Correction Slip No. 40 Rules/II.D4, dated 10 December 2021):**
  - **(i)** All bail applications in criminal cases including appeals must be treated as **urgent**.
  - **(ii)** Copy of the reply or status report by the police/prosecution **shall be furnished to the accused or his counsel**.
  - **(iii)** Non-bailable bail applications must **ordinarily be disposed of within 3 to 7 days** from the date of first hearing; if not, the Presiding Officer must record reasons in the order itself; and **a copy of the bail order must be furnished to the accused on the date of pronouncement itself**.
- **Rule 16 (No forwarding of original bail file to prosecution):** It is irregular for criminal courts to forward original bail applications and connected documents to the Prosecuting Agency for report; instead, fix a definite hearing date on notice.

*(Note: Vol. III Ch. 10 still prints old CrPC 1898 section numbers such as ss. 496–514; their functional mapping to BNSS 2023 ss. 478–496 is set out in Section B and Section C above, while formal High Court notification updating printed rule references remains VERIFICATION PENDING.)*

### J. Post-Order Release Workflow: Bail Bonds, Surety Verification and Robkar to District Jail Sangrur

1. **Verified Official Sangrur Court Establishments & Forms** (retrieved from \`https://sangrur.dcourts.gov.in/\`):
   - **District Headquarters (Sangrur):** District and Sessions Court, Civil Judge (Senior Division), Chief Judicial Magistrate. **Sub-Divisional / Taluka Courts:** Sunam, Moonak, and Dhuri.
   - **Official Downloadable Forms on District Court Sangrur Portal:** *Bail Bond*, *Address Form*, *Vakalatnama*, *Memorandum of Appearance*, *Opening Sheets*, *Index Form for Case Filing*, *Objections Check List*, *Form to apply Copy in Copying Agency*, *Fard Talbana*, and *Aadhaar Consent Form*.
2. **Step-by-Step Post-Order Release Sequence (Statutory Basis + Local Verification Boundaries):**
   - **Step 1 — Obtain Bail Order Immediately:** Rely on P&H HC Rules Vol. III, Ch. 10, Rule 15(iii) to obtain a copy of the bail order on the date of pronouncement (or downloaded/authenticated High Court order as directed by the High Court order).
   - **Step 2 — Audit Every Particular on the Bail Order:** Before tendering bonds, verify the accused's exact name, parentage, FIR number, date, Police Station, and **every single penal section** (including added or altered offences). A missing added section will cause the Jail Superintendent to refuse release under Section 487(2) BNSS.
   - **Step 3 — Prepare Personal Bond, Surety Bond & Section 486 Declaration:** Fill the official Sangrur *Bail Bond* form and *Address Form*, attach the surety's mandatory **Section 486 BNSS declaration** (stating how many accused persons the surety has stood surety for), attach an affidavit of solvency/sufficiency (Section 485(4) BNSS & Vol. III Ch. 10 Rule 9), and for NDPS / >10-year offences attach **two passport photos (<6 months old)** and a listed ID under **Rule 9A**. *(Whether Sangrur/Sunam Magistrates locally insist on latest Jamabandi/Fard with Patwari report, original Vehicle RC, or Bank FDR for specific bond thresholds: **PENDING LOCAL VERIFICATION**.)*
   - **Step 4 — Tender Before Concerned Magistrate & Acceptance:** Present the bail order, bonds, and surety in person before the Illaqa/Trial/Duty Magistrate. Once satisfied, the Magistrate accepts and attests the bonds.
   - **Step 5 — Issuance & Transmission of the Robkar (Release Order under Section 487 BNSS):** Upon acceptance of bonds, the Court issues the signed and sealed release order (**Robkar**) addressed to the Superintendent, District Jail Sangrur, directing release of the accused in that FIR/case if not required in any other case. *(Exact Sangrur Ahlmad Robkar-preparation desk, e-Prison / FASTER electronic transmission vs. physical dasti/messenger cut-off timings, and District Jail Sangrur evening release cut-off hours: **PENDING LOCAL VERIFICATION**.)*

---

### K. Common Objections, Defects and Procedural Remedies

- **Suppression of Prior Bail Petitions or Pending FIRs:** Registry or Public Prosecutor raises a fatal credibility objection. *Remedy:* Include a mandatory paragraph stating whether any prior bail application was filed/decided/pending in any Court, and disclose all pending FIRs with bail status.
- **Direct Filing in High Court Without Approaching Sessions Court:** Barred in ordinary cases under P&H High Court Rules and Orders Vol. III, Ch. 10, Note (2) below Rule 14. *Remedy:* Move the Court of Session first and annex the certified copy of the Sessions rejection order.
- **Delay Beyond 7 Days or Missing Copy of Status Report:** *Remedy:* Respectfully invoke P&H High Court Rules and Orders Vol. III, Ch. 10, Rule 15(ii) (right to copy of prosecution reply/status report) and Rule 15(iii) (3–7 day ordinary disposal timeline and same-day copy of bail order).
- **Clerical Mismatch of Added Penal Sections Blocking Robkar Release:** Jail Superintendent declines release under Section 487(2) BNSS because a newly added section (e.g., Section 29 NDPS or an enhanced BNS section) is absent from the bail order. *Remedy:* Move an urgent application for correction/addition of the omitted section in the bail order before the granting Court before issuing a fresh Robkar.
- **Stock Surety Objection or Prolonged Police Verification:** *Remedy:* Tender a genuine solvent surety with a truthful Section 486 BNSS declaration, affidavit of sufficiency under Section 485(4) BNSS and Vol. III Ch. 10 Rule 9, and Rule 9A photographs + ID where applicable; request acceptance on affidavit rather than indefinite police verification.

### L. Fictional Educational Specimen 1: Regular Bail Application

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, FIR details, dates, and facts below are entirely fictional for classroom training only. Do not file in any court.

\`\`\`text
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

IN THE COURT OF THE SESSIONS JUDGE, SANGRUR (PUNJAB)

Bail Application No. ______ of 2026
(Under Section 483 of the Bharatiya Nagarik Suraksha Sanhita, 2023)

IN THE MATTER OF:
Harpreet Singh (fictional) son of Gurmail Singh (fictional),
aged about 29 years, resident of Village Lehra Kalan (fictional),
Tehsil Sunam, District Sangrur, Punjab
(presently confined in District Jail, Sangrur)                ... Petitioner / Applicant

VERSUS

State of Punjab                                               ... Respondent

FIR No.: 0000 (fictional) dated 14.09.2026
Under Sections: [Insert applicable BNS 2023 sections — fictional]
Police Station: City Sunam (fictional), District Sangrur

APPLICATION UNDER SECTION 483 BNSS 2023 FOR GRANT OF REGULAR BAIL

MOST RESPECTFULLY SHOWETH:

1. That this is the FIRST regular bail application filed by the Petitioner before this
   Hon'ble Court. An earlier bail application under Section 480 BNSS was dismissed by
   the Learned SDJM, Sunam vide order dated 05.10.2026 (copy annexed as Annexure P-1).
   No other bail petition is pending before any Court.
2. That the Petitioner was arrested on 16.09.2026 and has been in continuous judicial
   custody since 17.09.2026 (over three months). Final report (challan) has already been
   presented on 10.11.2026; charges are yet to be framed and 14 prosecution witnesses
   remain to be examined.
3. That the Petitioner is falsely implicated solely on the alleged disclosure statement
   of co-accused [X] (fictional); no recovery has been effected from the Petitioner's
   conscious possession.
4. That co-accused [Y] (fictional), facing an identical role attribution, has already been
   admitted to regular bail vide order dated 28.11.2026 (copy annexed as Annexure P-2),
   entitling the Petitioner to consideration on parity.
5. That the Petitioner has clean antecedents (no other FIR pending), has permanent roots
   in Tehsil Sunam, District Sangrur, poses no flight risk, and undertakes to furnish
   solvent bail bonds under Section 485 BNSS and abide by all conditions imposed by this
   Hon'ble Court.

PRAYER:
It is, therefore, respectfully prayed that this Hon'ble Court may be pleased to release
the Petitioner on regular bail in FIR No. 0000 (fictional) dated 14.09.2026 during the
pendency of trial, on such terms and conditions as this Hon'ble Court deems fit.

Place: Sangrur                                   Submitted through Counsel
Date: [Fictional Date]                           Advocate for the Petitioner
                                                 [Enrolment No. — Fictional]

FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE
\`\`\`

### M. Fictional Educational Specimen 2: Post-Order Surety Bond & Robkar Release Checklist

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** Educational workflow template only. Local Sangrur/Sunam counter rules and District Jail Sangrur release timings remain **PENDING LOCAL VERIFICATION**.

1. **Order Verification:** Check spelling of accused's name, father's name, FIR number, date, Police Station, all penal sections, and exact bond/surety amount specified by the granting Court.
2. **Forms Assembled:** Official Sangrur *Bail Bond* form + *Address Form* + *Vakalatnama/Memo of Appearance* (from \`sangrur.dcourts.gov.in/forms/\`).
3. **Surety Compliance (Sections 485–486 BNSS & Vol. III Ch. 10 Rules 9 & 9A):**
   - Surety's signed **Section 486 BNSS declaration** disclosing total number of persons for whom he has stood surety.
   - Affidavit of sufficiency/solvency under **Section 485(4) BNSS** and **Vol. III Ch. 10 Rule 9**.
   - For NDPS / >10-year offences / special enactments: **two latest passport photographs (<6 months old)** + one listed photo ID document under **Rule 9A**.
   - Local solvency document preference (Jamabandi/Fard, RC, or FDR): **PENDING LOCAL VERIFICATION**.
4. **Magisterial Acceptance & Section 487 BNSS Robkar:** Obtain attestation of bonds before the concerned Magistrate, verify that the signed/sealed **Robkar** (release order to Superintendent, District Jail Sangrur) lists every penal section accurately, and track transmission/delivery to the jail gate (**PENDING LOCAL VERIFICATION** for local dispatch timings).

---

## Level 5 — Advanced Research: Edge Cases, Ethics, Drills & Verification Roadmap

### N. Ethics, Professional Duties and Anti-Hallucination Discipline

- **Candour Toward the Court:** Deliberately suppressing a prior bail rejection or pending FIR violates professional ethics and invites summary dismissal or cancellation of bail.
- **Zero Stock-Surety Facilitation:** Counsel must never arrange or endorse bogus/professional sureties; doing so violates Section 486 BNSS and P&H High Court Rules Vol. III, Ch. 10, Rule 9A.
- **Anti-Hallucination Rule:** Never cite a Supreme Court or High Court judgment, neutral citation, paragraph number, or statutory wording from memory or an unverified AI draft. Verify every statutory text against the Gazette of India or India Code and every precedent against \`api.sci.gov.in\`, \`scr.sci.gov.in\`, or \`highcourtchd.gov.in\`.

### O. Practical Advocacy Drills

1. **Drill 1 (Statutory Audit):** An accused is arrested for an offence carrying maximum imprisonment of 10 years (no minimum sentence prescribed). On Day 61, the challan is not yet filed. Draft a 5-point oral submission claiming default bail under Section 187(3)(ii) BNSS citing *Rakesh Kumar Paul v. State of Assam* (16 August 2017).
2. **Drill 2 (Section 479 BNSS Screening):** A first-time offender in District Jail Sangrur is charged with a single offence punishable with maximum 6 years imprisonment and has completed 25 months in judicial custody without causing delay. Compute his eligibility under the first proviso to Section 479(1) BNSS, check the Section 479(2) bar, and identify the Jail Superintendent's duty under Section 479(3) BNSS.
3. **Drill 3 (Robkar Crisis):** Regular bail is granted under BNS Section X, but the police had added Section Y in the remand paper three days earlier and the bail order omits Section Y. Map the exact corrective steps so District Jail Sangrur does not refuse release under Section 487(2) BNSS.
4. **Drill 4 (Excessive Surety / Delay Objection):** The Magistrate insists on a 3-week police verification of a solvent local surety in a non-NDPS case carrying 5 years maximum sentence. Frame a courteous submission invoking Section 485(4) BNSS and P&H High Court Rules Vol. III, Ch. 10, Rules 5 and 9.

### P. Key Terminology Glossary

- **Bail (Section 2(1)(b) BNSS):** Release of an accused/suspected person from custody of law on conditions imposed by an officer or Court upon execution of a bond or bail bond.
- **Bail Bond (Section 2(1)(d) BNSS):** Undertaking for release **with surety**.
- **Bond (Section 2(1)(e) BNSS):** Personal bond or undertaking for release **without surety**.
- **Default / Statutory Bail (Section 187(3) BNSS):** Indefeasible right to bail upon expiry of 60 or 90 days of custody without filing of the police report, if availed before filing.
- **Parity:** Discretionary principle of treating similarly situated co-accused consistently after comparing role, recovery, and antecedents.
- **Robkar (Section 487 BNSS / old Section 442 CrPC):** Formal release order issued by the Court accepting bail bonds, addressed to the Officer in Charge of the Jail directing the prisoner's release if not required in another case.
- **Stock Surety:** A professional or repeated surety standing bail for multiple unrelated accused persons, targeted by Section 486 BNSS and P&H High Court Rules Vol. III, Ch. 10, Rule 9A.

### Q. Self-Check Summary

Before leaving this chapter, confirm you can: (1) distinguish \`bond\` vs. \`bail bond\` under Section 2(1)(d)–(e) BNSS; (2) map BNSS Sections 478–496 accurately to CrPC Sections 436–450 without falling into the s. 484/s. 441 error; (3) apply the 1/3rd first-time offender rule, multiple-case bar, and Jail Superintendent duty in Section 479 BNSS; (4) cite P&H High Court Rules Vol. III, Ch. 10 Rules 1, 5, 9, 9A, Note (2) to Rule 14, and Rule 15 accurately; and (5) execute the complete post-order bond-to-Robkar release workflow without clerical traps.

### R. Owner Verification Roadmap Before Sign-Off

1. **Standalone Official PDFs Pending Retrieval (\`VERIFICATION PENDING\`):** Retrieve official \`scr.sci.gov.in\` / \`api.sci.gov.in\` PDFs for *Gurbaksh Singh Sibbia*, *Arnesh Kumar*, *Dolat Ram*, *Sanjay Chandra*, and *Bikramjit Singh*, plus the exact day-one counting rule for Section 187(3) BNSS.
2. **High Court Rule Numbering Update (\`VERIFICATION PENDING\`):** Confirm whether the Punjab and Haryana High Court has issued a formal notification updating the printed CrPC 1898 section numbers inside Vol. III, Ch. 10 to BNSS 2023 section numbers.
3. **Sangrur / Sunam Local Desk Verification (\`PENDING LOCAL VERIFICATION\`):** Verify in person at District Courts Sangrur, Sub-Divisional Court Sunam, and District Jail Sangrur: (a) local solvency document thresholds (Jamabandi/Fard, RC, FDR), (b) Ahlmad Robkar preparation & e-Prison/FASTER electronic transmission protocol, and (c) District Jail Sangrur daily Robkar receipt and evening release cut-off hours.
4. **Sole-Owner Legal Sign-Off:** Review and approve EN, PA, and HI drafts before changing status from \`Draft — Legal Verification Pending\`.`,
        contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ ਹੈ (Draft — Legal Verification Pending) · ਸਿੱਖਿਅਕ ਅਨੁਵਾਦ (Educational Translation).** ਇਹ ਅਧਿਆਇ 20 ਦਸੰਬਰ 2026 ਨੂੰ CLPAV4 ਨਿਰਦੇਸ਼ 2 ਅਤੇ 3 ਅਧੀਨ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਸਿੱਖਿਅਕ ਖਰੜਾ ਹੈ. ਇਹ ਮਾਲਕ (Sole-Owner) ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਕਿਸੇ ਵੀ ਚੱਲਦੇ ਮੁਕੱਦਮੇ ਵਿੱਚ ਇਸ 'ਤੇ ਨਿਰਭਰ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ.

### A. ਅਧਿਆਇ ਦੀ ਪਛਾਣ, ਦਾਇਰਾ ਅਤੇ ਖੋਜ ਨਿਯਮ

ਇਹ ਅਧਿਆਇ ਮਾਡਿਊਲ 02, ਅਧਿਆਇ 01 (\`m02-l01\`) — **ਜ਼ਮਾਨਤ ਬਹਿਸ, ਸਮਾਨਤਾ (Parity), ਹਿਰਾਸਤ ਅਤੇ ਰੋਬਕਾਰ ਰਿਹਾਈ ਪ੍ਰਕਿਰਿਆ** — ਨੂੰ ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ (ਖ਼ਾਸ ਕਰਕੇ ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਡਿਵੀਜ਼ਨ) ਅਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਫ਼ੌਜਦਾਰੀ ਵਕਾਲਤ ਦੇ ਅਭਿਆਸ ਲਈ ਵਿਸਥਾਰ ਨਾਲ ਪੇਸ਼ ਕਰਦਾ ਹੈ. ਇਹ ਅਧਿਆਇ ਭਾਰਤੀ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 (BNSS 2023; ਐਕਟ ਨੰ. 46, 2023, ਭਾਰਤ ਦਾ ਅਸਾਧਾਰਨ ਗਜ਼ਟ \`CG-DL-E-25122023-250884\`) ਅਤੇ ਧਾਰਾ 531 BNSS ਅਧੀਨ ਬਕਾਇਆ ਕਾਰਵਾਈਆਂ ਲਈ ਬਚਾਏ ਗਏ ਫ਼ੌਜਦਾਰੀ ਪ੍ਰਕਿਰਿਆ ਸੰਹਿਤਾ, 1973 (CrPC 1973) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ.

ਇਸ ਅਧਿਆਇ ਦਾ ਹਰ ਕਾਨੂੰਨੀ ਨਿਯਮ, ਹਾਈ ਕੋਰਟ ਹਦਾਇਤ ਅਤੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦਾ ਸਿਧਾਂਤ ਅਧਿਕਾਰਤ ਮੁੱਢਲੇ ਸਰੋਤਾਂ ਤੋਂ ਤਸਦੀਕ ਕੀਤਾ ਗਿਆ ਹੈ: BNSS 2023 ਦਾ ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਪਾਠ, India Code CrPC 1973 ਦਾ ਪਾਠ, ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼, ਜਿਲਦ III, ਅਧਿਆਇ 10 (*Bail and recognizance*, ਨਿਯਮ 1–16 ਸਮੇਤ ਨਿਯਮ 9A ਜੋ 6 ਸਤੰਬਰ 2007 ਨੂੰ ਜੋੜਿਆ ਗਿਆ ਅਤੇ ਨਿਯਮ 15 ਜੋ 10 ਦਸੰਬਰ 2021 ਨੂੰ ਸੋਧਿਆ ਗਿਆ), ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ ਦੇ ਅਧਿਕਾਰਤ ਪੋਰਟਲ (\`https://sangrur.dcourts.gov.in/forms/\`) ਅਤੇ \`api.sci.gov.in\` ਤੋਂ ਸਿੱਧੇ ਪ੍ਰਾਪਤ 7 ਅਧਿਕਾਰਤ ਸੁਪਰੀਮ ਕੋਰਟ PDF ਫ਼ੈਸਲੇ. ਜਿਹੜੇ ਫ਼ੈਸਲੇ ਅਧਿਕਾਰਤ PDF ਵਜੋਂ ਸਿੱਧੇ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਏ, ਉਨ੍ਹਾਂ ਅੱਗੇ ਸਪੱਸ਼ਟ ਤੌਰ 'ਤੇ **VERIFICATION PENDING — ਅਧਿਕਾਰਤ ਮੁੱਢਲੇ ਸਰੋਤ ਦੀ ਤਸਦੀਕ ਬਾਕੀ** ਲਿਖਿਆ ਗਿਆ ਹੈ, ਅਤੇ ਸੰਗਰੂਰ/ਸੁਨਾਮ ਜਾਂ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਅਣ-ਤਸਦੀਕਸ਼ੁਦਾ ਸਥਾਨਕ ਕਾਊਂਟਰ ਅਭਿਆਸਾਂ ਅੱਗੇ **PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ)** ਲਿਖਿਆ ਗਿਆ ਹੈ.

---

## ਪੱਧਰ 1 — ਸ਼ੁਰੂਆਤੀ (Level 1 — Beginner): ਜ਼ਮਾਨਤ, ਹਿਰਾਸਤ ਅਤੇ ਜੇਲ੍ਹ ਤੋਂ ਰਿਹਾਈ ਦੀ ਸਮਝ

ਜਦੋਂ ਕਿਸੇ ਵਿਅਕਤੀ ਉੱਤੇ ਕਿਸੇ ਅਪਰਾਧ ਦਾ ਦੋਸ਼ ਲੱਗਦਾ ਹੈ, ਤਾਂ ਜ਼ਮਾਨਤ (Bail) ਉਹ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਹੈ ਜਿਸ ਰਾਹੀਂ ਉਸ ਵਿਅਕਤੀ ਨੂੰ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਜਾਂ ਅਦਾਲਤ ਵੱਲੋਂ ਲਾਈਆਂ ਸ਼ਰਤਾਂ ਉੱਤੇ ਨਿੱਜੀ ਮੁਚਲਕੇ (**Bond**) ਜਾਂ ਜ਼ਾਮਨਾਂ ਸਮੇਤ ਜ਼ਮਾਨਤਨਾਮੇ (**Bail Bond**) ਦੇ ਆਧਾਰ 'ਤੇ ਕਾਨੂੰਨ ਦੀ ਹਿਰਾਸਤ ਤੋਂ ਰਿਹਾਅ ਕੀਤਾ ਜਾਂਦਾ ਹੈ. ਭਾਰਤੀ ਫ਼ੌਜਦਾਰੀ ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ BNSS 2023 ਦੀ ਧਾਰਾ 2(1)(b), (d) ਅਤੇ (e) ਨੇ **"ਜ਼ਮਾਨਤ (bail)"**, **"ਜ਼ਮਾਨਤਨਾਮਾ (bail bond — ਜ਼ਾਮਨ ਸਮੇਤ)"** ਅਤੇ **"ਮੁਚਲਕਾ (bond — ਬਿਨਾਂ ਜ਼ਾਮਨ ਨਿੱਜੀ ਵਚਨਬੱਧਤਾ)"** ਦੀਆਂ ਸਪੱਸ਼ਟ ਕਾਨੂੰਨੀ ਪਰਿਭਾਸ਼ਾਵਾਂ ਦਿੱਤੀਆਂ ਹਨ.

ਸ਼ੁਰੂਆਤੀ ਪੱਧਰ 'ਤੇ ਚਾਰ ਬੁਨਿਆਦੀ ਸਿਧਾਂਤ ਹਰ ਜ਼ਮਾਨਤ ਮਾਮਲੇ ਨੂੰ ਚਲਾਉਂਦੇ ਹਨ:

- **ਜ਼ਮਾਨਤੀ (Bailable) ਬਨਾਮ ਗੈਰ-ਜ਼ਮਾਨਤੀ (Non-Bailable) ਅਪਰਾਧ:** ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਧਿਕਾਰ ਹੈ, ਕਿਰਪਾ ਨਹੀਂ (ਧਾਰਾ 478 BNSS, ਪੁਰਾਣੀ ਧਾਰਾ 436 CrPC; ਅਤੇ P&H ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਜਿਲਦ III, ਅਧਿਆਇ 10, ਨਿਯਮ 1). ਗੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ ਧਾਰਾ 480 ਅਤੇ 483 BNSS ਅਧੀਨ ਅਦਾਲਤੀ ਵਿਵੇਕ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ, ਜਦੋਂ ਤੱਕ ਧਾਰਾ 187(3) BNSS (ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ) ਜਾਂ ਧਾਰਾ 479 BNSS (ਵੱਧ ਤੋਂ ਵੱਧ ਵਿਚਾਰਧੀਨ ਹਿਰਾਸਤ) ਅਧੀਨ ਅਟੁੱਟ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਪੈਦਾ ਨਾ ਹੋ ਜਾਵੇ.
- **ਹਿਰਾਸਤ ਵਿੱਚ ਜ਼ਮਾਨਤ ਬਨਾਮ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੁਰੱਖਿਆ:** ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ (ਧਾਰਾ 480 ਅਤੇ 483 BNSS) ਉਦੋਂ ਮੰਗੀ ਜਾਂਦੀ ਹੈ ਜਦੋਂ ਮੁਲਜ਼ਮ ਹਿਰਾਸਤ ਵਿੱਚ ਹੋਵੇ. ਅਗਾਊਂ ਜ਼ਮਾਨਤ (Anticipatory Bail, ਧਾਰਾ 482 BNSS, ਪੁਰਾਣੀ ਧਾਰਾ 438 CrPC) ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਮੰਗੀ ਜਾਂਦੀ ਹੈ ਜਦੋਂ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਗੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਵਾਜਬ ਡਰ ਹੋਵੇ.
- **ਪੰਜਾਬ ਵਿੱਚ ਅਦਾਲਤੀ ਲੜੀ:** ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਸੁਣਵਾਈਯੋਗ ਗੈਰ-ਜ਼ਮਾਨਤੀ ਮਾਮਲੇ ਵਿੱਚ ਪਹਿਲਾਂ ਇਲਾਕਾ/ਟਰਾਇਲ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਧਾਰਾ 480 BNSS ਅਧੀਨ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ; ਖਾਰਜ ਹੋਣ 'ਤੇ ਜਾਂ ਸੈਸ਼ਨ-ਟਰਾਇਲ/ਉਮਰ ਕੈਦ/ਮੌਤ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਸੈਸ਼ਨ ਅਦਾਲਤ (ਧਾਰਾ 483 BNSS) ਅਤੇ ਫਿਰ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਧਾਰਾ 483 BNSS) ਵਿੱਚ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ. P&H ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਜਿਲਦ III, ਅਧਿਆਇ 10, ਨਿਯਮ 14 ਹੇਠ ਨੋਟ (2) ਅਨੁਸਾਰ, ਬਹੁਤ ਖ਼ਾਸ ਹਾਲਾਤਾਂ ਤੋਂ ਬਿਨਾਂ ਹਾਈ ਕੋਰਟ ਉਦੋਂ ਤੱਕ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਨਹੀਂ ਸੁਣਦੀ ਜਦੋਂ ਤੱਕ ਸੈਸ਼ਨ ਜੱਜ ਜਾਂ ਟਰਾਇਲ ਅਦਾਲਤ ਅੱਗੇ ਅਰਜ਼ੀ ਦੇ ਕੇ ਖਾਰਜ ਨਾ ਕਰਵਾਈ ਗਈ ਹੋਵੇ.
- **ਕੇਵਲ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨਾਲ ਜੇਲ੍ਹ ਦਾ ਦਰਵਾਜ਼ਾ ਨਹੀਂ ਖੁੱਲ੍ਹਦਾ:** ਸੈਸ਼ਨ ਅਦਾਲਤ ਜਾਂ ਹਾਈ ਕੋਰਟ ਤੋਂ ਜ਼ਮਾਨਤ ਮਿਲਣਾ ਅੱਧਾ ਕੰਮ ਹੈ. ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਤੋਂ ਅਸਲ ਰਿਹਾਈ ਲਈ ਸਬੰਧਤ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਨਿੱਜੀ ਮੁਚਲਕਾ ਅਤੇ ਸਮਰੱਥ ਜ਼ਾਮਨ ਪੇਸ਼ ਕਰਨੇ (ਧਾਰਾ 485 BNSS), ਜ਼ਾਮਨ ਦੀ ਮਨਜ਼ੂਰੀ ਲੈਣੀ ਅਤੇ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਰਿਹਾਈ ਹੁਕਮ — ਜਿਸ ਨੂੰ ਸਥਾਨਕ ਤੌਰ 'ਤੇ **ਰੋਬਕਾਰ (Robkar)** ਕਿਹਾ ਜਾਂਦਾ ਹੈ (ਧਾਰਾ 487 BNSS, ਪੁਰਾਣੀ ਧਾਰਾ 442 CrPC) — ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਤੱਕ ਪਹੁੰਚਾਉਣਾ ਲਾਜ਼ਮੀ ਹੁੰਦਾ ਹੈ.

---

### B. ਮੁੱਖ ਕਾਨੂੰਨੀ ਢਾਂਚਾ (BNSS 2023 — ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਤੋਂ ਤਸਦੀਕਸ਼ੁਦਾ)

ਹੇਠ ਲਿਖੀਆਂ ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ BNSS 2023 ਦੇ ਅਧਿਕਾਰਤ ਭਾਰਤ ਗਜ਼ਟ (\`CG-DL-E-25122023-250884\`) ਤੋਂ ਸਿੱਧੇ ਤਸਦੀਕ ਕੀਤੀਆਂ ਗਈਆਂ ਹਨ:

1. **ਧਾਰਾ 2(1)(b), (c), (d), (e) BNSS 2023 (ਨਵੀਆਂ ਕਾਨੂੰਨੀ ਪਰਿਭਾਸ਼ਾਵਾਂ):**
   - **ਧਾਰਾ 2(1)(b):** *"bail"* ਦਾ ਅਰਥ ਕਿਸੇ ਅਧਿਕਾਰੀ ਜਾਂ ਅਦਾਲਤ ਦੀਆਂ ਸ਼ਰਤਾਂ ਉੱਤੇ ਮੁਚਲਕਾ ਜਾਂ ਜ਼ਮਾਨਤਨਾਮਾ ਭਰਨ 'ਤੇ ਕਾਨੂੰਨੀ ਹਿਰਾਸਤ ਤੋਂ ਰਿਹਾਈ ਹੈ.
   - **ਧਾਰਾ 2(1)(d):** *"bail bond"* ਦਾ ਅਰਥ ਜ਼ਾਮਨ (surety) ਸਮੇਤ ਰਿਹਾਈ ਦਾ ਵਚਨਬੱਧ ਪੱਤਰ ਹੈ.
   - **ਧਾਰਾ 2(1)(e):** *"bond"* ਦਾ ਅਰਥ ਬਿਨਾਂ ਜ਼ਾਮਨ ਨਿੱਜੀ ਮੁਚਲਕਾ ਹੈ.
2. **ਧਾਰਾ 187(3) BNSS 2023 (ਡਿਫਾਲਟ / ਕਾਨੂੰਨੀ ਜ਼ਮਾਨਤ):** ਕੋਈ ਵੀ ਮੈਜਿਸਟ੍ਰੇਟ ਧਾਰਾ 187(3) ਅਧੀਨ ਕੁੱਲ ਹਿਰਾਸਤ **(i) 90 ਦਿਨਾਂ** ਤੋਂ ਵੱਧ ਨਹੀਂ ਵਧਾ ਸਕਦਾ ਜਿੱਥੇ ਤਫ਼ਤੀਸ਼ ਮੌਤ, ਉਮਰ ਕੈਦ, ਜਾਂ 10 ਸਾਲ ਜਾਂ ਵੱਧ ਕੈਦ ਵਾਲੇ ਅਪਰਾਧ ਨਾਲ ਸਬੰਧਤ ਹੋਵੇ; ਅਤੇ **(ii) 60 ਦਿਨਾਂ** ਤੋਂ ਵੱਧ ਨਹੀਂ ਵਧਾ ਸਕਦਾ ਜਿੱਥੇ ਤਫ਼ਤੀਸ਼ ਕਿਸੇ ਹੋਰ ਅਪਰਾਧ ਨਾਲ ਸਬੰਧਤ ਹੋਵੇ. 90 ਜਾਂ 60 ਦਿਨ ਪੂਰੇ ਹੋਣ 'ਤੇ ਚਲਾਨ (ਪੁਲਿਸ ਰਿਪੋਰਟ) ਪੇਸ਼ ਨਾ ਹੋਣ ਦੀ ਸੂਰਤ ਵਿੱਚ, ਜੇ ਮੁਲਜ਼ਮ ਜ਼ਮਾਨਤ ਦੇਣ ਲਈ ਤਿਆਰ ਹੈ ਅਤੇ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਉਸ ਨੂੰ ਜ਼ਮਾਨਤ 'ਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇਗਾ.
3. **ਧਾਰਾ 478 BNSS 2023 (ਜ਼ਮਾਨਤੀ ਅਪਰਾਧਾਂ ਵਿੱਚ ਜ਼ਮਾਨਤ):** ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਦੇ ਦੋਸ਼ੀ ਨੂੰ ਜ਼ਮਾਨਤ ਦੇਣ ਲਈ ਤਿਆਰ ਹੋਣ 'ਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇਗਾ. ਜੇ ਵਿਅਕਤੀ ਗ਼ਰੀਬ (indigent) ਹੈ ਅਤੇ ਜ਼ਾਮਨ ਨਹੀਂ ਦੇ ਸਕਦਾ, ਤਾਂ ਅਦਾਲਤ ਜਾਂ ਅਧਿਕਾਰੀ ਉਸ ਨੂੰ ਬਿਨਾਂ ਜ਼ਾਮਨ ਨਿੱਜੀ ਮੁਚਲਕੇ 'ਤੇ ਰਿਹਾਅ ਕਰੇਗਾ. ਸਪੱਸ਼ਟੀਕਰਨ ਅਨੁਸਾਰ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ **ਇੱਕ ਹਫ਼ਤੇ** ਦੇ ਅੰਦਰ ਜ਼ਮਾਨਤ ਨਾ ਦੇ ਸਕਣਾ ਗ਼ਰੀਬੀ ਮੰਨਣ ਲਈ ਕਾਫ਼ੀ ਆਧਾਰ ਹੈ.
4. **ਧਾਰਾ 479 BNSS 2023 (ਵਿਚਾਰਧੀਨ ਕੈਦੀ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਮਿਆਦ):**
   - **ਉਪ-ਧਾਰਾ (1) ਅਤੇ ਪਹਿਲਾ ਪਰੰਤੂਕ:** ਜਿਸ ਅਪਰਾਧ ਦੀ ਸਜ਼ਾ ਮੌਤ ਜਾਂ ਉਮਰ ਕੈਦ ਨਹੀਂ ਹੈ, ਉਸ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਨਿਰਧਾਰਤ ਸਜ਼ਾ ਦਾ **ਅੱਧਾ (1/2)** ਸਮਾਂ ਹਿਰਾਸਤ ਵਿੱਚ ਕੱਟਣ 'ਤੇ ਵਿਚਾਰਧੀਨ ਕੈਦੀ ਨੂੰ ਜ਼ਮਾਨਤ 'ਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇਗਾ. ਨਵੇਂ ਜੋੜੇ **ਪਹਿਲੇ ਪਰੰਤੂਕ** ਅਨੁਸਾਰ, **ਪਹਿਲੀ ਵਾਰ ਦੇ ਅਪਰਾਧੀ (first-time offender — ਜੋ ਪਹਿਲਾਂ ਕਦੇ ਦੋਸ਼ੀ ਨਹੀਂ ਠਹਿਰਾਇਆ ਗਿਆ)** ਨੂੰ ਵੱਧ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਦਾ **ਇੱਕ-ਤਿਹਾਈ (1/3)** ਸਮਾਂ ਹਿਰਾਸਤ ਵਿੱਚ ਕੱਟਣ 'ਤੇ ਅਦਾਲਤ ਵੱਲੋਂ **ਮੁਚਲਕੇ (bond)** 'ਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇਗਾ. ਦੂਜੇ ਪਰੰਤੂਕ ਅਧੀਨ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਸੁਣ ਕੇ ਲਿਖਤੀ ਕਾਰਨਾਂ ਸਮੇਤ ਹਿਰਾਸਤ ਵਧਾਈ ਜਾ ਸਕਦੀ ਹੈ ਜਾਂ ਜ਼ਮਾਨਤਨਾਮਾ ਲਿਆ ਜਾ ਸਕਦਾ ਹੈ. ਤੀਜੇ ਪਰੰਤੂਕ ਅਧੀਨ ਕਿਸੇ ਵੀ ਹਾਲਤ ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਨਹੀਂ ਰੱਖੀ ਜਾ ਸਕਦੀ.
   - **ਸਪੱਸ਼ਟੀਕਰਨ:** ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਕਾਰਵਾਈ ਵਿੱਚ ਕੀਤੀ ਦੇਰੀ ਵਾਲਾ ਸਮਾਂ ਹਿਰਾਸਤ ਦੀ ਗਣਨਾ ਵਿੱਚੋਂ ਘਟਾਇਆ ਜਾਵੇਗਾ.
   - **ਉਪ-ਧਾਰਾ (2) (ਇੱਕ ਤੋਂ ਵੱਧ ਮਾਮਲਿਆਂ ਦੀ ਰੋਕ):** ਉਪ-ਧਾਰਾ (1) ਦੇ ਬਾਵਜੂਦ (ਅਤੇ ਤੀਜੇ ਪਰੰਤੂਕ ਦੇ ਅਧੀਨ), ਜਿੱਥੇ ਕਿਸੇ ਵਿਅਕਤੀ ਵਿਰੁੱਧ **ਇੱਕ ਤੋਂ ਵੱਧ ਅਪਰਾਧਾਂ ਜਾਂ ਕਈ ਮੁਕੱਦਮਿਆਂ** ਵਿੱਚ ਤਫ਼ਤੀਸ਼, ਜਾਂਚ ਜਾਂ ਟਰਾਇਲ ਬਕਾਇਆ ਹੈ, ਉਸ ਨੂੰ ਧਾਰਾ 479 ਅਧੀਨ ਅਦਾਲਤ ਵੱਲੋਂ ਜ਼ਮਾਨਤ 'ਤੇ ਰਿਹਾਅ ਨਹੀਂ ਕੀਤਾ ਜਾਵੇਗਾ.
   - **ਉਪ-ਧਾਰਾ (3) (ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਦੀ ਕਾਨੂੰਨੀ ਜ਼ਿੰਮੇਵਾਰੀ):** ਸਬੰਧਤ **ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ** 1/2 ਜਾਂ 1/3 ਸਮਾਂ ਪੂਰਾ ਹੁੰਦਿਆਂ ਹੀ ਤੁਰੰਤ ਅਦਾਲਤ ਵਿੱਚ ਲਿਖਤੀ ਅਰਜ਼ੀ ਦੇਵੇਗਾ ਤਾਂ ਜੋ ਉਪ-ਧਾਰਾ (1) ਅਧੀਨ ਰਿਹਾਈ ਦੀ ਕਾਰਵਾਈ ਕੀਤੀ ਜਾ ਸਕੇ.
5. **ਧਾਰਾ 480 BNSS 2023 (ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ ਵਿੱਚ ਗੈਰ-ਜ਼ਮਾਨਤੀ ਜ਼ਮਾਨਤ):**
   - **ਉਪ-ਧਾਰਾ (1):** ਮੌਤ ਜਾਂ ਉਮਰ ਕੈਦ ਵਾਲੇ ਅਪਰਾਧ ਦੇ ਵਾਜਬ ਆਧਾਰ ਹੋਣ ਜਾਂ ਗੰਭੀਰ ਪੁਰਾਣੀਆਂ ਸਜ਼ਾਵਾਂ ਹੋਣ 'ਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਜ਼ਮਾਨਤ ਨਹੀਂ ਦੇਵੇਗਾ.
   - **ਪਹਿਲਾ ਪਰੰਤੂਕ:** **ਬੱਚੇ (child — CrPC ਦੇ 16 ਸਾਲ ਤੋਂ ਵਧਾ ਕੇ 18 ਸਾਲ ਤੱਕ)**, **ਔਰਤ**, ਜਾਂ **ਬੀਮਾਰ/ਕਮਜ਼ੋਰ** ਵਿਅਕਤੀ ਨੂੰ ਉਕਤ ਰੋਕ ਦੇ ਬਾਵਜੂਦ ਜ਼ਮਾਨਤ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ.
   - **ਤੀਜਾ ਪਰੰਤੂਕ (ਮਹੱਤਵਪੂਰਨ BNSS ਵਾਧਾ):** ਕੇਵਲ ਇਹ ਤੱਥ ਕਿ ਮੁਲਜ਼ਮ ਦੀ ਸ਼ਨਾਖ਼ਤ ਪਰੇਡ ਲਈ ਲੋੜ ਹੈ **ਜਾਂ ਪਹਿਲੇ ਪੰਦਰਾਂ ਦਿਨਾਂ ਤੋਂ ਬਾਅਦ ਪੁਲਿਸ ਰਿਮਾਂਡ ਲਈ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ**, ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਦਾ ਕਾਫ਼ੀ ਆਧਾਰ ਨਹੀਂ ਹੋਵੇਗਾ ਜੇ ਉਹ ਹੋਰ ਪੱਖਾਂ ਤੋਂ ਜ਼ਮਾਨਤ ਦਾ ਹੱਕਦਾਰ ਹੈ ਅਤੇ ਅਦਾਲਤੀ ਹੁਕਮਾਂ ਦੀ ਪਾਲਣਾ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ.
   - **ਚੌਥਾ ਪਰੰਤੂਕ:** ਮੌਤ, ਉਮਰ ਕੈਦ ਜਾਂ 7 ਸਾਲ ਜਾਂ ਵੱਧ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੈ.
   - **ਉਪ-ਧਾਰਾ (3), (5), (6), (7):** ਸ਼ਰਤਾਂ (3), ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਦੀ ਸ਼ਕਤੀ (5), **60-ਦਿਨ ਮੈਜਿਸਟ੍ਰੇਟ ਟਰਾਇਲ ਜ਼ਮਾਨਤ ਨਿਯਮ** (6 — ਗਵਾਹੀ ਦੀ ਪਹਿਲੀ ਤਾਰੀਖ਼ ਤੋਂ 60 ਦਿਨਾਂ ਵਿੱਚ ਟਰਾਇਲ ਪੂਰਾ ਨਾ ਹੋਣ 'ਤੇ ਲਿਖਤੀ ਕਾਰਨਾਂ ਤੋਂ ਬਿਨਾਂ ਜ਼ਮਾਨਤ), ਅਤੇ ਫ਼ੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਰਿਹਾਈ (7).
6. **ਧਾਰਾ 481 BNSS 2023 (ਅਪੀਲੀ ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ੀ ਲਈ ਜ਼ਮਾਨਤਨਾਮਾ):** ਟਰਾਇਲ ਜਾਂ ਅਪੀਲ ਦੇ ਖ਼ਾਤਮੇ ਤੋਂ ਪਹਿਲਾਂ 6 ਮਹੀਨੇ ਲਈ ਵੈਧ ਮੁਚਲਕਾ/ਜ਼ਮਾਨਤਨਾਮਾ ਭਰਵਾਇਆ ਜਾਂਦਾ ਹੈ.
7. **ਧਾਰਾ 482 BNSS 2023 (ਅਗਾਊਂ ਜ਼ਮਾਨਤ — Anticipatory Bail):**
   - **ਉਪ-ਧਾਰਾ (1):** ਗੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਵਾਜਬ ਡਰ ਹੋਣ 'ਤੇ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ. ਸੋਧੀ ਹੋਈ CrPC ਧਾਰਾ 438(1), (1A), (1B) ਦੇ 4 ਸੂਚੀਬੱਧ ਕਾਰਕ ਅਤੇ ਅੰਤਰਿਮ/ਹਾਜ਼ਰੀ ਉਪ-ਧਾਰਾਵਾਂ BNSS ਧਾਰਾ 482(1) ਵਿੱਚੋਂ ਹਟਾ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ.
   - **ਉਪ-ਧਾਰਾ (2) ਅਤੇ (3):** ਪੁਲਿਸ ਪੁੱਛਗਿੱਛ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ, ਗਵਾਹਾਂ ਨੂੰ ਨਾ ਧਮਕਾਉਣ, ਬਿਨਾਂ ਅਦਾਲਤੀ ਮਨਜ਼ੂਰੀ ਦੇਸ਼ ਨਾ ਛੱਡਣ ਦੀਆਂ ਸ਼ਰਤਾਂ; ਗ੍ਰਿਫ਼ਤਾਰੀ 'ਤੇ ਜ਼ਮਾਨਤ 'ਤੇ ਰਿਹਾਈ ਅਤੇ ਸੰਗਿਆਨ ਸਮੇਂ ਜ਼ਮਾਨਤੀ ਵਾਰੰਟ.
   - **ਉਪ-ਧਾਰਾ (4):** **BNS 2023 ਦੀ ਧਾਰਾ 65 ਅਤੇ ਧਾਰਾ 70(2)** ਅਧੀਨ ਅਪਰਾਧਾਂ ਵਿੱਚ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਉੱਤੇ ਸਪੱਸ਼ਟ ਕਾਨੂੰਨੀ ਰੋਕ.
8. **ਧਾਰਾ 483 BNSS 2023 (ਹਾਈ ਕੋਰਟ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ ਦੀਆਂ ਵਿਸ਼ੇਸ਼ ਜ਼ਮਾਨਤ ਸ਼ਕਤੀਆਂ):** ਹਿਰਾਸਤ ਵਿੱਚ ਮੁਲਜ਼ਮ ਨੂੰ ਜ਼ਮਾਨਤ, ਮੈਜਿਸਟ੍ਰੇਟ ਦੀਆਂ ਸ਼ਰਤਾਂ ਵਿੱਚ ਸੋਧ, ਸੈਸ਼ਨ-ਟਰਾਇਲ/ਉਮਰ ਕੈਦ ਮਾਮਲਿਆਂ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਨੋਟਿਸ, BNS ਧਾਰਾ 65/70(2) ਵਿੱਚ 15 ਦਿਨਾਂ ਅੰਦਰ ਨੋਟਿਸ ਅਤੇ **ਸ਼ਿਕਾਇਤਕਰਤਾ (informant) ਦੀ ਲਾਜ਼ਮੀ ਹਾਜ਼ਰੀ** (ਉਪ-ਧਾਰਾ 2), ਅਤੇ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਦੀ ਸ਼ਕਤੀ (ਉਪ-ਧਾਰਾ 3).
9. **ਧਾਰਾ 484–496 BNSS 2023 (ਮੁਚਲਕੇ, ਜ਼ਾਮਨ, ਰੋਬਕਾਰ ਅਤੇ ਜ਼ਬਤੀ — ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਮੈਪਿੰਗ):**
   - **ਧਾਰਾ 484 (ਪੁਰਾਣੀ ਧਾਰਾ 440 CrPC, 441 ਨਹੀਂ):** ਜ਼ਮਾਨਤ ਦੀ ਰਕਮ ਜ਼ਿਆਦਾ (excessive) ਨਹੀਂ ਹੋਵੇਗੀ; ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਰਕਮ ਘਟਾ ਸਕਦੀ ਹੈ.
   - **ਧਾਰਾ 485 (ਪੁਰਾਣੀ ਧਾਰਾ 441 CrPC):** ਮੁਲਜ਼ਮ ਅਤੇ ਜ਼ਾਮਨਾਂ ਦਾ ਜ਼ਮਾਨਤਨਾਮਾ; **ਧਾਰਾ 485(4)** ਅਧੀਨ ਅਦਾਲਤ ਜ਼ਾਮਨਾਂ ਦੀ ਸਮਰੱਥਾ ਲਈ **ਹਲਫ਼ਨਾਮੇ (affidavits)** ਸਵੀਕਾਰ ਕਰ ਸਕਦੀ ਹੈ.
   - **ਧਾਰਾ 486 (ਪੁਰਾਣੀ ਧਾਰਾ 441A CrPC):** ਜ਼ਾਮਨ ਵੱਲੋਂ ਲਾਜ਼ਮੀ ਘੋਸ਼ਣਾ ਕਿ ਉਸ ਨੇ ਕੁੱਲ ਕਿੰਨੇ ਵਿਅਕਤੀਆਂ ਦੀ ਜ਼ਮਾਨਤ ਦਿੱਤੀ ਹੈ.
   - **ਧਾਰਾ 487 (ਪੁਰਾਣੀ ਧਾਰਾ 442 CrPC — ਰੋਬਕਾਰ ਦਾ ਕਾਨੂੰਨੀ ਆਧਾਰ):** ਜ਼ਮਾਨਤਨਾਮਾ ਭਰਨ ਉਪਰੰਤ ਅਦਾਲਤ ਜੇਲ੍ਹ ਅਧਿਕਾਰੀ ਨੂੰ ਰਿਹਾਈ ਹੁਕਮ (**ਰੋਬਕਾਰ**) ਜਾਰੀ ਕਰੇਗੀ, ਜਿਸ ਦੀ ਪ੍ਰਾਪਤੀ 'ਤੇ ਜੇਲ੍ਹ ਅਧਿਕਾਰੀ ਮੁਲਜ਼ਮ ਨੂੰ ਰਿਹਾਅ ਕਰੇਗਾ (ਜੇ ਕਿਸੇ ਹੋਰ ਮਾਮਲੇ ਵਿੱਚ ਲੋੜੀਂਦਾ ਨਾ ਹੋਵੇ, ਧਾਰਾ 487(2)).
   - **ਧਾਰਾ 488–496:** ਨਾਕਾਫ਼ੀ ਜ਼ਾਮਨ (488), ਜ਼ਾਮਨ ਦੀ ਮੁਕਤੀ (489), ਨਕਦ ਜਾਂ ਸਰਕਾਰੀ ਪ੍ਰੋਮਿਸਰੀ ਨੋਟ ਜਮ੍ਹਾਂ (490), ਜ਼ਬਤੀ ਪ੍ਰਕਿਰਿਆ (491), ਮੁਚਲਕਾ ਰੱਦ (492), ਜ਼ਾਮਨ ਦੀ ਮੌਤ/ਦਿਵਾਲੀਆਪਣ (493), **ਬੱਚੇ** ਲਈ ਜ਼ਾਮਨ ਦਾ ਮੁਚਲਕਾ (494), ਜ਼ਬਤੀ ਹੁਕਮ ਵਿਰੁੱਧ ਅਪੀਲ (495), ਅਤੇ ਵਸੂਲੀ ਦਾ ਨਿਰਦੇਸ਼ (496).
10. **ਧਾਰਾ 531 BNSS 2023 (ਰੱਦ ਅਤੇ ਬਚਾਅ):** CrPC 1973 ਨੂੰ ਰੱਦ ਕਰਦੀ ਹੈ ਪਰ 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਬਕਾਇਆ ਅਪੀਲਾਂ, ਅਰਜ਼ੀਆਂ, ਟਰਾਇਲਾਂ, ਜਾਂਚਾਂ ਅਤੇ ਤਫ਼ਤੀਸ਼ਾਂ ਨੂੰ CrPC 1973 ਅਧੀਨ ਬਚਾਉਂਦੀ ਹੈ. ਹਾਲਾਂਕਿ, ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਸਪੱਸ਼ਟ ਕੀਤਾ ਹੈ ਕਿ **ਧਾਰਾ 479 BNSS** ਦੇ ਲਾਭਕਾਰੀ ਉਪਬੰਧ 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦਰਜ ਸਾਰੇ ਬਕਾਇਆ ਮਾਮਲਿਆਂ ਦੇ ਵਿਚਾਰਧੀਨ ਕੈਦੀਆਂ 'ਤੇ ਵੀ ਲਾਗੂ ਹੋਣਗੇ (*In Re: Inhuman Conditions in 1382 Prisons*, 19 ਨਵੰਬਰ 2024).

---

## ਪੱਧਰ 2 — ਕਾਨੂੰਨ ਵਿਦਿਆਰਥੀ (Level 2 — Law Student): ਚਾਰ-ਪੱਖੀ ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਅਤੇ ਜ਼ਮਾਨਤ ਕਿਸਮਾਂ

### C. ਚਾਰ-ਪੱਖੀ ਕਾਨੂੰਨੀ ਤੁਲਨਾ (CrPC 1973 ਤੋਂ BNSS 2023)

ਚਾਰੋਂ ਸ਼੍ਰੇਣੀਆਂ — \`equivalent\`, \`partial_correspondence\`, \`newly_introduced\`, ਅਤੇ \`repealed\` — ਵੱਖ-ਵੱਖ ਰੱਖੀਆਂ ਗਈਆਂ ਹਨ:

- **ਨਵੀਂ ਸ਼ੁਰੂਆਤ (\`newly_introduced\`):** ਧਾਰਾ 2(1)(b), (d), (e) BNSS 2023 — *"bail"*, *"bail bond"* ਅਤੇ *"bond"* ਦੀਆਂ ਸਪੱਸ਼ਟ ਪਰਿਭਾਸ਼ਾਵਾਂ.
- **ਅੰਸ਼ਕ ਸਮਾਨਤਾ (\`partial_correspondence\`):**
  - ਧਾਰਾ 167(2) CrPC -> ਧਾਰਾ 187(3) BNSS (60/90 ਦਿਨ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਸਮਾਨ, ਪਰ ਧਾਰਾ 187(2) ਵਿੱਚ 40/60 ਦਿਨਾਂ ਅੰਦਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਪੁਲਿਸ ਰਿਮਾਂਡ ਨਵਾਂ).
  - ਧਾਰਾ 436A CrPC -> ਧਾਰਾ 479 BNSS (1/3 ਪਹਿਲੀ ਵਾਰ ਅਪਰਾਧੀ ਨਿਯਮ, ਉਪ-ਧਾਰਾ (2) ਬਹੁ-ਮਾਮਲਾ ਰੋਕ, ਅਤੇ ਉਪ-ਧਾਰਾ (3) ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਦੀ ਲਿਖਤੀ ਅਰਜ਼ੀ ਜ਼ਿੰਮੇਵਾਰੀ ਨਵੀਂ).
  - ਧਾਰਾ 437 CrPC -> ਧਾਰਾ 480 BNSS (ਪਹਿਲੇ ਪਰੰਤੂਕ ਵਿੱਚ "ਬੱਚਾ", ਤੀਜੇ ਪਰੰਤੂਕ ਵਿੱਚ "15 ਦਿਨਾਂ ਤੋਂ ਬਾਅਦ ਪੁਲਿਸ ਰਿਮਾਂਡ" ਦਾ ਸੁਰੱਖਿਆ ਵਾਧਾ).
  - ਧਾਰਾ 438 CrPC -> ਧਾਰਾ 482 BNSS (2005 ਦੇ 4 ਕਾਰਕ ਅਤੇ ਉਪ-ਧਾਰਾਵਾਂ 1A/1B ਹਟਾਈਆਂ; ਉਪ-ਧਾਰਾ 4 ਵਿੱਚ BNS ਧਾਰਾ 65 ਅਤੇ 70(2) ਦੀ ਰੋਕ).
  - ਧਾਰਾ 439 CrPC -> ਧਾਰਾ 483 BNSS (BNS ਧਾਰਾ 65 ਅਤੇ 70(2) ਵਿੱਚ 15-ਦਿਨ PP ਨੋਟਿਸ ਅਤੇ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੀ ਲਾਜ਼ਮੀ ਹਾਜ਼ਰੀ).
  - ਧਾਰਾ 448 CrPC -> ਧਾਰਾ 494 BNSS ("ਨਾਬਾਲਗ" ਦੀ ਥਾਂ "ਬੱਚਾ").
- **ਸਮਾਨ (\`equivalent\`):** ਧਾਰਾ 436->478, 437A->481, 440->484, 441->485, 441A->486, 442->487, 443–447->488–493, 449–450->495–496.
- **ਰੱਦ (\`repealed\`):** CrPC 1973 ਨੂੰ ਧਾਰਾ 531(1) BNSS ਰਾਹੀਂ ਰੱਦ ਕੀਤਾ ਗਿਆ ਹੈ (ਧਾਰਾ 531(2)(a) ਦੇ ਬਚਾਅ ਅਧੀਨ).

### D. ਪੰਜ-ਪੱਧਰੀ ਸਿੱਖਣ ਢਾਂਚੇ ਦਾ ਸਾਰ

- **ਪੱਧਰ 1 (ਸ਼ੁਰੂਆਤੀ):** ਜ਼ਮਾਨਤ, ਮੁਚਲਕਾ ਬਨਾਮ ਜ਼ਮਾਨਤਨਾਮਾ, ਅਦਾਲਤੀ ਲੜੀ ਅਤੇ ਰੋਬਕਾਰ ਦੀ ਲੋੜ.
- **ਪੱਧਰ 2 (ਕਾਨੂੰਨ ਵਿਦਿਆਰਥੀ):** BNSS–CrPC ਚਾਰ-ਪੱਖੀ ਤੁਲਨਾ, ਧਾਰਾ 531 ਨਿਯਮ ਅਤੇ ਪੰਜ ਜ਼ਮਾਨਤ ਕਿਸਮਾਂ ਦਾ ਵੱਖਰਾ ਵਿਸ਼ਲੇਸ਼ਣ.
- **ਪੱਧਰ 3 (ਜੂਨੀਅਰ ਵਕੀਲ):** ਸਮਾਨਤਾ (Parity), ਹਿਰਾਸਤ ਗਣਨਾ, 7-ਪੜਾਵੀ ਦਲੀਲ ਬਣਤਰ, P&H ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਜਿਲਦ III ਅਧਿਆਇ 10 ਅਤੇ ਸੰਗਰੂਰ ਰੋਬਕਾਰ ਪ੍ਰਕਿਰਿਆ.
- **ਪੱਧਰ 4 (ਅਭਿਆਸੀ ਵਕੀਲ):** ਅਧਿਕਾਰਤ PDF ਤੋਂ ਤਸਦੀਕਸ਼ੁਦਾ 7 ਸੁਪਰੀਮ ਕੋਰਟ ਫ਼ੈਸਲੇ, ਆਮ ਇਤਰਾਜ਼ ਅਤੇ ਕਾਲਪਨਿਕ ਨਮੂਨੇ.
- **ਪੱਧਰ 5 (ਉੱਨਤ ਖੋਜ):** ਪੇਸ਼ੇਵਰ ਨੈਤਿਕਤਾ, ਵਕਾਲਤ ਅਭਿਆਸ, ਸ਼ਬਦਾਵਲੀ, ਸਵੈ-ਜਾਂਚ ਅਤੇ ਮਾਲਕ ਤਸਦੀਕ ਯੋਜਨਾ.

### E. ਵੱਖ-ਵੱਖ ਜ਼ਮਾਨਤ ਕਿਸਮਾਂ ਦਾ ਵੱਖਰਾ ਵਿਸ਼ਲੇਸ਼ਣ

1. **ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ (ਧਾਰਾ 480 ਅਤੇ 483 BNSS):** ਕੇਵਲ ਹਿਰਾਸਤ ਸਮੇਂ ਲਾਗੂ. ਮੁਲਜ਼ਮ ਦੀ ਖ਼ਾਸ ਭੂਮਿਕਾ, ਬਰਾਮਦਗੀ, ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨੀ ਰੋਕਾਂ (ਜਿਵੇਂ NDPS ਧਾਰਾ 37), ਹਿਰਾਸਤ ਸਮਾਂ, ਟਰਾਇਲ ਦੀ ਸਥਿਤੀ, ਭੱਜਣ ਜਾਂ ਗਵਾਹ ਪ੍ਰਭਾਵਿਤ ਕਰਨ ਦਾ ਖ਼ਤਰਾ, ਅਤੇ 7 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ ਦੀ ਪਾਲਣਾ ਪਰਖੀ ਜਾਂਦੀ ਹੈ.
2. **ਅਗਾਊਂ ਜ਼ਮਾਨਤ (ਧਾਰਾ 482 BNSS):** ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੈਸ਼ਨ ਜਾਂ ਹਾਈ ਕੋਰਟ ਤੋਂ ਸੁਰੱਖਿਆ. ਧਾਰਾ 482(4) BNSS (BNS 65, 70(2)) ਅਤੇ SC/ST ਐਕਟ ਧਾਰਾ 18 ਵਰਗੀਆਂ ਰੋਕਾਂ ਪਹਿਲਾਂ ਜਾਂਚੋ. *Sushila Aggarwal* (29 ਜਨਵਰੀ 2020) ਅਨੁਸਾਰ, ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਨੂੰ ਲਾਜ਼ਮੀ ਤੌਰ 'ਤੇ ਸੀਮਤ ਮਿਆਦ ਤੱਕ ਨਹੀਂ ਬੰਨ੍ਹਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਅਤੇ ਇਹ ਆਮ ਤੌਰ 'ਤੇ ਟਰਾਇਲ ਦੇ ਅੰਤ ਤੱਕ ਜਾਰੀ ਰਹਿ ਸਕਦੀ ਹੈ.
3. **ਡਿਫਾਲਟ / ਕਾਨੂੰਨੀ ਜ਼ਮਾਨਤ (ਧਾਰਾ 187(3) BNSS):** 60 ਜਾਂ 90 ਦਿਨਾਂ ਵਿੱਚ ਚਲਾਨ ਪੇਸ਼ ਨਾ ਹੋਣ 'ਤੇ ਅਟੁੱਟ ਅਧਿਕਾਰ, ਬਸ਼ਰਤੇ ਮੁਲਜ਼ਮ ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦੇ ਕੇ ਜ਼ਮਾਨਤ ਭਰਨ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰੇ (*Rakesh Kumar Paul*, 16 ਅਗਸਤ 2017 — "10 ਸਾਲ ਤੱਕ" ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧ 60-ਦਿਨ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਆਉਂਦੇ ਹਨ; 90-ਦਿਨ ਲਈ ਘੱਟੋ-ਘੱਟ 10 ਸਾਲ ਸਜ਼ਾ ਜ਼ਰੂਰੀ ਹੈ).
4. **ਅੰਤਰਿਮ ਜ਼ਮਾਨਤ (Interim Bail):** ਅੰਤਿਮ ਫ਼ੈਸਲੇ ਤੱਕ, ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਜਾਂ ਤੁਰੰਤ ਡਾਕਟਰੀ/ਮਾਨਵੀ ਕਾਰਨਾਂ ਲਈ ਅਸਥਾਈ ਰਿਹਾਈ.
5. **ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨਾ ਬਨਾਮ ਗ਼ਲਤ ਹੁਕਮ ਖ਼ਾਰਜ ਕਰਨਾ (ਧਾਰਾ 480(5), 483(3) BNSS):** *Deepak Yadav v. State of U.P.* (20 ਮਈ 2022) ਅਨੁਸਾਰ, ਰਿਹਾਈ ਤੋਂ ਬਾਅਦ ਸ਼ਰਤਾਂ ਦੀ ਉਲੰਘਣਾ (ਗਵਾਹ ਧਮਕਾਉਣਾ, ਭੱਜਣਾ, ਨਵਾਂ ਅਪਰਾਧ) 'ਤੇ ਜ਼ਮਾਨਤ ਰੱਦ ਹੁੰਦੀ ਹੈ, ਜਦਕਿ ਮਹੱਤਵਪੂਰਨ ਤੱਥਾਂ ਨੂੰ ਅਣਡਿੱਠ ਕਰਕੇ ਦਿੱਤਾ ਗਿਆ ਗ਼ੈਰ-ਵਾਜਬ ਜ਼ਮਾਨਤ ਹੁਕਮ ਉੱਚ ਅਦਾਲਤ ਵੱਲੋਂ ਸਿੱਧੇ ਰੱਦ/ਖ਼ਾਰਜ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ.

---

## ਪੱਧਰ 3 — ਜੂਨੀਅਰ ਵਕੀਲ (Level 3 — Junior Advocate): ਸਮਾਨਤਾ, ਹਿਰਾਸਤ, ਬਹਿਸ ਅਤੇ ਪੰਜਾਬ ਰੋਬਕਾਰ ਪ੍ਰਕਿਰਿਆ

### F. ਸਹਿ-ਮੁਲਜ਼ਮ ਨਾਲ ਸਮਾਨਤਾ (Parity) ਅਤੇ ਹਿਰਾਸਤ ਦੀ ਗਣਨਾ

1. **ਅਨੁਸ਼ਾਸਿਤ ਸਮਾਨਤਾ ਵਿਸ਼ਲੇਸ਼ਣ:** ਸਮਾਨਤਾ ਕੋਈ ਮਸ਼ੀਨੀ ਅਧਿਕਾਰ ਨਹੀਂ ਹੈ. *Tarun Kumar v. Assistant Director, ED* (\`2023 INSC 1006\`, 20 ਨਵੰਬਰ 2023) ਅਨੁਸਾਰ ਅਦਾਲਤ ਨੂੰ ਦੋਵਾਂ ਮੁਲਜ਼ਮਾਂ ਦੀ ਸਹੀ ਭੂਮਿਕਾ, ਬਰਾਮਦਗੀ ਅਤੇ ਸਬੂਤਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਪੈਂਦੀ ਹੈ. ਸਹਿ-ਮੁਲਜ਼ਮ ਦੇ ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ ਲਾਜ਼ਮੀ ਨੱਥੀ ਕਰੋ.
2. **ਸਹੀ ਹਿਰਾਸਤ ਗਣਨਾ:**
   - **ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ:** ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਤਾਰੀਖ਼, ਪਹਿਲੀ ਪੇਸ਼ੀ, ਕੁੱਲ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਅਤੇ ਜੇਲ੍ਹ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਦਰਜ ਕਰੋ.
   - **ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ (ਧਾਰਾ 187(3)):** ਪਹਿਲੇ ਨਿਆਂਇਕ ਰਿਮਾਂਡ ਤੋਂ ਗਿਣਤੀ (ਪਹਿਲੇ ਦਿਨ ਦੀ ਗਣਨਾ ਬਾਰੇ ਸੁਪਰੀਮ ਕੋਰਟ ਕੇਸ-ਲਾਅ: **VERIFICATION PENDING**), ਹਰ ਧਾਰਾ ਦੀ ਸਜ਼ਾ, ਅਤੇ 61ਵੇਂ/91ਵੇਂ ਦਿਨ ਸਵੇਰੇ ਅਹਿਲਮਦ/eCourts ਤੋਂ ਚਲਾਨ ਪੇਸ਼ ਨਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.
   - **ਧਾਰਾ 479 BNSS:** 1/3 ਜਾਂ 1/2 ਸਮਾਂ ਗਿਣੋ, ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਕੀਤੀ ਦੇਰੀ ਘਟਾਓ, ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਕੋਈ ਹੋਰ ਕੇਸ ਬਕਾਇਆ ਨਾ ਹੋਵੇ (ਧਾਰਾ 479(2)).

### G. ਜ਼ੁਬਾਨੀ ਅਤੇ ਲਿਖਤੀ ਜ਼ਮਾਨਤ ਦਲੀਲਾਂ ਦੀ 7-ਪੜਾਵੀ ਬਣਤਰ

1. **ਅਧਿਕਾਰ ਖੇਤਰ ਅਤੇ ਸੱਚੇ ਖੁਲਾਸੇ:** ਸਹੀ ਧਾਰਾ (ਜਿਵੇਂ ਧਾਰਾ 483 BNSS), ਪਹਿਲੀ/ਦੂਜੀ ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ, ਪਿਛਲੇ ਖਾਰਜ ਹੁਕਮ ਦੀ ਕਾਪੀ ਅਤੇ ਸਾਰੇ ਬਕਾਇਆ FIRਾਂ ਦਾ ਪੂਰਾ ਖੁਲਾਸਾ.
2. **ਕਾਲਕ੍ਰਮ ਅਤੇ ਕਾਨੂੰਨੀ ਰੋਕਾਂ:** FIR ਵੇਰਵੇ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਤਾਰੀਖ਼, ਕੁੱਲ ਹਿਰਾਸਤ, ਚਲਾਨ/ਚਾਰਜ/ਗਵਾਹ ਸਥਿਤੀ ਅਤੇ ਵਿਸ਼ੇਸ਼ ਰੋਕਾਂ ਦੀ ਅਣਹੋਂਦ.
3. **ਭੂਮਿਕਾ ਅਤੇ ਸਬੂਤ ਦੀ ਕਮਜ਼ੋਰੀ:** ਮੁੱਖ ਦੋਸ਼ੀ ਤੋਂ ਫ਼ਰਕ, ਬਰਾਮਦਗੀ ਦੀ ਅਣਹੋਂਦ, FIR ਵਿੱਚ ਦੇਰੀ ਜਾਂ ਕੇਵਲ ਸਹਿ-ਮੁਲਜ਼ਮ ਦੇ ਬਿਆਨ 'ਤੇ ਨਿਰਭਰਤਾ.
4. **ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਨਿਯਮਾਂ ਦੀ ਉਲੰਘਣਾ:** 7 ਸਾਲ ਤੱਕ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ ਦੀ ਅਣਪਾਲਣਾ (*Satender Kumar Antil*, 2022 ਅਤੇ \`2026 INSC 115\`).
5. **ਸਹਿ-ਮੁਲਜ਼ਮ ਨਾਲ ਸਮਾਨਤਾ:** ਬਰਾਬਰ ਜਾਂ ਘੱਟ ਭੂਮਿਕਾ ਅਤੇ ਸਹਿ-ਮੁਲਜ਼ਮ ਦਾ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨੱਥੀ ਕਰਨਾ.
6. **ਹਿਰਾਸਤ ਅਤੇ ਟਰਾਇਲ ਵਿੱਚ ਦੇਰੀ:** ਕੁੱਲ ਗਵਾਹ ਬਨਾਮ ਭੁਗਤੇ ਗਵਾਹ, ਧਾਰਾ 480(6) 60-ਦਿਨ ਨਿਯਮ ਜਾਂ ਧਾਰਾ 479 BNSS.
7. **ਸਥਾਨਕ ਜੜ੍ਹਾਂ ਅਤੇ ਵਚਨਬੱਧਤਾ:** ਪੱਕਾ ਪਤਾ, ਪਰਿਵਾਰਕ ਜ਼ਿੰਮੇਵਾਰੀਆਂ, ਸਮਰੱਥ ਜ਼ਾਮਨ ਅਤੇ ਹਰ ਤਾਰੀਖ਼ 'ਤੇ ਹਾਜ਼ਰੀ ਦਾ ਵਚਨ.

---

## ਪੱਧਰ 4 — ਅਭਿਆਸੀ ਵਕੀਲ (Level 4 — Practising Advocate): ਤਸਦੀਕਸ਼ੁਦਾ ਫ਼ੈਸਲੇ, ਪੰਜਾਬ ਨਿਯਮ, ਰੋਬਕਾਰ ਅਤੇ ਨਮੂਨੇ

### H. ਸੁਪਰੀਮ ਕੋਰਟ ਦੇ ਪ੍ਰਮੁੱਖ ਫ਼ੈਸਲੇ (ਅਧਿਕਾਰਤ \`api.sci.gov.in\` PDFs ਤੋਂ ਸਿੱਧੇ ਤਸਦੀਕਸ਼ੁਦਾ)

1. **Sushila Aggarwal and others v. State (NCT of Delhi) and another** — SLP (Crl.) Nos. 7281–7282/2017 · ਮਿਤੀ 29 ਜਨਵਰੀ 2020 · 5-ਜੱਜ ਸੰਵਿਧਾਨਕ ਬੈਂਚ: Arun Mishra, Indira Banerjee, Vineet Saran, M.R. Shah, S. Ravindra Bhat, JJ. · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2017/28027/28027_2017_3_1501_20088_Judgement_29-Jan-2020.pdf\` · ਸਿਧਾਂਤ: ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਨੂੰ ਲਾਜ਼ਮੀ ਤੌਰ 'ਤੇ ਸੀਮਤ ਮਿਆਦ ਤੱਕ ਨਹੀਂ ਰੋਕਿਆ ਜਾਵੇਗਾ ਅਤੇ ਇਹ ਆਮ ਤੌਰ 'ਤੇ ਟਰਾਇਲ ਦੇ ਅੰਤ ਤੱਕ ਜਾਰੀ ਰਹਿ ਸਕਦੀ ਹੈ.
2. **Satender Kumar Antil v. CBI & Anr. (2022)** — M.A. No. 1849/2021 in SLP (Crl.) No. 5191/2021 · ਮਿਤੀ 11 ਜੁਲਾਈ 2022 · 2-ਜੱਜ ਬੈਂਚ: Sanjay Kishan Kaul, J. ਅਤੇ M.M. Sundresh, J. (ਲੇਖਕ) · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2021/27955/27955_2021_5_1505_36261_Judgement_11-Jul-2022.pdf\` · ਸਿਧਾਂਤ: ਨਿੱਜੀ ਆਜ਼ਾਦੀ, ਨਿਰਦੋਸ਼ਤਾ ਦੀ ਧਾਰਨਾ, ਧਾਰਾ 41/41A CrPC ਦੀ ਸਖ਼ਤ ਪਾਲਣਾ ਅਤੇ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਦਾ ਸਮੇਂ ਸਿਰ ਨਿਪਟਾਰਾ.
3. **Satender Kumar Antil v. CBI & Anr. (2026 BNSS ਧਾਰਾ 35 ਹੁਕਮ)** — M.A. No. 2034/2022 (ਨਾਲ M.A. 2035/2022) · \`2026 INSC 115\` · ਮਿਤੀ 15 ਜਨਵਰੀ 2026 · 2-ਜੱਜ ਬੈਂਚ: M.M. Sundresh, J. ਅਤੇ Nongmeikapam Kotiswar Singh, J. · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2022/37889/37889_2022_5_2_67463_Judgement_15-Jan-2026.pdf\` · ਸਿਧਾਂਤ: ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ ਤੋਂ ਬਾਅਦ ਧਾਰਾ 35(6) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਆਮ ਨਿਯਮ ਨਹੀਂ ਸਗੋਂ ਅਪਵਾਦ ਹੈ.
4. **Rakesh Kumar Paul v. State of Assam** — SLP (Crl.) Nos. 2009 & 2176 of 2017 · ਮਿਤੀ 16 ਅਗਸਤ 2017 · 3-ਜੱਜ ਬੈਂਚ: Madan B. Lokur, J., Deepak Gupta, J. (ਸਹਿਮਤ) ਅਤੇ Prafulla C. Pant, J. (ਅੰਸ਼ਕ ਅਸਹਿਮਤ) · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2017/7091/7091_2017_Judgement_16-Aug-2017.pdf\` · ਸਿਧਾਂਤ: "10 ਸਾਲ ਤੱਕ" ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧਾਂ ਲਈ 60 ਦਿਨਾਂ ਵਿੱਚ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ; 90 ਦਿਨਾਂ ਲਈ ਘੱਟੋ-ਘੱਟ 10 ਸਾਲ ਸਜ਼ਾ ਜ਼ਰੂਰੀ.
5. **Deepak Yadav v. State of U.P. & Anr.** — Criminal Appeal No. 861 of 2022 (@ SLP (Crl.) No. 9655/2021) · ਮਿਤੀ 20 ਮਈ 2022 · 3-ਜੱਜ ਬੈਂਚ: N.V. Ramana, CJI, Krishna Murari, J. (ਲੇਖਕ) ਅਤੇ Hima Kohli, J. · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2021/28186/28186_2021_6_1502_36038_Judgement_20-May-2022.pdf\` · ਸਿਧਾਂਤ: ਬਾਅਦ ਦੀ ਦੁਰਵਰਤੋਂ ਕਾਰਨ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਅਤੇ ਗ਼ੈਰ-ਵਾਜਬ/ਬਿਨਾਂ ਵਿਚਾਰ ਦਿੱਤੇ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨੂੰ ਖ਼ਾਰਜ ਕਰਨ ਵਿਚਲਾ ਸਪੱਸ਼ਟ ਫ਼ਰਕ.
6. **Tarun Kumar v. Assistant Director, Directorate of Enforcement** — @ SLP (Crl.) No. 9431/2023 · \`2023 INSC 1006\` · ਮਿਤੀ 20 ਨਵੰਬਰ 2023 · 2-ਜੱਜ ਬੈਂਚ: Aniruddha Bose, J. ਅਤੇ Bela M. Trivedi, J. (ਲੇਖਕ) · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2023/29998/29998_2023_17_1501_48447_Judgement_20-Nov-2023.pdf\` · ਸਿਧਾਂਤ: ਸਮਾਨਤਾ ਮਸ਼ੀਨੀ ਆਧਾਰ ਨਹੀਂ; ਹਰ ਮੁਲਜ਼ਮ ਦੀ ਭੂਮਿਕਾ ਅਤੇ ਸਬੂਤਾਂ ਦੀ ਵੱਖਰੀ ਜਾਂਚ ਜ਼ਰੂਰੀ, ਨਾਲ ਹੀ ਧਾਰਾ 21 ਅਧੀਨ ਤੇਜ਼ ਟਰਾਇਲ 'ਤੇ ਜ਼ੋਰ.
7. **In Re: Inhuman Conditions in 1382 Prisons (ਧਾਰਾ 479 BNSS ਹੁਕਮ)** — W.P.(C) No. 406/2013 · ਮਿਤੀ 19 ਨਵੰਬਰ 2024 · 2-ਜੱਜ ਬੈਂਚ: Hrishikesh Roy, J. ਅਤੇ S.V.N. Bhatti, J. · ਸਰੋਤ: \`https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf\` · ਸਿਧਾਂਤ: ਧਾਰਾ 479 BNSS ਦੇ ਲਾਭਕਾਰੀ ਨਿਯਮ 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦਰਜ ਸਾਰੇ ਬਕਾਇਆ ਮਾਮਲਿਆਂ ਦੇ ਵਿਚਾਰਧੀਨ ਕੈਦੀਆਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ.

**ਅਧਿਕਾਰਤ PDF ਪ੍ਰਾਪਤੀ ਬਾਕੀ (VERIFICATION PENDING — official primary source retrieval pending):** *Gurbaksh Singh Sibbia v. State of Punjab*, *Arnesh Kumar v. State of Bihar*, *Dolat Ram v. State of Haryana*, *Sanjay Chandra v. CBI*, ਅਤੇ *Bikramjit Singh v. State of Punjab*.

### I. ਪੰਜਾਬ ਅਭਿਆਸ: ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ (ਜਿਲਦ III, ਅਧਿਆਇ 10 — ਤਸਦੀਕਸ਼ੁਦਾ)

- **ਨਿਯਮ 1:** ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਧਿਕਾਰ ਹੈ, ਕਿਰਪਾ ਨਹੀਂ; ਜ਼ਮਾਨਤ ਦੀ ਰਕਮ ਜ਼ਿਆਦਾ ਨਾ ਹੋਵੇ.
- **ਨਿਯਮ 2 ਅਤੇ 4:** ਨਿੱਜੀ ਮੁਚਲਕਾ (ਬਿਨਾਂ ਜ਼ਾਮਨ) ਅਤੇ ਨਕਦ/ਸਰਕਾਰੀ ਪ੍ਰੋਮਿਸਰੀ ਨੋਟ ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਸੁਵਿਧਾ (ਧਾਰਾ 490 BNSS).
- **ਨਿਯਮ 5:** ਵਿਚਾਰਧੀਨ ਕੈਦੀ ਨੂੰ ਕਾਨੂੰਨ ਦੀ ਲੋੜ ਤੋਂ ਇੱਕ ਘੰਟਾ ਵੀ ਵੱਧ ਜੇਲ੍ਹ ਵਿੱਚ ਰੱਖਣਾ ਬੇਇਨਸਾਫ਼ੀ ਹੈ.
- **ਨਿਯਮ 7 ਅਤੇ 8:** ਛੁੱਟੀਆਂ ਵਾਲੇ ਦਿਨ ਸੈਸ਼ਨ ਜੱਜ ਦੀ ਰਿਹਾਇਸ਼ 'ਤੇ ਤੁਰੰਤ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਦੀ ਪੇਸ਼ੀ ਅਤੇ ਗੈਰ-ਹਾਜ਼ਰੀ ਵਿੱਚ ਪ੍ਰਬੰਧ.
- **ਨਿਯਮ 9:** ਜ਼ਾਮਨਾਂ ਦੀ ਸਮਰੱਥਾ ਲਈ ਬੇਲੋੜੀ ਪੁਲਿਸ ਪੜਤਾਲ ਤੋਂ ਬਚੋ; ਅਦਾਲਤ **ਹਲਫ਼ਨਾਮੇ (affidavits)** ਸਵੀਕਾਰ ਕਰ ਸਕਦੀ ਹੈ (ਧਾਰਾ 485(4) BNSS).
- **ਨਿਯਮ 9A (6 ਸਤੰਬਰ 2007 ਨੂੰ ਜੋੜਿਆ):** NDPS ਐਕਟ, 10 ਸਾਲ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਵਾਲੇ ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਜਾਂ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਵਿੱਚ ਜ਼ਾਮਨ ਆਪਣੀਆਂ **ਦੋ ਤਾਜ਼ਾ ਪਾਸਪੋਰਟ-ਸਾਈਜ਼ ਫ਼ੋਟੋਆਂ (6 ਮਹੀਨੇ ਤੋਂ ਪੁਰਾਣੀਆਂ ਨਾ ਹੋਣ — ਇੱਕ ਅਦਾਲਤ ਰਿਕਾਰਡ ਲਈ, ਇੱਕ ਸਬੰਧਤ ਥਾਣੇ ਲਈ)** ਅਤੇ ਸੂਚੀਬੱਧ ਪਛਾਣ ਪੱਤਰ (ਪਾਸਪੋਰਟ, ਵੋਟਰ ਕਾਰਡ, ਪੈਨ ਕਾਰਡ, ਫ਼ੋਟੋ ਵਾਲਾ ਬੈਂਕ ATM/ਡੈਬਿਟ/ਕ੍ਰੈਡਿਟ ਕਾਰਡ, ਸਰਕਾਰੀ ID, ਜਾਂ ਲਿਖਤੀ ਕਾਰਨਾਂ ਸਮੇਤ ਹੋਰ ਪ੍ਰਮਾਣਿਤ ਦਸਤਾਵੇਜ਼) ਪੇਸ਼ ਕਰੇਗਾ; ਨਾ ਹੋਣ 'ਤੇ ਕਲਾਜ਼ 7 ਅਧੀਨ ਪੁਲਿਸ ਤਸਦੀਕ ਹੋਵੇਗੀ.
- **ਨਿਯਮ 14 ਹੇਠ ਨੋਟ (2):** ਬਹੁਤ ਖ਼ਾਸ ਹਾਲਾਤਾਂ ਤੋਂ ਬਿਨਾਂ, ਸੈਸ਼ਨ ਜੱਜ ਜਾਂ ਟਰਾਇਲ ਅਦਾਲਤ ਤੋਂ ਅਰਜ਼ੀ ਖਾਰਜ ਕਰਵਾਏ ਬਿਨਾਂ ਹਾਈ ਕੋਰਟ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਨਹੀਂ ਸੁਣਦੀ.
- **ਨਿਯਮ 15 (10 ਦਸੰਬਰ 2021 ਨੂੰ ਸੋਧਿਆ):** (i) ਸਾਰੀਆਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਨੂੰ ਤੁਰੰਤ (urgent) ਮੰਨਿਆ ਜਾਵੇ; (ii) ਪੁਲਿਸ/ਸਰਕਾਰੀ ਜਵਾਬ ਜਾਂ ਸਟੇਟਸ ਰਿਪੋਰਟ ਦੀ ਕਾਪੀ ਮੁਲਜ਼ਮ ਜਾਂ ਵਕੀਲ ਨੂੰ ਦਿੱਤੀ ਜਾਵੇ; (iii) ਗੈਰ-ਜ਼ਮਾਨਤੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾ ਨਿਪਟਾਰਾ ਆਮ ਤੌਰ 'ਤੇ **ਪਹਿਲੀ ਸੁਣਵਾਈ ਤੋਂ 3 ਤੋਂ 7 ਦਿਨਾਂ** ਵਿੱਚ ਕੀਤਾ ਜਾਵੇ (ਦੇਰੀ 'ਤੇ ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਹੋਣ) ਅਤੇ **ਹੁਕਮ ਸੁਣਾਉਣ ਵਾਲੇ ਦਿਨ ਹੀ ਮੁਲਜ਼ਮ ਨੂੰ ਹੁਕਮ ਦੀ ਕਾਪੀ ਦਿੱਤੀ ਜਾਵੇ**.
- **ਨਿਯਮ 16:** ਅਸਲ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਰਿਪੋਰਟ ਲਈ ਪ੍ਰੋਸੀਕਿਊਸ਼ਨ ਏਜੰਸੀ ਨੂੰ ਭੇਜਣਾ ਗ਼ੈਰ-ਕਾਨੂੰਨੀ ਹੈ; ਨਿਸ਼ਚਿਤ ਤਾਰੀਖ਼ ਤੈਅ ਕੀਤੀ ਜਾਵੇ.

### J. ਹੁਕਮ ਤੋਂ ਬਾਅਦ ਰਿਹਾਈ ਪ੍ਰਕਿਰਿਆ: ਜ਼ਮਾਨਤਨਾਮਾ, ਜ਼ਾਮਨ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਲਈ ਰੋਬਕਾਰ

1. **ਤਸਦੀਕਸ਼ੁਦਾ ਸੰਗਰੂਰ ਅਦਾਲਤਾਂ ਅਤੇ ਅਧਿਕਾਰਤ ਫਾਰਮ (\`sangrur.dcourts.gov.in\`):** ਸੰਗਰੂਰ ਮੁੱਖ ਦਫ਼ਤਰ (ਜ਼ਿਲ੍ਹਾ ਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ, ਸਿਵਲ ਜੱਜ ਸੀਨੀਅਰ ਡਿਵੀਜ਼ਨ, CJM) ਅਤੇ ਤਾਲੁਕਾ ਅਦਾਲਤਾਂ (ਸੁਨਾਮ, ਮੂਨਕ, ਧੂਰੀ). ਅਧਿਕਾਰਤ ਫਾਰਮ: *Bail Bond*, *Address Form*, *Vakalatnama*, *Memorandum of Appearance*, *Opening Sheets*, *Index Form*, *Objections Check List*, *Copying Agency Form*, *Fard Talbana*, *Aadhaar Consent Form*.
2. **ਕਦਮ-ਦਰ-ਕਦਮ ਰਿਹਾਈ ਪ੍ਰਕਿਰਿਆ:**
   - **ਕਦਮ 1:** ਨਿਯਮ 15(iii) ਅਨੁਸਾਰ ਹੁਕਮ ਵਾਲੇ ਦਿਨ ਹੀ ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਕਾਪੀ ਪ੍ਰਾਪਤ ਕਰੋ.
   - **ਕਦਮ 2:** ਮੁਲਜ਼ਮ ਦਾ ਨਾਂ, ਪਿਤਾ ਦਾ ਨਾਂ, FIR ਨੰ., ਤਾਰੀਖ਼, ਥਾਣਾ ਅਤੇ **ਹਰ ਜੋੜੀ ਗਈ ਅਪਰਾਧਕ ਧਾਰਾ** ਦੀ ਜਾਂਚ ਕਰੋ. ਕੋਈ ਧਾਰਾ ਛੁੱਟਣ 'ਤੇ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਧਾਰਾ 487(2) BNSS ਅਧੀਨ ਰਿਹਾਈ ਰੋਕ ਦੇਵੇਗਾ.
   - **ਕਦਮ 3:** ਸੰਗਰੂਰ *Bail Bond* ਅਤੇ *Address Form* ਭਰੋ, ਜ਼ਾਮਨ ਦੀ **ਧਾਰਾ 486 BNSS ਘੋਸ਼ਣਾ**, ਸਮਰੱਥਾ ਹਲਫ਼ਨਾਮਾ (ਧਾਰਾ 485(4) ਅਤੇ ਨਿਯਮ 9), ਅਤੇ NDPS/>10-ਸਾਲ ਮਾਮਲਿਆਂ ਵਿੱਚ **ਨਿਯਮ 9A** ਅਧੀਨ 2 ਫ਼ੋਟੋਆਂ ਤੇ ID ਨੱਥੀ ਕਰੋ. *(ਸੰਗਰੂਰ/ਸੁਨਾਮ ਵਿੱਚ ਜਮ੍ਹਾਂਬੰਦੀ/ਫ਼ਰਦ, RC ਜਾਂ FDR ਦੀਆਂ ਸਥਾਨਕ ਸ਼ਰਤਾਂ: **PENDING LOCAL VERIFICATION**.)*
   - **ਕਦਮ 4:** ਸਬੰਧਤ ਇਲਾਕਾ/ਟਰਾਇਲ/ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਜ਼ਾਮਨ ਪੇਸ਼ ਕਰਕੇ ਤਸਦੀਕ ਤੇ ਮਨਜ਼ੂਰੀ ਲਵੋ.
   - **ਕਦਮ 5 (ਧਾਰਾ 487 BNSS ਰੋਬਕਾਰ):** ਬਾਂਡ ਮਨਜ਼ੂਰ ਹੁੰਦਿਆਂ ਹੀ ਅਦਾਲਤ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਸੁਪਰਡੈਂਟ ਦੇ ਨਾਂ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਤੇ ਮੋਹਰਬੰਦ ਰਿਹਾਈ ਹੁਕਮ (**ਰੋਬਕਾਰ**) ਜਾਰੀ ਕਰਦੀ ਹੈ. *(ਅਹਿਲਮਦ ਰੋਬਕਾਰ ਕਾਊਂਟਰ, e-Prison/FASTER ਭੇਜਣ ਦਾ ਸਮਾਂ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਸ਼ਾਮ ਦੇ ਰਿਹਾਈ ਸਮੇਂ: **PENDING LOCAL VERIFICATION**.)*

### K. ਆਮ ਇਤਰਾਜ਼, ਕਮੀਆਂ ਅਤੇ ਕਾਨੂੰਨੀ ਉਪਾਅ

- **ਪਿਛਲੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਜਾਂ ਬਕਾਇਆ FIR ਲੁਕਾਉਣਾ:** ਉਪਾਅ — ਹਮੇਸ਼ਾ ਸਪੱਸ਼ਟ ਪੈਰਾ ਦਰਜ ਕਰਕੇ ਸਾਰੇ ਪਿਛਲੇ ਹੁਕਮ ਅਤੇ ਬਕਾਇਆ FIR ਦੱਸੋ.
- **ਸੈਸ਼ਨ ਅਦਾਲਤ ਤੋਂ ਬਿਨਾਂ ਸਿੱਧੇ ਹਾਈ ਕੋਰਟ ਜਾਣਾ:** ਨਿਯਮ 14 ਨੋਟ (2) ਦੀ ਉਲੰਘਣਾ. ਉਪਾਅ — ਪਹਿਲਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਦਾ ਖਾਰਜ ਹੁਕਮ ਨੱਥੀ ਕਰੋ.
- **7 ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਦੇਰੀ ਜਾਂ ਸਟੇਟਸ ਰਿਪੋਰਟ ਦੀ ਕਾਪੀ ਨਾ ਮਿਲਣਾ:** ਉਪਾਅ — P&H ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਜਿਲਦ III, ਅਧਿਆਇ 10, ਨਿਯਮ 15(ii) ਅਤੇ 15(iii) ਦਾ ਹਵਾਲਾ ਦਿਓ.
- **ਰੋਬਕਾਰ ਵਿੱਚ ਜੋੜੀ ਗਈ ਧਾਰਾ ਛੁੱਟ ਜਾਣਾ:** ਉਪਾਅ — ਜ਼ਮਾਨਤ ਦੇਣ ਵਾਲੀ ਅਦਾਲਤ ਤੋਂ ਤੁਰੰਤ ਧਾਰਾ ਜੋੜਨ/ਸੋਧ ਦਾ ਹੁਕਮ ਲੈ ਕੇ ਨਵਾਂ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਵਾਓ.
- **ਬੇਲੋੜੀ ਪੁਲਿਸ ਤਸਦੀਕ ਕਾਰਨ ਰਿਹਾਈ ਵਿੱਚ ਦੇਰੀ:** ਉਪਾਅ — ਧਾਰਾ 485(4) BNSS ਅਤੇ ਨਿਯਮ 5 ਤੇ 9 ਅਧੀਨ ਹਲਫ਼ਨਾਮੇ 'ਤੇ ਜ਼ਾਮਨ ਸਵੀਕਾਰ ਕਰਨ ਦੀ ਬੇਨਤੀ ਕਰੋ.

### L. ਕਾਲਪਨਿਕ ਸਿੱਖਿਅਕ ਨਮੂਨਾ 1: ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਸਿੱਖਿਅਕ ਨਮੂਨਾ · ਅਦਾਲਤ ਵਿੱਚ ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਹੀਂ).** ਸਾਰੇ ਨਾਂ, FIR ਨੰਬਰ, ਤਾਰੀਖ਼ਾਂ ਅਤੇ ਤੱਥ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕਾਲਪਨਿਕ ਹਨ.

\`\`\`text
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

ਮਾਣਯੋਗ ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ (ਪੰਜਾਬ) ਦੀ ਅਦਾਲਤ ਵਿੱਚ

ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਨੰ. ______ / 2026
(ਭਾਰਤੀ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 483 ਅਧੀਨ)

ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਕਾਲਪਨਿਕ) ਪੁੱਤਰ ਗੁਰਮੇਲ ਸਿੰਘ (ਕਾਲਪਨਿਕ),
ਉਮਰ ਲਗਭਗ 29 ਸਾਲ, ਵਾਸੀ ਪਿੰਡ ਲਹਿਰਾ ਕਲਾਂ (ਕਾਲਪਨਿਕ),
ਤਹਿਸੀਲ ਸੁਨਾਮ, ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ (ਹਾਲ ਬੰਦ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ)      ... ਅਰਜ਼ੀਕਰਤਾ

ਬਨਾਮ

ਪੰਜਾਬ ਰਾਜ                                                     ... ਪ੍ਰਤੀਵਾਦੀ

FIR ਨੰ.: 0000 (ਕਾਲਪਨਿਕ) ਮਿਤੀ 14.09.2026
ਧਾਰਾਵਾਂ: [ਲਾਗੂ BNS 2023 ਧਾਰਾਵਾਂ — ਕਾਲਪਨਿਕ]
ਥਾਣਾ: ਸਿਟੀ ਸੁਨਾਮ (ਕਾਲਪਨਿਕ), ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ

ਧਾਰਾ 483 BNSS 2023 ਅਧੀਨ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਦੀ ਅਰਜ਼ੀ

ਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:
1. ਇਹ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਅਰਜ਼ੀਕਰਤਾ ਦੀ ਪਹਿਲੀ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਹੈ. ਧਾਰਾ 480 BNSS
   ਅਧੀਨ ਪਹਿਲੀ ਅਰਜ਼ੀ SDJM ਸੁਨਾਮ ਵੱਲੋਂ 05.10.2026 ਨੂੰ ਖਾਰਜ ਕੀਤੀ ਗਈ ਸੀ (ਨੱਥੀ P-1).
   ਕੋਈ ਹੋਰ ਅਰਜ਼ੀ ਕਿਸੇ ਅਦਾਲਤ ਵਿੱਚ ਬਕਾਇਆ ਨਹੀਂ ਹੈ.
2. ਅਰਜ਼ੀਕਰਤਾ 16.09.2026 ਨੂੰ ਗ੍ਰਿਫ਼ਤਾਰ ਹੋਇਆ ਅਤੇ 17.09.2026 ਤੋਂ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਹੈ.
   ਚਲਾਨ 10.11.2026 ਨੂੰ ਪੇਸ਼ ਹੋ ਚੁੱਕਾ ਹੈ ਅਤੇ 14 ਸਰਕਾਰੀ ਗਵਾਹਾਂ ਦੀ ਗਵਾਹੀ ਬਾਕੀ ਹੈ.
3. ਅਰਜ਼ੀਕਰਤਾ ਨੂੰ ਕੇਵਲ ਸਹਿ-ਮੁਲਜ਼ਮ [X] (ਕਾਲਪਨਿਕ) ਦੇ ਬਿਆਨ 'ਤੇ ਨਾਮਜ਼ਦ ਕੀਤਾ ਗਿਆ; ਕੋਈ ਬਰਾਮਦਗੀ ਨਹੀਂ ਹੋਈ.
4. ਬਰਾਬਰ ਭੂਮਿਕਾ ਵਾਲੇ ਸਹਿ-ਮੁਲਜ਼ਮ [Y] (ਕਾਲਪਨਿਕ) ਨੂੰ 28.11.2026 ਨੂੰ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਮਿਲ ਚੁੱਕੀ ਹੈ
   (ਨੱਥੀ P-2), ਇਸ ਲਈ ਸਮਾਨਤਾ (Parity) ਦਾ ਆਧਾਰ ਬਣਦਾ ਹੈ.
5. ਅਰਜ਼ੀਕਰਤਾ ਦਾ ਕੋਈ ਪੁਰਾਣਾ ਅਪਰਾਧਕ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ ਅਤੇ ਉਹ ਧਾਰਾ 485 BNSS ਅਧੀਨ ਸਮਰੱਥ ਜ਼ਾਮਨ
   ਦੇਣ ਅਤੇ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਮੰਨਣ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ.

ਬੇਨਤੀ: ਅਰਜ਼ੀਕਰਤਾ ਨੂੰ FIR ਨੰ. 0000 (ਕਾਲਪਨਿਕ) ਵਿੱਚ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ 'ਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇ.

ਸਥਾਨ: ਸੰਗਰੂਰ · ਮਿਤੀ: [ਕਾਲਪਨਿਕ]                  ਵੱਲੋਂ ਵਕੀਲ (ਕਾਲਪਨਿਕ)

FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE
\`\`\`

### M. ਕਾਲਪਨਿਕ ਸਿੱਖਿਅਕ ਨਮੂਨਾ 2: ਜ਼ਾਮਨ ਅਤੇ ਰੋਬਕਾਰ ਜਾਂਚ ਸੂਚੀ

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** ਸਥਾਨਕ ਸੰਗਰੂਰ/ਸੁਨਾਮ ਕਾਊਂਟਰ ਨਿਯਮ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਸਮੇਂ **PENDING LOCAL VERIFICATION** ਹਨ.

1. **ਹੁਕਮ ਜਾਂਚ:** ਨਾਂ, ਪਿਤਾ ਦਾ ਨਾਂ, FIR ਨੰ., ਤਾਰੀਖ਼, ਥਾਣਾ, ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ ਅਤੇ ਜ਼ਮਾਨਤ ਰਕਮ ਮਿਲਾਓ.
2. **ਫਾਰਮ:** ਅਧਿਕਾਰਤ ਸੰਗਰੂਰ *Bail Bond*, *Address Form*, *Vakalatnama/Memo of Appearance*.
3. **ਜ਼ਾਮਨ ਪਾਲਣਾ:** ਧਾਰਾ 486 BNSS ਘੋਸ਼ਣਾ, ਧਾਰਾ 485(4) ਤੇ ਨਿਯਮ 9 ਅਧੀਨ ਹਲਫ਼ਨਾਮਾ, NDPS/>10-ਸਾਲ ਮਾਮਲਿਆਂ ਵਿੱਚ ਨਿਯਮ 9A ਅਧੀਨ 2 ਫ਼ੋਟੋਆਂ (<6 ਮਹੀਨੇ) + ਸੂਚੀਬੱਧ ID; ਸਥਾਨਕ ਜਮ੍ਹਾਂਬੰਦੀ/RC/FDR ਸ਼ਰਤ (**PENDING LOCAL VERIFICATION**).
4. **ਮੈਜਿਸਟ੍ਰੇਟ ਮਨਜ਼ੂਰੀ ਅਤੇ ਧਾਰਾ 487 ਰੋਬਕਾਰ:** ਬਾਂਡ ਤਸਦੀਕ ਉਪਰੰਤ ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ ਸਮੇਤ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਵਾ ਕੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਤੱਕ ਪਹੁੰਚ ਯਕੀਨੀ ਬਣਾਓ (**PENDING LOCAL VERIFICATION**).

---

## ਪੱਧਰ 5 — ਉੱਨਤ ਖੋਜ (Level 5 — Advanced Research): ਨੈਤਿਕਤਾ, ਅਭਿਆਸ, ਸ਼ਬਦਾਵਲੀ ਅਤੇ ਤਸਦੀਕ ਯੋਜਨਾ

### N. ਪੇਸ਼ੇਵਰ ਨੈਤਿਕਤਾ ਅਤੇ ਤੱਥ-ਤਸਦੀਕ ਅਨੁਸ਼ਾਸਨ

- ਅਦਾਲਤ ਪ੍ਰਤੀ ਪੂਰੀ ਇਮਾਨਦਾਰੀ ਰੱਖੋ; ਪਿਛਲੇ ਜ਼ਮਾਨਤ ਹੁਕਮ ਜਾਂ ਬਕਾਇਆ FIR ਕਦੇ ਨਾ ਲੁਕਾਓ.
- ਨਕਲੀ ਜਾਂ ਪੇਸ਼ੇਵਰ (stock) ਜ਼ਾਮਨਾਂ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਦੂਰ ਰਹੋ (ਧਾਰਾ 486 BNSS ਅਤੇ ਨਿਯਮ 9A).
- ਕਿਸੇ ਵੀ ਕਾਨੂੰਨੀ ਧਾਰਾ, ਫ਼ੈਸਲੇ, ਪੈਰਾ ਨੰਬਰ ਜਾਂ ਹਵਾਲੇ ਨੂੰ ਬਿਨਾਂ ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਜਾਂ \`api.sci.gov.in\` / \`highcourtchd.gov.in\` ਤੋਂ ਤਸਦੀਕ ਕੀਤੇ ਕਦੇ ਨਾ ਵਰਤੋ.

### O. ਵਿਹਾਰਕ ਵਕਾਲਤ ਅਭਿਆਸ (Drills)

1. **ਅਭਿਆਸ 1 (ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ):** ਵੱਧ ਤੋਂ ਵੱਧ 10 ਸਾਲ ਸਜ਼ਾ (ਘੱਟੋ-ਘੱਟ ਸਜ਼ਾ ਨਹੀਂ) ਵਾਲੇ ਅਪਰਾਧ ਵਿੱਚ 61ਵੇਂ ਦਿਨ ਚਲਾਨ ਪੇਸ਼ ਨਹੀਂ ਹੋਇਆ. *Rakesh Kumar Paul* (16 ਅਗਸਤ 2017) ਅਤੇ ਧਾਰਾ 187(3)(ii) BNSS ਅਧੀਨ 5-ਨੁਕਾਤੀ ਜ਼ੁਬਾਨੀ ਦਲੀਲ ਤਿਆਰ ਕਰੋ.
2. **ਅਭਿਆਸ 2 (ਧਾਰਾ 479 BNSS):** ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਦਾ ਅਪਰਾਧੀ 6 ਸਾਲ ਵੱਧ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਵਾਲੇ ਇਕੱਲੇ ਕੇਸ ਵਿੱਚ 25 ਮਹੀਨੇ ਹਿਰਾਸਤ ਕੱਟ ਚੁੱਕਾ ਹੈ. ਪਹਿਲੇ ਪਰੰਤੂਕ, ਧਾਰਾ 479(2) ਅਤੇ ਧਾਰਾ 479(3) ਅਧੀਨ ਯੋਗਤਾ ਗਿਣੋ.
3. **ਅਭਿਆਸ 3 (ਰੋਬਕਾਰ ਸੰਕਟ):** ਜ਼ਮਾਨਤ ਹੁਕਮ ਵਿੱਚ ਜੋੜੀ ਗਈ ਧਾਰਾ Y ਛੁੱਟ ਗਈ ਹੈ. ਧਾਰਾ 487(2) BNSS ਅਧੀਨ ਜੇਲ੍ਹ ਰੁਕਾਵਟ ਦੂਰ ਕਰਨ ਦੇ ਕਦਮ ਲਿਖੋ.
4. **ਅਭਿਆਸ 4 (ਪੁਲਿਸ ਤਸਦੀਕ ਦੇਰੀ):** 5 ਸਾਲ ਸਜ਼ਾ ਵਾਲੇ ਗੈਰ-NDPS ਕੇਸ ਵਿੱਚ 3 ਹਫ਼ਤੇ ਦੀ ਪੁਲਿਸ ਤਸਦੀਕ ਵਿਰੁੱਧ ਧਾਰਾ 485(4) BNSS ਅਤੇ ਨਿਯਮ 5 ਤੇ 9 ਅਧੀਨ ਬੇਨਤੀ ਤਿਆਰ ਕਰੋ.

### P. ਮੁੱਖ ਸ਼ਬਦਾਵਲੀ

- **ਜ਼ਮਾਨਤ (Bail — ਧਾਰਾ 2(1)(b) BNSS):** ਸ਼ਰਤਾਂ ਸਮੇਤ ਮੁਚਲਕੇ ਜਾਂ ਜ਼ਮਾਨਤਨਾਮੇ 'ਤੇ ਕਾਨੂੰਨੀ ਹਿਰਾਸਤ ਤੋਂ ਰਿਹਾਈ.
- **ਜ਼ਮਾਨਤਨਾਮਾ (Bail Bond — ਧਾਰਾ 2(1)(d) BNSS):** ਜ਼ਾਮਨ ਸਮੇਤ ਰਿਹਾਈ ਦਾ ਵਚਨਬੱਧ ਪੱਤਰ.
- **ਮੁਚਲਕਾ (Bond — ਧਾਰਾ 2(1)(e) BNSS):** ਬਿਨਾਂ ਜ਼ਾਮਨ ਨਿੱਜੀ ਵਚਨਬੱਧ ਪੱਤਰ.
- **ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ (ਧਾਰਾ 187(3) BNSS):** 60/90 ਦਿਨਾਂ ਵਿੱਚ ਚਲਾਨ ਨਾ ਪੇਸ਼ ਹੋਣ 'ਤੇ ਅਟੁੱਟ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ.
- **ਸਮਾਨਤਾ (Parity):** ਬਰਾਬਰ ਭੂਮਿਕਾ ਵਾਲੇ ਸਹਿ-ਮੁਲਜ਼ਮ ਨਾਲ ਇਕਸਾਰ ਵਿਹਾਰ ਦਾ ਵਿਵੇਕੀ ਸਿਧਾਂਤ.
- **ਰੋਬਕਾਰ (Robkar — ਧਾਰਾ 487 BNSS):** ਜ਼ਮਾਨਤਨਾਮਾ ਮਨਜ਼ੂਰ ਹੋਣ 'ਤੇ ਅਦਾਲਤ ਵੱਲੋਂ ਜੇਲ੍ਹ ਅਧਿਕਾਰੀ ਨੂੰ ਜਾਰੀ ਰਿਹਾਈ ਹੁਕਮ.
- **ਸਟਾਕ ਜ਼ਾਮਨ (Stock Surety):** ਕਈ ਅਣਜਾਣ ਮੁਲਜ਼ਮਾਂ ਲਈ ਵਾਰ-ਵਾਰ ਜ਼ਮਾਨਤ ਦੇਣ ਵਾਲਾ ਪੇਸ਼ੇਵਰ ਜ਼ਾਮਨ.

### Q. ਸਵੈ-ਜਾਂਚ ਸਾਰ

ਇਸ ਅਧਿਆਇ ਤੋਂ ਬਾਅਦ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ: (1) ਧਾਰਾ 2(1)(d)–(e) ਅਧੀਨ \`bond\` ਅਤੇ \`bail bond\` ਦਾ ਫ਼ਰਕ ਸਮਝਦੇ ਹੋ; (2) ਧਾਰਾ 478–496 BNSS ਨੂੰ CrPC 436–450 ਨਾਲ ਸਹੀ ਮਿਲਾ ਸਕਦੇ ਹੋ (ਧਾਰਾ 484=440, 485=441); (3) ਧਾਰਾ 479 BNSS ਦੇ 1/3 ਨਿਯਮ, ਬਹੁ-ਮਾਮਲਾ ਰੋਕ ਅਤੇ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਜ਼ਿੰਮੇਵਾਰੀ ਨੂੰ ਲਾਗੂ ਕਰ ਸਕਦੇ ਹੋ; (4) P&H ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਜਿਲਦ III ਅਧਿਆਇ 10 ਦੇ ਨਿਯਮ 1, 5, 9, 9A, 14 ਨੋਟ (2) ਅਤੇ 15 ਵਰਤ ਸਕਦੇ ਹੋ; ਅਤੇ (5) ਬਿਨਾਂ ਗ਼ਲਤੀ ਰੋਬਕਾਰ ਪ੍ਰਕਿਰਿਆ ਪੂਰੀ ਕਰ ਸਕਦੇ ਹੋ.

### R. ਮਾਲਕ ਤਸਦੀਕ ਯੋਜਨਾ (Owner Verification Roadmap)

1. **ਬਕਾਇਆ ਅਧਿਕਾਰਤ PDF (\`VERIFICATION PENDING\`):** *Gurbaksh Singh Sibbia*, *Arnesh Kumar*, *Dolat Ram*, *Sanjay Chandra*, *Bikramjit Singh* ਅਤੇ ਧਾਰਾ 187(3) ਪਹਿਲੇ ਦਿਨ ਦੀ ਗਣਨਾ ਦੀ ਅਧਿਕਾਰਤ PDF ਤਸਦੀਕ.
2. **ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਧਾਰਾ-ਅੱਪਡੇਟ (\`VERIFICATION PENDING\`):** ਜਿਲਦ III ਅਧਿਆਇ 10 ਵਿੱਚ ਛਪੀਆਂ ਪੁਰਾਣੀਆਂ CrPC 1898 ਧਾਰਾਵਾਂ ਨੂੰ BNSS 2023 ਵਿੱਚ ਬਦਲਣ ਬਾਰੇ ਅਧਿਕਾਰਤ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦੀ ਜਾਂਚ.
3. **ਸੰਗਰੂਰ/ਸੁਨਾਮ ਸਥਾਨਕ ਤਸਦੀਕ (\`PENDING LOCAL VERIFICATION\`):** ਜਮ੍ਹਾਂਬੰਦੀ/ਫ਼ਰਦ/RC/FDR ਸ਼ਰਤਾਂ, ਅਹਿਲਮਦ ਰੋਬਕਾਰ/e-Prison/FASTER ਪ੍ਰਕਿਰਿਆ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਸ਼ਾਮ ਦੇ ਰਿਹਾਈ ਸਮੇਂ.
4. **ਮਾਲਕ (Sole-Owner) ਪ੍ਰਵਾਨਗੀ:** EN, PA ਅਤੇ HI ਖਰੜਿਆਂ ਦੀ ਅੰਤਿਮ ਕਾਨੂੰਨੀ ਮਨਜ਼ੂਰੀ.`,
        contentHi: `> **मसौदा — कानूनी सत्यापन लंबित (Draft — Legal Verification Pending) · शैक्षणिक अनुवाद (Educational Translation).** यह अध्याय 20 दिसंबर 2026 को CLPAV4 निर्देश 2 और 3 के अंतर्गत तैयार किया गया शैक्षणिक मसौदा है। यह स्वामी (Sole-Owner) की कानूनी समीक्षा और प्रकाशन स्वीकृति की प्रतीक्षा में है। यह कानूनी सलाह नहीं है और किसी भी लंबित मामले में इस पर निर्भर नहीं किया जाना चाहिए।

### A. अध्याय की पहचान, कार्यक्षेत्र और शोध नियम

यह अध्याय मॉड्यूल 02, अध्याय 01 (\`m02-l01\`) — **जमानत तर्क, समानता (Parity), हिरासत एवं रोबकार रिहाई प्रक्रिया** — को पंजाब के जिला न्यायालयों (विशेष रूप से संगरूर सत्र संभाग) और पंजाब एवं हरियाणा उच्च न्यायालय, चंडीगढ़ में फौजदारी वकालत के अभ्यास हेतु प्रस्तुत करता है। यह अध्याय भारतीय नागरिक सुरक्षा संहिता, 2023 (BNSS 2023; अधिनियम सं. 46, 2023, भारत का असाधारण राजपत्र \`CG-DL-E-25122023-250884\`) तथा धारा 531 BNSS के अंतर्गत लंबित कार्यवाहियों हेतु सुरक्षित दंड प्रक्रिया संहिता, 1973 (CrPC 1973) पर आधारित है।

इस अध्याय का प्रत्येक वैधानिक नियम, उच्च न्यायालय निर्देश और सर्वोच्च न्यायालय का सिद्धांत आधिकारिक प्राथमिक स्रोतों से सत्यापित किया गया है: BNSS 2023 का आधिकारिक राजपत्र पाठ, India Code CrPC 1973 का पाठ, पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश, खंड III, अध्याय 10 (*Bail and recognizance*, नियम 1–16 सहित नियम 9A जो 6 सितंबर 2007 को जोड़ा गया और नियम 15 जो 10 दिसंबर 2021 को संशोधित किया गया), जिला न्यायालय संगरूर के आधिकारिक पोर्टल (\`https://sangrur.dcourts.gov.in/forms/\`) तथा \`api.sci.gov.in\` से सीधे प्राप्त 7 आधिकारिक सर्वोच्च न्यायालय PDF निर्णय। जो निर्णय सीधे आधिकारिक PDF के रूप में प्राप्त नहीं हुए हैं, उनके सामने स्पष्ट रूप से **VERIFICATION PENDING — आधिकारिक प्राथमिक स्रोत प्राप्ति लंबित** अंकित है, और संगरूर/सुनाम या जिला जेल संगरूर के असत्यापित स्थानीय काउंटर अभ्यासों के सामने **PENDING LOCAL VERIFICATION (स्थानीय सत्यापन लंबित)** अंकित है।

---

## स्तर 1 — प्रारंभिक (Level 1 — Beginner): जमानत, हिरासत और जेल से रिहाई की समझ

जब किसी व्यक्ति पर किसी अपराध का आरोप लगाया जाता है, तो जमानत (Bail) वह कानूनी प्रक्रिया है जिसके द्वारा उस व्यक्ति को पुलिस अधिकारी या न्यायालय द्वारा लगाई गई शर्तों पर व्यक्तिगत मुचलके (**Bond**) या जमानतियों सहित जमानतनामे (**Bail Bond**) के निष्पादन पर कानून की हिरासत से रिहा किया जाता है। भारतीय दंड प्रक्रिया में पहली बार BNSS 2023 की धारा 2(1)(b), (d) और (e) ने **"जमानत (bail)"**, **"जमानतनामा (bail bond — जमानती सहित)"** और **"मुचलका (bond — बिना जमानती व्यक्तिगत वचनबद्धता)"** की स्पष्ट वैधानिक परिभाषाएँ दी हैं।

प्रारंभिक स्तर पर चार मूलभूत सिद्धांत हर जमानत मामले को संचालित करते हैं:

- **जमानतीय (Bailable) बनाम गैर-जमानतीय (Non-Bailable) अपराध:** जमानतीय अपराध में जमानत अधिकार है, कृपा नहीं (धारा 478 BNSS, पुरानी धारा 436 CrPC; तथा P&H उच्च न्यायालय नियम खंड III, अध्याय 10, नियम 1)। गैर-जमानतीय अपराध में जमानत धारा 480 और 483 BNSS के अंतर्गत न्यायिक विवेक पर निर्भर करती है, जब तक धारा 187(3) BNSS (डिफ़ॉल्ट जमानत) या धारा 479 BNSS (अधिकतम विचाराधीन हिरासत) के तहत अखंडनीय वैधानिक अधिकार उत्पन्न न हो जाए।
- **हिरासत में जमानत बनाम गिरफ्तारी-पूर्व संरक्षण:** नियमित जमानत (धारा 480 और 483 BNSS) तब माँगी जाती है जब अभियुक्त हिरासत में हो। अग्रिम जमानत (Anticipatory Bail, धारा 482 BNSS, पुरानी धारा 438 CrPC) गिरफ्तारी से पूर्व माँगी जाती है जब किसी व्यक्ति को गैर-जमानतीय अपराध में गिरफ्तारी की युक्तियुक्त आशंका हो।
- **पंजाब में न्यायालयी पदानुक्रम:** मजिस्ट्रेट द्वारा विचारणीय गैर-जमानतीय मामले में पहले इलाका/विचारण मजिस्ट्रेट के समक्ष धारा 480 BNSS के अंतर्गत आवेदन किया जाता है; अस्वीकृति होने पर या सत्र-विचारणीय/आजीवन कारावास/मृत्युदंड वाले मामलों में सत्र न्यायालय (धारा 483 BNSS) तथा तत्पश्चात पंजाब एवं हरियाणा उच्च न्यायालय (धारा 483 BNSS) में याचिका दायर की जाती है। P&H उच्च न्यायालय नियम खंड III, अध्याय 10, नियम 14 के नीचे नोट (2) के अनुसार, अत्यंत विशेष परिस्थितियों को छोड़कर उच्च न्यायालय तब तक जमानत आवेदन नहीं सुनता जब तक सत्र न्यायाधीश या विचारण न्यायालय के समक्ष आवेदन देकर उसे अस्वीकृत न कराया गया हो।
- **केवल जमानत आदेश से जेल का दरवाजा नहीं खुलता:** सत्र न्यायालय या उच्च न्यायालय से जमानत मिलना केवल आधा कार्य है। जिला जेल संगरूर से वास्तविक रिहाई के लिए संबंधित मजिस्ट्रेट के समक्ष व्यक्तिगत मुचलका और सक्षम जमानती प्रस्तुत करना (धारा 485 BNSS), जमानती की स्वीकृति प्राप्त करना तथा हस्ताक्षरित रिहाई आदेश — जिसे स्थानीय रूप से **रोबकार (Robkar)** कहा जाता है (धारा 487 BNSS, पुरानी धारा 442 CrPC) — जेल अधीक्षक तक पहुँचाना अनिवार्य होता है।

---

### B. प्रमुख वैधानिक ढांचा (BNSS 2023 — आधिकारिक राजपत्र से सत्यापित)

निम्नलिखित सभी धाराएँ BNSS 2023 के आधिकारिक भारत राजपत्र (\`CG-DL-E-25122023-250884\`) से सीधे सत्यापित की गई हैं:

1. **धारा 2(1)(b), (c), (d), (e) BNSS 2023 (नव-प्रवर्तित वैधानिक परिभाषाएँ):**
   - **धारा 2(1)(b):** *"bail"* का अर्थ किसी अधिकारी या न्यायालय द्वारा लगाई गई शर्तों पर मुचलका या जमानतनामा निष्पादित करने पर कानून की हिरासत से रिहाई है।
   - **धारा 2(1)(d):** *"bail bond"* का अर्थ जमानती (surety) सहित रिहाई का वचनपत्र है।
   - **धारा 2(1)(e):** *"bond"* का अर्थ बिना जमानती व्यक्तिगत मुचलका है।
2. **धारा 187(3) BNSS 2023 (डिफ़ॉल्ट / वैधानिक जमानत):** कोई भी मजिस्ट्रेट धारा 187(3) के अंतर्गत कुल हिरासत **(i) 90 दिनों** से अधिक अधिकृत नहीं करेगा जहाँ अन्वेषण मृत्युदंड, आजीवन कारावास या 10 वर्ष या अधिक के कारावास से दंडनीय अपराध से संबंधित हो; और **(ii) 60 दिनों** से अधिक अधिकृत नहीं करेगा जहाँ अन्वेषण किसी अन्य अपराध से संबंधित हो। 90 या 60 दिन पूर्ण होने पर चालान (पुलिस रिपोर्ट) प्रस्तुत न होने की दशा में, यदि अभियुक्त जमानत देने को तैयार है और देता है, तो उसे जमानत पर रिहा किया जाएगा।
3. **धारा 478 BNSS 2023 (जमानतीय अपराधों में जमानत):** जमानतीय अपराध के अभियुक्त को जमानत देने के लिए तैयार होने पर रिहा किया जाएगा। यदि व्यक्ति निर्धन (indigent) है और जमानती देने में असमर्थ है, तो अधिकारी या न्यायालय उसे बिना जमानती व्यक्तिगत मुचलके पर रिहा करेगा। स्पष्टीकरण के अनुसार, गिरफ्तारी के **एक सप्ताह** के भीतर जमानत न दे पाना निर्धनता मानने के लिए पर्याप्त आधार है।
4. **धारा 479 BNSS 2023 (विचाराधीन बंदी की अधिकतम हिरासत अवधि):**
   - **उप-धारा (1) और प्रथम परंतुक:** जिस अपराध के लिए मृत्युदंड या आजीवन कारावास निर्धारित नहीं है, उसमें अधिकतम निर्धारित कारावास की **आधी (1/2)** अवधि हिरासत में बिताने पर विचाराधीन बंदी को जमानत पर रिहा किया जाएगा। नव-प्रवर्तित **प्रथम परंतुक** के अनुसार, **प्रथम बार के अपराधी (first-time offender — जो पूर्व में कभी दोषसिद्ध न हुआ हो)** को अधिकतम कारावास की **एक-तिहाई (1/3)** अवधि हिरासत में बिताने पर न्यायालय द्वारा **मुचलके (bond)** पर रिहा किया जाएगा। द्वितीय परंतुक के अधीन लोक अभियोजक को सुनकर लिखित कारणों सहित हिरासत बढ़ाई जा सकती है या जमानतनामा लिया जा सकता है। तृतीय परंतुक के अधीन किसी भी स्थिति में अधिकतम दंड से अधिक हिरासत नहीं रखी जा सकती।
   - **स्पष्टीकरण:** अभियुक्त द्वारा कार्यवाही में किए गए विलंब की अवधि हिरासत की गणना से घटाई जाएगी।
   - **उप-धारा (2) (बहु-मामला वर्जन):** उप-धारा (1) में किसी बात के होते हुए भी (और तृतीय परंतुक के अधीन), जहाँ किसी व्यक्ति के विरुद्ध **एक से अधिक अपराधों या एकाधिक मामलों** में अन्वेषण, जांच या विचारण लंबित है, उसे धारा 479 के अंतर्गत न्यायालय द्वारा जमानत पर रिहा नहीं किया जाएगा।
   - **उप-धारा (3) (जेल अधीक्षक का वैधानिक कर्तव्य):** संबंधित **जेल अधीक्षक** 1/2 या 1/3 अवधि पूर्ण होते ही तत्काल न्यायालय में लिखित आवेदन करेगा ताकि उप-धारा (1) के अंतर्गत रिहाई की कार्यवाही की जा सके।
5. **धारा 480 BNSS 2023 (मजिस्ट्रेट न्यायालय में गैर-जमानतीय जमानत):**
   - **उप-धारा (1):** मृत्युदंड या आजीवन कारावास से दंडनीय अपराध के युक्तियुक्त आधार होने या गंभीर पूर्व दोषसिद्धियों के होने पर मजिस्ट्रेट जमानत नहीं देगा।
   - **प्रथम परंतुक:** **बालक (child — CrPC के 16 वर्ष से बढ़ाकर 18 वर्ष तक)**, **महिला**, या **बीमार/अशक्त** व्यक्ति को उक्त रोक के बावजूद जमानत दी जा सकती है।
   - **तृतीय परंतुक (महत्वपूर्ण BNSS प्रावधान):** केवल यह तथ्य कि अभियुक्त की शिनाख्त परेड के लिए आवश्यकता है **या प्रथम पंद्रह दिनों के बाद पुलिस अभिरक्षा के लिए आवश्यकता हो सकती है**, जमानत अस्वीकार करने का पर्याप्त आधार नहीं होगा यदि वह अन्यथा जमानत का अधिकारी है और न्यायालय के निर्देशों के पालन का वचन देता है।
   - **चतुर्थ परंतुक:** मृत्युदंड, आजीवन कारावास या 7 वर्ष या अधिक के कारावास से दंडनीय अपराध में लोक अभियोजक को सुनवाई का अवसर देना अनिवार्य है।
   - **उप-धारा (3), (5), (6), (7):** शर्तें (3), जमानत निरस्त करने की शक्ति (5), **60-दिवसीय मजिस्ट्रेट विचारण जमानत नियम** (6 — साक्ष्य की प्रथम तिथि से 60 दिनों में विचारण पूर्ण न होने पर लिखित कारणों के बिना जमानत), और निर्णय से पूर्व रिहाई (7)।
6. **धारा 481 BNSS 2023 (अपीलीय न्यायालय में उपस्थिति हेतु जमानतनामा):** विचारण या अपील के निस्तारण से पूर्व 6 माह तक प्रवृत्त मुचलका/जमानतनामा निष्पादित कराया जाता है।
7. **धारा 482 BNSS 2023 (अग्रिम जमानत — Anticipatory Bail):**
   - **उप-धारा (1):** गैर-जमानतीय अपराध में गिरफ्तारी की युक्तियुक्त आशंका होने पर उच्च न्यायालय या सत्र न्यायालय में आवेदन किया जा सकता है। संशोधित CrPC धारा 438(1), (1A), (1B) के 4 सूचीबद्ध कारक और अंतरिम/उपस्थिति उप-धाराएँ BNSS धारा 482(1) से हटा दी गई हैं।
   - **उप-धारा (2) और (3):** पुलिस पूछताछ हेतु उपलब्ध रहना, गवाहों को न धमकाना, न्यायालय की पूर्व अनुमति बिना भारत न छोड़ना; गिरफ्तारी पर जमानत पर रिहाई और संज्ञान के समय जमानतीय वारंट।
   - **उप-धारा (4):** **BNS 2023 की धारा 65 और धारा 70(2)** के अंतर्गत अपराधों में अग्रिम जमानत पर स्पष्ट वैधानिक रोक।
8. **धारा 483 BNSS 2023 (उच्च न्यायालय और सत्र न्यायालय की विशेष जमानत शक्तियाँ):** हिरासत में अभियुक्त को जमानत, मजिस्ट्रेट की शर्तों में संशोधन, सत्र-विचारणीय/आजीवन कारावास मामलों में लोक अभियोजक को सूचना, BNS धारा 65/70(2) में 15 दिनों के भीतर सूचना और **सूचनादाता (informant) की अनिवार्य उपस्थिति** (उप-धारा 2), तथा जमानत निरस्तीकरण शक्ति (उप-धारा 3)।
9. **धारा 484–496 BNSS 2023 (मुचलके, जमानती, रोबकार एवं जब्ती — आधिकारिक राजपत्र मिलान):**
   - **धारा 484 (पुरानी धारा 440 CrPC, 441 नहीं):** जमानत की राशि अत्यधिक (excessive) नहीं होगी; उच्च न्यायालय या सत्र न्यायालय राशि घटा सकता है।
   - **धारा 485 (पुरानी धारा 441 CrPC):** अभियुक्त और जमानतियों का जमानतनामा; **धारा 485(4)** के अधीन न्यायालय जमानतियों की पर्याप्तता हेतु **शपथपत्र (affidavits)** स्वीकार कर सकता है।
   - **धारा 486 (पुरानी धारा 441A CrPC):** जमानती द्वारा अनिवार्य घोषणा कि उसने कुल कितने व्यक्तियों की जमानत दी है।
   - **धारा 487 (पुरानी धारा 442 CrPC — रोबकार का वैधानिक आधार):** जमानतनामा निष्पादित होते ही न्यायालय जेल प्रभारी को रिहाई आदेश (**रोबकार**) जारी करेगा, जिसकी प्राप्ति पर जेल अधिकारी अभियुक्त को रिहा करेगा (यदि किसी अन्य मामले में निरुद्ध न हो, धारा 487(2))।
   - **धारा 488–496:** अपर्याप्त जमानती (488), जमानती का उन्मोचन (489), नकद या सरकारी वचनपत्र जमा (490), जब्ती प्रक्रिया (491), मुचलका निरस्तीकरण (492), जमानती की मृत्यु/दिवालियापन (493), **बालक** हेतु जमानती का मुचलका (494), जब्ती आदेश के विरुद्ध अपील (495), तथा वसूली का निर्देश (496)।
10. **धारा 531 BNSS 2023 (निरसन एवं व्यावृत्ति):** CrPC 1973 को निरस्त करती है किंतु 1 जुलाई 2024 से पूर्व लंबित अपीलों, आवेदनों, विचारणों, जांचों और अन्वेषणों को CrPC 1973 के अधीन सुरक्षित रखती है। तथापि, सर्वोच्च न्यायालय ने स्पष्ट किया है कि **धारा 479 BNSS** के लाभकारी प्रावधान 1 जुलाई 2024 से पूर्व दर्ज सभी लंबित मामलों के विचाराधीन बंदियों पर भी पूर्वव्यापी रूप से लागू होंगे (*In Re: Inhuman Conditions in 1382 Prisons*, 19 नवंबर 2024)।

---

## स्तर 2 — विधि विद्यार्थी (Level 2 — Law Student): चार-श्रेणी वैधानिक तुलना और जमानत श्रेणियाँ

### C. चार-श्रेणी वैधानिक तुलना (CrPC 1973 बनाम BNSS 2023)

चारों श्रेणियाँ — \`equivalent\`, \`partial_correspondence\`, \`newly_introduced\`, और \`repealed\` — पृथक रखी गई हैं:

- **नव-प्रवर्तित (\`newly_introduced\`):** धारा 2(1)(b), (d), (e) BNSS 2023 — *"bail"*, *"bail bond"* एवं *"bond"* की स्पष्ट परिभाषाएँ।
- **आंशिक अनुरूपता (\`partial_correspondence\`):**
  - धारा 167(2) CrPC -> धारा 187(3) BNSS (60/90 दिन डिफ़ॉल्ट जमानत समान, किंतु धारा 187(2) में 40/60 दिनों के भीतर खंडों में पुलिस रिमांड नया)।
  - धारा 436A CrPC -> धारा 479 BNSS (1/3 प्रथम अपराधी नियम, उप-धारा (2) बहु-मामला वर्जन, और उप-धारा (3) जेल अधीक्षक का लिखित आवेदन कर्तव्य नया)।
  - धारा 437 CrPC -> धारा 480 BNSS (प्रथम परंतुक में "बालक", तृतीय परंतुक में "15 दिनों के बाद पुलिस अभिरक्षा" का सुरक्षात्मक प्रावधान)।
  - धारा 438 CrPC -> धारा 482 BNSS (2005 के 4 कारक एवं उप-धाराएँ 1A/1B हटाई गईं; उप-धारा 4 में BNS धारा 65 और 70(2) की रोक)।
  - धारा 439 CrPC -> धारा 483 BNSS (BNS धारा 65 और 70(2) में 15-दिवसीय लोक अभियोजक सूचना एवं सूचनादाता की अनिवार्य उपस्थिति)।
  - धारा 448 CrPC -> धारा 494 BNSS ("अवयस्क" के स्थान पर "बालक")।
- **समकक्ष (\`equivalent\`):** धारा 436->478, 437A->481, 440->484, 441->485, 441A->486, 442->487, 443–447->488–493, 449–450->495–496।
- **निरस्त (\`repealed\`):** CrPC 1973 को धारा 531(1) BNSS द्वारा निरस्त किया गया है (धारा 531(2)(a) की व्यावृत्ति के अधीन)।

### D. पंच-स्तरीय अधिगम प्रगति का सारांश

- **स्तर 1 (प्रारंभिक):** जमानत, मुचलका बनाम जमानतनामा, न्यायालयी पदानुक्रम और रोबकार की आवश्यकता।
- **स्तर 2 (विधि विद्यार्थी):** BNSS–CrPC चार-श्रेणी तुलना, धारा 531 संक्रमण नियम और पाँच जमानत श्रेणियों का पृथक विश्लेषण।
- **स्तर 3 (कनिष्ठ अधिवक्ता):** समानता (Parity), हिरासत गणना, 7-चरणीय तर्क संरचना, P&H उच्च न्यायालय नियम खंड III अध्याय 10 और संगरूर रोबकार प्रक्रिया।
- **स्तर 4 (अभ्यासरत अधिवक्ता):** आधिकारिक PDF से सत्यापित 7 सर्वोच्च न्यायालय निर्णय, सामान्य आपत्तियाँ और काल्पनिक नमूने।
- **स्तर 5 (उन्नत शोध):** व्यावसायिक नैतिकता, वकालत अभ्यास, शब्दावली, स्व-जाँच और स्वामी सत्यापन योजना।

### E. जमानत श्रेणियों का पृथक सैद्धांतिक एवं व्यावहारिक विवेचन

1. **नियमित जमानत (धारा 480 और 483 BNSS):** केवल हिरासत की स्थिति में लागू। अभियुक्त की विशिष्ट भूमिका, बरामदगी, विशेष वैधानिक रोक (जैसे NDPS धारा 37), हिरासत अवधि, विचारण की स्थिति, फरार होने या साक्ष्य छेड़छाड़ की आशंका, तथा 7 वर्ष तक दंडनीय अपराधों में धारा 35(3) BNSS नोटिस के अनुपालन का परीक्षण किया जाता है।
2. **अग्रिम जमानत (धारा 482 BNSS):** गिरफ्तारी से पूर्व सत्र या उच्च न्यायालय से संरक्षण। धारा 482(4) BNSS (BNS 65, 70(2)) और SC/ST अधिनियम धारा 18 जैसी रोक पहले जाँचें। *Sushila Aggarwal* (29 जनवरी 2020) के अनुसार, अग्रिम जमानत को अनिवार्यतः सीमित अवधि तक नहीं बाँधा जाना चाहिए और यह सामान्यतः विचारण के अंत तक जारी रह सकती है।
3. **डिफ़ॉल्ट / वैधानिक जमानत (धारा 187(3) BNSS):** 60 या 90 दिनों में चालान प्रस्तुत न होने पर अखंडनीय अधिकार, बशर्ते अभियुक्त चालान दायर होने से पहले आवेदन देकर जमानत भरने की तत्परता दिखाए (*Rakesh Kumar Paul*, 16 अगस्त 2017 — "10 वर्ष तक" दंडनीय अपराध 60-दिवसीय श्रेणी में आते हैं; 90-दिवसीय श्रेणी हेतु न्यूनतम 10 वर्ष का दंड आवश्यक है)।
4. **अंतरिम जमानत (Interim Bail):** अंतिम निस्तारण तक, अन्वेषण में शामिल होने या अत्यावश्यक चिकित्सीय/मानवीय कारणों हेतु अस्थायी रिहाई।
5. **जमानत निरस्तीकरण बनाम त्रुटिपूर्ण आदेश अपास्त करना (धारा 480(5), 483(3) BNSS):** *Deepak Yadav v. State of U.P.* (20 मई 2022) के अनुसार, रिहाई के बाद शर्तों के उल्लंघन (गवाह धमकाना, फरार होना, नया अपराध) पर जमानत निरस्त होती है, जबकि महत्वपूर्ण तथ्यों की अनदेखी कर पारित विकृत/असंगत जमानत आदेश को उच्चतर न्यायालय सीधे अपास्त कर सकता है।

---

## स्तर 3 — कनिष्ठ अधिवक्ता (Level 3 — Junior Advocate): समानता, हिरासत, बहस और पंजाब रोबकार प्रक्रिया

### F. सह-अभियुक्त से समानता (Parity) एवं हिरासत गणना

1. **अनुशासित समानता विश्लेषण:** समानता कोई यांत्रिक अधिकार नहीं है। *Tarun Kumar v. Assistant Director, ED* (\`2023 INSC 1006\`, 20 नवंबर 2023) के अनुसार न्यायालय को दोनों अभियुक्तों की सटीक भूमिका, बरामदगी और साक्ष्य की तुलना करनी होती है। सह-अभियुक्त के जमानत आदेश की प्रमाणित प्रति अनिवार्यतः संलग्न करें।
2. **सटीक हिरासत गणना:**
   - **नियमित जमानत:** गिरफ्तारी की तिथि, प्रथम पेशी, कुल न्यायिक हिरासत और जेल हिरासत प्रमाणपत्र का उल्लेख करें।
   - **डिफ़ॉल्ट जमानत (धारा 187(3)):** प्रथम न्यायिक रिमांड से गणना (प्रथम दिवस की गणना हेतु सर्वोच्च न्यायालय निर्णय: **VERIFICATION PENDING**), प्रत्येक धारा का दंड, तथा 61वें/91वें दिन प्रातः अहलमद/eCourts से चालान दायर न होने की पुष्टि करें।
   - **धारा 479 BNSS:** 1/3 या 1/2 अवधि गिनें, अभियुक्त द्वारा किए गए विलंब को घटाएँ, और सुनिश्चित करें कि कोई अन्य मामला लंबित न हो (धारा 479(2))।

### G. मौखिक एवं लिखित जमानत तर्कों की 7-चरणीय संरचना

1. **क्षेत्राधिकार एवं सत्य प्रकटीकरण:** सटीक धारा (जैसे धारा 483 BNSS), प्रथम/द्वितीय आवेदन की स्थिति, पूर्व अस्वीकृति आदेश की प्रति तथा सभी लंबित FIR का पूर्ण विवरण।
2. **कालक्रम एवं वैधानिक द्वार:** FIR विवरण, गिरफ्तारी तिथि, कुल हिरासत, चालान/आरोप/गवाह स्थिति और विशेष रोक की अनुपस्थिति।
3. **भूमिका एवं साक्ष्य की दुर्बलता:** मुख्य आरोपी से अंतर, बरामदगी का अभाव, FIR में विलंब या केवल सह-अभियुक्त के प्रकटीकरण बयान पर निर्भरता।
4. **गिरफ्तारी सुरक्षा नियमों का उल्लंघन:** 7 वर्ष तक के अपराधों में धारा 35(3) BNSS नोटिस का अननुपालन (*Satender Kumar Antil*, 2022 एवं \`2026 INSC 115\`)।
5. **सह-अभियुक्त से समानता:** समान या कम भूमिका एवं सह-अभियुक्त का जमानत आदेश संलग्न करना।
6. **हिरासत एवं विचारण विलंब:** कुल गवाह बनाम परीक्षित गवाह, धारा 480(6) 60-दिवसीय नियम या धारा 479 BNSS।
7. **स्थानीय जड़ें एवं वचनबद्धता:** स्थायी निवास, पारिवारिक उत्तरदायित्व, सक्षम जमानती और प्रत्येक तिथि पर उपस्थिति का वचन।

---

## स्तर 4 — अभ्यासरत अधिवक्ता (Level 4 — Practising Advocate): सत्यापित निर्णय, पंजाब नियम, रोबकार एवं नमूने

### H. सर्वोच्च न्यायालय के प्रमुख निर्णय (आधिकारिक \`api.sci.gov.in\` PDFs से सीधे सत्यापित)

1. **Sushila Aggarwal and others v. State (NCT of Delhi) and another** — SLP (Crl.) Nos. 7281–7282/2017 · दिनांक 29 जनवरी 2020 · 5-न्यायाधीश संविधान पीठ: Arun Mishra, Indira Banerjee, Vineet Saran, M.R. Shah, S. Ravindra Bhat, JJ. · स्रोत: \`https://api.sci.gov.in/supremecourt/2017/28027/28027_2017_3_1501_20088_Judgement_29-Jan-2020.pdf\` · सिद्धांत: अग्रिम जमानत को अनिवार्यतः सीमित अवधि तक नहीं बाँधा जाएगा और यह सामान्यतः विचारण के अंत तक जारी रह सकती है।
2. **Satender Kumar Antil v. CBI & Anr. (2022)** — M.A. No. 1849/2021 in SLP (Crl.) No. 5191/2021 · दिनांक 11 जुलाई 2022 · 2-न्यायाधीश पीठ: Sanjay Kishan Kaul, J. एवं M.M. Sundresh, J. (लेखक) · स्रोत: \`https://api.sci.gov.in/supremecourt/2021/27955/27955_2021_5_1505_36261_Judgement_11-Jul-2022.pdf\` · सिद्धांत: व्यक्तिगत स्वतंत्रता, निर्दोषता की उपधारणा, धारा 41/41A CrPC का कठोर पालन एवं जमानत आवेदनों का समयबद्ध निस्तारण।
3. **Satender Kumar Antil v. CBI & Anr. (2026 BNSS धारा 35 आदेश)** — M.A. No. 2034/2022 (साथ M.A. 2035/2022) · \`2026 INSC 115\` · दिनांक 15 जनवरी 2026 · 2-न्यायाधीश पीठ: M.M. Sundresh, J. एवं Nongmeikapam Kotiswar Singh, J. · स्रोत: \`https://api.sci.gov.in/supremecourt/2022/37889/37889_2022_5_2_67463_Judgement_15-Jan-2026.pdf\` · सिद्धांत: धारा 35(3) BNSS नोटिस के पश्चात धारा 35(6) के अंतर्गत गिरफ्तारी सामान्य नियम नहीं बल्कि अपवाद है।
4. **Rakesh Kumar Paul v. State of Assam** — SLP (Crl.) Nos. 2009 & 2176 of 2017 · दिनांक 16 अगस्त 2017 · 3-न्यायाधीश पीठ: Madan B. Lokur, J., Deepak Gupta, J. (सहमत) एवं Prafulla C. Pant, J. (आंशिक असहमत) · स्रोत: \`https://api.sci.gov.in/supremecourt/2017/7091/7091_2017_Judgement_16-Aug-2017.pdf\` · सिद्धांत: "10 वर्ष तक" दंडनीय अपराधों में 60 दिनों में डिफ़ॉल्ट जमानत; 90 दिनों हेतु न्यूनतम 10 वर्ष का दंड अनिवार्य।
5. **Deepak Yadav v. State of U.P. & Anr.** — Criminal Appeal No. 861 of 2022 (@ SLP (Crl.) No. 9655/2021) · दिनांक 20 मई 2022 · 3-न्यायाधीश पीठ: N.V. Ramana, CJI, Krishna Murari, J. (लेखक) एवं Hima Kohli, J. · स्रोत: \`https://api.sci.gov.in/supremecourt/2021/28186/28186_2021_6_1502_36038_Judgement_20-May-2022.pdf\` · सिद्धांत: पश्चातवर्ती दुरुपयोग के आधार पर जमानत निरस्तीकरण और विकृत/अविवेकी जमानत आदेश अपास्त करने के मध्य स्पष्ट अंतर।
6. **Tarun Kumar v. Assistant Director, Directorate of Enforcement** — @ SLP (Crl.) No. 9431/2023 · \`2023 INSC 1006\` · दिनांक 20 नवंबर 2023 · 2-न्यायाधीश पीठ: Aniruddha Bose, J. एवं Bela M. Trivedi, J. (लेखक) · स्रोत: \`https://api.sci.gov.in/supremecourt/2023/29998/29998_2023_17_1501_48447_Judgement_20-Nov-2023.pdf\` · सिद्धांत: समानता यांत्रिक आधार नहीं; प्रत्येक अभियुक्त की भूमिका एवं साक्ष्य की पृथक जाँच आवश्यक, साथ ही अनुच्छेद 21 के अधीन त्वरित विचारण पर बल।
7. **In Re: Inhuman Conditions in 1382 Prisons (धारा 479 BNSS आदेश)** — W.P.(C) No. 406/2013 · दिनांक 19 नवंबर 2024 · 2-न्यायाधीश पीठ: Hrishikesh Roy, J. एवं S.V.N. Bhatti, J. · स्रोत: \`https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf\` · सिद्धांत: धारा 479 BNSS के लाभकारी प्रावधान 1 जुलाई 2024 से पूर्व दर्ज सभी लंबित मामलों के विचाराधीन बंदियों पर लागू होते हैं।

**आधिकारिक PDF प्राप्ति लंबित (VERIFICATION PENDING — official primary source retrieval pending):** *Gurbaksh Singh Sibbia v. State of Punjab*, *Arnesh Kumar v. State of Bihar*, *Dolat Ram v. State of Haryana*, *Sanjay Chandra v. CBI*, एवं *Bikramjit Singh v. State of Punjab*।

### I. पंजाब अभ्यास: पंजाब एवं हरियाणा उच्च न्यायालय नियम एवं आदेश (खंड III, अध्याय 10 — सत्यापित)

- **नियम 1:** जमानतीय अपराध में जमानत अधिकार है, कृपा नहीं; जमानत की राशि अत्यधिक न हो।
- **नियम 2 एवं 4:** व्यक्तिगत मुचलका (बिना जमानती) और नकद/सरकारी वचनपत्र जमा की सुविधा (धारा 490 BNSS)।
- **नियम 5:** विचाराधीन बंदी को विधि की आवश्यकता से एक घंटा भी अधिक कारागार में रखना घोर कठिनाई है।
- **नियम 7 एवं 8:** अवकाश के दिनों में सत्र न्यायाधीश के आवास पर अत्यावश्यक जमानत आवेदनों की प्रस्तुति एवं अनुपस्थिति में व्यवस्था।
- **नियम 9:** जमानतियों की पर्याप्तता हेतु अनावश्यक पुलिस जांच से बचें; न्यायालय **शपथपत्र (affidavits)** स्वीकार कर सकता है (धारा 485(4) BNSS)।
- **नियम 9A (6 सितंबर 2007 को जोड़ा गया):** NDPS अधिनियम, 10 वर्ष से अधिक कारावास वाले गंभीर अपराधों या विशेष अधिनियमों में जमानती अपनी **दो नवीनतम पासपोर्ट-आकार की फोटो (6 माह से पुरानी न हों — एक न्यायालय अभिलेख हेतु, एक संबंधित थाने हेतु)** और सूचीबद्ध पहचान पत्र (पासपोर्ट, मतदाता पहचान पत्र, पैन कार्ड, फोटोयुक्त बैंक ATM/डेबिट/क्रेडिट कार्ड, सरकारी ID, या लिखित कारणों सहित अन्य प्रमाणित दस्तावेज) प्रस्तुत करेगा; न होने पर खंड 7 के अधीन पुलिस सत्यापन होगा।
- **नियम 14 के नीचे नोट (2):** अत्यंत विशेष परिस्थितियों को छोड़कर, सत्र न्यायाधीश या विचारण न्यायालय से अस्वीकृति के बिना उच्च न्यायालय जमानत आवेदन नहीं सुनता।
- **नियम 15 (10 दिसंबर 2021 को संशोधित):** (i) सभी जमानत आवेदनों को अत्यावश्यक (urgent) माना जाए; (ii) पुलिस/अभियोजन के उत्तर या स्टेटस रिपोर्ट की प्रति अभियुक्त या अधिवक्ता को दी जाए; (iii) गैर-जमानतीय जमानत आवेदन का निस्तारण सामान्यतः **प्रथम सुनवाई से 3 से 7 दिनों** में किया जाए (विलंब पर लिखित कारण आदेश में दर्ज हों) तथा **आदेश सुनाए जाने के दिन ही अभियुक्त को आदेश की प्रति दी जाए**।
- **नियम 16:** मूल जमानत आवेदन एवं दस्तावेज रिपोर्ट हेतु अभियोजन एजेंसी को भेजना अनियमित है; निश्चित सुनवाई तिथि तय की जाए।

### J. आदेशोपरांत रिहाई प्रक्रिया: जमानतनामा, जमानती एवं जिला जेल संगरूर हेतु रोबकार

1. **सत्यापित संगरूर न्यायालय एवं आधिकारिक प्रपत्र (\`sangrur.dcourts.gov.in\`):** संगरूर मुख्यालय (जिला एवं सत्र न्यायालय, सिविल जज सीनियर डिवीजन, CJM) तथा तालुका न्यायालय (सुनाम, मूनक, धूरी)। आधिकारिक प्रपत्र: *Bail Bond*, *Address Form*, *Vakalatnama*, *Memorandum of Appearance*, *Opening Sheets*, *Index Form*, *Objections Check List*, *Copying Agency Form*, *Fard Talbana*, *Aadhaar Consent Form*।
2. **चरणबद्ध रिहाई प्रक्रिया:**
   - **चरण 1:** नियम 15(iii) के अनुसार आदेश वाले दिन ही जमानत आदेश की प्रति प्राप्त करें।
   - **चरण 2:** अभियुक्त का नाम, पिता का नाम, FIR सं., तिथि, थाना और **प्रत्येक जोड़ी गई दंड धारा** का मिलान करें। कोई धारा छूटने पर जेल अधीक्षक धारा 487(2) BNSS के अंतर्गत रिहाई रोक देगा।
   - **चरण 3:** संगरूर *Bail Bond* और *Address Form* भरें, जमानती की **धारा 486 BNSS घोषणा**, पर्याप्तता शपथपत्र (धारा 485(4) एवं नियम 9), तथा NDPS/>10-वर्ष मामलों में **नियम 9A** के अधीन 2 फोटो व ID संलग्न करें। *(संगरूर/सुनाम में जमाबंदी/फर्द, RC या FDR की स्थानीय शर्तें: **PENDING LOCAL VERIFICATION**।)*
   - **चरण 4:** संबंधित इलाका/विचारण/ड्यूटी मजिस्ट्रेट के समक्ष जमानती प्रस्तुत कर सत्यापन एवं स्वीकृति प्राप्त करें।
   - **चरण 5 (धारा 487 BNSS रोबकार):** बंधपत्र स्वीकृत होते ही न्यायालय अधीक्षक, जिला जेल संगरूर के नाम हस्ताक्षरित एवं मुहरबंद रिहाई आदेश (**रोबकार**) जारी करता है। *(अहलमद रोबकार काउंटर, e-Prison/FASTER प्रेषण समय और जिला जेल संगरूर के सांयकालीन रिहाई समय: **PENDING LOCAL VERIFICATION**।)*

### K. सामान्य आपत्तियाँ, त्रुटियाँ एवं प्रक्रियात्मक उपचार

- **पूर्व जमानत आवेदन या लंबित FIR छिपाना:** उपचार — सदैव स्पष्ट पैराग्राफ में सभी पूर्व आदेश और लंबित FIR प्रकट करें।
- **सत्र न्यायालय के बिना सीधे उच्च न्यायालय जाना:** नियम 14 नोट (2) का उल्लंघन। उपचार — पहले सत्र न्यायालय का अस्वीकृति आदेश संलग्न करें।
- **7 दिनों से अधिक विलंब या स्टेटस रिपोर्ट की प्रति न मिलना:** उपचार — P&H उच्च न्यायालय नियम खंड III, अध्याय 10, नियम 15(ii) एवं 15(iii) का संदर्भ दें।
- **रोबकार में जोड़ी गई धारा छूट जाना:** उपचार — जमानत देने वाले न्यायालय से तत्काल धारा संशोधन/जोड़ आदेश लेकर नया रोबकार जारी करवाएँ।
- **अनावश्यक पुलिस सत्यापन से रिहाई में विलंब:** उपचार — धारा 485(4) BNSS तथा नियम 5 एवं 9 के अधीन शपथपत्र पर जमानती स्वीकार करने का निवेदन करें।

### L. काल्पनिक शैक्षणिक नमूना 1: नियमित जमानत आवेदन

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (काल्पनिक शैक्षणिक नमूना · न्यायालय में दायर करने योग्य नहीं).** सभी नाम, FIR संख्या, तिथियाँ और तथ्य पूर्णतः काल्पनिक हैं।

\`\`\`text
FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE

माननीय सत्र न्यायाधीश, संगरूर (पंजाब) के न्यायालय में

जमानत आवेदन सं. ______ / 2026
(भारतीय नागरिक सुरक्षा संहिता, 2023 की धारा 483 के अंतर्गत)

हरप्रीत सिंह (काल्पनिक) पुत्र गुरमेल सिंह (काल्पनिक),
आयु लगभग 29 वर्ष, निवासी ग्राम लहरा कलां (काल्पनिक),
तहसील सुनाम, जिला संगरूर (वर्तमान निरुद्ध जिला जेल संगरूर)      ... आवेदक

बनाम

पंजाब राज्य                                                     ... प्रत्यर्थी

FIR सं.: 0000 (काल्पनिक) दिनांक 14.09.2026
धाराएँ: [लागू BNS 2023 धाराएँ — काल्पनिक]
थाना: सिटी सुनाम (काल्पनिक), जिला संगरूर

धारा 483 BNSS 2023 के अंतर्गत नियमित जमानत हेतु आवेदन

सादर निवेदन है:
1. यह इस माननीय न्यायालय में आवेदक का प्रथम नियमित जमानत आवेदन है। धारा 480 BNSS के अंतर्गत
   पूर्व आवेदन SDJM सुनाम द्वारा दिनांक 05.10.2026 को निरस्त किया गया था (संलग्नक P-1)।
   कोई अन्य आवेदन किसी न्यायालय में लंबित नहीं है।
2. आवेदक दिनांक 16.09.2026 को गिरफ्तार हुआ और 17.09.2026 से न्यायिक हिरासत में है।
   चालान 10.11.2026 को प्रस्तुत हो चुका है तथा 14 अभियोजन साक्षियों का परीक्षण शेष है।
3. आवेदक को केवल सह-अभियुक्त [X] (काल्पनिक) के प्रकटीकरण कथन पर नामित किया गया; कोई बरामदगी नहीं हुई।
4. समान भूमिका वाले सह-अभियुक्त [Y] (काल्पनिक) को दिनांक 28.11.2026 को नियमित जमानत मिल चुकी है
   (संलग्नक P-2), अतः समानता (Parity) का आधार बनता है।
5. आवेदक का कोई पूर्व आपराधिक इतिहास नहीं है और वह धारा 485 BNSS के अधीन सक्षम जमानती प्रस्तुत
   करने तथा समस्त शर्तों का पालन करने का वचन देता है।

प्रार्थना: आवेदक को FIR सं. 0000 (काल्पनिक) में नियमित जमानत पर रिहा किया जाए।

स्थान: संगरूर · दिनांक: [काल्पनिक]                 द्वारा अधिवक्ता (काल्पनिक)

FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE
\`\`\`

### M. काल्पनिक शैक्षणिक नमूना 2: जमानती एवं रोबकार जाँच सूची

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** स्थानीय संगरूर/सुनाम काउंटर नियम और जिला जेल संगरूर के समय **PENDING LOCAL VERIFICATION** हैं।

1. **आदेश मिलान:** नाम, पिता का नाम, FIR सं., तिथि, थाना, समस्त धाराएँ और जमानत राशि जाँचें।
2. **प्रपत्र:** आधिकारिक संगरूर *Bail Bond*, *Address Form*, *Vakalatnama/Memo of Appearance*।
3. **जमानती अनुपालन:** धारा 486 BNSS घोषणा, धारा 485(4) व नियम 9 के अधीन शपथपत्र, NDPS/>10-वर्ष मामलों में नियम 9A के अधीन 2 फोटो (<6 माह) + सूचीबद्ध ID; स्थानीय जमाबंदी/RC/FDR शर्त (**PENDING LOCAL VERIFICATION**)।
4. **मजिस्ट्रेट स्वीकृति एवं धारा 487 रोबकार:** बंधपत्र सत्यापन उपरांत समस्त धाराओं सहित रोबकार जारी कराकर जिला जेल संगरूर तक प्रेषण सुनिश्चित करें (**PENDING LOCAL VERIFICATION**)।

---

## स्तर 5 — उन्नत शोध (Level 5 — Advanced Research): नैतिकता, अभ्यास, शब्दावली एवं सत्यापन योजना

### N. व्यावसायिक नैतिकता एवं तथ्य-सत्यापन अनुशासन

- न्यायालय के प्रति पूर्ण सत्यनिष्ठा रखें; पूर्व जमानत आदेश या लंबित FIR कभी न छिपाएँ।
- फर्जी या पेशेवर (stock) जमानतियों से पूर्णतः दूर रहें (धारा 486 BNSS और नियम 9A)।
- किसी भी वैधानिक धारा, निर्णय, पैरा संख्या या उद्धरण का उपयोग आधिकारिक राजपत्र या \`api.sci.gov.in\` / \`highcourtchd.gov.in\` से सत्यापित किए बिना कदापि न करें।

### O. व्यावहारिक वकालत अभ्यास (Drills)

1. **अभ्यास 1 (डिफ़ॉल्ट जमानत):** अधिकतम 10 वर्ष कारावास (न्यूनतम दंड निर्धारित नहीं) वाले अपराध में 61वें दिन चालान दायर नहीं हुआ है। *Rakesh Kumar Paul* (16 अगस्त 2017) एवं धारा 187(3)(ii) BNSS के अंतर्गत 5-सूत्रीय मौखिक तर्क तैयार करें।
2. **अभ्यास 2 (धारा 479 BNSS):** जिला जेल संगरूर में प्रथम बार का अपराधी 6 वर्ष अधिकतम दंड वाले एकल मामले में 25 माह हिरासत काट चुका है। प्रथम परंतुक, धारा 479(2) और धारा 479(3) के अधीन पात्रता की गणना करें।
3. **अभ्यास 3 (रोबकार संकट):** जमानत आदेश में जोड़ी गई धारा Y छूट गई है। धारा 487(2) BNSS के अधीन जेल अवरोध दूर करने के चरण लिखें।
4. **अभ्यास 4 (पुलिस सत्यापन विलंब):** 5 वर्ष दंड वाले गैर-NDPS मामले में 3 सप्ताह के पुलिस सत्यापन के विरुद्ध धारा 485(4) BNSS तथा नियम 5 एवं 9 के अधीन निवेदन तैयार करें।

### P. प्रमुख शब्दावली

- **जमानत (Bail — धारा 2(1)(b) BNSS):** शर्तों सहित मुचलके या जमानतनामे पर कानून की हिरासत से रिहाई।
- **जमानतनामा (Bail Bond — धारा 2(1)(d) BNSS):** जमानती सहित रिहाई का वचनपत्र।
- **मुचलका (Bond — धारा 2(1)(e) BNSS):** बिना जमानती व्यक्तिगत वचनपत्र।
- **डिफ़ॉल्ट जमानत (धारा 187(3) BNSS):** 60/90 दिनों में चालान प्रस्तुत न होने पर अखंडनीय वैधानिक अधिकार।
- **समानता (Parity):** समान भूमिका वाले सह-अभियुक्त के साथ सुसंगत व्यवहार का विवेकाधीन सिद्धांत।
- **रोबकार (Robkar — धारा 487 BNSS):** जमानतनामा स्वीकृत होने पर न्यायालय द्वारा जेल अधिकारी को जारी रिहाई आदेश।
- **स्टॉक जमानती (Stock Surety):** अनेक असंबद्ध अभियुक्तों के लिए बार-बार जमानत देने वाला पेशेवर जमानती।

### Q. स्व-जाँच सारांश

इस अध्याय के उपरांत सुनिश्चित करें कि आप: (1) धारा 2(1)(d)–(e) के अधीन \`bond\` और \`bail bond\` का अंतर स्पष्ट कर सकते हैं; (2) धारा 478–496 BNSS को CrPC 436–450 से सटीक मिला सकते हैं (धारा 484=440, 485=441); (3) धारा 479 BNSS के 1/3 नियम, बहु-मामला वर्जन और जेल अधीक्षक कर्तव्य को लागू कर सकते हैं; (4) P&H उच्च न्यायालय नियम खंड III अध्याय 10 के नियम 1, 5, 9, 9A, 14 नोट (2) एवं 15 का उपयोग कर सकते हैं; और (5) त्रुटिरहित रोबकार प्रक्रिया पूर्ण कर सकते हैं।

### R. स्वामी सत्यापन योजना (Owner Verification Roadmap)

1. **लंबित आधिकारिक PDF (\`VERIFICATION PENDING\`):** *Gurbaksh Singh Sibbia*, *Arnesh Kumar*, *Dolat Ram*, *Sanjay Chandra*, *Bikramjit Singh* तथा धारा 187(3) प्रथम दिवस गणना नियम का आधिकारिक PDF सत्यापन।
2. **उच्च न्यायालय नियम धारा-अद्यतन (\`VERIFICATION PENDING\`):** खंड III अध्याय 10 में मुद्रित पुरानी CrPC 1898 धाराओं को BNSS 2023 में अद्यतन करने संबंधी आधिकारिक अधिसूचना की जाँच।
3. **संगरूर/सुनाम स्थानीय सत्यापन (\`PENDING LOCAL VERIFICATION\`):** जमाबंदी/फर्द/RC/FDR शर्तें, अहलमद रोबकार/e-Prison/FASTER प्रक्रिया तथा जिला जेल संगरूर के सांयकालीन रिहाई समय।
4. **स्वामी (Sole-Owner) स्वीकृति:** EN, PA और HI मसौदों की अंतिम कानूनी स्वीकृति।`,
        mcqs: [
          {
            id: 'm02-l01-q1',
            question: 'Which BNSS 2023 section is the statutory basis for the Court issuing a release order (Robkar) to the Officer in Charge of the Jail after bail bonds are executed, and which section corresponds to old Section 441 CrPC (Bond of accused and sureties)?',
            options: ['Sec. 484 BNSS for Robkar; Sec. 483 BNSS corresponds to old Sec. 441 CrPC', 'Sec. 487 BNSS for Robkar (old Sec. 442 CrPC); Sec. 485 BNSS corresponds to old Sec. 441 CrPC', 'Sec. 486 BNSS for Robkar; Sec. 484 BNSS corresponds to old Sec. 441 CrPC', 'Sec. 490 BNSS for Robkar; Sec. 488 BNSS corresponds to old Sec. 441 CrPC'],
            correctIndex: 1,
            explanation: 'Per the official BNSS 2023 Gazette (CG-DL-E-25122023-250884), Sec. 487 BNSS (old Sec. 442 CrPC) governs discharge from custody and issuance of the release order (Robkar) to the jail officer, while Sec. 485 BNSS corresponds to old Sec. 441 CrPC (Sec. 484 BNSS corresponds to old Sec. 440 CrPC on non-excessive bond amount).',
            statuteRef: 'Sec. 484, 485 & 487 BNSS 2023 (Gazette verified)',
          },
          {
            id: 'm02-l01-q2',
            question: 'Under Section 479 BNSS 2023 (as verified in the Gazette and applied retrospectively by the Supreme Court on 19.11.2024), what is the detention threshold for an eligible first-time offender, and who bears the express statutory duty under Section 479(3) to apply in writing to the Court?',
            options: ['One-half of maximum imprisonment; duty rests solely on the Public Prosecutor', 'One-third of maximum imprisonment for a first-time offender; duty rests on the Superintendent of Jail to forthwith apply in writing to the Court', 'One-fourth of maximum imprisonment; duty rests on the Investigating Officer', 'Sixty days flat regardless of offence; duty rests solely on the accused'],
            correctIndex: 1,
            explanation: 'Under the first proviso to Sec. 479(1) BNSS, a first-time offender (never previously convicted) in an eligible non-death, non-life-imprisonment offence shall be released on bond upon undergoing detention up to one-third of the maximum prescribed imprisonment, and Sec. 479(3) mandates the Superintendent of Jail to forthwith make an application in writing to the Court.',
            statuteRef: 'Sec. 479(1) 1st proviso & Sec. 479(3) BNSS 2023; W.P.(C) No. 406/2013 (19.11.2024)',
          },
          {
            id: 'm02-l01-q3',
            question: 'Under Rakesh Kumar Paul v. State of Assam (16 August 2017) read with Section 187(3) BNSS 2023, which default-bail period applies where an offence is punishable with imprisonment "up to 10 years" (with no statutory minimum of 10 years)?',
            options: ['90 days, because the maximum sentence reaches 10 years', '60 days, because the 90-day period requires a minimum punishment of not less than 10 years (or death/life imprisonment)', '180 days automatically for all non-bailable offences', '45 days from the date of FIR registration'],
            correctIndex: 1,
            explanation: 'The 3-Judge Bench majority in Rakesh Kumar Paul v. State of Assam (SLP (Crl.) Nos. 2009 & 2176 of 2017, 16.08.2017) held that "not less than ten years" requires a minimum sentence of at least 10 years; offences punishable up to 10 years fall in the 60-day default-bail category.',
            statuteRef: 'Sec. 187(3) BNSS 2023; Rakesh Kumar Paul (16.08.2017)',
          },
          {
            id: 'm02-l01-q4',
            question: 'Under Punjab and Haryana High Court Rules and Orders, Volume III, Chapter 10, Rule 15 (amended 10.12.2021), what is the ordinary disposal period for a non-bailable bail application and when must a copy of the bail order be furnished to the accused?',
            options: ['Within 30 days of filing; order copy within 7 days of pronouncement', 'Ordinarily within 3 to 7 days from the date of first hearing (reasons recorded if exceeded); copy of the bail order furnished on the date of pronouncement itself', 'Within 14 working days; order copy only through formal Copying Agency application', 'No timeline is specified in Volume III, Chapter 10'],
            correctIndex: 1,
            explanation: 'Rule 15(iii) of P&H High Court Rules and Orders Vol. III, Ch. 10 (amended vide C.S. No. 40 Rules/II.D4 dated 10.12.2021) requires non-bailable bail applications to be ordinarily disposed of within 3 to 7 days from the date of first hearing, with written reasons for delay, and mandates furnishing a copy of the bail order to the accused on the date of pronouncement itself.',
            statuteRef: 'P&H HC Rules & Orders Vol. III, Ch. 10, Rule 15(iii)',
          },
          {
            id: 'm02-l01-q5',
            question: 'Under Punjab and Haryana High Court Rules and Orders, Volume III, Chapter 10, Rule 9A (inserted 06.09.2007), what must a surety furnish in NDPS Act cases or serious offences carrying more than 10 years imprisonment to prevent bogus or stock sureties?',
            options: ['Only an oral statement of identity before the Ahlmad', 'Two copies of his latest passport-size photograph (not older than 6 months — one for Court record, one for the concerned police station) along with one of the prescribed identity documents (or police verification under Clause 7)', 'A minimum cash deposit of Rs. 5,00,000 in every case', 'A character certificate countersigned by the District Magistrate'],
            correctIndex: 1,
            explanation: 'Rule 9A (C.S. No. 32 Rules/II.D4 dated 06.09.2007) requires the surety in NDPS, >10-year serious offences, or special-enactment cases to furnish two latest passport-size photographs (<6 months old: one for Court record, one for concerned police station) plus one listed ID document (Passport, ECI Voter ID, PAN, photo bank card, Govt/Statutory Corp ID, or other verified doc for recorded reasons), failing which police verification is ordered.',
            statuteRef: 'P&H HC Rules & Orders Vol. III, Ch. 10, Rule 9A; Sec. 486 BNSS 2023',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m03',
    slug: 'module-3-ndps-special-statutes-punjab',
    moduleNumber: 3,
    title: 'Module 3: NDPS Act, Arms Act, Excise & Section 138 NI Act Practice',
    titlePa: 'ਮੋਡੀਊਲ 3: NDPS ਐਕਟ, ਆਰਮਜ਼ ਐਕਟ, ਆਬਕਾਰੀ ਅਤੇ ਧਾਰਾ 138 NI ਐਕਟ',
    titleHi: 'मॉड्यूल 3: NDPS अधिनियम, आर्म्स एक्ट एवं धारा 138 NI अधिनियम',
    subjectTag: 'Special Criminal Statutes (M16)',
    jurisdictionFocus: 'Special Court (NDPS) Sangrur & Judicial Magistrate Courts',
    summary: 'Punjab high-frequency criminal practice: NDPS Sec. 42, 50, 52A sampling & Sec. 37 rigours, statutory timelines in Sec. 138 NI Act cheque bounce trials, and Arms/Excise defences.',
    summaryPa: 'ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ NDPS ਧਾਰਾ 42, 50, 52A, 37 ਅਤੇ 138 NI ਐਕਟ ਦੇ ਮੁਕੱਦਮਿਆਂ ਦੀ ਵਿਹਾਰਕ ਸਿਖਲਾਈ।',
    lessons: [
      {
        id: 'm03-l01',
        slug: 'ndps-mandatory-safeguards-42-50-52a',
        courseSlug: 'module-3-ndps-special-statutes-punjab',
        title: 'NDPS Act Compliance Audit: Sections 42, 50, 52A Sampling & Chain of Custody',
        titlePa: 'NDPS ਐਕਟ: ਧਾਰਾ 42, 50, 52A ਸੈਂਪਲਿੰਗ ਅਤੇ ਮਾਲਖਾਨਾ ਚੇਨ',
        titleHi: 'NDPS अधिनियम: धारा 42, 50, 52A नमूनाकरण एवं साक्ष्य श्रृंखला',
        summary: 'Systematic checklist for scrutinizing NDPS challans in Special Courts across Punjab.',
        summaryPa: 'ਪੰਜਾਬ ਦੀਆਂ ਸਪੈਸ਼ਲ ਅਦਾਲਤਾਂ ਵਿੱਚ NDPS ਚਲਾਨਾਂ ਦੀ ਬਾਰੀਕੀ ਨਾਲ ਜਾਂਚ ਕਰਨ ਦੀ ਵਿਧੀ।',
        whoPerforms: 'Special Judge (NDPS), Defence Advocate, Investigating Officer, Gazetted Officer/Magistrate (Sec. 50 & 52A), MHC Malkhana.',
        whichOffice: 'Special Court (NDPS) at District Courts Sangrur & Illaqa Magistrate (for Sec. 52A inventory certification).',
        requiredDocument: 'Ruqa, Secret Information Memo (Sec. 42), Consent/Non-Consent Memo (Sec. 50), Inventory & Magistrate Certificate (Sec. 52A), Form 29, Register No. 19 extract, FSL Report.',
        governingStatute: 'NDPS Act, 1985 (Sections 21, 22, 29, 36A, 37, 42, 50, 52A, 55, 57) & NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022.',
        nextStep: 'Inspect Challan for Magistrate Sec. 52A inventory order, sample seal impression matching on Form 29, and FSL dispatch delay.',
        commonObjections: 'Spot sampling conducted by police without Magistrate certification u/s 52A, or non-recording of secret information u/s 42(2) within 72 hours.',
        remedyProcedure: 'Build cross-examination matrix for Recovery Officer, MHC (Register 19), and Sample Carrier Constable; raise statutory non-compliance during bail and final arguments.',
        checklist: [
          'Distinguish Chance Recovery vs Prior Secret Information (triggers Sec. 42 recording & 72-hr report to superior officer).',
          'Verify whether personal search was involved (triggers Sec. 50 offer before Magistrate or Gazetted Officer).',
          'Check Magistrate Sec. 52A inventory order, photographs, and representative sample drawal.',
          'Check exact weight (Small vs Intermediate vs Commercial Quantity — commercial triggers Sec. 37 twin conditions & 180-day challan limit).',
          'Verify Malkhana Register No. 19 entry, CFSL Form 29, and date of dispatch to FSL Mohali.',
        ],
        bareActRefs: [
          { oldLaw: 'NDPS Act 1985 (Special Act)', newLaw: 'NDPS Act 1985 (Continues — Special Law prevails u/s 5 BNSS)', note: 'Special statute procedures remain untouched by BNSS except where BNSS fills gaps.' },
        ],
        contentEn: `NDPS litigation forms one of the largest segments of criminal practice in Sangrur, Sunam, and the Punjab & Haryana High Court. Because punishments are severe and Section 37 imposes twin restrictions on bail for commercial quantities, **strict procedural compliance** by the prosecution is scrutinised rigorously.\n\n**Key Audit Points in Every NDPS Brief:**\n1. **Quantity Classification:** Verify the exact salt and weight against the Central Government Notification table (Small, Intermediate, or Commercial).\n2. **Section 42 (Secret Information):** If recovery is based on prior secret information regarding a building, conveyance, or enclosed place, was the information reduced to writing and sent to the immediate official superior within 72 hours?\n3. **Section 50 (Personal Search):** Applicable to search of the person (not merely a bag/vehicle, unless personal search is also conducted).\n4. **Section 52A (Magistrate Inventory & Sampling):** Check whether the contraband was produced before the Magistrate for certification of inventory, photography, and drawing of representative samples in the Magistrate's presence.\n5. **Link Evidence (Chain of Custody):** Scrutinise Register No. 19 (MHC), Road Certificate (RC), sample seal custody, and delay between seizure and deposit at FSL Mohali.`,
        contentPa: `ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ NDPS ਐਕਟ ਦੇ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਦੀ ਸਖ਼ਤ ਪਾਲਣਾ ਲਾਜ਼ਮੀ ਹੈ।\n\n**ਮੁੱਖ ਜਾਂਚ ਨੁਕਤੇ:** ਧਾਰਾ 42 (ਗੁਪਤ ਸੂਚਨਾ 72 ਘੰਟਿਆਂ ਅੰਦਰ ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਭੇਜਣਾ), ਧਾਰਾ 50 (ਨਿੱਜੀ ਤਲਾਸ਼ੀ), ਧਾਰਾ 52A (ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਇਨਵੈਂਟਰੀ ਅਤੇ ਸੈਂਪਲਿੰਗ), ਅਤੇ ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰਬਰ 19 ਤੇ FSL ਮੋਹਾਲੀ ਭੇਜਣ ਤੱਕ ਦੀ ਲਿੰਕ ਐਵੀਡੈਂਸ।`,
        contentHi: `NDPS अधिनियम के मामलों में धारा 42, धारा 50, धारा 52A (मजिस्ट्रेट के समक्ष नमूनाकरण) और मालखाना रजिस्टर संख्या 19 की साक्ष्य श्रृंखला का सूक्ष्म परीक्षण अनिवार्य है।`,
        mcqs: [
          {
            id: 'mcq-m03-1',
            question: 'Under the NDPS Act, what is the statutory time period to send a copy of secret information recorded under Section 42(1) to the immediate official superior?',
            options: ['Within 12 hours', 'Within 24 hours', 'Within 72 hours', 'Within 7 days'],
            correctIndex: 2,
            explanation: 'Section 42(2) of the NDPS Act requires the officer to send a copy of the recorded information or grounds of belief to the immediate official superior within 72 hours.',
            statuteRef: 'Section 42(2), NDPS Act 1985',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m04',
    slug: 'module-4-evidence-forensics-cross-examination',
    moduleNumber: 4,
    title: 'Module 4: Evidence, Electronic Records (Sec. 63 BSA) & Cross-Examination',
    titlePa: 'ਮੋਡੀਊਲ 4: ਸਬੂਤ, ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ (63 BSA) ਅਤੇ ਜਿਰਾਹ ਕਲਾ',
    titleHi: 'मॉड्यूल 4: साक्ष्य, इलेक्ट्रॉनिक अभिलेख (63 BSA) एवं प्रतिपरीक्षा',
    subjectTag: 'Evidence & Trial Advocacy',
    jurisdictionFocus: 'Trial Courts & Appellate Scrutiny',
    summary: 'Master Bharatiya Sakshya Adhiniyam 2023 vs IEA 1872, electronic evidence Hash & Schedule certificates, MLR/Post-Mortem scrutiny, and structured cross-examination.',
    summaryPa: 'ਭਾਰਤੀ ਸਾਕਸ਼ਿਆ ਅਧਿਨਿਯਮ 2023, ਧਾਰਾ 63 BSA ਸਰਟੀਫਿਕੇਟ, MLR/ਪੋਸਟਮਾਰਟਮ ਜਾਂਚ ਅਤੇ ਜਿਰਾਹ ਦੇ ਅਸੂਲ।',
    lessons: [
      {
        id: 'm04-l01',
        slug: 'electronic-evidence-section-63-bsa-and-cross-exam',
        courseSlug: 'module-4-evidence-forensics-cross-examination',
        title: 'Electronic Evidence (Sec. 63 BSA / 65B IEA) & Contradiction Technique',
        titlePa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (ਧਾਰਾ 63 BSA) ਅਤੇ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨਾ',
        titleHi: 'इलेक्ट्रॉनिक साक्ष्य (धारा 63 BSA) एवं विरोधाभास तकनीक',
        summary: 'How to prove or challenge CCTV footage, CDRs, WhatsApp chats, and prior witness contradictions during criminal trials.',
        summaryPa: 'CCTV ਫੁਟੇਜ, CDR, ਵਟਸਐਪ ਚੈਟ ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਪਿਛਲੇ ਬਿਆਨਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸ ਦੀ ਅਦਾਲਤੀ ਤਕਨੀਕ।',
        whoPerforms: 'Trial Advocate (Prosecution & Defence), Electronic Expert / Nodal Officer, Presiding Judge.',
        whichOffice: 'Trial Courtroom during Prosecution Evidence (PE) & Defence Evidence (DE).',
        requiredDocument: 'Schedule Certificate under Sec. 63(4) BSA (Part A & Part B with Hash Value), Certified CDR/Tower Chart, Marked Sec. 180 BNSS statement.',
        governingStatute: 'Sections 57, 61, 63, 148 BSA 2023 (Old Sections 62, 65B, 145 IEA 1872).',
        nextStep: 'Record timely admissibility objections during chief examination and cross-examine the certifier on device control and hash integrity.',
        commonObjections: 'Producing screenshots or pendrives without mandatory Sec. 63(4) certificate or without hash value verification.',
        remedyProcedure: 'Object on record at the moment the electronic exhibit is tendered, and summon original DVR / telecom nodal officer where needed.',
        checklist: [
          'Check whether the original device itself is produced (Primary Evidence u/s 57 BSA) or a copy/output (requires Sec. 63(4) Certificate).',
          'Under BSA 2023 Schedule, confirm Part A (person in charge of device) AND Part B (expert) fields + Hash Value (SHA-256/MD5).',
          'For CDRs, check Cell ID location chart and subscriber CAF proof.',
          'During cross-examination, follow the 3-step contradiction rule u/s 148 BSA: Lock testimony -> Confront with prior text -> Prove through IO.',
        ],
        bareActRefs: [
          { oldLaw: 'Sec. 65B IEA 1872', newLaw: 'Sec. 63 BSA 2023', note: 'Admissibility of electronic records; BSA adds statutory Schedule form and Hash Value field.' },
          { oldLaw: 'Sec. 145 IEA 1872', newLaw: 'Sec. 148 BSA 2023', note: 'Cross-examination as to previous statements in writing.' },
        ],
        contentEn: `Modern criminal trials in Punjab increasingly hinge on CCTV footage, Call Detail Records (CDRs), tower locations, WhatsApp messages, and e-Sakshya audio-video search recordings.\n\n**Section 63 BSA 2023 (Transition from Sec. 65B IEA):**\nWhile preserving the core architecture of Section 65B IEA, Section 63 BSA introduces a formal statutory **Schedule Certificate** comprising **Part A** (signed by the person in charge of the computer/communication device) and **Part B** (signed by an expert), explicitly capturing the **Hash Value** to verify that the electronic record was not tampered with.\n\n**Mastering the 3-Step Contradiction Method (Sec. 148 BSA):**\n1. **Commit:** Calmly confirm what the witness stated in court today.\n2. **Confront:** Show the exact portion of their previous statement (e.g., Sec. 180 BNSS statement or FIR) where that fact is contradicted or omitted.\n3. **Prove:** Put the exact omission/contradiction to the Investigating Officer when the IO enters the witness box so it stands formally proved on record.`,
        contentPa: `ਅੱਜ-ਕੱਲ੍ਹ ਦੇ ਫੌਜਦਾਰੀ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ CCTV, CDR, ਟਾਵਰ ਲੋਕੇਸ਼ਨ ਅਤੇ ਵਟਸਐਪ ਸਬੂਤ ਅਹਿਮ ਭੂਮਿਕਾ ਨਿਭਾਉਂਦੇ ਹਨ। ਧਾਰਾ 63 BSA 2023 ਅਧੀਨ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਲਈ Hash Value ਸਮੇਤ Schedule ਸਰਟੀਫਿਕੇਟ (Part A ਅਤੇ Part B) ਦੀ ਜਾਂਚ ਕਰੋ।`,
        contentHi: `धारा 63 BSA 2023 के अंतर्गत इलेक्ट्रॉनिक साक्ष्य की ग्राह्यता हेतु हैश वैल्यू (Hash Value) सहित निर्धारित अनुसूची प्रमाण-पत्र अनिवार्य है।`,
        mcqs: [
          {
            id: 'mcq-m04-1',
            question: 'Which provision of the Bharatiya Sakshya Adhiniyam (BSA), 2023 corresponds to Section 65B of the Indian Evidence Act, 1872 regarding electronic records?',
            options: ['Section 23 BSA', 'Section 63 BSA', 'Section 148 BSA', 'Section 105 BSA'],
            correctIndex: 1,
            explanation: 'Section 63 of BSA 2023 governs admissibility of electronic records and introduces a prescribed Schedule certificate capturing Hash Value.',
            statuteRef: 'Section 63, Bharatiya Sakshya Adhiniyam 2023',
          },
        ],
      },
    ],
  },
  ...PHASE_03_ACADEMY_COURSES,
];

export const SAMPLE_JUDGMENTS: JudgmentRecord[] = [
  {
    id: 'sample-j-01',
    slug: 'sample-bnss-section-531-transitional-applicability',
    caseTitle: '[Sample Case Entry - Replace via Admin] Transitional Applicability of BNSS 2023 vs CrPC 1973 to Pending Proceedings',
    citation: '[Sample Citation - Replace via Admin]',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    bench: '[Sample Bench - Verify & Enter via Owner Admin Studio]',
    decisionDate: '2024-07-15',
    statutes: ['Sec. 531 BNSS 2023', 'Sec. 484 CrPC 1973', 'Article 20(1) Constitution'],
    headnote: '[Sample Educational Headnote — Replace with Owner-Verified Judgment] Illustrates the structured headnote format for transitional-law rulings examining how Section 531(2)(a) BNSS preserves CrPC 1973 for inquiries, trials, investigations, and appeals pending immediately prior to 01 July 2024, while distinguishing post-commencement procedural applications.',
    headnotePa: '[ਨਮੂਨਾ ਹੈੱਡਨੋਟ — ਐਡਮਿਨ ਰਾਹੀਂ ਤਸਦੀਕਸ਼ੁਦਾ ਫੈਸਲਾ ਦਰਜ ਕਰੋ] ਧਾਰਾ 531 BNSS 2023 ਅਧੀਨ 01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਪੈਂਡਿੰਗ ਮੁਕੱਦਮਿਆਂ ਉੱਤੇ CrPC 1973 ਦੀ ਲਾਗੂ-ਪਣ ਦਾ ਢਾਂਚਾ ਦਰਸਾਉਂਦਾ ਹੈ।',
    headnoteHi: '[नमूना हेडनोट — एडमिन द्वारा सत्यापित निर्णय दर्ज करें] धारा 531 BNSS 2023 के अंतर्गत लंबित कार्यवाहियों पर CrPC 1973 के लागू होने का प्रारूप।',
    fullSummary: 'NOTICE: This is a clearly labeled structural sample record created so the Daily Judgments Portal demonstrates all required legal fields (Case Title, Neutral/Reporter Citation, Court, Bench, Decision Date, Statutory Tags, Trilingual Headnotes, Official Source Link, and PDF URL) without fabricating any real judicial citation. The Sole Owner can publish verified Supreme Court of India and Punjab & Haryana High Court judgments directly from the Owner Administration Studio (/admin).',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
    status: 'published',
    isSample: true,
  },
  {
    id: 'sample-j-02',
    slug: 'sample-ndps-section-52a-inventory-sampling-checklist',
    caseTitle: '[Sample Case Entry - Replace via Admin] Mandatory Inventory Certification & Representative Sampling under Section 52A NDPS Act',
    citation: '[Sample Citation - Replace via Admin]',
    courtName: 'Supreme Court of India',
    bench: '[Sample Bench - Verify & Enter via Owner Admin Studio]',
    decisionDate: '2024-08-01',
    statutes: ['Sec. 52A NDPS Act', 'Sec. 37 NDPS Act', 'Sec. 42 NDPS Act'],
    headnote: '[Sample Educational Headnote — Replace with Owner-Verified Judgment] Demonstrates the Daily Judgments summary layout for NDPS compliance jurisprudence covering Magistrate-certified inventory, representative sampling, and chain of custody from Police Malkhana to FSL.',
    headnotePa: '[ਨਮੂਨਾ ਹੈੱਡਨੋਟ — ਐਡਮਿਨ ਰਾਹੀਂ ਤਸਦੀਕਸ਼ੁਦਾ ਫੈਸਲਾ ਦਰਜ ਕਰੋ] NDPS ਐਕਟ ਦੀ ਧਾਰਾ 52A ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਇਨਵੈਂਟਰੀ ਅਤੇ ਸੈਂਪਲਿੰਗ ਦੀ ਜਾਂਚ ਦਾ ਨਮੂਨਾ।',
    headnoteHi: '[नमूना हेडनोट — एडमिन द्वारा सत्यापित निर्णय दर्ज करें] NDPS अधिनियम की धारा 52A के तहत मजिस्ट्रेट प्रमाणित नमूनाकरण प्रारूप।',
    fullSummary: 'NOTICE: Placeholder demonstration record following CLPA Rule 9 (Zero Fabrication Policy). No real party names, reporter volume numbers, or case numbers have been invented. Use the Owner Administration Studio (/admin) to ingest and approve verified judgments from sci.gov.in and highcourtchd.gov.in.',
    officialSourceUrl: 'https://www.sci.gov.in/',
    status: 'published',
    isSample: true,
  },
  {
    id: 'sample-j-03',
    slug: 'sample-bnss-section-47-written-grounds-of-arrest',
    caseTitle: '[Sample Case Entry - Replace via Admin] Communication of Written Grounds of Arrest & Remand Scrutiny under Article 22(1) and BNSS',
    citation: '[Sample Citation - Replace via Admin]',
    courtName: 'Supreme Court of India',
    bench: '[Sample Bench - Verify & Enter via Owner Admin Studio]',
    decisionDate: '2024-09-10',
    statutes: ['Sec. 47 BNSS 2023', 'Sec. 187 BNSS 2023', 'Article 22(1) Constitution'],
    headnote: '[Sample Educational Headnote — Replace with Owner-Verified Judgment] Illustrates structured precedent indexing for remand and liberty cases concerning communication of written grounds of arrest and Magistrate duty at first production.',
    headnotePa: '[ਨਮੂਨਾ ਹੈੱਡਨੋਟ — ਐਡਮਿਨ ਰਾਹੀਂ ਤਸਦੀਕਸ਼ੁਦਾ ਫੈਸਲਾ ਦਰਜ ਕਰੋ] ਧਾਰਾ 47 BNSS ਅਤੇ ਸੰਵਿਧਾਨ ਦੀ ਧਾਰਾ 22(1) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਕਾਰਨ ਦੇਣ ਸਬੰਧੀ ਢਾਂਚਾ।',
    headnoteHi: '[नमूना हेडनोट — एडमिन द्वारा सत्यापित निर्णय दर्ज करें] धारा 47 BNSS एवं अनुच्छेद 22(1) के अंतर्गत गिरफ्तारी के लिखित आधार संबंधी प्रारूप।',
    fullSummary: 'NOTICE: Placeholder demonstration record following CLPA Rule 9 (Zero Fabrication Policy). Replace via the Owner Administration Studio (/admin) with verified neutral citation and official PDF URL.',
    officialSourceUrl: 'https://www.sci.gov.in/',
    status: 'published',
    isSample: true,
  },
];

export const DRAFTING_TEMPLATES: DraftingTemplate[] = [
  {
    id: 'draft-regular-bail-bnss',
    title: 'Regular Bail Application (Sessions Court, Sangrur)',
    titlePa: 'ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ (ਸੈਸ਼ਨ ਕੋਰਟ, ਸੰਗਰੂਰ)',
    courtLevel: 'Court of Sessions Judge, Sangrur',
    statuteRef: 'Section 483 BNSS 2023 (Old Section 439 CrPC 1973)',
    officeCounter: 'Filing Counter, District & Sessions Court Complex, Sangrur',
    requiredAnnexures: [
      'Certified / True Copy of FIR (English translation if required)',
      'Certified Copy of Lower Court Bail Rejection Order (if applicable)',
      'Vakalatnama with Punjab Advocates Welfare Stamp',
      'Copy of Custody / Remand Order or Parity Bail Order of Co-accused',
    ],
    fields: [
      { key: 'applicantName', label: 'Applicant / Accused Name & Parentage', placeholder: 'e.g., [Fictional Training Accused] s/o [Father Name], r/o Sunam, Distt. Sangrur' },
      { key: 'firNumber', label: 'FIR No. & Date', placeholder: 'e.g., FIR No. ___ dated __.__.202_' },
      { key: 'policeStation', label: 'Police Station', placeholder: 'e.g., Police Station City Sunam, District Sangrur' },
      { key: 'offences', label: 'Sections / Offences', placeholder: 'e.g., Sections ___ BNS 2023 (or IPC, as per date of offence)' },
      { key: 'custodySince', label: 'In Custody Since', placeholder: 'e.g., __.__.202_ (Lodged in District Jail, Sangrur)' },
      { key: 'keyGrounds', label: 'Key Factual Grounds', placeholder: 'e.g., False implication, no recovery from applicant, challan presented, clean antecedents.' },
    ],
    templateBody: `IN THE COURT OF LEARNED SESSIONS JUDGE, SANGRUR

Bail Application No. _____ of 202__

IN THE MATTER OF:
{{applicantName}}
                                                    ...Applicant / Accused
VERSUS
State of Punjab
                                                    ...Respondent

FIR No.: {{firNumber}}
Under Sections: {{offences}}
Police Station: {{policeStation}}

APPLICATION FOR GRANT OF REGULAR BAIL UNDER SECTION 483 OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 (OR SECTION 439 CrPC, 1973 — VERIFY APPLICABILITY UNDER SECTION 531 BNSS).

RESPECTFULLY SHOWETH:
1. That the applicant-accused has been falsely implicated in the above-noted FIR registered at {{policeStation}} and has been in judicial custody since {{custodySince}}.
2. That this is the first regular bail application filed by the applicant before this Hon'ble Court. [Modify truthfully if earlier application was moved.]
3. That the brief factual background and grounds for grant of regular bail are as under:
   {{keyGrounds}}
4. That the investigation qua the applicant is complete / no further custodial interrogation is required, and continued detention serves no useful purpose.
5. That the applicant is a permanent resident of District Sangrur, has deep roots in society, is not a flight risk, and undertakes to abide by all terms and conditions imposed by this Hon'ble Court and furnish sound surety to the satisfaction of the Court.

PRAYER:
It is, therefore, respectfully prayed that keeping in view the facts and circumstances submitted above, the applicant-accused may kindly be ordered to be released on regular bail during the pendency of the trial, in the interest of justice.

Place: Sangrur                                      SUBMITTED BY:
Date:  __.__.202__                                  [Name of Advocate]
                                                    Counsel for the Applicant-Accused
                                                    [Enrolment No. P/____/____]`,
  },
  {
    id: 'draft-supurdari-vehicle',
    title: 'Application for Release of Seized Vehicle on Supurdari',
    titlePa: 'ਜ਼ਬਤ ਵਾਹਨ ਦੀ ਸੁਪਰਦਾਰੀ ਲਈ ਅਰਜ਼ੀ',
    courtLevel: 'Court of Illaqa Magistrate (Sunam / Sangrur)',
    statuteRef: 'Sections 497 / 503 BNSS 2023 (Old Sections 451 / 457 CrPC 1973)',
    officeCounter: 'Concerned Illaqa Magistrate / Special Court Filing Desk',
    requiredAnnexures: [
      'Self-attested Copy of Registration Certificate (RC)',
      'Valid Insurance Policy & Pollution Certificate',
      'Applicant Aadhaar Card / Ownership Proof',
      'Copy of FIR & Seizure Memo (Fard Kabza)',
    ],
    fields: [
      { key: 'applicantName', label: 'Registered Owner Name', placeholder: 'e.g., [Fictional Owner Name], r/o Village ___, Tehsil Sunam' },
      { key: 'vehicleDetails', label: 'Vehicle Registration, Make & Engine/Chassis No.', placeholder: 'e.g., PB-13-XX-0000, Motorcycle, Engine No. ___, Chassis No. ___' },
      { key: 'firNumber', label: 'FIR No. & Date', placeholder: 'e.g., FIR No. ___ dated __.__.202_' },
      { key: 'policeStation', label: 'Police Station', placeholder: 'e.g., Police Station Sadar Sunam' },
      { key: 'offences', label: 'Sections', placeholder: 'e.g., Sections ___ BNS / Excise Act / NDPS Act' },
      { key: 'keyGrounds', label: 'Need for Interim Custody', placeholder: 'e.g., Vehicle lying parked in open police station Malkhana deteriorating in weather.' },
    ],
    templateBody: `IN THE COURT OF LEARNED ILLAQA MAGISTRATE, SUNAM / SANGRUR

IN THE MATTER OF:
State of Punjab  Versus  [Name of Accused]
FIR No.: {{firNumber}} | U/s: {{offences}} | P.S.: {{policeStation}}

APPLICATION ON BEHALF OF {{applicantName}} FOR RELEASE OF VEHICLE BEARING {{vehicleDetails}} ON SUPURDARI UNDER SECTION 497 / 503 OF BNSS, 2023.

RESPECTFULLY SHOWETH:
1. That the above-noted case is pending before this Hon'ble Court / under investigation with {{policeStation}}.
2. That the applicant is the lawful registered owner of the vehicle bearing {{vehicleDetails}}, which was taken into police possession in the present case. Copy of the Registration Certificate is annexed herewith.
3. That {{keyGrounds}}
4. That keeping the vehicle parked in the open premises of the Police Station Malkhana will reduce its value to junk and cause irreparable loss to the applicant.
5. That the applicant undertakes to produce the said vehicle before this Hon'ble Court as and when directed, not to alter its colour/identity, and not to transfer or alienate it during the pendency of the trial without prior permission of the Court.

PRAYER:
It is, therefore, prayed that the Police Report may kindly be called and the vehicle {{vehicleDetails}} may be ordered to be released to the applicant on Supurdari on such terms and Supurdarinama bond as this Hon'ble Court deems fit.

Place: Sunam / Sangrur                              SUBMITTED BY:
Date:  __.__.202__                                  [Name of Advocate]
                                                    Counsel for Applicant`,
  },
  {
    id: 'draft-175-3-bnss',
    title: 'Application u/s 175(3) BNSS (Old 156(3) CrPC) for Direction to Register FIR',
    titlePa: 'FIR ਦਰਜ ਕਰਵਾਉਣ ਲਈ ਧਾਰਾ 175(3) BNSS ਅਰਜ਼ੀ',
    courtLevel: 'Court of Illaqa Magistrate (Sunam / Sangrur)',
    statuteRef: 'Section 175(3) read with Section 173(4) BNSS 2023',
    officeCounter: 'Filing Counter, Sub-Divisional Judicial Courts Sunam / Sangrur',
    requiredAnnexures: [
      'Copy of initial written complaint submitted to SHO with receipt',
      'Copy of representation sent to SSP Sangrur u/s 173(4) BNSS with Postal Receipt',
      'Sworn Affidavit of Complainant (Mandatory)',
      'Supporting Medical / Documentary / Electronic Proof',
    ],
    fields: [
      { key: 'applicantName', label: 'Complainant / Applicant Details', placeholder: 'e.g., [Fictional Complainant], r/o Sunam, Distt. Sangrur' },
      { key: 'proposedAccused', label: 'Proposed Accused Details', placeholder: 'e.g., [Name & Address of Proposed Accused]' },
      { key: 'policeStation', label: 'Concerned Police Station', placeholder: 'e.g., Police Station City Sunam' },
      { key: 'sspDate', label: 'Date of Complaint to SHO & SSP Sangrur', placeholder: 'e.g., SHO on __.__.202_ and SSP Sangrur on __.__.202_' },
      { key: 'offences', label: 'Disclosed Cognizable Offences', placeholder: 'e.g., Sections ___ BNS 2023' },
      { key: 'keyGrounds', label: 'Concise Facts Showing Cognizable Offence & Need for Police Investigation', placeholder: 'e.g., Recovery of documents/electronic evidence requires custodial police investigation.' },
    ],
    templateBody: `IN THE COURT OF LEARNED ILLAQA MAGISTRATE, SUNAM / SANGRUR

Criminal Misc. Application No. _____ of 202__

{{applicantName}}                                   ...Complainant / Applicant
VERSUS
{{proposedAccused}}                                 ...Proposed Accused / Respondents

APPLICATION UNDER SECTION 175(3) OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 FOR ISSUING DIRECTIONS TO SHO, {{policeStation}} FOR REGISTRATION OF FIR AND INVESTIGATION.

RESPECTFULLY SHOWETH:
1. That the applicant has suffered cognizable criminal offences punishable under {{offences}} committed within the territorial jurisdiction of {{policeStation}}.
2. That the applicant duly approached the SHO, {{policeStation}} and thereafter submitted a written representation under Section 173(4) BNSS to the Senior Superintendent of Police (SSP), Sangrur on {{sspDate}}, copies whereof along with postal receipts are annexed herewith. Despite disclosure of cognizable offences, no FIR has been registered.
3. That the concise facts requiring police investigation are:
   {{keyGrounds}}
4. That the present application is duly supported by a sworn affidavit of the complainant in compliance with Section 175(3) BNSS and binding judicial guidelines.

PRAYER:
It is respectfully prayed that after calling for a status report / submissions from the concerned police officer in terms of Section 175(3) BNSS, this Hon'ble Court may kindly direct the SHO, {{policeStation}} to register an FIR under appropriate provisions of law and conduct fair investigation.

Place: Sunam / Sangrur                              COMPLAINANT / THROUGH COUNSEL
Date:  __.__.202__                                  [Affidavit Attached]`,
  },
];

export const SEARCHABLE_KNOWLEDGE_CORPUS = [
  ...CRIMINAL_CASE_ROADMAP.map((stage) => ({
    id: stage.id,
    type: 'Roadmap Stage' as const,
    title: `Stage ${stage.stageCode}: ${stage.title}`,
    titlePa: stage.titlePa,
    subtitle: `${stage.officeResponsible} · ${stage.keyStatuteNew}`,
    href: `/#roadmap`,
    text: `${stage.stageCode} ${stage.title} ${stage.titlePa} ${stage.titleHi} ${stage.officeResponsible} ${stage.keyStatuteOld} ${stage.keyStatuteNew} ${stage.requiredDocument} ${stage.nextAction} ${stage.commonObjection} ${stage.remedyProcedure} ${stage.practicalTip}`,
  })),
  ...ACADEMY_COURSES.flatMap((course) =>
    course.lessons.map((lesson) => ({
      id: lesson.id,
      type: 'Academy Lesson' as const,
      title: lesson.title,
      titlePa: lesson.titlePa,
      subtitle: `${course.title} · ${lesson.governingStatute}`,
      href: `/courses/${course.slug}/${lesson.slug}`,
      text: `${course.title} ${course.titlePa} ${lesson.title} ${lesson.titlePa} ${lesson.summary} ${lesson.whoPerforms} ${lesson.whichOffice} ${lesson.requiredDocument} ${lesson.governingStatute} ${lesson.contentEn} ${lesson.contentPa}`,
    }))
  ),
  ...PUNJAB_COURT_GLOSSARY.map((term) => ({
    id: term.id,
    type: 'Punjab Court Glossary' as const,
    title: `${term.romanPunjabi} (${term.gurmukhi})`,
    titlePa: term.gurmukhi,
    subtitle: term.englishLegal,
    href: `/#glossary`,
    text: `${term.romanPunjabi} ${term.gurmukhi} ${term.devanagari} ${term.englishLegal} ${term.officeContext} ${term.practicalUsage}`,
  })),
  ...STATUTE_TRANSITION_TABLE.map((row, i) => ({
    id: `transition-${i}`,
    type: 'Statute Transition' as const,
    title: `${row.topic}: ${row.oldSection} ${row.oldCode} -> ${row.newSection} ${row.newCode}`,
    titlePa: row.topic,
    subtitle: row.category,
    href: `/#transitions`,
    text: `${row.topic} ${row.oldCode} ${row.oldSection} ${row.newCode} ${row.newSection} ${row.applicabilityNote} ${row.category}`,
  })),
];
