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
        remedyProcedure: 'Affix statutory Advocate Welfare Stamp, verify CNR on CIS kiosk/eCourts, and submit written inspection slip before 11:30 AM.',
        checklist: [
          'Verify Court Room number & Presiding Officer designation (JMIC / SDJM / CJM / ASJ / Sessions Judge).',
          'Check Daily Cause List outside courtroom and on eCourts Services portal.',
          'Affix proper court fee & Punjab Advocates Welfare Fund stamp on Vakalatnama.',
          'Inspect Zimni orders with Ahlmad before entering appearances on a transferred brief.',
          'Note exact stage of case (Appearance / Copies / Charge / PE / 351 BNSS / DE / Arguments).',
        ],
        bareActRefs: [
          { oldLaw: 'P&H HC Rules & Orders Vol. III', newLaw: 'P&H HC Rules & Orders Vol. III & IV (Active)', note: 'Governs criminal court registers, inspection, bail bonds, and copying.' },
          { oldLaw: 'Sec. 303 CrPC 1973', newLaw: 'Sec. 340 BNSS 2023', note: 'Right of person against whom proceedings are instituted to be defended by a pleader.' },
        ],
        contentEn: `Every junior advocate stepping into the Sunam Sub-Divisional Court Complex or the Sangrur District & Sessions Court quickly discovers that statutes alone do not move a file. Understanding the ministerial machinery is the foundation of independent criminal practice.\n\n**1. The Reader (Peshkar):** Sits directly beside the Presiding Officer, calls out cases from the Daily Cause List, records short interim dates (Zimni orders) as dictated by the Magistrate/Judge, and manages the courtroom diary.\n\n**2. The Criminal Ahlmad:** The custodian of every pending criminal file. All applications for inspection (Muaina), process fees, surety bond paperwork, and summoning records are maintained by the Ahlmad. After disposal, the Ahlmad consigns the file to the District Record Room.\n\n**3. The Naib Court:** A police official deputed to the courtroom who coordinates between the Police Stations (e.g., PS City Sunam, PS Sadar Sunam, PS Dirba, PS City Sangrur) and the Bench for remand files, police Zimnis, and production of case property from the Malkhana.\n\n**4. The Nazir / Fine Clerk:** Collects judicial fines, witness diet money, and manages deposit receipts.\n\n**5. Copying Agency (Nakal Branch):** Issues certified copies of FIRs, Zimni orders, depositions, and judgments required for bail petitions and appeals before the Sessions Court or the Punjab and Haryana High Court.`,
        contentPa: `ਸੁਨਾਮ ਜਾਂ ਸੰਗਰੂਰ ਦੀਆਂ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਵਿੱਚ ਸੁਤੰਤਰ ਵਕਾਲਤ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਅਦਾਲਤੀ ਦਫ਼ਤਰਾਂ ਦੀ ਕਾਰਜ-ਪ੍ਰਣਾਲੀ ਸਮਝਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ।\n\n**1. ਰੀਡਰ (Reader):** ਜੱਜ ਸਾਹਿਬ ਦੇ ਨਾਲ ਬੈਠ ਕੇ ਰੋਜ਼ਾਨਾ ਪੇਸ਼ੀਆਂ (Cause List) ਬੁਲਾਉਂਦਾ ਹੈ ਅਤੇ ਅਦਾਲਤੀ ਹੁਕਮਾਂ (ਜ਼ਿਮਨੀ) ਦੀ ਡਾਇਰੀ ਸੰਭਾਲਦਾ ਹੈ।\n\n**2. ਅਹਿਲਮਦ (Ahlmad):** ਸਾਰੀਆਂ ਚੱਲ ਰਹੀਆਂ ਫੌਜਦਾਰੀ ਫਾਈਲਾਂ, ਸੰਮਨਾਂ, ਜ਼ਮਾਨਤਨਾਮਿਆਂ ਅਤੇ ਮੁਆਇਨਾ ਅਰਜ਼ੀਆਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖਦਾ ਹੈ।\n\n**3. ਨਾਇਬ ਕੋਰਟ (Naib Court):** ਥਾਣੇ ਅਤੇ ਅਦਾਲਤ ਵਿਚਕਾਰ ਕੜੀ ਵਜੋਂ ਕੰਮ ਕਰਦਾ ਹੈ — ਰਿਮਾਂਡ ਫਾਈਲਾਂ, ਪੁਲਿਸ ਜ਼ਿਮਨੀਆਂ ਅਤੇ ਮਾਲਖਾਨੇ ਤੋਂ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਪੇਸ਼ ਕਰਨ ਵਿੱਚ ਸਹਾਇਤਾ ਕਰਦਾ ਹੈ।\n\n**4. ਨਕਲ ਬ੍ਰਾਂਚ (Copying Agency):** ਜ਼ਮਾਨਤ, ਅਪੀਲ ਜਾਂ ਰਿਵੀਜ਼ਨ ਲਈ ਹੁਕਮਾਂ ਅਤੇ ਫੈਸਲਿਆਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਜਾਰੀ ਕਰਦੀ ਹੈ।`,
        contentHi: `सुनाम या संगरूर के फौजदारी न्यायालयों में स्वतंत्र वकालत शुरू करने के लिए न्यायालय के प्रशासनिक कार्यालयों की कार्यप्रणाली समझना अनिवार्य है।\n\n**1. रीडर:** पीठासीन अधिकारी के पास बैठकर दैनिक वाद-सूची (Cause List) पुकारते हैं और आदेश-पत्रक संभालते हैं।\n\n**2. अहलमद (फौजदारी):** सभी लंबित फौजदारी पत्रावलियों, समन और ज़मानत-पत्रों के अभिलेख रक्षक होते हैं।\n\n**3. नायब कोर्ट:** पुलिस थाने और न्यायालय के मध्य समन्वय अधिकारी होते हैं।`,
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
