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
        remedyProcedure: 'Request the Magistrate to record non-compliance with Sec. 35(3) BNSS & Sec. 47 written Grounds of Arrest in the remand order, which directly strengthens subsequent bail or habeas/quashing remedies.',
        checklist: [
          'Check FIR date and Date of Offence to confirm whether BNSS 2023 or CrPC 1973 governs procedure (Sec. 531 BNSS).',
          'Confirm exact time of arrest vs production — must be within 24 hours excluding journey time (Art. 22(2) & Sec. 58 BNSS).',
          'Ask accused privately (with court permission) about date/time of picking up and any custodial injury.',
          'Verify whether written Grounds of Arrest were served (Sec. 47 BNSS) and family informed (Sec. 48 BNSS).',
          'For offences punishable up to 7 years, check compliance with Sec. 35(3) BNSS notice.',
        ],
        bareActRefs: [
          { oldLaw: 'Sec. 41 & 41A CrPC 1973', newLaw: 'Sec. 35 BNSS 2023', note: 'Conditions for arrest without warrant and mandatory Notice of Appearance.' },
          { oldLaw: 'Sec. 167 CrPC 1973', newLaw: 'Sec. 187 BNSS 2023', note: 'Remand procedure, max 15 days police custody (staggered within first 40/60 days), and 60/90-day default bail.' },
        ],
        contentEn: `First production before the Magistrate is the single most under-utilized stage in trial-court defence practice. Many junior advocates treat remand as a formality—yet the first remand order sets the legal foundation for bail and trial.\n\n**Step 1: Verify Transitional Applicability**\nNever assume BNSS applies mechanically. Check the FIR registration date and commencement rules under **Section 531 BNSS**: investigations pending immediately before 01 July 2024 continue under CrPC 1973, while FIRs registered on or after 01 July 2024 follow BNSS 2023 procedural provisions.\n\n**Step 2: Check Mandatory Constitutional & Statutory Safeguards**\nBefore addressing the merits of police custody, verify:\n- Was the accused produced within **24 hours** (Sec. 58 BNSS / Art. 22(2))?\n- Were **written Grounds of Arrest** furnished to the accused (Sec. 47 BNSS)?\n- Was a relative or nominated friend informed of the arrest and place of detention (Sec. 48 BNSS)?\n- For offences punishable with imprisonment up to 7 years, did the IO issue a **Notice of Appearance u/s 35(3) BNSS** or record cogent reasons in writing?\n\n**Step 3: Object to Mechanical Police Custody**\nPolice custody cannot be granted merely for "interrogation" or to extract a confession. Point out if recovery has already been effected, if the dispute is documentary/civil in nature, or if custodial interrogation is unwarranted.`,
        contentPa: `ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪਹਿਲੀ ਪੇਸ਼ੀ (Remand Stage) ਫੌਜਦਾਰੀ ਵਕਾਲਤ ਦਾ ਸਭ ਤੋਂ ਅਹਿਮ ਪੜਾਅ ਹੈ।\n\n**1. ਕਾਨੂੰਨੀ ਲਾਗੂ-ਪਣ (Sec. 531 BNSS):** ਸਭ ਤੋਂ ਪਹਿਲਾਂ FIR ਦੀ ਤਾਰੀਖ਼ ਦੇਖੋ — 01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਪੈਂਡਿੰਗ ਤਫ਼ਤੀਸ਼ਾਂ CrPC 1973 ਅਧੀਨ ਚੱਲਦੀਆਂ ਹਨ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦਰਜ FIR ਉੱਤੇ BNSS 2023 ਲਾਗੂ ਹੁੰਦਾ ਹੈ।\n\n**2. ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਾਜ਼ਮੀ ਨਿਯਮ:** 24 ਘੰਟਿਆਂ ਅੰਦਰ ਪੇਸ਼ੀ (ਧਾਰਾ 58 BNSS), ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਕਾਰਨ (ਧਾਰਾ 47 BNSS), ਪਰਿਵਾਰ ਨੂੰ ਸੂਚਨਾ (ਧਾਰਾ 48 BNSS), ਅਤੇ 7 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਕੇਸਾਂ ਵਿੱਚ ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ ਦੀ ਜਾਂਚ ਕਰੋ।`,
        contentHi: `इलाका मजिस्ट्रेट के समक्ष प्रथम पेशी (रिमांड चरण) फौजदारी बचाव पक्ष का अत्यंत महत्वपूर्ण अवसर होता है। 24 घंटे के भीतर पेशी (धारा 58 BNSS), गिरफ्तारी के लिखित आधार (धारा 47 BNSS) और 7 वर्ष तक के अपराधों में धारा 35(3) BNSS नोटिस के अनुपालन की जांच अवश्य करें।`,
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
        titlePa: 'ਜ਼ਮਾਨਤ ਬਹਿਸ, ਪੈਰਿਟੀ, ਹਿਰਾਸਤ ਅਤੇ ਰੋਬਕਾਰ ਰਿਹਾਈ ਪ੍ਰਕਿਰਿਆ',
        titleHi: 'ज़मानत तर्क, समता (Parity), हिरासत एवं रोबकार प्रक्रिया',
        summary: 'Complete end-to-end courtroom guide from bail filing to physical release from District Jail Sangrur.',
        summaryPa: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ ਤੋਂ ਲੈ ਕੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਤੋਂ ਰਿਹਾਈ (ਰੋਬਕਾਰ) ਤੱਕ ਦੀ ਪੂਰੀ ਪ੍ਰਕਿਰਿਆ।',
        whoPerforms: 'Defence Advocate, Public Prosecutor, Sessions/High Court Judge, Illaqa Magistrate (for bonds), Ahlmad.',
        whichOffice: 'Filing Counter Sessions Court Sangrur / CRM-M Registry P&H High Court / Illaqa Magistrate Ahlmad.',
        requiredDocument: 'Bail Petition, Certified Copy of FIR & Lower Court Rejection Order, Affidavit, Power of Attorney, Surety Jamabandi/RC for Bonds.',
        governingStatute: 'Sections 480, 482, 483, 484 & 187(3) BNSS 2023 (Old Sections 437, 438, 439, 441 & 167(2) CrPC 1973).',
        nextStep: 'Once Bail Order is uploaded/certified, place order before Illaqa Magistrate with solvent surety -> obtain signed Robkar -> deliver to Jail Authorities.',
        commonObjections: 'Suppression of prior bail petitions or pending criminal antecedents (criminal cases), or failure to annex rejection order of Sessions Court when moving High Court.',
        remedyProcedure: 'Always include an explicit paragraph stating whether it is the 1st/2nd petition and annex clean custody & antecedent disclosures.',
        checklist: [
          'Verify statutory bar (e.g., Sec. 37 NDPS commercial quantity or SC/ST Act Sec. 18 for anticipatory bail).',
          'State exact date of arrest, custody period, stage of trial (Challan filed? Charges framed? PWs examined?).',
          'Highlight parity with co-accused already granted bail (annex co-accused bail order).',
          'For High Court CRM-M, strictly follow P&H HC Checklist: Index, Memo of Parties, Vernacular FIR + English Translation, Affidavit.',
          'After grant of bail, verify surety Jamabandi/Fard or RC before the Illaqa Magistrate without delay.',
        ],
        bareActRefs: [
          { oldLaw: 'Sec. 438 CrPC 1973', newLaw: 'Sec. 482 BNSS 2023', note: 'Direction for grant of bail to person apprehending arrest.' },
          { oldLaw: 'Sec. 439 CrPC 1973', newLaw: 'Sec. 483 BNSS 2023', note: 'Special powers of High Court or Court of Session regarding bail.' },
        ],
        contentEn: `Effective bail advocacy combines sharp factual chronology with procedural accuracy. Courts in Punjab—from Sessions Division Sangrur to the Punjab and Haryana High Court at Chandigarh—expect concise, candid petitions.\n\n**Core Pillars of a Strong Bail Petition:**\n1. **Exact Role Attribution:** Distinguish clearly between the principal accused and an accused named only on a co-accused disclosure statement (hit by Sec. 23 BSA / Sec. 25–27 IEA without independent recovery).\n2. **Custody & Trial Delay:** Specify total incarceration, whether investigation is complete (Challan presented), and how many prosecution witnesses remain unexamined.\n3. **No Flight Risk / Tampering:** Establish local roots, clean antecedents, and willingness to abide by bond conditions.\n\n**Post-Order Robkar Workflow (Critical Practical Step):**\nWinning bail in court does not release the client automatically. Obtain the certified/downloaded verified bail order, present bail bonds and surety bonds (personal bond *Muchalka* + solvent surety with Jamabandi/Fard or Vehicle RC/FDR as accepted by the Magistrate) before the Illaqa Magistrate, ensure the Ahlmad prepares the **Robkar (Release Warrant)**, and ensure timely transmission to District Jail Sangrur.`,
        contentPa: `ਜ਼ਮਾਨਤ ਦੀ ਸਫ਼ਲ ਬਹਿਸ ਲਈ ਤੱਥਾਂ ਦੀ ਸਪੱਸ਼ਟਤਾ ਅਤੇ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਦੀ ਪੂਰੀ ਜਾਣਕਾਰੀ ਜ਼ਰੂਰੀ ਹੈ।\n\n**ਜ਼ਮਾਨਤ ਹੁਕਮ ਤੋਂ ਬਾਅਦ ਰੋਬਕਾਰ (Robkar) ਦੀ ਕਾਰਵਾਈ:** ਅਦਾਲਤ ਤੋਂ ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ ਹੋਣ ਉਪਰੰਤ, ਤਸਦੀਕਸ਼ੁਦਾ ਹੁਕਮ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕਰਕੇ ਜ਼ਮਾਨਤਨਾਮਾ (ਜਮ੍ਹਾਂਬੰਦੀ/RC ਸਮੇਤ) ਭਰਿਆ ਜਾਂਦਾ ਹੈ। ਅਹਿਲਮਦ ਵੱਲੋਂ **ਰੋਬਕਾਰ** ਤਿਆਰ ਕਰਕੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਦਸਤਖ਼ਤ ਉਪਰੰਤ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।`,
        contentHi: `ज़मानत आदेश के बाद इलका मजिस्ट्रेट के समक्ष ज़मानत-पत्र एवं मुचलका प्रस्तुत कर रोबकार (रिहाई वारंट) जारी कराना अनिवार्य व्यावहारिक चरण है।`,
        mcqs: [
          {
            id: 'mcq-m02-1',
            question: 'Which document is issued by the Magistrate to the Jail Superintendent directing release of an accused after bail bonds are accepted?',
            options: ['Ruqa', 'Fard Baramadgi', 'Robkar (Release Warrant)', 'Challan'],
            correctIndex: 2,
            explanation: 'A Robkar (Release Warrant) is prepared by the court Ahlmad and signed by the Magistrate after acceptance of bail and surety bonds.',
            statuteRef: 'Sec. 487 BNSS 2023 / Sec. 442 CrPC 1973',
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
