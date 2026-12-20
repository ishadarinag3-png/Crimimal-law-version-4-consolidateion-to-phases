import type { AcademyCourse } from './legal-data';

/**
 * Phase 03 — Canonical Curriculum Expansion (Modules 05–10)
 *
 * Strict Legal Integrity Rules:
 * - Zero fabricated case citations, bench names, or judgment dates.
 * - Accurate Indian statutory frameworks accounting for the 01 July 2024
 *   commencement of BNS 2023, BNSS 2023, and BSA 2023 alongside Section 531 BNSS
 *   transitional savings for pending CrPC/IPC/IEA proceedings.
 * - Full UTF-8 trilingual parity: English (en), Punjabi Gurmukhi (pa), Hindi Devanagari (hi).
 * - Preserves Phase 01–02 canonical IDs (course-m00..course-m04) verbatim.
 */
export const PHASE_03_ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course-m05',
    slug: 'module-5-superdari-seized-property-practice',
    moduleNumber: 5,
    title: 'Module 5: Superdari Academy & Seized Case Property Practice',
    titlePa: 'ਮੋਡੀਊਲ 5: ਸੁਪਰਦਾਰੀ ਅਕੈਡਮੀ ਅਤੇ ਜ਼ਬਤ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਪ੍ਰਕਿਰਿਆ',
    titleHi: 'मॉड्यूल 5: सुपुर्दगी अकादमी एवं ज़ब्त केस प्रॉपर्टी प्रक्रिया',
    subjectTag: 'Superdari & Property Release',
    jurisdictionFocus: 'Illaqa Magistrate (Sunam / Sangrur) & Special Courts',
    summary:
      'Step-by-step chamber mastery of vehicle and case-property release on Supurdari u/s 497 & 503 BNSS (old 451/457 CrPC), Police Malkhana verification, Supurdarinama surety bonds, and NDPS/Excise confiscation objections.',
    summaryPa:
      'ਧਾਰਾ 497 ਅਤੇ 503 BNSS (ਪੁਰਾਣੀ 451/457 CrPC) ਅਧੀਨ ਜ਼ਬਤ ਵਾਹਨਾਂ ਅਤੇ ਸਮਾਨ ਦੀ ਸੁਪਰਦਾਰੀ, ਮਾਲਖਾਨਾ ਰਿਪੋਰਟ ਅਤੇ ਸੁਪਰਦਾਰੀਨਾਮਾ ਬਾਂਡ ਦੀ ਅਮਲੀ ਕਾਰਵਾਈ।',
    lessons: [
      {
        id: 'm05-l01',
        slug: 'vehicle-seized-property-release-supurdari-bnss',
        courseSlug: 'module-5-superdari-seized-property-practice',
        title: 'Release of Seized Vehicles & Case Property on Supurdari (Sec. 497 & 503 BNSS)',
        titlePa: 'ਜ਼ਬਤ ਵਾਹਨਾਂ ਅਤੇ ਸਮਾਨ ਦੀ ਸੁਪਰਦਾਰੀ (ਧਾਰਾ 497 ਅਤੇ 503 BNSS)',
        titleHi: 'ज़ब्त वाहनों एवं संपत्ति की सुपुर्दगी (धारा 497 एवं 503 BNSS)',
        summary:
          'Complete Punjab district court workflow from filing a Supurdari application to receiving the police Malkhana release order.',
        summaryPa:
          'ਸੁਪਰਦਾਰੀ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ ਤੋਂ ਲੈ ਕੇ ਥਾਣਾ ਮਾਲਖਾਨੇ ਤੋਂ ਵਾਹਨ ਛੁਡਵਾਉਣ ਤੱਕ ਦੀ ਪੂਰੀ ਅਦਾਲਤੀ ਕਾਰਵਾਈ।',
        whoPerforms:
          'Registered Owner / Applicant through Counsel, Illaqa Magistrate or Special Judge, Police Station MHC / IO (report), Criminal Ahlmad (Supurdarinama & release Robkar).',
        whichOffice:
          'Filing Counter & Concerned Illaqa Magistrate / Special Court (Sunam Court Complex / Sangrur District Courts) and Police Station Malkhana.',
        requiredDocument:
          'Supurdari Application, Original & Self-Attested RC, Valid Insurance, Aadhaar Card, FIR & Seizure Memo (Fard Kabza), Valuation / Hypothecation NOC (if financed), Supurdarinama Bond & Surety Proof.',
        governingStatute:
          'Sections 497 & 503 BNSS 2023 (Old Sections 451 & 457 CrPC 1973); Section 531 BNSS for pre-01.07.2024 proceedings.',
        nextStep:
          'Obtain Magistrate notice to SHO for Police Report & RC Verification -> Argue release -> Furnish Supurdarinama & surety bond before Ahlmad -> Obtain Release Order (Robkar) -> Collect vehicle from Police Station Malkhana after panchnama/photographs.',
        commonObjections:
          'Police object that vehicle is case property needed at trial, ownership is unverified (untransferred RC / Form 29-30 sale), or hypothecation finance company has first charge.',
        remedyProcedure:
          'Show verified Vahan/RTO ownership extract, offer high-resolution photographs and panchnama under Sec. 497(2)-(3) BNSS (14-day statutory statement/photography timeline), and produce finance NOC or registered owner authority.',
        checklist: [
          "Verify FIR registration date (pre-01.07.2024 vs. on/after 01.07.2024 under Section 531 BNSS) and confirm competent forum (Illaqa Magistrate at Sangrur/Sunam or Special Judge NDPS at Sangrur).",
          "Compile original-verifiable RC, valid motor insurance (or renewal undertaking under Section 146 MVA), Government ID proof ([Identity Proof / Aadhaar Redacted]), and Hypothecation NOC/loan statement if financed.",
          "File Supurdari application under Sections 497 and 503 BNSS 2023 (or Sections 451 and 457 CrPC where saved) with supporting affidavit and explicit non-alienation/non-alteration undertakings.",
          "Scrutinize the SHO/IO/MHC police verification report for exact engine/chassis number match, Malkhana custody confirmation (PENDING LOCAL VERIFICATION), 'not required for further investigation' status, and absence of involvement in other FIRs.",
          "Prepare statutory and judicial rebuttal for special-law objections (cite Sunderbhai Ambalal Desai, General Insurance Council (2010), Bishwajit Dey 2025 INSC 32, Tarun Kumar Majhi (03.03.2025), and Denash 2025 INSC 1258 for NDPS innocent-owner release; verify Punjab Excise Section 78(2) conditions separately).",
          "Execute Supurdarinama bond and furnish verified solvent surety before the Reader/Criminal Ahlmad (PENDING LOCAL VERIFICATION) and collect the sealed Release Robkar.",
          "Present Release Robkar at the Police Station Malkhana, ensure photographs/videography and delivery Panchnama are completed under Section 497(2)-(3) BNSS and the Court order, and take physical delivery.",
          "Upon final conclusion of trial, move an application under Section 498 BNSS 2023 (old Section 452 CrPC) to make interim custody absolute and discharge the Supurdarinama and surety bond.",
        ],
        bareActRefs: [
          {
            oldLaw: "Section 451 CrPC 1973",
            newLaw: "Section 497 BNSS 2023",
            note: "partial_correspondence (with newly_introduced 14-day statement under s. 497(2), mobile/electronic photography & videography under s. 497(3), evidentiary use under s. 497(4), 30-day disposal/delivery order under s. 497(5), and explicit investigation-stage scope — verified against BNSS Gazette CG-DL-E-25122023-250884 & India Code CrPC 1973 PDF; Punjab state s. 497(2) rules notification VERIFICATION PENDING)",
          },
          {
            oldLaw: "Section 452 CrPC 1973",
            newLaw: "Section 498 BNSS 2023",
            note: "partial_correspondence — order for disposal of property at conclusion of investigation, inquiry, or trial (verified against BNSS Gazette CG-DL-E-25122023-250884 & India Code CrPC 1973 PDF; BNSS s. 498(1) explicitly adds 'investigation' alongside inquiry/trial)",
          },
          {
            oldLaw: "Section 457 CrPC 1973",
            newLaw: "Section 503 BNSS 2023",
            note: "equivalent — procedure by police upon seizure of property and Magistrate order for interim delivery or six-month proclamation where owner unknown (verified against BNSS Gazette CG-DL-E-25122023-250884, India Code CrPC 1973 PDF, and express cross-mapping in Denash v. State of Tamil Nadu, 2025 INSC 1258)",
          },
          {
            oldLaw: "Section 458 CrPC 1973",
            newLaw: "Section 504 BNSS 2023",
            note: "equivalent — procedure where no claimant appears within six months; disposal by State Government and right of appeal (verified against BNSS Gazette CG-DL-E-25122023-250884 & India Code CrPC 1973 PDF)",
          },
          {
            oldLaw: "Section 459 CrPC 1973",
            newLaw: "Section 505 BNSS 2023",
            note: "partial_correspondence — power to sell perishable or low-value property; statutory value threshold raised from Rs. 500 (CrPC s. 459) to Rs. 10,000 (BNSS s. 505) (verified against BNSS Gazette CG-DL-E-25122023-250884 & India Code CrPC 1973 PDF)",
          },
          {
            oldLaw: "Section 102 CrPC 1973",
            newLaw: "Section 106 BNSS 2023",
            note: "equivalent — power of police officer to seize certain property suspected stolen or found under circumstances creating suspicion of commission of an offence and forthwith report seizure to Magistrate (verified against BNSS Gazette CG-DL-E-25122023-250884 & India Code CrPC 1973 PDF)",
          },
          {
            oldLaw: "Code of Criminal Procedure, 1973 (Repealed)",
            newLaw: "Section 531 BNSS 2023",
            note: "repealed / newly_introduced — repeals CrPC 1973 while saving appeals, applications, trials, inquiries, or investigations pending immediately before 01.07.2024 (verified against BNSS Gazette CG-DL-E-25122023-250884)",
          },
          {
            oldLaw: "NDPS Act, 1985 — Sections 60(3) & 63",
            newLaw: "Read with Sections 497 & 503 BNSS 2023",
            note: "equivalent (Special Act continues alongside BNSS) — innocent-owner defence against confiscation u/s 60(3) and judicial confiscation inquiry after hearing claimant u/s 63 (verified against NDPS Act 1985 Gazette PDF, Bishwajit Dey 2025 INSC 32, and Denash 2025 INSC 1258)",
          },
          {
            oldLaw: "NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (G.S.R. 899(E))",
            newLaw: "Subordinate Rules under NDPS Act, 1985 (Rules 17, 20-23)",
            note: "newly_introduced subordinate disposal rules — Drug Disposal Committee rules cannot override parent NDPS Act s. 60(3)/63 or divest Special Court jurisdiction u/s 497/503 BNSS (451/457 CrPC) to order interim release to an innocent owner (verified against Gazette G.S.R. 899(E) PDF & Denash 2025 INSC 1258)",
          },
          {
            oldLaw: "Punjab Excise Act, 1914 — Section 78(2) & Motor Vehicles Act, 1988 — Section 146",
            newLaw: "Special / State Law Overlaps on Supurdari Conditions",
            note: "partial_correspondence — mandatory third-party insurance u/s 146 MVA confirmed in National Insurance Co. Ltd. v. Smt. Thungala Dhana Laxmi (2026 INSC 793, api.sci.gov.in PDF); exact Punjab Excise Act s. 78(2) amended text & Punjab Gazette security/confiscation conditions VERIFICATION PENDING",
          },
        ],
        contentEn: `# Release of Seized Vehicles & Case Property on Supurdari (Sections 497 & 503 BNSS 2023)

- **Chapter Status:** \`Draft — Legal Verification Pending\`
- **Governing Statute Field:** Sections 497 & 503 BNSS 2023 (Old Sections 451 & 457 CrPC 1973); Section 531 BNSS 2023 for pre-01.07.2024 proceedings.
- **Target Court Jurisdiction:** District Courts Sangrur and Sub-Divisional Judicial Courts Sunam (Punjab), under the superintendence of the Punjab and Haryana High Court.

## Level 1 — Beginner (Foundations & Plain-Language Overview)

### Section A: Lesson Status, Metadata & Scope

- **Status Label:** \`Draft — Legal Verification Pending\`
- **Educational Scope:** This chapter covers interim custody and release ("Supurdari" / "Sapurdari") of motor vehicles and movable case property seized by police during criminal investigation, inquiry, or trial.
- **Boundary Notice:** Statutory sub-section wording not directly extracted from opened official bare-act PDFs is marked \`VERIFICATION PENDING — official primary source retrieval pending\`. Local Sangrur/Sunam court desk customs, bond valuation norms, and police station register formats are marked \`PENDING LOCAL VERIFICATION\`.

### Section B: What Is Supurdari & Why Interim Release Exists

- **Plain Meaning:** When police seize a car, motorcycle, tractor, truck, mobile phone, cash, or machinery in connection with an FIR or police report, the property is deposited in the police station storehouse (Malkhana). **Supurdari** is a court order handing temporary physical custody of that seized property back to the lawful owner or person best entitled to possession, subject to a written bond (**Supurdarinama**) promising to preserve it and produce it before the court whenever directed.
- **Core Judicial Rationale:** Vehicles parked in open police station compounds rapidly deteriorate due to sun, rain, rust, battery decay, and pilferage. In *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283 (\`[2002] Supp. 3 SCR 39\`, cited in retrieved Supreme Court PDFs), the Supreme Court emphasized that keeping seized vehicles idle at police stations for long periods serves no useful purpose and directed courts to exercise custody powers expeditiously.
- **Interim vs. Final Ownership:** Supurdari does not decide final civil title. It is an interim custodial arrangement pending completion of investigation or trial; final disposal occurs at the conclusion of trial under Section 498 BNSS 2023 (old Section 452 CrPC 1973).

### Section C: Key Roles, Courts & Offices Involved (Sangrur / Sunam Context)

- **Applicant / Claimant:** Usually the registered owner shown on the Registration Certificate (RC), a hypothecation financier (in default/repossession scenarios), an insurer (after total-loss/theft settlement), or a duly authorized General Power of Attorney (GPA) holder.
- **Illaqa Magistrate / Special Court:** In Sangrur Sessions Division, routine IPC/BNS and Excise/Traffic property applications are heard by the Chief Judicial Magistrate (CJM) or Judicial Magistrate First Class (JMIC) at District Courts Sangrur or Taluka Courts Sunam, Moonak, or Dhuri (court establishments confirmed on \`https://sangrur.dcourts.gov.in/case-status-search-by-case-number/\`). For NDPS Act seizures, the Special Judge (NDPS) at Sangrur exercises jurisdiction.
- **Station House Officer (SHO), Investigating Officer (IO) & Muharrir Head Constable (MHC):** The SHO/IO submits the police verification report on whether the vehicle is still needed for investigation; the MHC maintains the police station Malkhana custody records (\`PENDING LOCAL VERIFICATION\` for exact Malkhana Register No. 19 columns).
- **Criminal Ahlmad & Reader:** Court staff who process the court order, verify and accept the Supurdarinama bond and surety papers, and issue the **Release Robkar** (\`PENDING LOCAL VERIFICATION\` for local desk circulation steps at Sangrur/Sunam).

### Section D: Core Statutory Map at a Glance

- **BNSS 2023 (Act No. 46 of 2023, enacted 25-Dec-2023; enforced 01-Jul-2024):** Chapter XXXVI ("Disposal of Property") governs interim custody, final disposal, police seizure reporting, unclaimed property, and perishable goods.
- **CrPC 1973 (Repealed with Savings):** Chapter XXXIV governed the corresponding procedures under Sections 451, 452, 457, 458, and 459.
- **Transitional Savings Rule:** Under Section 531 BNSS 2023, trials, inquiries, and investigations pending immediately before 01.07.2024 continue under CrPC 1973 (\`VERIFICATION PENDING — official primary source retrieval pending\` for full verbatim text of Section 531(2)(a) BNSS).

## Level 2 — Law Student (Statutory Architecture & Crosswalk)

### Section E: Chapter XXXVI BNSS 2023 Detailed Analysis

- **Section 497 BNSS 2023 — Order for Custody and Disposal of Property Pending Trial (or Investigation):**

  - Broadens the scope beyond CrPC Section 451 by explicitly covering property produced before a Court or Magistrate **during an investigation**, inquiry, or trial (whereas old Section 451 focused primarily on inquiry or trial).
  - Introduces statutory time-bound steps: the Court or Magistrate shall cause a **statement of the property** to be prepared within **14 days** from production, photograph and videograph the property on any mobile phone or electronic media, and order disposal, destruction, confiscation, or delivery of the property within **30 days** after preparing the statement (\`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim English sub-sections (1)–(5) of Section 497 BNSS; note that subordinate rules framed under Section 497(2) BNSS 2023, Act 46 of 2023, are confirmed in \`https://egazette.gov.in/WriteReadData/2025/261448.pdf\`).
  - The recorded statement, photograph, and videography are intended to serve as evidence during trial so that physical retention of bulky vehicles is avoided (\`VERIFICATION PENDING — official primary source retrieval pending\` for exact evidentiary sub-section phrasing).
- **Section 498 BNSS 2023 — Order for Disposal of Property at Conclusion of Trial:**

  - Empowers the Court, once inquiry or trial concludes, to order destruction, confiscation, or delivery to any person claiming entitlement to possession (\`VERIFICATION PENDING — official primary source retrieval pending\` for exact sub-section wording).
- **Section 503 BNSS 2023 — Procedure by Police Upon Seizure of Property:**

  - Applies where police seize property and report the seizure to a Magistrate, especially where the property has not yet been physically produced before the Criminal Court during an inquiry or trial (reference to Sections 503 and 504 BNSS confirmed in Gazette PDF \`https://egazette.gov.in/WriteReadData/2024/253386.pdf\`; verified against Gazette of India Extraordinary BNSS 2023 (\`CG-DL-E-25122023-250884\`)).
  - The Magistrate may order delivery of the property to the person entitled to possession on appropriate conditions, or order custody/production if the rightful owner is not ascertained.
  - Confirmed in *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) as the BNSS counterpart to Section 457 CrPC alongside Section 497 BNSS (counterpart to Section 451 CrPC).
- **Section 504 BNSS 2023 — Procedure Where No Claimant Appears Within Six Months:**

  - If no claimant appears within six months after proclamation and the possessor cannot show lawful acquisition, the Magistrate may order the property to be at the disposal of the State Government (\`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim wording).
- **Section 505 BNSS 2023 — Power to Sell Perishable Property:**

  - Allows speedy sale of property subject to speedy and natural decay, or where the value is below the statutory threshold (updated from Rs. 500 in old Section 459 CrPC to Rs. 10,000 in Section 505 BNSS — \`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim figure confirmation from bare-act PDF).
- **Section 531 BNSS 2023 — Repeal and Savings:**

  - Repeals CrPC 1973 while saving pending appeals, applications, trials, inquiries, or investigations instituted prior to 01.07.2024 (\`VERIFICATION PENDING — official primary source retrieval pending\` for exact statutory text).

### Section F: Typed Statutory Crosswalk (BNSS 2023 vs. CrPC 1973)

- **Section 497 BNSS 2023 vs. Section 451 CrPC 1973**

  - **Crosswalk Status:** \`partial_correspondence\` (with \`newly_introduced\` sub-provisions)
  - **Analytical Note:** Retains interim custody/disposal power, expands explicit reach to the **investigation** stage, and adds \`newly_introduced\` 14-day statement/photograph/videography and 30-day disposal/release timelines (\`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim clauses).
- **Section 498 BNSS 2023 vs. Section 452 CrPC 1973**

  - **Crosswalk Status:** \`equivalent\`
  - **Analytical Note:** Final disposal of property at conclusion of inquiry or trial (\`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim clause comparison).
- **Section 503 BNSS 2023 vs. Section 457 CrPC 1973**

  - **Crosswalk Status:** \`equivalent\`
  - **Analytical Note:** Police report of seizure and Magistrate's order for delivery of property prior to inquiry/trial. Cross-mapping expressly acknowledged by the Supreme Court in *Denash v. State of Tamil Nadu*, \`2025 INSC 1258\`.
- **Section 504 BNSS 2023 vs. Section 458 CrPC 1973**

  - **Crosswalk Status:** \`equivalent\`
  - **Analytical Note:** Disposal of unclaimed property where no claimant establishes entitlement within six months (\`VERIFICATION PENDING — official primary source retrieval pending\` for verbatim text).
- **Section 505 BNSS 2023 vs. Section 459 CrPC 1973**

  - **Crosswalk Status:** \`partial_correspondence\`
  - **Analytical Note:** Retains power to sell perishable/low-value property while revising the monetary threshold (\`VERIFICATION PENDING — official primary source retrieval pending\` for exact threshold verification).
- **Section 531 BNSS 2023 (Savings Clause) vs. CrPC 1973 (Whole Act)**

  - **Crosswalk Status:** \`repealed\` (CrPC 1973 repealed with savings) / \`newly_introduced\` (BNSS transitional clause)
  - **Analytical Note:** Determines whether an application in an older FIR (registered before 01.07.2024) should invoke Sections 451/457 CrPC or Sections 497/503 BNSS; in practice, advocates frequently cite the applicable statute and mention the corresponding provision for clarity (\`PENDING LOCAL VERIFICATION\` on Sangrur/Sunam filing-counter preferences).

### Section G: Special-Statute Overlaps (Punjab District Practice)

- **NDPS Act, 1985 — Sections 60(3) and 63:**

  - **Section 60(3):** As confirmed in *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`, \`api.sci.gov.in\` PDF), any animal or conveyance used in carrying a narcotic drug or psychotropic substance is liable to confiscation **unless the owner proves** that it was used without the knowledge or connivance of the owner, their agent (if any), and the person in charge of the animal or conveyance, and that each of them took all reasonable precautions against such use.
  - **Section 63(1) & (2):** Confiscation is adjudicated by the Court at the end of trial (or after one month if no accused is known/found) only after hearing any person claiming a right to the conveyance and considering their evidence; the proviso to Section 63(2) permits sale of non-contraband articles subject to speedy and natural decay (confirmed in *Denash* PDF).
  - **Key Judicial Synthesis:** In *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`), *Tarun Kumar Majhi v. State of West Bengal* (Order dated 03.03.2025), and *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`), the Supreme Court clarified that the NDPS Act contains **no specific bar** against interim release of a seized conveyance under Sections 451/457 CrPC (Sections 497/503 BNSS), and that the NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 cannot override Section 60(3) or strip the Special Court of jurisdiction to grant interim release to an innocent third-party owner.
- **Punjab Excise Act, 1914 — Section 78(2) & Vehicle Release Security Conditions:**

  - In Punjab district practice, vehicles seized for alleged transport of illicit liquor face special statutory confiscation and release conditions under the Punjab Excise Act, 1914 (as amended in Punjab), including strict security/bank-guarantee or cash-deposit conditions often raised by the prosecution.
  - **Statutory Verification Note:** Exact text of Section 78(2) and the latest Punjab Gazette amendment wording on security/cash/bank guarantee conditions: \`VERIFICATION PENDING — official primary source retrieval pending\`. Never quote a fixed cash percentage or statutory proviso without inspecting the current Punjab Gazette amendment.
- **Motor Vehicles Act, 1988 & Hypothecation / Insurance Overlaps:**

  - **Registered Owner vs. Financier:** Where a vehicle is under hypothecation (HP entry on RC), courts routinely check whether the financier has an objection or whether an NOC / loan status statement is filed, especially if loan instalments are in default (\`VERIFICATION PENDING — official primary source retrieval pending\` for exact Section 51 MVA text).
  - **Mandatory Insurance:** Under Section 146 of the Motor Vehicles Act, 1988 (confirmed in \`2026 INSC 793\`, \`api.sci.gov.in\` PDF), third-party motor insurance is mandatory; courts typically require proof of valid insurance before permitting a released vehicle back onto public roads (\`PENDING LOCAL VERIFICATION\` on Sangrur/Sunam release conditions).
  - **Insurer Claims (Theft/Total Loss):** Under *General Insurance Council & Ors. v. State of Andhra Pradesh*, (2010) 6 SCC 768 (\`api.sci.gov.in/jonew/judis/36239.pdf\`), where an insurance company has settled a stolen-vehicle claim and obtained subrogation/transfer documents, the insurer may seek release and disposal in accordance with Supreme Court directions.

## Level 3 — Junior Advocate (Punjab District Court Workflow & Drafting)

### Section H: Step-by-Step Practical Punjab Trial Court Workflow (Sangrur / Sunam)

1. **Jurisdiction & Statute Check:** Confirm the date of FIR registration (pre-01.07.2024 vs. on/after 01.07.2024 for Section 531 BNSS savings) and identify the competent court (Illaqa Magistrate at Sangrur/Sunam for general BNS/IPC/Excise/MV offences; Special Judge NDPS at Sangrur for NDPS seizures).
2. **Drafting & Filing Application:** File a written Supurdari application under Sections 497 / 503 BNSS 2023 (or Sections 451 / 457 CrPC for saved pre-01.07.2024 proceedings) with court fee stamp, Vakalatnama, supporting affidavit, and photocopies of RC, insurance, and identity proof (\`PENDING LOCAL VERIFICATION\` for exact filing-counter/CIS misc. application code and court fee denomination at Sangrur/Sunam).
3. **Court Notice & Police Report Call:** On first listing, the Court issues notice to the State (Assistant Public Prosecutor / Additional Public Prosecutor) and calls for a report from the concerned Police Station (SHO / IO / MHC).
4. **Police / MHC Verification Report:** The Police Station submits a written report verifying:

   - Seizure particulars and Malkhana deposit entry (\`PENDING LOCAL VERIFICATION\` for exact Punjab Police Malkhana Register No. 19 column layout);
   - Engine number, chassis number, and registration number matching the seizure memo and Vahan/RTO records (\`PENDING LOCAL VERIFICATION\` for local RTO/Vahan verification SOP);
   - Whether the vehicle is still required for forensic/mechanical inspection or further investigation;
   - Whether the vehicle is wanted or involved in any other FIR;
   - Whether confiscation proceedings under a special statute (Excise/NDPS) have been initiated.
5. **Hearing & Conditional Release Order:** Counsel argues entitlement, cites *Sunderbhai Ambalal Desai* (and *Bishwajit Dey* / *Denash* in NDPS matters), and addresses prosecution objections. If allowed, the Court passes a reasoned Supurdari order specifying bond amount (**Supurdarinama**), number/nature of sureties, and preservation conditions (\`PENDING LOCAL VERIFICATION\` on Sangrur/Sunam valuation multiplier practices).
6. **Furnishing Supurdarinama & Surety Before Criminal Ahlmad:** The applicant executes the Supurdarinama bond and produces a solvent surety with property/solvency proof (such as Jamabandi/Fard or registration deed as accepted locally — \`PENDING LOCAL VERIFICATION\`) and identity documents before the Reader/Criminal Ahlmad for verification and judicial attestation.
7. **Issuance of Release Robkar:** Upon acceptance of the Supurdarinama and surety bond, the Court issues a formal **Release Robkar** addressed to the SHO of the concerned Police Station directing delivery of the vehicle/property.
8. **Execution at Police Station Malkhana:** The applicant presents the certified/sealed Release Robkar at the Police Station. The MHC/IO verifies the Robkar, records photographs/videography and a delivery Panchnama/receipt as required under Section 497 BNSS and the Court's order (\`PENDING LOCAL VERIFICATION\` for local Malkhana release register endorsement), and hands over physical possession.

### Section I: Document Compilation & Pre-Filing Audit

- **Registered Owner Filing Personally:**

  - Copy of FIR / DDR / Seizure Memo (Fard Makboojgi) if available.
  - Registration Certificate (RC) copy (originals kept ready for court inspection).
  - Valid Motor Insurance policy (or undertaking to renew immediately upon release if expired in custody).
  - Pollution Under Control (PUC) certificate (if available).
  - Applicant's Government Identity Proof (\`[Identity Proof / Aadhaar Redacted]\`).
  - Hypothecation status check: Bank/NBFC No Objection Certificate (NOC) or updated loan statement if vehicle is financed.
- **Attorney Holder / Company Representative:**

  - Registered or notarized Power of Attorney / Board Resolution authorizing Supurdari execution and bond signing (\`PENDING LOCAL VERIFICATION\` on whether local court insists on registered GPA or personal appearance of owner).
- **Legal Heir (Deceased Registered Owner):**

  - Death certificate of registered owner, legal heir proof, and no-objection affidavits from co-heirs.
- **Financier / Insurer:**

  - Loan-cum-hypothecation agreement, default/repossession notice or Form 35/subrogation letter, and authority letter.

### Section J: Specimen 1 — Application for Release of Seized Vehicle on Supurdari u/s 497 / 503 BNSS 2023

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE**
> *All names, FIR numbers, vehicle numbers, and dates below are entirely fictional for classroom training only. Do not file without independent legal verification.*

**IN THE COURT OF THE HON'BLE JUDICIAL MAGISTRATE FIRST CLASS / ILLAQA MAGISTRATE, SUNAM (DISTRICT SANGRUR, PUNJAB)**
*(Note: For NDPS Act matters, address to the Hon'ble Special Judge (NDPS), Sangrur.)*

**Misc. Application No. [FICTIONAL-01] of 2026**
**In FIR No. [FICTIONAL-104] dated [12.08.2026]**
**Under Sections: [Insert Applicable BNS / Special Act Sections]**
**Police Station: [Fictional PS City Sunam], District Sangrur**

**IN THE MATTER OF:**
**[Fictional Applicant Name: Harpreet Singh]**, son of [Fictional Father's Name], resident of [Fictional Village/Ward, Tehsil Sunam, District Sangrur, Punjab].
... **APPLICANT (REGISTERED OWNER)**

**VERSUS**

**State of Punjab** through Station House Officer, Police Station [Fictional PS City Sunam], District Sangrur.
... **RESPONDENT**

**APPLICATION UNDER SECTIONS 497 AND 503 OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 (CORRESPONDING TO OLD SECTIONS 451 AND 457 CrPC, 1973) FOR RELEASE OF SEIZED VEHICLE ON SUPURDARI.**

**MOST RESPECTFULLY SHOWETH:**

1. That the above-noted FIR No. [FICTIONAL-104] dated [12.08.2026] was registered at Police Station [Fictional PS City Sunam], District Sangrur, in connection with which the local police seized a motor vehicle described as:

   - **Make & Model:** [Fictional Make/Model, e.g., White Hatchback Car]
   - **Registration Number:** [PB-13-XX-0000 — FICTIONAL]
   - **Chassis Number:** [FICTIONAL-CHASSIS-0001]
   - **Engine Number:** [FICTIONAL-ENGINE-0001]
2. That the Applicant is the lawful and sole registered owner of the aforesaid vehicle as per the Registration Certificate issued by the Registering Authority. A self-attested copy of the RC is annexed as **Annexure A-1** (original shall be produced at the time of hearing).
3. That the vehicle is currently lying parked in the open premises of Police Station [Fictional PS City Sunam], exposed to sun, rain, and mechanical deterioration, which will irreparably diminish its value if not released expeditiously.
4. That the Applicant requires the said vehicle for routine family and livelihood mobility, and the vehicle is no longer required for physical retention by the investigating agency once its statement, photographs, and videography are prepared in accordance with Section 497 BNSS 2023 and the principles laid down in *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283.
5. *(Include if applicable in NDPS third-party owner cases:)* That the Applicant is neither an accused nor had any knowledge or connivance in the alleged offence, and seeks interim custody in light of Section 60(3) of the NDPS Act, 1985 read with *Bishwajit Dey v. State of Assam*, \`2025 INSC 32\`, and *Denash v. State of Tamil Nadu*, \`2025 INSC 1258\`.
6. That the Applicant annexes the following verification checklist documents:

   - **Annexure A-1:** Copy of Registration Certificate (RC).
   - **Annexure A-2:** Copy of Motor Insurance Policy (valid up to [Fictional Date] / undertaking to renew immediately upon release).
   - **Annexure A-3:** Copy of Applicant's Government Identity Proof (\`[Identity Proof / Aadhaar Redacted]\`).
   - **Annexure A-4:** Hypothecation status / Bank NOC (or statement that the vehicle is free from hypothecation).
7. That the Applicant solemnly undertakes to abide by every condition imposed by this Hon'ble Court, specifically:

   - Not to sell, alienate, transfer, mortgage, or create any third-party interest in the vehicle during pendency of the case without prior permission of the Court;
   - Not to alter the colour, chassis, engine, or physical identity of the vehicle;
   - Not to use the vehicle for any unlawful purpose;
   - To produce the vehicle before this Hon'ble Court or the Investigating Officer at the Applicant's own expense whenever directed; and
   - To execute a **Supurdarinama** bond with solvent surety to the satisfaction of this Hon'ble Court.

**PRAYER:**
It is therefore respectfully prayed that this Hon'ble Court may kindly call for a verification report from the concerned Police Station and order the interim release of the seized vehicle bearing Registration No. [PB-13-XX-0000 — FICTIONAL] on Supurdari in favour of the Applicant on such terms and conditions as this Hon'ble Court deems fit and proper in the interest of justice.

**Place:** Sunam, District Sangrur
**Date:** [Fictional Date]

**APPLICANT**
Through Counsel: [Fictional Advocate Name], Advocate
*(Supported by duly attested Affidavit of Applicant)*

### Section K: Specimen 2 — Draft Supurdarinama Bond, Surety Affidavit & MHC/IO Police Report Scrutiny Checklist

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE**
> *Educational drafting model only. Exact court bond proforma and solvency requirements at Sangrur/Sunam are \`PENDING LOCAL VERIFICATION\`.*

#### Part 1: Draft Supurdarinama (Indemnity / Custody Bond)

- **Court:** In the Court of Hon'ble [JMIC / CJM / Special Judge], [Sunam / Sangrur]
- **Case Reference:** State v. [Fictional Accused] · FIR No. [FICTIONAL-104] dated [12.08.2026], PS [Fictional PS City Sunam]
- **Order Reference:** In compliance with Supurdari Order dated [Fictional Order Date]
- **Bond Declaration:** I, [Fictional Applicant Name], son of [Fictional Father's Name], resident of [Fictional Address], having been granted interim custody (Supurdari) of vehicle [PB-13-XX-0000 — FICTIONAL] (Chassis No. [FICTIONAL-CHASSIS-0001], Engine No. [FICTIONAL-ENGINE-0001]), hereby bind myself to the State of Punjab in the sum of Rs. [Fictional Amount as ordered by Court] that I shall safely keep the said vehicle, shall not sell, transfer, or alter its colour or identity without leave of the Court, and shall produce it before the Court whenever called upon. In case of default, I bind myself to forfeit the said bond amount to the State of Punjab.
- **Executant Signature:** [Signature of Supurdar] · **Witnesses:** [Witness 1], [Witness 2]

#### Part 2: Draft Solvent Surety Bond & Affidavit Summary

- **Surety Identity:** I, [Fictional Surety Name], son of [Fictional Father's Name], resident of [Fictional Address], ID Proof \`[Identity Proof / Aadhaar Redacted]\`, hereby stand as solvent surety for the above-named Supurdar in the sum of Rs. [Fictional Amount as ordered by Court].
- **Solvency Particulars:** I am the lawful owner of immovable property / solvency asset described in [Fictional Property Document / Jamabandi Ref. — \`PENDING LOCAL VERIFICATION\`], which is free from encumbrance / sufficient to cover the bond amount, and I have not stood surety in excess of permissible limits.
- **Forfeiture Undertaking:** If the Supurdar commits breach of the Supurdarinama terms or fails to produce the vehicle as ordered, I bind myself to pay the sum of Rs. [Fictional Amount] to the State of Punjab.
- **Verification & Attestation:** Signed by Deponent/Surety and verified before Oath Commissioner / Notary / Court Official (\`PENDING LOCAL VERIFICATION\`).

#### Part 3: MHC / IO Police Report Scrutiny Checklist (For Defence Counsel)

- **Identity Match:** Does the report accurately reproduce the Registration Number, Engine Number, and Chassis Number as recorded in the Seizure Memo and RC?
- **Custody Confirmation:** Does the report confirm the vehicle is physically deposited in the Police Station Malkhana (\`PENDING LOCAL VERIFICATION\` for Malkhana Register No. 19 entry number verification)?
- **Investigative Necessity:** Does the IO state "no longer required for investigation", or if objecting, specify a concrete pending forensic/mechanical/FSL examination?
- **Other Cases Check:** Does the report confirm whether the vehicle is involved in any other FIR or stolen-vehicle alert?
- **Statutory Confiscation Check:** In NDPS or Punjab Excise matters, does the report wrongly claim that judicial release is barred merely because confiscation may occur later or because the Drug Disposal Committee exists?
- **Engine/Chassis Tampering Alert:** Does the report allege erased/tampered engine or chassis numbers? (If yes, counsel must prepare independent RTO/manufacturer verification arguments.)

## Level 4 — Practising Advocate (Courtroom Advocacy, Objections & Remedies)

### Section L: Common Prosecution Objections & Structured Rebuttals

- **Objection 1: "Vehicle is case property and required to be exhibited during trial."**

  - **Rebuttal:** Cite Section 497 BNSS 2023 (preparation of statement, photographs, and videography within 14 days and release within 30 days — \`VERIFICATION PENDING\` on exact sub-section citation) and *Sunderbhai Ambalal Desai*, (2002) 10 SCC 283. Physical rotting of the vehicle in police custody is unnecessary once photographic/video Panchnama and Supurdarinama safeguard evidentiary identification.
- **Objection 2: "Vehicle was seized under NDPS Act; Drug Disposal Committee has exclusive jurisdiction under the 2022 Rules."**

  - **Rebuttal:** Cite *Bishwajit Dey v. State of Assam*, \`2025 INSC 32\`, *Tarun Kumar Majhi v. State of West Bengal* (Order dated 03.03.2025), and specifically *Denash v. State of Tamil Nadu*, \`2025 INSC 1258\`. The Supreme Court expressly rejected the contention that the 2022 NDPS Disposal Rules oust the Special Court's/Magistrate's power under Sections 451/457 CrPC (Sections 497/503 BNSS) read with Section 60(3) NDPS Act for interim release to an innocent third-party owner.
- **Objection 3: "Vehicle may be used again for transporting contraband/illicit liquor."**

  - **Rebuttal:** Mere apprehension cannot justify permanent deterioration of property; courts address this risk through strict undertakings, solvent surety, and a condition that repeat misuse will result in automatic cancellation of Supurdari and bond forfeiture.
- **Objection 4: "Applicant is not the registered owner (unregistered sale / agreement / GPA)."**

  - **Rebuttal:** Under Motor Vehicles law, courts strongly prefer releasing the vehicle to the registered owner on the RC. Where possession passed under an unrecorded sale, either implead/obtain an NOC from the registered owner or prove lawful entitlement through clear sale documentation and indemnity (success depends heavily on judicial discretion and absence of rival claims).
- **Objection 5: "Engine/chassis number does not match RC or vehicle is uninsured."**

  - **Rebuttal:** For mismatch, request joint mechanical/RTO verification rather than outright dismissal. For expired insurance, offer a written undertaking to obtain valid third-party insurance under Section 146 MVA immediately upon release before plying the vehicle on public roads.

### Section M: Challenging Rejection or Onerous Conditions

- **Revision Jurisdiction:** An order finally rejecting a Supurdari application or imposing arbitrary/onerous conditions (such as an unaffordable cash deposit or bank guarantee disproportionate to vehicle value) may be challenged via Criminal Revision before the Court of Sessions (Sessions Judge, Sangrur) or the Punjab and Haryana High Court under Sections 438 / 442 BNSS 2023 (old Sections 397 / 401 CrPC) — or under inherent jurisdiction Section 528 BNSS 2023 (old Section 482 CrPC) where revision maintainability is contested as interlocutory (\`VERIFICATION PENDING — official primary source retrieval pending\` for full bare-act citations of Sections 438, 442, 528 BNSS and Punjab & Haryana High Court precedent on interlocutory vs. intermediate order classification).
- **Application for Modification of Conditions:** Before filing a revision against an excessively high surety or bank-guarantee condition, counsel may assess whether a targeted modification application (with an independent valuation report or IDV from the insurance policy) is appropriate before the same Court or superior Court.

### Section N: Malkhana Custody, Photograph/Videography Compliance & Post-Release Duties

- **Photographic & Video Record Before Physical Delivery:** Ensure clear photographs/video capturing the vehicle's front, rear, number plate, chassis plate, engine number, odometer, and overall condition are placed on the police/court record alongside the Panchnama. This protects both the prosecution (identity at trial) and the owner (proof of existing damage sustained while in police custody).
- **Strict Post-Release Compliance:** The Supurdar holds the vehicle **as a custodian of the Court**, not as an unrestricted owner. Selling the vehicle without court permission, dismantling it, altering its colour, or failing to produce it on the date fixed for prosecution evidence exposes the Supurdar and surety to bond forfeiture proceedings (Chapter XXXV BNSS / old Section 446 CrPC — \`VERIFICATION PENDING — official primary source retrieval pending\`) and potential criminal consequences.
- **Final Release of Bond:** Upon conclusion of trial (acquittal, conviction without confiscation, or compounding), move a short application under Section 498 BNSS 2023 (old Section 452 CrPC) to make the interim Supurdari absolute and discharge the Supurdarinama and surety bond.

## Level 5 — Advanced Research (Jurisprudence, Metadata Audit & Research Frontier)

### Section O: Leading Supreme Court Jurisprudence & §9 Metadata Audit

1. ***Sunderbhai Ambalal Desai v. State of Gujarat***

   - **Citation:** \`(2002) 10 SCC 283\` · \`[2002] Supp. 3 SCR 39\` (confirmed via judicial quotations inside official \`api.sci.gov.in\` PDFs \`36239.pdf\` (*General Insurance Council*, 2010) and \`19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf\` (*Bishwajit Dey*, 2025); direct 2002 standalone PDF retrieval: \`VERIFICATION PENDING — official primary source retrieval pending\`).
   - **Core Principle:** Courts must exercise powers under Section 451 CrPC (now Section 497 BNSS) promptly and judiciously so seized vehicles, valuable articles, currency, and other property do not rot at police stations; release should follow preparation of detailed Panchnama, photographs, and appropriate security/bond.
2. ***General Insurance Council & Ors. v. State of Andhra Pradesh***

   - **Citation & Metadata:** \`(2010) 6 SCC 768\` · Writ Petition (C) No. 14 of 2008 · Date of Judgment: \`19 April 2010\` · Authored by Hon'ble Mr. Justice Deepak Verma (full co-judge Coram audit: \`VERIFICATION PENDING\`).
   - **Official Source URL:** \`https://api.sci.gov.in/jonew/judis/36239.pdf\`.
   - **Core Principle:** Supplemented *Sunderbhai Ambalal Desai* with nationwide directions concerning seized, recovered, and abandoned vehicles and streamlining release/disposal procedures involving owners and general insurers.
3. ***Sainaba v. State of Kerala and Another***

   - **Citation:** \`2022 SCC OnLine SC 1784\` (confirmed cited and quoted at para 33 of *Bishwajit Dey* official \`api.sci.gov.in\` PDF (quoting para 6 of *Sainaba*); direct standalone 2022 PDF retrieval: \`VERIFICATION PENDING — official primary source retrieval pending\`).
   - **Core Principle:** Permitted interim release of a seized vehicle in an NDPS prosecution subject to appropriate terms and conditions laid down by the Special Court, relied upon in *Bishwajit Dey*.
4. ***Bishwajit Dey v. The State of Assam***

   - **Citation & Metadata:** Neutral Citation \`2025 INSC 32\` · Criminal Appeal No. 87 of 2025 (arising out of SLP (Crl.) No. 13370 of 2024) · Date of Judgment: \`07 January 2025\` · Authored by Hon'ble Mr. Justice Manmohan (co-judge Coram full-page audit: \`VERIFICATION PENDING\`).
   - **Official Source URL:** \`https://api.sci.gov.in/supremecourt/2024/19464/19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf\`.
   - **Core Principle:** Held that there is no specific bar or restriction under the NDPS Act against interim release of a seized vehicle (confirmed verbatim in *Tarun Kumar Majhi*); delineated **four broad factual scenarios** (paragraphs 29–30) distinguishing cases where the vehicle owner/agent is an accused versus third-party innocent owner scenarios where interim release on Supurdarinama should normally be favoured so vehicles do not decay in custody.
5. ***Tarun Kumar Majhi v. The State of West Bengal***

   - **Metadata:** Supreme Court Order dated \`03 March 2025\` · Coram includes Hon'ble Mr. Justice Dipankar Datta (full Coram & SLP/Crl. Appeal number audit: \`VERIFICATION PENDING\`).
   - **Official Source URL:** \`https://api.sci.gov.in/supremecourt/2024/45691/45691_2024_14_36_59720_Order_03-Mar-2025.pdf\`.
   - **Core Principle:** Reaffirmed *Bishwajit Dey* (Criminal Appeal No. 87 of 2025), noting no specific bar under the NDPS Act for interim release of a seized vehicle and granting relief where the owner had been discharged.
6. ***Denash v. The State of Tamil Nadu***

   - **Citation & Metadata:** Neutral Citation \`2025 INSC 1258\` · Date of Judgment: \`27 October 2025\` · Coram: Hon'ble Mr. Justice Vikram Nath and Hon'ble Mr. Justice Sandeep Mehta (authored by Hon'ble Mr. Justice Sandeep Mehta) · SLP (Crl.) No. 8698 of 2025.
   - **Official Source URL:** \`https://api.sci.gov.in/supremecourt/2025/19950/19950_2025_3_1501_65256_Judgement_27-Oct-2025.pdf\`.
   - **Core Principle:** Directly addressed the conflict raised by States claiming that the NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (Rules 17, 21, 22 — Drug Disposal Committee) made *Bishwajit Dey* inapplicable or ousted judicial power. Held that subordinate Rules of 2022 cannot travel beyond or override the parent NDPS Act (Sections 60(3) and 63) read with Sections 451 and 457 CrPC [Sections 497 and 503 BNSS], and therefore the Special Court/Magistrate retains full jurisdiction to consider interim release of a seized conveyance to an innocent third-party owner.
7. **Punjab & Haryana High Court Jurisprudence (Vehicle Supurdari / NDPS / Punjab Excise Act):**

   - *Gurbinder Singh @ Shinder v. State of Punjab* is noted as cited inside *Bishwajit Dey* (\`api.sci.gov.in\`), but no direct official \`highcourtchd.gov.in\` or \`judgments.ecourts.gov.in\` judgment PDF was retrieved in this research session. Status: \`VERIFICATION PENDING — official primary source retrieval pending\`.

### Section P: Unresolved Statutory & Procedural Friction Points

- **14-Day and 30-Day Timelines under Section 497 BNSS 2023:** Are the new statutory timelines mandatory or directory, and what remedy lies if police delay submitting the verification report beyond 14 days? Because appellate jurisprudence interpreting Section 497 BNSS timelines is still developing, practitioners should invoke the statutory timeframe aggressively in written arguments while avoiding over-claiming automatic default release (\`VERIFICATION PENDING — official primary source retrieval pending\` for High Court / SC rulings interpreting Section 497 timelines).
- **Pre-01.07.2024 FIRs & Section 531 BNSS Transition:** Whether a Supurdari application filed after 01.07.2024 in an FIR registered before 01.07.2024 is governed strictly by CrPC Sections 451/457 (as a continuation of saved investigation/trial) or BNSS Sections 497/503 (as a fresh miscellaneous application) remains a frequent procedural point across High Courts (\`VERIFICATION PENDING — official primary source retrieval pending\` for binding Punjab & Haryana High Court authority).
- **Subordinate Rules under Section 497(2) BNSS:** State-specific rules framed under Section 497(2) BNSS 2023 (such as Gazette Notification \`https://egazette.gov.in/WriteReadData/2025/261448.pdf\`) must be checked for Punjab-specific notification status (\`VERIFICATION PENDING — official primary source retrieval pending\` for Punjab State Government Gazette rules under Section 497(2) BNSS).

### Section Q: Practice Glossary (English)

- **Supurdari (Sapurdari):** Interim judicial custody of seized movable property entrusted to a claimant during pendency of investigation, inquiry, or trial.
- **Supurdarinama:** Formal written bond/undertaking executed by the recipient (Supurdar) promising safe custody, non-alienation, and production of the property when ordered.
- **Release Robkar:** Formal judicial order/warrant issued by the Court to the SHO directing release of specified property from police custody upon acceptance of bonds.
- **Malkhana:** Police station storehouse where seized case property is deposited and accounted for by the Muharrir Head Constable (MHC).
- **Hypothecation:** Security interest registered by a bank or financier on a vehicle's Registration Certificate (RC) against a loan.
- **Confiscation:** Final forfeiture of seized property/conveyance to the State under statutory provisions (such as Section 60(3) and Section 63 NDPS Act) after adjudication.

### Section R: Revision Takeaways, Verification Flags & Practice Self-Audit Prompts

- **Key Takeaways:**

  - Always check the FIR date first (Section 531 BNSS) and statutory regime (general BNS vs. NDPS Act vs. Punjab Excise Act).
  - Section 497 BNSS expressly extends interim custody/disposal mechanisms to the investigation stage and introduces 14-day/30-day statutory benchmarks (\`VERIFICATION PENDING\` on verbatim clause text).
  - In NDPS vehicle release matters, *Bishwajit Dey* (\`2025 INSC 32\`) and *Denash* (\`2025 INSC 1258\`) together neutralize prosecution objections based solely on the NDPS Rules, 2022 where an innocent registered owner seeks interim Supurdari.
- **Mandatory Local & Bare-Act Verification Flags Before Publication:**

  - Verify verbatim bare-act wording of BNSS Sections 497, 498, 503, 504, 505, 531 and CrPC Sections 451, 452, 457, 458, 459 from official India Code / eGazette English PDFs.
  - Verify exact Punjab Excise Act Section 78(2) text and Punjab Gazette amendments on vehicle release security.
  - Verify Punjab & Haryana High Court Rules & Orders (Volume III) and local Sangrur/Sunam desk rules (\`PENDING LOCAL VERIFICATION\`).
- **Self-Audit Practice Prompts:**

  1. A tractor registered in a farmer's name is seized in Sangrur while driven by a hired driver allegedly carrying contraband under the NDPS Act. The prosecutor argues the Drug Disposal Committee has exclusive authority under the 2022 Rules. Which two 2025 Supreme Court judgments answer this objection, and what factual showing must the owner make?
  2. Why should defence counsel inspect the MHC/IO police report for engine/chassis numbers and "not required for further investigation" language before pressing final arguments?`,
        contentPa: `# ਜ਼ਬਤ ਕੀਤੇ ਵਾਹਨਾਂ ਅਤੇ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਦੀ ਸਪੁਰਦਾਰੀ ਤੇ ਰਿਹਾਈ (ਧਾਰਾ 497 ਅਤੇ 503 BNSS 2023)

- **ਅਨੁਵਾਦ ਨੋਟ:** ਵਿਦਿਅਕ ਅਨੁਵਾਦ (Educational Translation — Punjabi / Gurmukhi).
- **ਅਧਿਆਏ ਦੀ ਸਥਿਤੀ:** \`Draft — Legal Verification Pending\` (ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਕਾਇਆ).
- **ਲਾਗੂ ਕਾਨੂੰਨ:** ਧਾਰਾ 497 ਅਤੇ 503 BNSS 2023 (ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 451 ਅਤੇ 457 CrPC 1973); 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਕਾਰਵਾਈਆਂ ਲਈ ਧਾਰਾ 531 BNSS 2023.
- **ਅਦਾਲਤੀ ਅਧਿਕਾਰ ਖੇਤਰ:** ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਸੰਗਰੂਰ ਅਤੇ ਸਬ-ਡਿਵੀਜ਼ਨਲ ਅਦਾਲਤਾਂ ਸੁਨਾਮ (ਪੰਜਾਬ), ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੀ ਨਿਗਰਾਨੀ ਹੇਠ.

## ਲੈਵਲ 1 — ਸ਼ੁਰੂਆਤੀ (ਮੂਲ ਸਿਧਾਂਤ ਅਤੇ ਸਰਲ ਜਾਣ-ਪਛਾਣ)

### ਭਾਗ A: ਪਾਠ ਦੀ ਸਥਿਤੀ, ਵੇਰਵਾ ਅਤੇ ਦਾਇਰਾ

- **ਸਥਿਤੀ ਲੇਬਲ:** \`Draft — Legal Verification Pending\`
- **ਵਿਦਿਅਕ ਦਾਇਰਾ:** ਇਹ ਅਧਿਆਏ ਅਪਰਾਧਿਕ ਜਾਂਚ, ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਪੁਲਿਸ ਵੱਲੋਂ ਜ਼ਬਤ ਕੀਤੇ ਮੋਟਰ ਵਾਹਨਾਂ ਅਤੇ ਚੱਲ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਦੀ ਅੰਤਰਿਮ ਸਪੁਰਦਗੀ (ਸਪੁਰਦਾਰੀ / Supurdari) ਦੀ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਸਮਝਾਉਂਦਾ ਹੈ.
- **ਸੀਮਾ ਸੂਚਨਾ:** ਜਿਨ੍ਹਾਂ ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ ਦਾ ਅਸਲ ਅੰਗਰੇਜ਼ੀ ਪਾਠ ਅਧਿਕਾਰਤ PDF ਤੋਂ ਸਿੱਧੇ ਤੌਰ ਤੇ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਇਆ, ਉਨ੍ਹਾਂ ਲਈ \`VERIFICATION PENDING — official primary source retrieval pending\` ਦਰਜ ਹੈ. ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀਆਂ ਸਥਾਨਕ ਅਦਾਲਤੀ ਡੈਸਕ ਰਵਾਇਤਾਂ, ਜ਼ਮਾਨਤ ਮੁੱਲਾਂਕਣ ਅਤੇ ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰਬਰ 19 ਦੇ ਕਾਲਮਾਂ ਲਈ \`PENDING LOCAL VERIFICATION\` ਦਰਜ ਹੈ.

### ਭਾਗ B: ਸਪੁਰਦਾਰੀ ਕੀ ਹੈ ਅਤੇ ਅੰਤਰਿਮ ਰਿਹਾਈ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ

- **ਸਰਲ ਅਰਥ:** ਜਦੋਂ ਪੁਲਿਸ ਕਿਸੇ FIR ਜਾਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਵਿੱਚ ਕਾਰ, ਮੋਟਰਸਾਈਕਲ, ਟਰੈਕਟਰ, ਟਰੱਕ, ਮੋਬਾਈਲ ਫੋਨ ਜਾਂ ਨਕਦੀ ਜ਼ਬਤ ਕਰਦੀ ਹੈ, ਤਾਂ ਉਹ ਸਮਾਨ ਥਾਣੇ ਦੇ ਮਾਲਖਾਨੇ (Malkhana) ਵਿੱਚ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ. **ਸਪੁਰਦਾਰੀ** ਅਦਾਲਤ ਦਾ ਉਹ ਅੰਤਰਿਮ ਹੁਕਮ ਹੈ ਜਿਸ ਰਾਹੀਂ ਜ਼ਬਤ ਕੀਤੇ ਵਾਹਨ ਜਾਂ ਸਮਾਨ ਦੀ ਅਸਥਾਈ ਸੰਭਾਲ ਕਾਨੂੰਨੀ ਮਾਲਕ ਜਾਂ ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਨੂੰ ਇਸ ਲਿਖਤੀ ਬਾਂਡ (**ਸਪੁਰਦਾਰੀਨਾਮਾ / Supurdarinama**) ਤੇ ਸੌਂਪੀ ਜਾਂਦੀ ਹੈ ਕਿ ਉਹ ਸਮਾਨ ਸੁਰੱਖਿਅਤ ਰੱਖੇਗਾ ਅਤੇ ਅਦਾਲਤ ਦੇ ਹੁਕਮ ਤੇ ਪੇਸ਼ ਕਰੇਗਾ.
- **ਅਦਾਲਤੀ ਤਰਕ:** ਥਾਣਿਆਂ ਵਿੱਚ ਖੁੱਲ੍ਹੇ ਅਸਮਾਨ ਹੇਠ ਖੜ੍ਹੇ ਵਾਹਨ ਧੁੱਪ, ਮੀਂਹ, ਜੰਗਾਲ ਅਤੇ ਟੁੱਟ-ਭੱਜ ਕਾਰਨ ਤੇਜ਼ੀ ਨਾਲ ਖਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ. *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283 (\`[2002] Supp. 3 SCR 39\`, ਪ੍ਰਾਪਤ ਸੁਪਰੀਮ ਕੋਰਟ PDFs ਵਿੱਚ ਹਵਾਲਾ ਦਰਜ) ਵਿੱਚ ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਸਪੱਸ਼ਟ ਕੀਤਾ ਕਿ ਜ਼ਬਤ ਵਾਹਨਾਂ ਨੂੰ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਥਾਣਿਆਂ ਵਿੱਚ ਰੱਖਣ ਦਾ ਕੋਈ ਲਾਭ ਨਹੀਂ ਅਤੇ ਅਦਾਲਤਾਂ ਨੂੰ ਜਲਦੀ ਰਿਹਾਈ ਦੇ ਹੁਕਮ ਪਾਸ ਕਰਨੇ ਚਾਹੀਦੇ ਹਨ.
- **ਅੰਤਰਿਮ ਬਨਾਮ ਅੰਤਿਮ ਮਾਲਕੀ:** ਸਪੁਰਦਾਰੀ ਸਿਵਲ ਮਾਲਕੀ ਦਾ ਅੰਤਿਮ ਫੈਸਲਾ ਨਹੀਂ ਕਰਦੀ. ਇਹ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਸਿਰਫ ਅੰਤਰਿਮ ਸੰਭਾਲ ਹੈ; ਅੰਤਿਮ ਨਿਪਟਾਰਾ ਮੁਕੱਦਮਾ ਖਤਮ ਹੋਣ ਤੇ ਧਾਰਾ 498 BNSS 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 452 CrPC) ਅਧੀਨ ਹੁੰਦਾ ਹੈ.

### ਭਾਗ C: ਸ਼ਾਮਲ ਮੁੱਖ ਧਿਰਾਂ, ਅਦਾਲਤਾਂ ਅਤੇ ਦਫਤਰ (ਸੰਗਰੂਰ / ਸੁਨਾਮ ਪ੍ਰਸੰਗ)

- **ਅਰਜ਼ੀਦਾਤਾ (Applicant / Claimant):** ਆਮ ਤੌਰ ਤੇ RC ਵਿੱਚ ਦਰਜ ਰਜਿਸਟਰਡ ਮਾਲਕ, ਫਾਈਨਾਂਸਰ (ਹਾਈਪੋਥੀਕੇਸ਼ਨ ਮਾਮਲਿਆਂ ਵਿੱਚ), ਬੀਮਾ ਕੰਪਨੀ (ਚੋਰੀ ਜਾਂ ਟੋਟਲ-ਲੌਸ ਕਲੇਮ ਭੁਗਤਾਨ ਤੋਂ ਬਾਅਦ), ਜਾਂ ਕਾਨੂੰਨੀ ਤੌਰ ਤੇ ਅਧਿਕਾਰਤ ਮੁਖਤਿਆਰ-ਏ-ਆਮ (GPA holder).
- **ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ / ਸਪੈਸ਼ਲ ਕੋਰਟ:** ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਡਿਵੀਜ਼ਨ ਵਿੱਚ ਆਮ BNS/IPC ਅਤੇ ਆਬਕਾਰੀ/ਟ੍ਰੈਫਿਕ ਮਾਮਲਿਆਂ ਦੀਆਂ ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀਆਂ CJM ਜਾਂ JMIC (ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ ਅਤੇ ਤਾਲੁਕਾ ਅਦਾਲਤਾਂ ਸੁਨਾਮ, ਮੂਣਕ, ਧੂਰੀ — \`https://sangrur.dcourts.gov.in/case-status-search-by-case-number/\` ਤੇ ਪੁਸ਼ਟੀਸ਼ੁਦਾ) ਵੱਲੋਂ ਸੁਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ. NDPS ਐਕਟ ਅਧੀਨ ਜ਼ਬਤ ਵਾਹਨਾਂ ਲਈ ਸਪੈਸ਼ਲ ਜੱਜ (NDPS), ਸੰਗਰੂਰ ਕੋਲ ਅਧਿਕਾਰ ਖੇਤਰ ਹੁੰਦਾ ਹੈ.
- **SHO, ਤਫਤੀਸ਼ੀ ਅਫਸਰ (IO) ਅਤੇ ਮੁਹੱਰਰ ਹੈੱਡ ਕਾਂਸਟੇਬਲ (MHC):** SHO/IO ਪੁਲਿਸ ਰਿਪੋਰਟ ਭੇਜਦੇ ਹਨ ਕਿ ਵਾਹਨ ਦੀ ਤਫਤੀਸ਼ ਲਈ ਲੋੜ ਹੈ ਜਾਂ ਨਹੀਂ; MHC ਮਾਲਖਾਨਾ ਰਿਕਾਰਡ ਸੰਭਾਲਦਾ ਹੈ (\`PENDING LOCAL VERIFICATION\` ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰਬਰ 19 ਦੇ ਕਾਲਮਾਂ ਲਈ).
- **ਕ੍ਰਿਮੀਨਲ ਅਹਿਲਮਦ (Criminal Ahlmad) ਅਤੇ ਰੀਡਰ:** ਇਹ ਅਦਾਲਤੀ ਅਮਲਾ ਸਪੁਰਦਾਰੀਨਾਮਾ ਅਤੇ ਜ਼ਮਾਨਤੀ ਕਾਗਜ਼ਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ **ਰਿਲੀਜ਼ ਰੋਬਕਾਰ (Release Robkar)** ਜਾਰੀ ਕਰਵਾਉਂਦਾ ਹੈ (\`PENDING LOCAL VERIFICATION\` ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀਆਂ ਸਥਾਨਕ ਡੈਸਕ ਰਵਾਇਤਾਂ ਲਈ).

### ਭਾਗ D: ਮੂਲ ਕਾਨੂੰਨੀ ਢਾਂਚੇ ਦੀ ਝਲਕ

- **BNSS 2023 (ਐਕਟ ਨੰ. 46 ਆਫ 2023, 25-ਦਸੰਬਰ-2023 ਨੂੰ ਪਾਸ; 01-ਜੁਲਾਈ-2024 ਤੋਂ ਲਾਗੂ):** ਅਧਿਆਏ XXXVI ("ਸੰਪੱਤੀ ਦਾ ਨਿਪਟਾਰਾ / Disposal of Property") ਅੰਤਰਿਮ ਸੰਭਾਲ, ਅੰਤਿਮ ਨਿਪਟਾਰੇ, ਪੁਲਿਸ ਜ਼ਬਤੀ ਰਿਪੋਰਟ, ਲਾਵਾਰਿਸ ਸਮਾਨ ਅਤੇ ਜਲਦੀ ਖਰਾਬ ਹੋਣ ਵਾਲੀਆਂ ਵਸਤੂਆਂ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਦਾ ਹੈ.
- **CrPC 1973 (ਬਚਾਅ ਸ਼ਰਤਾਂ ਸਮੇਤ ਰੱਦ):** ਅਧਿਆਏ XXXIV ਦੀਆਂ ਧਾਰਾਵਾਂ 451, 452, 457, 458 ਅਤੇ 459 ਅਧੀਨ ਪੁਰਾਣੀ ਪ੍ਰਕਿਰਿਆ ਚੱਲਦੀ ਸੀ.
- **ਤਬਦੀਲੀ/ਬਚਾਅ ਨਿਯਮ (Savings Rule):** ਧਾਰਾ 531 BNSS 2023 ਅਧੀਨ 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਲੰਬਿਤ ਜਾਂਚਾਂ, ਪੜਤਾਲਾਂ ਅਤੇ ਮੁਕੱਦਮੇ CrPC 1973 ਅਧੀਨ ਜਾਰੀ ਰਹਿੰਦੇ ਹਨ (\`VERIFICATION PENDING — official primary source retrieval pending\` ਧਾਰਾ 531(2)(a) ਦੇ ਅਸਲ ਪਾਠ ਲਈ).

## ਲੈਵਲ 2 — ਕਾਨੂੰਨ ਵਿਦਿਆਰਥੀ (ਕਾਨੂੰਨੀ ਬਣਤਰ ਅਤੇ ਤੁਲਨਾਤਮਕ ਸੂਚੀ)

### ਭਾਗ E: ਅਧਿਆਏ XXXVI BNSS 2023 ਦਾ ਵਿਸਤ੍ਰਿਤ ਵਿਸ਼ਲੇਸ਼ਣ

- **ਧਾਰਾ 497 BNSS 2023 — ਮੁਕੱਦਮੇ (ਜਾਂ ਤਫਤੀਸ਼) ਦੌਰਾਨ ਸੰਪੱਤੀ ਦੀ ਸੰਭਾਲ ਅਤੇ ਨਿਪਟਾਰੇ ਦਾ ਹੁਕਮ:**

  - ਇਹ ਧਾਰਾ ਪੁਰਾਣੀ ਧਾਰਾ 451 CrPC ਨਾਲੋਂ ਵਧੇਰੇ ਵਿਆਪਕ ਹੈ ਕਿਉਂਕਿ ਇਹ ਸਪੱਸ਼ਟ ਤੌਰ ਤੇ **ਤਫਤੀਸ਼ (investigation)** ਦੇ ਪੜਾਅ ਦੌਰਾਨ ਅਦਾਲਤ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਪੇਸ਼ ਸੰਪੱਤੀ ਨੂੰ ਵੀ ਸ਼ਾਮਲ ਕਰਦੀ ਹੈ.
  - ਇਸ ਵਿੱਚ ਨਵੀਆਂ ਸਮਾਂ-ਸੀਮਾਵਾਂ ਸ਼ਾਮਲ ਹਨ: ਅਦਾਲਤ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਸੰਪੱਤੀ ਪੇਸ਼ ਹੋਣ ਤੋਂ **14 ਦਿਨਾਂ** ਅੰਦਰ **ਸੰਪੱਤੀ ਦਾ ਬਿਆਨ (statement of the property)** ਤਿਆਰ ਕਰਵਾਏਗਾ, ਮੋਬਾਈਲ ਫੋਨ ਜਾਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਮਾਧਿਅਮ ਰਾਹੀਂ ਫੋਟੋਗ੍ਰਾਫੀ ਅਤੇ ਵੀਡੀਓਗ੍ਰਾਫੀ ਕਰਵਾਏਗਾ, ਅਤੇ ਬਿਆਨ ਤਿਆਰ ਹੋਣ ਤੋਂ **30 ਦਿਨਾਂ** ਅੰਦਰ ਨਿਪਟਾਰੇ, ਨਸ਼ਟ ਕਰਨ, ਜ਼ਬਤੀ ਜਾਂ ਸਪੁਰਦਗੀ ਦਾ ਹੁਕਮ ਪਾਸ ਕਰੇਗਾ (\`VERIFICATION PENDING — official primary source retrieval pending\` ਧਾਰਾ 497(1)–(5) ਦੇ ਹੂਬਹੂ ਪਾਠ ਲਈ; ਧਾਰਾ 497(2) BNSS 2023 ਅਧੀਨ ਨਿਯਮਾਂ ਦੀ ਪੁਸ਼ਟੀ \`https://egazette.gov.in/WriteReadData/2025/261448.pdf\` ਵਿੱਚ ਦਰਜ ਹੈ).
  - ਤਿਆਰ ਕੀਤਾ ਬਿਆਨ, ਫੋਟੋਆਂ ਅਤੇ ਵੀਡੀਓਗ੍ਰਾਫੀ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਸਬੂਤ ਵਜੋਂ ਵਰਤੇ ਜਾਂਦੇ ਹਨ ਤਾਂ ਜੋ ਭਾਰੀ ਵਾਹਨਾਂ ਨੂੰ ਥਾਣੇ ਵਿੱਚ ਰੋਕ ਕੇ ਨਾ ਰੱਖਣਾ ਪਵੇ (\`VERIFICATION PENDING — official primary source retrieval pending\` ਸਬੂਤੀ ਉਪ-ਧਾਰਾ ਦੇ ਅਸਲ ਸ਼ਬਦਾਂ ਲਈ).
- **ਧਾਰਾ 498 BNSS 2023 — ਮੁਕੱਦਮੇ ਦੀ ਸਮਾਪਤੀ ਤੇ ਸੰਪੱਤੀ ਦੇ ਨਿਪਟਾਰੇ ਦਾ ਹੁਕਮ:**

  - ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮਾ ਖਤਮ ਹੋਣ ਤੇ ਅਦਾਲਤ ਸੰਪੱਤੀ ਨੂੰ ਨਸ਼ਟ ਕਰਨ, ਜ਼ਬਤ ਕਰਨ ਜਾਂ ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਨੂੰ ਸੌਂਪਣ ਦਾ ਅੰਤਿਮ ਹੁਕਮ ਦੇ ਸਕਦੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 503 BNSS 2023 — ਸੰਪੱਤੀ ਜ਼ਬਤ ਕਰਨ ਤੇ ਪੁਲਿਸ ਦੀ ਪ੍ਰਕਿਰਿਆ:**

  - ਜਿੱਥੇ ਪੁਲਿਸ ਸੰਪੱਤੀ ਜ਼ਬਤ ਕਰਕੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਕਰਦੀ ਹੈ ਪਰ ਸੰਪੱਤੀ ਅਜੇ ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮੇ ਵਿੱਚ ਅਦਾਲਤ ਸਾਹਮਣੇ ਪੇਸ਼ ਨਹੀਂ ਹੋਈ, ਉੱਥੇ ਮੈਜਿਸਟ੍ਰੇਟ ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਨੂੰ ਸ਼ਰਤਾਂ ਸਮੇਤ ਸਪੁਰਦਗੀ ਦਾ ਹੁਕਮ ਦੇ ਸਕਦਾ ਹੈ (ਧਾਰਾ 503 ਅਤੇ 504 BNSS ਦਾ ਹਵਾਲਾ \`https://egazette.gov.in/WriteReadData/2024/253386.pdf\` ਵਿੱਚ ਪੁਸ਼ਟੀਸ਼ੁਦਾ; ਅੰਗਰੇਜ਼ੀ ਅਸਲ ਪਾਠ \`VERIFICATION PENDING — official primary source retrieval pending\`).
  - *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) ਵਿੱਚ ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਧਾਰਾ 503 BNSS ਨੂੰ ਧਾਰਾ 457 CrPC ਦੇ ਬਰਾਬਰ ਅਤੇ ਧਾਰਾ 497 BNSS ਨੂੰ ਧਾਰਾ 451 CrPC ਦੇ ਬਰਾਬਰ ਮੰਨਿਆ ਹੈ.
- **ਧਾਰਾ 504 BNSS 2023 — ਛੇ ਮਹੀਨਿਆਂ ਅੰਦਰ ਕੋਈ ਦਾਅਵੇਦਾਰ ਨਾ ਆਉਣ ਦੀ ਪ੍ਰਕਿਰਿਆ:**

  - ਜੇਕਰ ਇਸ਼ਤਿਹਾਰ ਤੋਂ 6 ਮਹੀਨਿਆਂ ਅੰਦਰ ਕੋਈ ਹੱਕਦਾਰ ਸਾਹਮਣੇ ਨਾ ਆਵੇ, ਤਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਸੰਪੱਤੀ ਨੂੰ ਰਾਜ ਸਰਕਾਰ ਦੇ ਅਧਿਕਾਰ ਵਿੱਚ ਦੇਣ ਦਾ ਹੁਕਮ ਕਰ ਸਕਦਾ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 505 BNSS 2023 — ਜਲਦੀ ਖਰਾਬ ਹੋਣ ਵਾਲੀ ਸੰਪੱਤੀ ਵੇਚਣ ਦੀ ਸ਼ਕਤੀ:**

  - ਜਲਦੀ ਨਸ਼ਟ ਹੋਣ ਵਾਲੀ ਜਾਂ ਨਿਰਧਾਰਤ ਕੀਮਤ ਸੀਮਾ ਤੋਂ ਘੱਟ ਮੁੱਲ ਵਾਲੀ ਸੰਪੱਤੀ ਨੂੰ ਤੁਰੰਤ ਵੇਚਣ ਦੀ ਸ਼ਕਤੀ (ਪੁਰਾਣੀ ਧਾਰਾ 459 CrPC ਵਿੱਚ 500 ਰੁਪਏ ਦੀ ਸੀਮਾ ਨੂੰ ਧਾਰਾ 505 BNSS ਵਿੱਚ 10,000 ਰੁਪਏ ਕੀਤਾ ਗਿਆ — \`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 531 BNSS 2023 — ਰੱਦ ਕਰਨਾ ਅਤੇ ਬਚਾਅ (Repeal and Savings):**

  - CrPC 1973 ਨੂੰ ਰੱਦ ਕਰਦੇ ਹੋਏ 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਈਆਂ ਕਾਰਵਾਈਆਂ ਨੂੰ ਬਚਾਉਂਦੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).

### ਭਾਗ F: ਵਰਗੀਕ੍ਰਿਤ ਕਾਨੂੰਨੀ ਤੁਲਨਾ (BNSS 2023 ਬਨਾਮ CrPC 1973)

- **ਧਾਰਾ 497 BNSS 2023 ਬਨਾਮ ਧਾਰਾ 451 CrPC 1973**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`partial_correspondence\` (\`newly_introduced\` ਉਪ-ਵਿਵਸਥਾਵਾਂ ਸਮੇਤ)
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** ਅੰਤਰਿਮ ਸੰਭਾਲ ਦੀ ਸ਼ਕਤੀ ਕਾਇਮ ਰੱਖਦੇ ਹੋਏ ਤਫਤੀਸ਼ ਦੇ ਪੜਾਅ ਨੂੰ ਸਪੱਸ਼ਟ ਤੌਰ ਤੇ ਸ਼ਾਮਲ ਕਰਦੀ ਹੈ ਅਤੇ 14 ਦਿਨਾਂ ਵਿੱਚ ਬਿਆਨ/ਫੋਟੋ/ਵੀਡੀਓ ਅਤੇ 30 ਦਿਨਾਂ ਵਿੱਚ ਨਿਪਟਾਰੇ ਦੀਆਂ \`newly_introduced\` ਸਮਾਂ-ਸੀਮਾਵਾਂ ਜੋੜਦੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 498 BNSS 2023 ਬਨਾਮ ਧਾਰਾ 452 CrPC 1973**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`equivalent\`
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਤੇ ਸੰਪੱਤੀ ਦਾ ਅੰਤਿਮ ਨਿਪਟਾਰਾ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 503 BNSS 2023 ਬਨਾਮ ਧਾਰਾ 457 CrPC 1973**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`equivalent\`
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** ਪੁਲਿਸ ਜ਼ਬਤੀ ਦੀ ਰਿਪੋਰਟ ਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਮੁਕੱਦਮੇ ਤੋਂ ਪਹਿਲਾਂ ਸਪੁਰਦਗੀ. *Denash v. State of Tamil Nadu*, \`2025 INSC 1258\` ਵਿੱਚ ਇਸ ਤੁਲਨਾ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਗਈ ਹੈ.
- **ਧਾਰਾ 504 BNSS 2023 ਬਨਾਮ ਧਾਰਾ 458 CrPC 1973**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`equivalent\`
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** 6 ਮਹੀਨਿਆਂ ਵਿੱਚ ਦਾਅਵੇਦਾਰ ਨਾ ਆਉਣ ਤੇ ਲਾਵਾਰਿਸ ਸੰਪੱਤੀ ਦਾ ਨਿਪਟਾਰਾ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 505 BNSS 2023 ਬਨਾਮ ਧਾਰਾ 459 CrPC 1973**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`partial_correspondence\`
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** ਖਰਾਬ ਹੋਣ ਵਾਲੀ ਸੰਪੱਤੀ ਵੇਚਣ ਦੀ ਸ਼ਕਤੀ ਕਾਇਮ ਹੈ ਪਰ ਮੁੱਲ ਸੀਮਾ ਵਿੱਚ ਸੋਧ ਕੀਤੀ ਗਈ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 531 BNSS 2023 ਬਨਾਮ CrPC 1973 (ਪੂਰਾ ਐਕਟ)**

  - **ਸਥਿਤੀ ਲੇਬਲ:** \`repealed\` (CrPC 1973 ਬਚਾਅ ਸਮੇਤ ਰੱਦ) / \`newly_introduced\` (BNSS ਬਚਾਅ ਧਾਰਾ)
  - **ਵਿਸ਼ਲੇਸ਼ਣ:** 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ FIRs ਵਿੱਚ CrPC ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਦੀਆਂ FIRs ਵਿੱਚ BNSS ਲਾਗੂ ਹੁੰਦਾ ਹੈ (\`PENDING LOCAL VERIFICATION\` ਸੰਗਰੂਰ/ਸੁਨਾਮ ਫਾਈਲਿੰਗ ਕਾਊਂਟਰ ਅਭਿਆਸ ਲਈ).

### ਭਾਗ G: ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਨਾਲ ਟਕਰਾਅ ਅਤੇ ਮੇਲ (ਪੰਜਾਬ ਜ਼ਿਲ੍ਹਾ ਅਭਿਆਸ)

- **NDPS ਐਕਟ, 1985 — ਧਾਰਾ 60(3) ਅਤੇ 63:**

  - **ਧਾਰਾ 60(3):** *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`, ਅਧਿਕਾਰਤ \`api.sci.gov.in\` PDF) ਵਿੱਚ ਪੁਸ਼ਟੀ ਅਨੁਸਾਰ, ਨਸ਼ੀਲੇ ਪਦਾਰਥ ਲਿਜਾਣ ਲਈ ਵਰਤਿਆ ਕੋਈ ਵੀ ਵਾਹਨ ਜ਼ਬਤੀ (confiscation) ਦੇ ਯੋਗ ਹੈ **ਜਦੋਂ ਤੱਕ ਮਾਲਕ ਇਹ ਸਾਬਤ ਨਾ ਕਰ ਦੇਵੇ** ਕਿ ਇਹ ਵਰਤੋਂ ਉਸਦੀ, ਉਸਦੇ ਏਜੰਟ ਦੀ ਅਤੇ ਵਾਹਨ ਇੰਚਾਰਜ ਦੀ ਜਾਣਕਾਰੀ ਜਾਂ ਮਿਲੀਭੁਗਤ ਤੋਂ ਬਿਨਾਂ ਹੋਈ ਸੀ ਅਤੇ ਉਨ੍ਹਾਂ ਨੇ ਸਾਰੀਆਂ ਵਾਜਬ ਸਾਵਧਾਨੀਆਂ ਵਰਤੀਆਂ ਸਨ.
  - **ਧਾਰਾ 63(1) ਅਤੇ (2):** ਜ਼ਬਤੀ ਦਾ ਅੰਤਿਮ ਫੈਸਲਾ ਅਦਾਲਤ ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਤੇ ਮਾਲਕ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇ ਕੇ ਕਰਦੀ ਹੈ; ਧਾਰਾ 63(2) ਦੇ ਪ੍ਰੋਵੀਜ਼ੋ ਅਧੀਨ ਜਲਦੀ ਖਰਾਬ ਹੋਣ ਵਾਲੀਆਂ ਗੈਰ-ਨਸ਼ੀਲੀਆਂ ਵਸਤੂਆਂ ਵੇਚੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ (*Denash* PDF ਵਿੱਚ ਪੁਸ਼ਟੀਸ਼ੁਦਾ).
  - **ਸੁਪਰੀਮ ਕੋਰਟ ਦਾ ਸਪੱਸ਼ਟ ਸਿਧਾਂਤ:** *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`), *Tarun Kumar Majhi v. State of West Bengal* (ਹੁਕਮ ਮਿਤੀ 03.03.2025), ਅਤੇ *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) ਨੇ ਸਪੱਸ਼ਟ ਕੀਤਾ ਕਿ NDPS ਐਕਟ ਵਿੱਚ ਵਾਹਨ ਦੀ ਅੰਤਰਿਮ ਸਪੁਰਦਾਰੀ ਤੇ ਕੋਈ ਰੋਕ ਨਹੀਂ ਹੈ ਅਤੇ NDPS Rules 2022 ਸਪੈਸ਼ਲ ਕੋਰਟ ਦੇ ਧਾਰਾ 451/457 CrPC (ਧਾਰਾ 497/503 BNSS) ਅਧੀਨ ਅਧਿਕਾਰ ਨੂੰ ਖਤਮ ਨਹੀਂ ਕਰਦੇ.
- **ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ (Punjab Excise Act), 1914 — ਧਾਰਾ 78(2) ਅਤੇ ਸੁਰੱਖਿਆ ਸ਼ਰਤਾਂ:**

  - ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਵਿੱਚ ਨਾਜਾਇਜ਼ ਸ਼ਰਾਬ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਜ਼ਬਤ ਵਾਹਨਾਂ ਤੇ ਧਾਰਾ 78(2) ਅਧੀਨ ਜ਼ਬਤੀ ਅਤੇ ਨਕਦ ਸੁਰੱਖਿਆ/ਬੈਂਕ ਗਾਰੰਟੀ ਦੀਆਂ ਵਿਸ਼ੇਸ਼ ਸ਼ਰਤਾਂ ਦਾ ਮੁੱਦਾ ਅਕਸਰ ਉੱਠਦਾ ਹੈ.
  - **ਤਸਦੀਕ ਨੋਟ:** ਧਾਰਾ 78(2) ਅਤੇ ਤਾਜ਼ਾ ਪੰਜਾਬ ਗਜ਼ਟ ਸੋਧ ਦੇ ਹੂਬਹੂ ਪਾਠ ਲਈ \`VERIFICATION PENDING — official primary source retrieval pending\`. ਗਜ਼ਟ ਦੀ ਜਾਂਚ ਤੋਂ ਬਿਨਾਂ ਕੋਈ ਨਿਸਚਿਤ ਪ੍ਰਤੀਸ਼ਤ ਜਾਂ ਸ਼ਰਤ ਨਾ ਲਿਖੀ ਜਾਵੇ.
- **ਮੋਟਰ ਵਹੀਕਲ ਐਕਟ, 1988 ਅਤੇ ਹਾਈਪੋਥੀਕੇਸ਼ਨ / ਬੀਮਾ:**

  - **ਰਜਿਸਟਰਡ ਮਾਲਕ ਬਨਾਮ ਫਾਈਨਾਂਸਰ:** RC ਤੇ ਹਾਈਪੋਥੀਕੇਸ਼ਨ ਦਰਜ ਹੋਣ ਦੀ ਸੂਰਤ ਵਿੱਚ ਅਦਾਲਤਾਂ ਫਾਈਨਾਂਸਰ ਦੀ NOC ਜਾਂ ਲੋਨ ਸਟੇਟਮੈਂਟ ਦੀ ਜਾਂਚ ਕਰਦੀਆਂ ਹਨ (\`VERIFICATION PENDING — official primary source retrieval pending\` ਧਾਰਾ 51 MVA ਦੇ ਅਸਲ ਪਾਠ ਲਈ).
  - **ਲਾਜ਼ਮੀ ਬੀਮਾ:** ਮੋਟਰ ਵਹੀਕਲ ਐਕਟ ਦੀ ਧਾਰਾ 146 ਅਧੀਨ ਥਰਡ-ਪਾਰਟੀ ਬੀਮਾ ਲਾਜ਼ਮੀ ਹੈ (\`2026 INSC 793\`, \`api.sci.gov.in\` PDF ਵਿੱਚ ਪੁਸ਼ਟੀਸ਼ੁਦਾ); ਸੜਕ ਤੇ ਵਾਹਨ ਚਲਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੈਧ ਬੀਮਾ ਜ਼ਰੂਰੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ (\`PENDING LOCAL VERIFICATION\`).
  - **ਬੀਮਾ ਕੰਪਨੀ ਦੇ ਦਾਅਵੇ:** *General Insurance Council & Ors. v. State of Andhra Pradesh*, (2010) 6 SCC 768 (\`api.sci.gov.in/jonew/judis/36239.pdf\`) ਅਧੀਨ ਚੋਰੀ ਹੋਏ ਵਾਹਨ ਦਾ ਕਲੇਮ ਭੁਗਤਾਨ ਕਰਨ ਤੋਂ ਬਾਅਦ ਬੀਮਾ ਕੰਪਨੀ ਵੀ ਰਿਹਾਈ ਦੀ ਮੰਗ ਕਰ ਸਕਦੀ ਹੈ.

## ਲੈਵਲ 3 — ਜੂਨੀਅਰ ਵਕੀਲ (ਪੰਜਾਬ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਕਾਰਜ-ਪ੍ਰਣਾਲੀ ਅਤੇ ਡਰਾਫਟਿੰਗ)

### ਭਾਗ H: ਪੰਜਾਬ ਟ੍ਰਾਇਲ ਕੋਰਟ ਦੀ ਕਦਮ-ਦਰ-ਕਦਮ ਪ੍ਰਕਿਰਿਆ (ਸੰਗਰੂਰ / ਸੁਨਾਮ)

1. **ਅਧਿਕਾਰ ਖੇਤਰ ਅਤੇ ਕਾਨੂੰਨ ਦੀ ਜਾਂਚ:** FIR ਦੀ ਮਿਤੀ (01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਜਾਂ ਬਾਅਦ) ਅਤੇ ਸਮਰੱਥ ਅਦਾਲਤ (ਸੰਗਰੂਰ/ਸੁਨਾਮ ਵਿੱਚ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ NDPS ਲਈ ਸਪੈਸ਼ਲ ਜੱਜ ਸੰਗਰੂਰ) ਨਿਰਧਾਰਤ ਕਰੋ.
2. **ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨਾ:** ਧਾਰਾ 497/503 BNSS 2023 (ਜਾਂ 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ FIRs ਲਈ ਧਾਰਾ 451/457 CrPC) ਅਧੀਨ ਅਰਜ਼ੀ, ਵਕਾਲਤਨਾਮਾ, ਹਲਫਨਾਮਾ, RC, ਬੀਮਾ ਅਤੇ ਪਛਾਣ ਪੱਤਰ ਦੀਆਂ ਕਾਪੀਆਂ ਸਮੇਤ ਦਾਇਰ ਕਰੋ (\`PENDING LOCAL VERIFICATION\` ਸੰਗਰੂਰ/ਸੁਨਾਮ ਫਾਈਲਿੰਗ ਕੋਡ ਅਤੇ ਕੋਰਟ ਫੀਸ ਲਈ).
3. **ਨੋਟਿਸ ਅਤੇ ਪੁਲਿਸ ਰਿਪੋਰਟ ਤਲਬ ਕਰਨਾ:** ਅਦਾਲਤ ਰਾਜ (APP/Addl. PP) ਨੂੰ ਨੋਟਿਸ ਜਾਰੀ ਕਰਦੀ ਹੈ ਅਤੇ ਸਬੰਧਤ ਥਾਣੇ (SHO/IO/MHC) ਤੋਂ ਰਿਪੋਰਟ ਮੰਗਦੀ ਹੈ.
4. **ਪੁਲਿਸ / MHC ਰਿਪੋਰਟ ਦੀ ਜਾਂਚ:** ਥਾਣਾ ਰਿਪੋਰਟ ਵਿੱਚ ਹੇਠ ਲਿਖੇ ਨੁਕਤੇ ਤਸਦੀਕ ਹੁੰਦੇ ਹਨ:

   - ਵਾਹਨ ਦੀ ਜ਼ਬਤੀ ਅਤੇ ਮਾਲਖਾਨਾ ਜਮ੍ਹਾਂ ਇੰਦਰਾਜ (\`PENDING LOCAL VERIFICATION\` ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਦੇ ਕਾਲਮਾਂ ਲਈ).
   - RC, ਜ਼ਬਤੀ ਫਰਦ ਅਤੇ Vahan/RTO ਰਿਕਾਰਡ ਨਾਲ ਇੰਜਣ ਨੰਬਰ ਅਤੇ ਚੈਸੀ ਨੰਬਰ ਦਾ ਮੇਲ (\`PENDING LOCAL VERIFICATION\` ਸਥਾਨਕ RTO/Vahan SOP ਲਈ).
   - ਕੀ ਵਾਹਨ ਦੀ ਤਫਤੀਸ਼ ਜਾਂ ਫੋਰੈਂਸਿਕ ਜਾਂਚ ਲਈ ਹੋਰ ਲੋੜ ਹੈ ਜਾਂ ਨਹੀਂ.
   - ਕੀ ਵਾਹਨ ਕਿਸੇ ਹੋਰ FIR ਵਿੱਚ ਲੋੜੀਂਦਾ ਹੈ.
   - ਕੀ ਕਿਸੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ (NDPS/Excise) ਅਧੀਨ ਜ਼ਬਤੀ ਕਾਰਵਾਈ ਸ਼ੁਰੂ ਹੋਈ ਹੈ.
5. **ਬਹਿਸ ਅਤੇ ਸ਼ਰਤੀਆ ਰਿਹਾਈ ਦਾ ਹੁਕਮ:** ਵਕੀਲ *Sunderbhai Ambalal Desai* (ਅਤੇ NDPS ਵਿੱਚ *Bishwajit Dey* / *Denash*) ਦਾ ਹਵਾਲਾ ਦਿੰਦੇ ਹਨ. ਮਨਜ਼ੂਰ ਹੋਣ ਤੇ ਅਦਾਲਤ **ਸਪੁਰਦਾਰੀਨਾਮਾ** ਰਕਮ, ਜ਼ਮਾਨਤੀ ਅਤੇ ਸ਼ਰਤਾਂ ਸਮੇਤ ਹੁਕਮ ਪਾਸ ਕਰਦੀ ਹੈ (\`PENDING LOCAL VERIFICATION\` ਬਾਂਡ ਮੁੱਲਾਂਕਣ ਰਵਾਇਤ ਲਈ).
6. **ਕ੍ਰਿਮੀਨਲ ਅਹਿਲਮਦ ਕੋਲ ਸਪੁਰਦਾਰੀਨਾਮਾ ਅਤੇ ਜ਼ਮਾਨਤ ਭਰਨਾ:** ਅਰਜ਼ੀਦਾਤਾ ਸਪੁਰਦਾਰੀਨਾਮਾ ਭਰਦਾ ਹੈ ਅਤੇ ਸਮਰੱਥ ਜ਼ਮਾਨਤੀ (solvent surety) ਆਪਣੀ ਜਾਇਦਾਦ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ (ਜਿਵੇਂ ਜਮ੍ਹਾਂਬੰਦੀ/ਫਰਦ — \`PENDING LOCAL VERIFICATION\`) ਅਤੇ ਪਛਾਣ ਪੱਤਰ ਸਮੇਤ ਰੀਡਰ/ਅਹਿਲਮਦ ਕੋਲ ਤਸਦੀਕ ਕਰਵਾਉਂਦਾ ਹੈ.
7. **ਰਿਲੀਜ਼ ਰੋਬਕਾਰ (Release Robkar) ਜਾਰੀ ਹੋਣਾ:** ਬਾਂਡ ਮਨਜ਼ੂਰ ਹੋਣ ਤੇ ਅਦਾਲਤ ਸਬੰਧਤ SHO ਦੇ ਨਾਮ ਰਸਮੀ **ਰਿਲੀਜ਼ ਰੋਬਕਾਰ** ਜਾਰੀ ਕਰਦੀ ਹੈ.
8. **ਥਾਣਾ ਮਾਲਖਾਨੇ ਤੋਂ ਵਾਹਨ ਪ੍ਰਾਪਤ ਕਰਨਾ:** ਰੋਬਕਾਰ ਥਾਣੇ ਵਿੱਚ ਪੇਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ. MHC/IO ਰੋਬਕਾਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰਕੇ, ਧਾਰਾ 497 BNSS ਅਤੇ ਅਦਾਲਤੀ ਹੁਕਮ ਅਨੁਸਾਰ ਫੋਟੋ/ਵੀਡੀਓ ਅਤੇ ਪੰਚਨਾਮਾ ਤਿਆਰ ਕਰਕੇ ਵਾਹਨ ਦੀ ਭੌਤਿਕ ਸਪੁਰਦਗੀ ਦਿੰਦੇ ਹਨ (\`PENDING LOCAL VERIFICATION\` ਸਥਾਨਕ ਰਜਿਸਟਰ ਇੰਦਰਾਜ ਲਈ).

### ਭਾਗ I: ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਫਾਈਲਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ

- **ਰਜਿਸਟਰਡ ਮਾਲਕ ਵੱਲੋਂ ਨਿੱਜੀ ਅਰਜ਼ੀ:**

  - FIR / DDR / ਜ਼ਬਤੀ ਫਰਦ (Fard Makboojgi) ਦੀ ਕਾਪੀ (ਜੇ ਉਪਲਬਧ ਹੋਵੇ).
  - ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ (RC) ਦੀ ਕਾਪੀ (ਅਸਲ ਸੁਣਵਾਈ ਸਮੇਂ ਦਿਖਾਉਣ ਲਈ).
  - ਵੈਧ ਮੋਟਰ ਬੀਮਾ ਪਾਲਿਸੀ (ਜਾਂ ਰਿਹਾਈ ਤੁਰੰਤ ਬਾਅਦ ਨਵੀਨੀਕਰਨ ਦਾ ਵਚਨ).
  - PUC ਸਰਟੀਫਿਕੇਟ (ਜੇ ਉਪਲਬਧ ਹੋਵੇ).
  - ਅਰਜ਼ੀਦਾਤਾ ਦਾ ਸਰਕਾਰੀ ਪਛਾਣ ਪੱਤਰ (\`[Identity Proof / Aadhaar Redacted]\`).
  - ਹਾਈਪੋਥੀਕੇਸ਼ਨ ਹੋਣ ਤੇ ਬੈਂਕ/ਫਾਈਨਾਂਸਰ ਦੀ NOC ਜਾਂ ਲੋਨ ਸਟੇਟਮੈਂਟ.
- **ਮੁਖਤਿਆਰ-ਏ-ਆਮ (GPA) / ਕੰਪਨੀ ਪ੍ਰਤੀਨਿਧੀ:**

  - ਰਜਿਸਟਰਡ ਜਾਂ ਨੋਟਰਾਈਜ਼ਡ ਪਾਵਰ ਆਫ ਅਟਾਰਨੀ / ਬੋਰਡ ਮਤਾ (\`PENDING LOCAL VERIFICATION\` ਕਿ ਸਥਾਨਕ ਅਦਾਲਤ ਰਜਿਸਟਰਡ GPA ਦੀ ਮੰਗ ਕਰਦੀ ਹੈ ਜਾਂ ਨਹੀਂ).
- **ਕਾਨੂੰਨੀ ਵਾਰਸ (ਮਾਲਕ ਦੀ ਮੌਤ ਦੀ ਸੂਰਤ ਵਿੱਚ):**

  - ਮੌਤ ਦਾ ਸਰਟੀਫਿਕੇਟ, ਵਾਰਸਾਂ ਦਾ ਸਬੂਤ ਅਤੇ ਹੋਰ ਵਾਰਸਾਂ ਦੇ NOC ਹਲਫਨਾਮੇ.
- **ਫਾਈਨਾਂਸਰ / ਬੀਮਾ ਕੰਪਨੀ:**

  - ਲੋਨ-ਕਮ-ਹਾਈਪੋਥੀਕੇਸ਼ਨ ਇਕਰਾਰਨਾਮਾ ਜਾਂ ਸਬ੍ਰੋਗੇਸ਼ਨ ਪੱਤਰ ਅਤੇ ਅਧਿਕਾਰ ਪੱਤਰ.

### ਭਾਗ J: ਨਮੂਨਾ 1 — ਧਾਰਾ 497 / 503 BNSS 2023 ਅਧੀਨ ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀ

> **ਕਾਲਪਨਿਕ ਵਿਦਿਅਕ ਨਮੂਨਾ · FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਅਦਾਲਤ ਵਿੱਚ ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਹੀਂ)**
> *ਹੇਠਾਂ ਦਿੱਤੇ ਸਾਰੇ ਨਾਮ, FIR ਨੰਬਰ, ਵਾਹਨ ਨੰਬਰ ਅਤੇ ਮਿਤੀਆਂ ਸਿਰਫ ਵਿਦਿਅਕ ਸਿਖਲਾਈ ਲਈ ਕਾਲਪਨਿਕ ਹਨ.*

**ਅਦਾਲਤ ਸ੍ਰੀਮਾਨ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ ਫਸਟ ਕਲਾਸ / ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ, ਸੁਨਾਮ (ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ, ਪੰਜਾਬ)**
*(ਨੋਟ: NDPS ਐਕਟ ਮਾਮਲਿਆਂ ਲਈ ਅਦਾਲਤ ਸ੍ਰੀਮਾਨ ਸਪੈਸ਼ਲ ਜੱਜ (NDPS), ਸੰਗਰੂਰ ਲਿਖਿਆ ਜਾਵੇਗਾ.)*

**ਫੁਟਕਲ ਅਰਜ਼ੀ ਨੰ. [FICTIONAL-01] ਸਾਲ 2026**
**FIR ਨੰ. [FICTIONAL-104] ਮਿਤੀ [12.08.2026]**
**ਅਧੀਨ ਧਾਰਾਵਾਂ: [ਲਾਗੂ BNS / ਵਿਸ਼ੇਸ਼ ਐਕਟ ਧਾਰਾਵਾਂ]**
**ਥਾਣਾ: [ਕਾਲਪਨਿਕ ਥਾਣਾ ਸਿਟੀ ਸੁਨਾਮ], ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ**

**ਮਾਮਲਾ:**
**[ਕਾਲਪਨਿਕ ਅਰਜ਼ੀਦਾਤਾ: ਹਰਪ੍ਰੀਤ ਸਿੰਘ]**, ਪੁੱਤਰ [ਕਾਲਪਨਿਕ ਪਿਤਾ ਦਾ ਨਾਮ], ਵਾਸੀ [ਕਾਲਪਨਿਕ ਪਿੰਡ/ਵਾਰਡ, ਤਹਿਸੀਲ ਸੁਨਾਮ, ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ, ਪੰਜਾਬ].
... **ਅਰਜ਼ੀਦਾਤਾ (ਰਜਿਸਟਰਡ ਮਾਲਕ)**

**ਬਨਾਮ**

**ਪੰਜਾਬ ਰਾਜ** ਰਾਹੀਂ ਮੁੱਖ ਥਾਣਾ ਅਫਸਰ (SHO), ਥਾਣਾ [ਕਾਲਪਨਿਕ ਥਾਣਾ ਸਿਟੀ ਸੁਨਾਮ], ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ.
... **ਪ੍ਰਤੀਵਾਦੀ**

**ਧਾਰਾ 497 ਅਤੇ 503 ਭਾਰਤੀ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 (ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 451 ਅਤੇ 457 CrPC, 1973) ਅਧੀਨ ਜ਼ਬਤ ਕੀਤੇ ਵਾਹਨ ਦੀ ਸਪੁਰਦਾਰੀ ਤੇ ਰਿਹਾਈ ਲਈ ਅਰਜ਼ੀ.**

**ਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ ਕਿ:**

1. ਉਪਰੋਕਤ FIR ਨੰ. [FICTIONAL-104] ਮਿਤੀ [12.08.2026], ਥਾਣਾ [ਕਾਲਪਨਿਕ ਥਾਣਾ ਸਿਟੀ ਸੁਨਾਮ] ਵਿੱਚ ਪੁਲਿਸ ਵੱਲੋਂ ਹੇਠ ਲਿਖਿਆ ਵਾਹਨ ਜ਼ਬਤ ਕੀਤਾ ਗਿਆ ਹੈ:

   - **ਮਾਡਲ:** [ਕਾਲਪਨਿਕ ਕਾਰ ਮਾਡਲ]
   - **ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ:** [PB-13-XX-0000 — FICTIONAL]
   - **ਚੈਸੀ ਨੰਬਰ:** [FICTIONAL-CHASSIS-0001]
   - **ਇੰਜਣ ਨੰਬਰ:** [FICTIONAL-ENGINE-0001]
2. ਅਰਜ਼ੀਦਾਤਾ ਉਕਤ ਵਾਹਨ ਦਾ ਕਾਨੂੰਨੀ ਅਤੇ ਇਕਲੌਤਾ ਰਜਿਸਟਰਡ ਮਾਲਕ ਹੈ. RC ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ **ਨੱਥੀ A-1** ਵਜੋਂ ਲਗਾਈ ਗਈ ਹੈ (ਅਸਲ ਸੁਣਵਾਈ ਸਮੇਂ ਪੇਸ਼ ਕੀਤੀ ਜਾਵੇਗੀ).
3. ਉਕਤ ਵਾਹਨ ਥਾਣੇ ਦੇ ਖੁੱਲ੍ਹੇ ਵਿਹੜੇ ਵਿੱਚ ਖੜ੍ਹਾ ਹੈ ਅਤੇ ਧੁੱਪ, ਮੀਂਹ ਤੇ ਜੰਗਾਲ ਕਾਰਨ ਖਰਾਬ ਹੋ ਰਿਹਾ ਹੈ.
4. ਧਾਰਾ 497 BNSS 2023 ਅਤੇ *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283 ਦੇ ਸਿਧਾਂਤਾਂ ਅਨੁਸਾਰ ਬਿਆਨ, ਫੋਟੋਗ੍ਰਾਫੀ ਅਤੇ ਵੀਡੀਓਗ੍ਰਾਫੀ ਤਿਆਰ ਕਰਨ ਉਪਰੰਤ ਵਾਹਨ ਨੂੰ ਥਾਣੇ ਵਿੱਚ ਰੋਕ ਕੇ ਰੱਖਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ.
5. *(ਜੇ NDPS ਤੀਜੀ-ਧਿਰ ਬੇਕਸੂਰ ਮਾਲਕ ਦਾ ਮਾਮਲਾ ਹੋਵੇ:)* ਅਰਜ਼ੀਦਾਤਾ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦੋਸ਼ੀ ਨਹੀਂ ਹੈ ਅਤੇ ਉਸਦੀ ਕੋਈ ਜਾਣਕਾਰੀ ਜਾਂ ਮਿਲੀਭੁਗਤ ਨਹੀਂ ਸੀ; ਉਹ NDPS ਐਕਟ ਦੀ ਧਾਰਾ 60(3) ਅਤੇ *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`) ਤੇ *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) ਅਨੁਸਾਰ ਅੰਤਰਿਮ ਸਪੁਰਦਾਰੀ ਦਾ ਹੱਕਦਾਰ ਹੈ.
6. ਦਸਤਾਵੇਜ਼ੀ ਚੈੱਕਲਿਸਟ:

   - **ਨੱਥੀ A-1:** RC ਦੀ ਕਾਪੀ.
   - **ਨੱਥੀ A-2:** ਮੋਟਰ ਬੀਮਾ ਪਾਲਿਸੀ ਦੀ ਕਾਪੀ (ਜਾਂ ਤੁਰੰਤ ਨਵੀਨੀਕਰਨ ਦਾ ਵਚਨ).
   - **ਨੱਥੀ A-3:** ਅਰਜ਼ੀਦਾਤਾ ਦਾ ਸਰਕਾਰੀ ਪਛਾਣ ਪੱਤਰ (\`[Identity Proof / Aadhaar Redacted]\`).
   - **ਨੱਥੀ A-4:** ਹਾਈਪੋਥੀਕੇਸ਼ਨ NOC / ਲੋਨ-ਮੁਕਤ ਹੋਣ ਦਾ ਵੇਰਵਾ.
7. ਅਰਜ਼ੀਦਾਤਾ ਅਦਾਲਤ ਦੀਆਂ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਮੰਨਣ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ:

   - ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਅਦਾਲਤ ਦੀ ਆਗਿਆ ਤੋਂ ਬਿਨਾਂ ਵਾਹਨ ਨਹੀਂ ਵੇਚੇਗਾ, ਤਬਦੀਲ ਨਹੀਂ ਕਰੇਗਾ ਜਾਂ ਗਿਰਵੀ ਨਹੀਂ ਰੱਖੇਗਾ.
   - ਵਾਹਨ ਦਾ ਰੰਗ, ਇੰਜਣ, ਚੈਸੀ ਜਾਂ ਪਛਾਣ ਨਹੀਂ ਬਦਲੇਗਾ.
   - ਵਾਹਨ ਦੀ ਵਰਤੋਂ ਕਿਸੇ ਗੈਰ-ਕਾਨੂੰਨੀ ਕੰਮ ਲਈ ਨਹੀਂ ਕਰੇਗਾ.
   - ਅਦਾਲਤ ਦੇ ਹੁਕਮ ਤੇ ਆਪਣੇ ਖਰਚੇ ਤੇ ਵਾਹਨ ਪੇਸ਼ ਕਰੇਗਾ ਅਤੇ ਤਸੱਲੀਬਖਸ਼ ਸਪੁਰਦਾਰੀਨਾਮਾ ਤੇ ਜ਼ਮਾਨਤੀ ਦੇਵੇਗਾ.

**ਪ੍ਰਾਰਥਨਾ:**
ਬੇਨਤੀ ਹੈ ਕਿ ਸਬੰਧਤ ਥਾਣੇ ਤੋਂ ਰਿਪੋਰਟ ਤਲਬ ਕਰਕੇ ਵਾਹਨ ਨੰ. [PB-13-XX-0000 — FICTIONAL] ਨੂੰ ਅਰਜ਼ੀਦਾਤਾ ਦੇ ਹੱਕ ਵਿੱਚ ਸਪੁਰਦਾਰੀ ਤੇ ਰਿਹਾਅ ਕਰਨ ਦਾ ਹੁਕਮ ਪਾਸ ਕੀਤਾ ਜਾਵੇ.

**ਸਥਾਨ:** ਸੁਨਾਮ, ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ · **ਮਿਤੀ:** [ਕਾਲਪਨਿਕ ਮਿਤੀ]
**ਅਰਜ਼ੀਦਾਤਾ** (ਰਾਹੀਂ ਵਕੀਲ [ਕਾਲਪਨਿਕ ਵਕੀਲ], ਤਸਦੀਕਸ਼ੁਦਾ ਹਲਫਨਾਮੇ ਸਮੇਤ)

### ਭਾਗ K: ਨਮੂਨਾ 2 — ਸਪੁਰਦਾਰੀਨਾਮਾ ਬਾਂਡ, ਜ਼ਮਾਨਤੀ ਹਲਫਨਾਮਾ ਅਤੇ ਪੁਲਿਸ ਰਿਪੋਰਟ ਜਾਂਚ ਸੂਚੀ

> **ਕਾਲਪਨਿਕ ਵਿਦਿਅਕ ਨਮੂਨਾ · FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਅਦਾਲਤ ਵਿੱਚ ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਹੀਂ)**
> *ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੇ ਅਸਲ ਬਾਂਡ ਫਾਰਮੈਟ ਅਤੇ ਜ਼ਮਾਨਤ ਦਸਤਾਵੇਜ਼ ਰਵਾਇਤਾਂ ਲਈ \`PENDING LOCAL VERIFICATION\`.*

#### ਭਾਗ 1: ਸਪੁਰਦਾਰੀਨਾਮਾ (Supurdarinama Bond) ਦਾ ਖਰੜਾ

- **ਅਦਾਲਤ:** ਸ੍ਰੀਮਾਨ [JMIC / CJM / ਸਪੈਸ਼ਲ ਜੱਜ], [ਸੁਨਾਮ / ਸੰਗਰੂਰ].
- **ਮੁਕੱਦਮਾ ਹਵਾਲਾ:** ਰਾਜ ਬਨਾਮ [ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ] · FIR ਨੰ. [FICTIONAL-104] ਮਿਤੀ [12.08.2026], ਥਾਣਾ [ਕਾਲਪਨਿਕ ਥਾਣਾ ਸਿਟੀ ਸੁਨਾਮ].
- **ਵਚਨਨਾਮਾ:** ਮੈਂ [ਕਾਲਪਨਿਕ ਅਰਜ਼ੀਦਾਤਾ], ਪੁੱਤਰ [ਕਾਲਪਨਿਕ ਪਿਤਾ], ਵਾਸੀ [ਕਾਲਪਨਿਕ ਪਤਾ], ਅਦਾਲਤ ਦੇ ਹੁਕਮ ਮਿਤੀ [ਕਾਲਪਨਿਕ ਮਿਤੀ] ਅਧੀਨ ਵਾਹਨ [PB-13-XX-0000 — FICTIONAL] (ਚੈਸੀ [FICTIONAL-CHASSIS-0001], ਇੰਜਣ [FICTIONAL-ENGINE-0001]) ਦੀ ਸਪੁਰਦਾਰੀ ਪ੍ਰਾਪਤ ਕਰਦੇ ਹੋਏ ਪੰਜਾਬ ਰਾਜ ਪ੍ਰਤੀ [ਕਾਲਪਨਿਕ ਰਕਮ] ਰੁਪਏ ਦਾ ਬਾਂਡ ਭਰਦਾ ਹਾਂ ਕਿ ਮੈਂ ਵਾਹਨ ਸੁਰੱਖਿਅਤ ਰੱਖਾਂਗਾ, ਬਿਨਾਂ ਆਗਿਆ ਨਹੀਂ ਵੇਚਾਂਗਾ, ਰੰਗ-ਰੂਪ ਨਹੀਂ ਬਦਲਾਂਗਾ ਅਤੇ ਹੁਕਮ ਹੋਣ ਤੇ ਪੇਸ਼ ਕਰਾਂਗਾ. ਉਲੰਘਣਾ ਦੀ ਸੂਰਤ ਵਿੱਚ ਉਕਤ ਰਕਮ ਪੰਜਾਬ ਰਾਜ ਦੇ ਹੱਕ ਵਿੱਚ ਜ਼ਬਤ ਹੋਣ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਮੇਰੀ ਹੋਵੇਗੀ.

#### ਭਾਗ 2: ਸਮਰੱਥ ਜ਼ਮਾਨਤੀ (Solvent Surety) ਬਾਂਡ ਅਤੇ ਹਲਫਨਾਮਾ ਸਾਰ

- **ਜ਼ਮਾਨਤੀ ਵੇਰਵਾ:** ਮੈਂ [ਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤੀ], ਪੁੱਤਰ [ਕਾਲਪਨਿਕ ਪਿਤਾ], ਵਾਸੀ [ਕਾਲਪਨਿਕ ਪਤਾ], ਪਛਾਣ ਪੱਤਰ \`[Identity Proof / Aadhaar Redacted]\`, ਉਪਰੋਕਤ ਸਪੁਰਦਾਰ ਲਈ [ਕਾਲਪਨਿਕ ਰਕਮ] ਰੁਪਏ ਦਾ ਸਮਰੱਥ ਜ਼ਮਾਨਤੀ ਬਣਦਾ ਹਾਂ.
- **ਜਾਇਦਾਦ / ਸਮਰੱਥਾ ਸਬੂਤ:** ਮੇਰੇ ਕੋਲ [ਕਾਲਪਨਿਕ ਜਮ੍ਹਾਂਬੰਦੀ / ਜਾਇਦਾਦ ਹਵਾਲਾ — \`PENDING LOCAL VERIFICATION\`] ਅਨੁਸਾਰ ਢੁਕਵੀਂ ਜਾਇਦਾਦ ਹੈ. ਜੇਕਰ ਸਪੁਰਦਾਰ ਸ਼ਰਤਾਂ ਦੀ ਉਲੰਘਣਾ ਕਰਦਾ ਹੈ, ਤਾਂ ਮੈਂ ਉਕਤ ਰਕਮ ਪੰਜਾਬ ਰਾਜ ਨੂੰ ਅਦਾ ਕਰਨ ਦਾ ਪਾਬੰਦ ਹੋਵਾਂਗਾ.

#### ਭਾਗ 3: MHC / IO ਪੁਲਿਸ ਰਿਪੋਰਟ ਜਾਂਚ ਸੂਚੀ (ਵਕੀਲਾਂ ਲਈ)

- **ਨੰਬਰਾਂ ਦਾ ਮੇਲ:** ਕੀ ਰਿਪੋਰਟ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ, ਇੰਜਣ ਅਤੇ ਚੈਸੀ ਨੰਬਰ RC ਅਤੇ ਜ਼ਬਤੀ ਫਰਦ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਮੇਲ ਖਾਂਦੇ ਹਨ?
- **ਮਾਲਖਾਨਾ ਪੁਸ਼ਟੀ:** ਕੀ ਵਾਹਨ ਦੇ ਮਾਲਖਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਦਰਜ ਹੈ (\`PENDING LOCAL VERIFICATION\` ਰਜਿਸਟਰ ਨੰ. 19 ਕਾਲਮਾਂ ਲਈ)?
- **ਤਫਤੀਸ਼ੀ ਲੋੜ:** ਕੀ IO ਨੇ ਲਿਖਿਆ ਹੈ ਕਿ ਵਾਹਨ ਦੀ ਤਫਤੀਸ਼ ਲਈ ਹੋਰ ਲੋੜ ਨਹੀਂ, ਜਾਂ ਕੋਈ ਠੋਸ FSL/ਮਕੈਨੀਕਲ ਜਾਂਚ ਬਕਾਇਆ ਦੱਸੀ ਹੈ?
- **ਹੋਰ FIR ਜਾਂਚ:** ਕੀ ਵਾਹਨ ਕਿਸੇ ਹੋਰ ਮੁਕੱਦਮੇ ਵਿੱਚ ਸ਼ਾਮਲ ਜਾਂ ਚੋਰੀ ਦਾ ਤਾਂ ਨਹੀਂ?
- **ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਇਤਰਾਜ਼:** ਕੀ ਰਿਪੋਰਟ ਗਲਤ ਢੰਗ ਨਾਲ ਇਹ ਦਾਅਵਾ ਕਰਦੀ ਹੈ ਕਿ Drug Disposal Committee ਕਾਰਨ ਅਦਾਲਤ ਸਪੁਰਦਾਰੀ ਨਹੀਂ ਦੇ ਸਕਦੀ?
- **ਟੈਂਪਰਿੰਗ ਚੇਤਾਵਨੀ:** ਕੀ ਇੰਜਣ/ਚੈਸੀ ਨੰਬਰ ਮਿਟਾਏ ਜਾਣ ਦਾ ਦੋਸ਼ ਹੈ?

## ਲੈਵਲ 4 — ਪ੍ਰੈਕਟਿਸਿੰਗ ਵਕੀਲ (ਅਦਾਲਤੀ ਬਹਿਸ, ਇਤਰਾਜ਼ ਅਤੇ ਉਪਾਅ)

### ਭਾਗ L: ਸਰਕਾਰੀ ਵਕੀਲ / ਪੁਲਿਸ ਦੇ ਆਮ ਇਤਰਾਜ਼ ਅਤੇ ਢੁਕਵੇਂ ਜਵਾਬ

- **ਇਤਰਾਜ਼ 1: "ਵਾਹਨ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਹੈ ਅਤੇ ਮੁਕੱਦਮੇ ਵਿੱਚ ਪੇਸ਼ ਕਰਨ ਲਈ ਜ਼ਰੂਰੀ ਹੈ."**

  - **ਜਵਾਬ:** ਧਾਰਾ 497 BNSS 2023 (14 ਦਿਨਾਂ ਵਿੱਚ ਬਿਆਨ/ਫੋਟੋ/ਵੀਡੀਓ ਅਤੇ 30 ਦਿਨਾਂ ਵਿੱਚ ਨਿਪਟਾਰਾ — \`VERIFICATION PENDING\` ਹੂਬਹੂ ਪਾਠ ਲਈ) ਅਤੇ *Sunderbhai Ambalal Desai*, (2002) 10 SCC 283 ਦਾ ਹਵਾਲਾ ਦਿਓ. ਫੋਟੋ/ਵੀਡੀਓ ਪੰਚਨਾਮੇ ਤੋਂ ਬਾਅਦ ਵਾਹਨ ਨੂੰ ਥਾਣੇ ਵਿੱਚ ਗਲਣ-ਸੜਨ ਲਈ ਰੱਖਣਾ ਗੈਰ-ਜ਼ਰੂਰੀ ਹੈ.
- **ਇਤਰਾਜ਼ 2: "NDPS ਮਾਮਲੇ ਵਿੱਚ 2022 ਨਿਯਮਾਂ ਅਧੀਨ ਸਿਰਫ Drug Disposal Committee ਕੋਲ ਅਧਿਕਾਰ ਹੈ."**

  - **ਜਵਾਬ:** *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`), *Tarun Kumar Majhi* (03.03.2025) ਅਤੇ *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) ਪੇਸ਼ ਕਰੋ. ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਸਪੱਸ਼ਟ ਕੀਤਾ ਹੈ ਕਿ 2022 ਦੇ ਅਧੀਨ ਨਿਯਮ ਮੂਲ NDPS ਐਕਟ (ਧਾਰਾ 60(3) ਅਤੇ 63) ਅਤੇ ਧਾਰਾ 497/503 BNSS (451/457 CrPC) ਅਧੀਨ ਅਦਾਲਤ ਦੀ ਸ਼ਕਤੀ ਨੂੰ ਖਤਮ ਨਹੀਂ ਕਰ ਸਕਦੇ.
- **ਇਤਰਾਜ਼ 3: "ਵਾਹਨ ਦੁਬਾਰਾ ਅਪਰਾਧ ਵਿੱਚ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ."**

  - **ਜਵਾਬ:** ਸਿਰਫ ਸ਼ੱਕ ਦੇ ਆਧਾਰ ਤੇ ਜਾਇਦਾਦ ਬਰਬਾਦ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ; ਸਖਤ ਵਚਨਨਾਮੇ, ਸਮਰੱਥ ਜ਼ਮਾਨਤੀ ਅਤੇ ਦੁਬਾਰਾ ਵਰਤੋਂ ਤੇ ਸਪੁਰਦਾਰੀ ਰੱਦ ਕਰਨ ਦੀ ਸ਼ਰਤ ਕਾਫੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ.
- **ਇਤਰਾਜ਼ 4: "ਅਰਜ਼ੀਦਾਤਾ RC ਵਿੱਚ ਰਜਿਸਟਰਡ ਮਾਲਕ ਨਹੀਂ ਹੈ."**

  - **ਜਵਾਬ:** ਅਦਾਲਤਾਂ RC ਮਾਲਕ ਨੂੰ ਤਰਜੀਹ ਦਿੰਦੀਆਂ ਹਨ. ਅਣ-ਰਜਿਸਟਰਡ ਖਰੀਦ ਦੀ ਸੂਰਤ ਵਿੱਚ ਰਜਿਸਟਰਡ ਮਾਲਕ ਦੀ NOC ਜਾਂ ਠੋਸ ਵਿਕਰੀ ਸਬੂਤ ਪੇਸ਼ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੁੰਦਾ ਹੈ.
- **ਇਤਰਾਜ਼ 5: "ਇੰਜਣ/ਚੈਸੀ ਨੰਬਰ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ ਜਾਂ ਬੀਮਾ ਖਤਮ ਹੈ."**

  - **ਜਵਾਬ:** ਮੇਲ ਨਾ ਖਾਣ ਤੇ ਸਾਂਝੀ RTO/ਮਕੈਨੀਕਲ ਜਾਂਚ ਮੰਗੋ. ਬੀਮਾ ਖਤਮ ਹੋਣ ਤੇ ਧਾਰਾ 146 MVA ਅਧੀਨ ਰਿਹਾਈ ਤੁਰੰਤ ਬਾਅਦ ਬੀਮਾ ਕਰਵਾਉਣ ਦਾ ਲਿਖਤੀ ਵਚਨ ਦਿਓ.

### ਭਾਗ M: ਅਰਜ਼ੀ ਰੱਦ ਹੋਣ ਜਾਂ ਸਖਤ ਸ਼ਰਤਾਂ ਨੂੰ ਚੁਣੌਤੀ ਦੇਣਾ

- **ਰਿਵੀਜ਼ਨ ਅਧਿਕਾਰ ਖੇਤਰ:** ਸਪੁਰਦਾਰੀ ਰੱਦ ਹੋਣ ਜਾਂ ਅਣਉਚਿਤ/ਭਾਰੀ ਸ਼ਰਤਾਂ (ਜਿਵੇਂ ਅਸਮਰੱਥ ਨਕਦ ਜਮ੍ਹਾਂ ਜਾਂ ਬੈਂਕ ਗਾਰੰਟੀ) ਵਿਰੁੱਧ ਸੈਸ਼ਨਜ਼ ਜੱਜ, ਸੰਗਰੂਰ ਜਾਂ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਕ੍ਰਿਮੀਨਲ ਰਿਵੀਜ਼ਨ (ਧਾਰਾ 438 / 442 BNSS 2023; ਪੁਰਾਣੀ ਧਾਰਾ 397 / 401 CrPC) ਜਾਂ ਅੰਤਿਮ/ਅੰਤਰਿਮ ਹੁਕਮ ਵਿਵਾਦ ਦੀ ਸੂਰਤ ਵਿੱਚ ਧਾਰਾ 528 BNSS 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 482 CrPC) ਅਧੀਨ ਚੁਣੌਤੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਸ਼ਰਤਾਂ ਵਿੱਚ ਸੋਧ (Modification):** ਬਹੁਤ ਜ਼ਿਆਦਾ ਬਾਂਡ ਜਾਂ ਬੈਂਕ ਗਾਰੰਟੀ ਹੋਣ ਤੇ ਵਾਹਨ ਦੀ ਬੀਮਾ IDV/ਮੁੱਲਾਂਕਣ ਰਿਪੋਰਟ ਨਾਲ ਸ਼ਰਤ ਸੋਧਣ ਦੀ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ.

### ਭਾਗ N: ਮਾਲਖਾਨਾ ਸੰਭਾਲ, ਫੋਟੋ/ਵੀਡੀਓ ਪਾਲਣਾ ਅਤੇ ਰਿਹਾਈ ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਜ਼ਿੰਮੇਵਾਰੀਆਂ

- **ਡਿਲੀਵਰੀ ਤੋਂ ਪਹਿਲਾਂ ਫੋਟੋ/ਵੀਡੀਓ:** ਵਾਹਨ ਦੇ ਅੱਗੇ, ਪਿੱਛੇ, ਨੰਬਰ ਪਲੇਟ, ਚੈਸੀ/ਇੰਜਣ ਨੰਬਰ ਅਤੇ ਹਾਲਤ ਦੀਆਂ ਸਾਫ ਤਸਵੀਰਾਂ/ਵੀਡੀਓ ਪੰਚਨਾਮੇ ਨਾਲ ਰਿਕਾਰਡ ਤੇ ਰੱਖੋ.
- **ਸਪੁਰਦਾਰ ਦੀ ਕਾਨੂੰਨੀ ਜ਼ਿੰਮੇਵਾਰੀ:** ਸਪੁਰਦਾਰ ਅਦਾਲਤ ਦੇ ਅਮਾਨਤਦਾਰ (custodian) ਵਜੋਂ ਵਾਹਨ ਰੱਖਦਾ ਹੈ. ਬਿਨਾਂ ਆਗਿਆ ਵੇਚਣਾ, ਰੰਗ ਬਦਲਣਾ ਜਾਂ ਗਵਾਹੀ ਸਮੇਂ ਪੇਸ਼ ਨਾ ਕਰਨਾ ਬਾਂਡ ਜ਼ਬਤੀ (ਅਧਿਆਏ XXXV BNSS / ਪੁਰਾਣੀ ਧਾਰਾ 446 CrPC — \`VERIFICATION PENDING\`) ਦਾ ਕਾਰਨ ਬਣਦਾ ਹੈ.
- **ਬਾਂਡ ਤੋਂ ਮੁਕਤੀ:** ਮੁਕੱਦਮਾ ਖਤਮ ਹੋਣ ਤੇ ਧਾਰਾ 498 BNSS 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 452 CrPC) ਅਧੀਨ ਸਪੁਰਦਾਰੀ ਨੂੰ ਪੱਕਾ ਕਰਵਾ ਕੇ ਬਾਂਡ ਅਤੇ ਜ਼ਮਾਨਤੀ ਨੂੰ ਮੁਕਤ ਕਰਵਾਓ.

## ਲੈਵਲ 5 — ਉੱਨਤ ਖੋਜ (ਨਿਆਂ-ਸ਼ਾਸਤਰ, ਮੈਟਾਡਾਟਾ ਆਡਿਟ ਅਤੇ ਖੋਜ ਨੁਕਤੇ)

### ਭਾਗ O: ਪ੍ਰਮੁੱਖ ਸੁਪਰੀਮ ਕੋਰਟ ਫੈਸਲੇ ਅਤੇ §9 ਮੈਟਾਡਾਟਾ ਆਡਿਟ

1. ***Sunderbhai Ambalal Desai v. State of Gujarat***

   - **ਹਵਾਲਾ:** \`(2002) 10 SCC 283\` · \`[2002] Supp. 3 SCR 39\` (ਅਧਿਕਾਰਤ \`api.sci.gov.in\` PDFs ਵਿੱਚ ਹਵਾਲੇ ਰਾਹੀਂ ਪੁਸ਼ਟੀਸ਼ੁਦਾ; 2002 ਦੀ ਸਿੱਧੀ ਅਸਲ PDF \`VERIFICATION PENDING — official primary source retrieval pending\`).
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** ਜ਼ਬਤ ਵਾਹਨਾਂ ਨੂੰ ਥਾਣਿਆਂ ਵਿੱਚ ਲੰਬੇ ਸਮੇਂ ਤੱਕ ਰੱਖਣਾ ਵਿਅਰਥ ਹੈ; ਪੰਚਨਾਮਾ, ਫੋਟੋਆਂ ਅਤੇ ਢੁਕਵੇਂ ਬਾਂਡ ਤੇ ਜਲਦੀ ਰਿਹਾਈ ਕੀਤੀ ਜਾਵੇ.
2. ***General Insurance Council & Ors. v. State of Andhra Pradesh***

   - **ਹਵਾਲਾ ਅਤੇ ਮੈਟਾਡਾਟਾ:** \`(2010) 6 SCC 768\` · Writ Petition (C) No. 14 of 2008 · ਮਿਤੀ \`19 ਅਪ੍ਰੈਲ 2010\` · ਲੇਖਕ: ਮਾਨਯੋਗ ਜਸਟਿਸ ਦੀਪਕ ਵਰਮਾ (ਪੂਰਾ ਬੈਂਚ ਆਡਿਟ: \`VERIFICATION PENDING\`).
   - **ਅਧਿਕਾਰਤ URL:** \`https://api.sci.gov.in/jonew/judis/36239.pdf\`.
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** *Sunderbhai* ਦੇ ਨਿਰਦੇਸ਼ਾਂ ਨੂੰ ਅੱਗੇ ਵਧਾਉਂਦੇ ਹੋਏ ਮਾਲਕਾਂ ਅਤੇ ਬੀਮਾ ਕੰਪਨੀਆਂ ਲਈ ਜ਼ਬਤ/ਬਰਾਮਦ ਵਾਹਨਾਂ ਦੀ ਰਿਹਾਈ ਸਬੰਧੀ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਜਾਰੀ ਕੀਤੇ.
3. ***Sainaba v. State of Kerala and Another***

   - **ਹਵਾਲਾ:** \`2022 SCC OnLine SC 1784\` (*Bishwajit Dey* ਅਧਿਕਾਰਤ PDF ਦੇ ਪੈਰਾ 33 ਵਿੱਚ (*Sainaba* ਦੇ ਪੈਰਾ 6 ਦੇ ਹਵਾਲੇ ਵਜੋਂ) ਪੁਸ਼ਟੀਸ਼ੁਦਾ; ਸਿੱਧੀ 2022 PDF \`VERIFICATION PENDING — official primary source retrieval pending\`).
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** NDPS ਮੁਕੱਦਮੇ ਵਿੱਚ ਢੁਕਵੀਆਂ ਸ਼ਰਤਾਂ ਤੇ ਵਾਹਨ ਦੀ ਅੰਤਰਿਮ ਰਿਹਾਈ ਦੀ ਇਜਾਜ਼ਤ ਦਿੱਤੀ.
4. ***Bishwajit Dey v. The State of Assam***

   - **ਹਵਾਲਾ ਅਤੇ ਮੈਟਾਡਾਟਾ:** Neutral Citation \`2025 INSC 32\` · Criminal Appeal No. 87 of 2025 (SLP (Crl.) No. 13370 of 2024) · ਮਿਤੀ \`07 ਜਨਵਰੀ 2025\` · ਲੇਖਕ: ਮਾਨਯੋਗ ਜਸਟਿਸ ਮਨਮੋਹਨ (ਸਹਿ-ਜੱਜ ਆਡਿਟ: \`VERIFICATION PENDING\`).
   - **ਅਧਿਕਾਰਤ URL:** \`https://api.sci.gov.in/supremecourt/2024/19464/19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf\`.
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** NDPS ਐਕਟ ਵਿੱਚ ਅੰਤਰਿਮ ਰਿਹਾਈ ਤੇ ਕੋਈ ਰੋਕ ਨਹੀਂ ਹੈ; ਪੈਰਾ 29–30 ਵਿੱਚ **ਚਾਰ ਸਥਿਤੀਆਂ (four scenarios)** ਦਰਸਾਈਆਂ ਗਈਆਂ ਹਨ ਅਤੇ ਬੇਕਸੂਰ ਤੀਜੀ-ਧਿਰ ਮਾਲਕ ਦੇ ਹੱਕ ਵਿੱਚ ਸਪੁਰਦਾਰੀ ਦਾ ਸਮਰਥਨ ਕੀਤਾ ਗਿਆ ਹੈ.
5. ***Tarun Kumar Majhi v. The State of West Bengal***

   - **ਮੈਟਾਡਾਟਾ:** ਸੁਪਰੀਮ ਕੋਰਟ ਹੁਕਮ ਮਿਤੀ \`03 ਮਾਰਚ 2025\` · ਬੈਂਚ ਵਿੱਚ ਮਾਨਯੋਗ ਜਸਟਿਸ ਦੀਪਾਂਕਰ ਦੱਤਾ ਸ਼ਾਮਲ (ਪੂਰਾ ਬੈਂਚ ਆਡਿਟ: \`VERIFICATION PENDING\`).
   - **ਅਧਿਕਾਰਤ URL:** \`https://api.sci.gov.in/supremecourt/2024/45691/45691_2024_14_36_59720_Order_03-Mar-2025.pdf\`.
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** *Bishwajit Dey* ਦੀ ਪੁਸ਼ਟੀ ਕਰਦੇ ਹੋਏ ਦੋਸ਼-ਮੁਕਤ ਹੋਏ ਮਾਲਕ ਦੇ ਵਾਹਨ ਦੀ ਰਿਹਾਈ ਬਾਰੇ ਰਾਹਤ ਦਿੱਤੀ.
6. ***Denash v. The State of Tamil Nadu***

   - **ਹਵਾਲਾ ਅਤੇ ਮੈਟਾਡਾਟਾ:** Neutral Citation \`2025 INSC 1258\` · ਮਿਤੀ \`27 ਅਕਤੂਬਰ 2025\` · ਬੈਂਚ: ਮਾਨਯੋਗ ਜਸਟਿਸ ਵਿਕਰਮ ਨਾਥ ਅਤੇ ਮਾਨਯੋਗ ਜਸਟਿਸ ਸੰਦੀਪ ਮਹਿਤਾ (ਲੇਖਕ: ਜਸਟਿਸ ਸੰਦੀਪ ਮਹਿਤਾ) · SLP (Crl.) No. 8698 of 2025.
   - **ਅਧਿਕਾਰਤ URL:** \`https://api.sci.gov.in/supremecourt/2025/19950/19950_2025_3_1501_65256_Judgement_27-Oct-2025.pdf\`.
   - **ਮੁੱਖ ਸਿਧਾਂਤ:** ਫੈਸਲਾ ਕੀਤਾ ਕਿ NDPS Disposal Rules, 2022 (ਨਿਯਮ 17, 21, 22 — Drug Disposal Committee) ਮੂਲ NDPS ਐਕਟ (ਧਾਰਾ 60(3), 63) ਅਤੇ ਧਾਰਾ 451/457 CrPC [ਧਾਰਾ 497/503 BNSS] ਤੋਂ ਉੱਪਰ ਨਹੀਂ ਜਾ ਸਕਦੇ; ਅਦਾਲਤ ਕੋਲ ਬੇਕਸੂਰ ਮਾਲਕ ਨੂੰ ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਤੇ ਦੇਣ ਦਾ ਪੂਰਾ ਅਧਿਕਾਰ ਹੈ.
7. **ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੇ ਫੈਸਲੇ:**

   - *Gurbinder Singh @ Shinder v. State of Punjab* ਦਾ ਹਵਾਲਾ *Bishwajit Dey* ਵਿੱਚ ਦਰਜ ਹੈ, ਪਰ ਅਧਿਕਾਰਤ \`highcourtchd.gov.in\` ਜਾਂ \`judgments.ecourts.gov.in\` PDF ਇਸ ਸੈਸ਼ਨ ਵਿੱਚ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਈ. ਸਥਿਤੀ: \`VERIFICATION PENDING — official primary source retrieval pending\`.

### ਭਾਗ P: ਅਣਸੁਲਝੇ ਕਾਨੂੰਨੀ ਅਤੇ ਪ੍ਰਕਿਰਿਆਤਮਕ ਨੁਕਤੇ

- **ਧਾਰਾ 497 BNSS ਦੀਆਂ 14-ਦਿਨ ਅਤੇ 30-ਦਿਨ ਸੀਮਾਵਾਂ:** ਇਹ ਸਮਾਂ-ਸੀਮਾਵਾਂ ਲਾਜ਼ਮੀ (mandatory) ਹਨ ਜਾਂ ਨਿਰਦੇਸ਼ਕ (directory), ਇਸ ਬਾਰੇ ਹਾਈ ਕੋਰਟ/ਸੁਪਰੀਮ ਕੋਰਟ ਦੀ ਵਿਆਖਿਆ ਅਜੇ ਵਿਕਸਿਤ ਹੋ ਰਹੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ FIRs ਅਤੇ ਧਾਰਾ 531 BNSS:** ਪੁਰਾਣੀ FIR ਵਿੱਚ 01.07.2024 ਤੋਂ ਬਾਅਦ ਦਾਇਰ ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀ ਤੇ CrPC ਲਾਗੂ ਹੋਵੇਗਾ ਜਾਂ BNSS, ਇਸ ਬਾਰੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੇ ਬੰਧਨਕਾਰੀ ਫੈਸਲੇ ਦੀ ਜਾਂਚ ਲੋੜੀਂਦੀ ਹੈ (\`VERIFICATION PENDING — official primary source retrieval pending\`).
- **ਧਾਰਾ 497(2) BNSS ਅਧੀਨ ਪੰਜਾਬ ਰਾਜ ਦੇ ਨਿਯਮ:** ਪੰਜਾਬ ਸਰਕਾਰ ਵੱਲੋਂ ਨੋਟੀਫਾਈਡ ਨਿਯਮਾਂ ਦੀ ਤਾਜ਼ਾ ਗਜ਼ਟ ਪੁਸ਼ਟੀ (\`VERIFICATION PENDING — official primary source retrieval pending\`).

### ਭਾਗ Q: ਪ੍ਰੈਕਟਿਸ ਸ਼ਬਦਾਵਲੀ (ਪੰਜਾਬੀ ਗੁਰਮੁਖੀ + ਅੰਗਰੇਜ਼ੀ ਕਾਨੂੰਨੀ ਸ਼ਬਦ)

- **ਸਪੁਰਦਾਰੀ (Supurdari):** ਤਫਤੀਸ਼ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਜ਼ਬਤ ਚੱਲ ਸੰਪੱਤੀ ਦੀ ਅਦਾਲਤ ਵੱਲੋਂ ਦਿੱਤੀ ਅੰਤਰਿਮ ਸੰਭਾਲ.
- **ਸਪੁਰਦਾਰੀਨਾਮਾ (Supurdarinama):** ਵਾਹਨ/ਸਮਾਨ ਸੁਰੱਖਿਅਤ ਰੱਖਣ, ਨਾ ਵੇਚਣ ਅਤੇ ਹੁਕਮ ਤੇ ਪੇਸ਼ ਕਰਨ ਦਾ ਲਿਖਤੀ ਬਾਂਡ.
- **ਰਿਲੀਜ਼ ਰੋਬਕਾਰ (Release Robkar):** ਅਦਾਲਤ ਵੱਲੋਂ ਥਾਣਾ ਮੁਖੀ (SHO) ਨੂੰ ਸੰਪੱਤੀ ਰਿਹਾਅ ਕਰਨ ਲਈ ਭੇਜਿਆ ਰਸਮੀ ਹੁਕਮ.
- **ਮਾਲਖਾਨਾ (Malkhana):** ਥਾਣੇ ਦਾ ਉਹ ਸਟੋਰ ਜਿੱਥੇ ਜ਼ਬਤ ਕੇਸ ਪ੍ਰਾਪਰਟੀ MHC ਦੀ ਨਿਗਰਾਨੀ ਵਿੱਚ ਰੱਖੀ ਜਾਂਦੀ ਹੈ.
- **ਹਾਈਪੋਥੀਕੇਸ਼ਨ (Hypothecation):** ਵਾਹਨ ਦੇ ਲੋਨ ਬਦਲੇ ਬੈਂਕ ਜਾਂ ਫਾਈਨਾਂਸਰ ਦਾ RC ਤੇ ਦਰਜ ਸੁਰੱਖਿਆ ਹੱਕ.
- **ਜ਼ਬਤੀ / ਕਨਫਿਸਕੇਸ਼ਨ (Confiscation):** ਮੁਕੱਦਮੇ ਜਾਂ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਉਪਰੰਤ ਸੰਪੱਤੀ ਦਾ ਰਾਜ ਸਰਕਾਰ ਦੇ ਹੱਕ ਵਿੱਚ ਅੰਤਿਮ ਤੌਰ ਤੇ ਜ਼ਬਤ ਹੋਣਾ.

### ਭਾਗ R: ਮੁੱਖ ਨੁਕਤੇ, ਤਸਦੀਕ ਚੇਤਾਵਨੀਆਂ ਅਤੇ ਸਵੈ-ਜਾਂਚ ਸਵਾਲ

- **ਮੁੱਖ ਨੁਕਤੇ:**

  - ਸਭ ਤੋਂ ਪਹਿਲਾਂ FIR ਦੀ ਮਿਤੀ (ਧਾਰਾ 531 BNSS) ਅਤੇ ਲਾਗੂ ਐਕਟ (BNS / NDPS / Punjab Excise) ਚੈੱਕ ਕਰੋ.
  - NDPS ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਵਿੱਚ *Bishwajit Dey* (\`2025 INSC 32\`) ਅਤੇ *Denash* (\`2025 INSC 1258\`) Drug Disposal Committee ਵਾਲੇ ਇਤਰਾਜ਼ ਦਾ ਸਿੱਧਾ ਕਾਨੂੰਨੀ ਜਵਾਬ ਹਨ.
- **ਪ੍ਰਕਾਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਲਾਜ਼ਮੀ ਤਸਦੀਕ:** BNSS ਧਾਰਾਵਾਂ 497, 498, 503, 504, 505, 531, ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ ਧਾਰਾ 78(2), ਅਤੇ ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀਆਂ ਸਥਾਨਕ ਡੈਸਕ ਰਵਾਇਤਾਂ (\`PENDING LOCAL VERIFICATION\`) ਦੀ ਅਧਿਕਾਰਤ ਪੁਸ਼ਟੀ ਕਰੋ.
- **ਸਵੈ-ਜਾਂਚ ਸਵਾਲ:**

  1. ਜੇ ਸੰਗਰੂਰ ਵਿੱਚ ਕਿਸੇ ਕਿਸਾਨ ਦਾ ਟਰੈਕਟਰ ਡਰਾਈਵਰ ਵੱਲੋਂ NDPS ਕੇਸ ਵਿੱਚ ਫੜੇ ਜਾਣ ਤੇ ਜ਼ਬਤ ਹੁੰਦਾ ਹੈ ਅਤੇ ਸਰਕਾਰੀ ਵਕੀਲ 2022 ਦੇ ਨਿਯਮਾਂ ਦਾ ਹਵਾਲਾ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਕਿਹੜੇ ਦੋ 2025 ਦੇ ਸੁਪਰੀਮ ਕੋਰਟ ਫੈਸਲੇ ਬਚਾਅ ਵਿੱਚ ਪੇਸ਼ ਕੀਤੇ ਜਾਣਗੇ?
  2. ਬਹਿਸ ਤੋਂ ਪਹਿਲਾਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਵਿੱਚ ਇੰਜਣ/ਚੈਸੀ ਨੰਬਰ ਅਤੇ ਤਫਤੀਸ਼ੀ ਲੋੜ ਦੀ ਜਾਂਚ ਕਿਉਂ ਲਾਜ਼ਮੀ ਹੈ?`,
        contentHi: `# ज़ब्त वाहनों और केस प्रॉपर्टी की सुपुर्दगी पर रिहाई (धारा 497 और 503 BNSS 2023)

- **अनुवाद नोट:** शैक्षणिक अनुवाद (Educational Translation — Hindi / Devanagari)।
- **अध्याय की स्थिति:** \`Draft — Legal Verification Pending\` (कानूनी सत्यापन लंबित)।
- **लागू कानून:** धारा 497 और 503 BNSS 2023 (पुरानी धाराएं 451 और 457 CrPC 1973); 01.07.2024 से पूर्व की कार्यवाहियों के लिए धारा 531 BNSS 2023।
- **न्यायालय अधिकार क्षेत्र:** जिला न्यायालय संगरूर और उप-मंडल न्यायालय सुनाम (पंजाब), पंजाब एवं हरियाणा उच्च न्यायालय के अधीक्षण में।

## लेवल 1 — प्रारंभिक (मूल सिद्धांत और सरल परिचय)

### भाग A: पाठ की स्थिति, विवरण और कार्यक्षेत्र

- **स्थिति लेबल:** \`Draft — Legal Verification Pending\`
- **शैक्षणिक कार्यक्षेत्र:** यह अध्याय आपराधिक अन्वेषण (investigation), जांच (inquiry) या विचारण (trial) के दौरान पुलिस द्वारा ज़ब्त मोटर वाहनों और चल केस प्रॉपर्टी की अंतरिम सुपुर्दगी (Supurdari) की व्यावहारिक व वैधानिक प्रक्रिया समझाता है।
- **सीमा सूचना:** जिन वैधानिक धाराओं का मूल अंग्रेज़ी पाठ आधिकारिक PDF से सीधे प्राप्त नहीं हुआ, उनके लिए \`VERIFICATION PENDING — official primary source retrieval pending\` अंकित है। संगरूर/सुनाम के स्थानीय न्यायालय डेस्क नियम, बॉन्ड मूल्यांकन प्रथा और मालखाना रजिस्टर संख्या 19 के कॉलम \`PENDING LOCAL VERIFICATION\` के रूप में चिह्नित हैं।

### भाग B: सुपुर्दगी क्या है और अंतरिम रिहाई क्यों आवश्यक है

- **सरल अर्थ:** जब पुलिस किसी FIR या पुलिस रिपोर्ट के अंतर्गत कार, मोटरसाइकिल, ट्रैक्टर, ट्रक, मोबाइल फोन या नकदी ज़ब्त करती है, तो उसे थाने के मालखाने (Malkhana) में जमा किया जाता है। **सुपुर्दगी (Supurdari)** न्यायालय का वह अंतरिम आदेश है जिसके तहत ज़ब्त संपत्ति की अस्थायी अभिरक्षा वैध स्वामी या अधिकारी व्यक्ति को इस लिखित बंधपत्र (**सुपुर्दगीनामा / Supurdarinama**) पर सौंपी जाती है कि वह संपत्ति को सुरक्षित रखेगा और न्यायालय के निर्देश पर प्रस्तुत करेगा।
- **न्यायिक तर्क:** थानों के खुले परिसर में खड़े वाहन धूप, बारिश, जंग और कलपुर्जों के खराब होने से शीघ्र नष्ट हो जाते हैं। *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283 (\`[2002] Supp. 3 SCR 39\`, प्राप्त सुप्रीम कोर्ट PDFs में उद्धृत) में सर्वोच्च न्यायालय ने कहा कि ज़ब्त वाहनों को लंबे समय तक थानों में रखने का कोई औचित्य नहीं है और न्यायालयों को शीघ्र रिहाई के आदेश देने चाहिए।
- **अंतरिम बनाम अंतिम स्वामित्व:** सुपुर्दगी सिविल स्वामित्व (title) का अंतिम निर्णय नहीं है। यह विचारण लंबित रहने के दौरान केवल अस्थायी अभिरक्षा है; अंतिम निस्तारण विचारण समाप्त होने पर धारा 498 BNSS 2023 (पुरानी धारा 452 CrPC) के अधीन होता है।

### भाग C: संबंधित प्रमुख पक्ष, न्यायालय और कार्यालय (संगरूर / सुनाम संदर्भ)

- **आवेदक / दावेदार:** सामान्यतः RC में दर्ज पंजीकृत स्वामी (Registered Owner), फाइनेंसर (हाइपोथिकेशन मामलों में), बीमा कंपनी (चोरी/टोटल-लॉस क्लेम भुगतान के बाद), या विधिवत अधिकृत मुख्तार-ए-आम (GPA Holder)।
- **इलाका मजिस्ट्रेट / विशेष न्यायालय:** संगरूर सेशंस डिवीज़न में सामान्य BNS/IPC और आबकारी/यातायात मामलों के आवेदन CJM या JMIC (जिला न्यायालय संगरूर तथा तालुका न्यायालय सुनाम, मूनक, धूरी — \`https://sangrur.dcourts.gov.in/case-status-search-by-case-number/\` पर पुष्ट) द्वारा सुने जाते हैं। NDPS अधिनियम के अंतर्गत ज़ब्त वाहनों के लिए विशेष न्यायाधीश (NDPS), संगरूर सक्षम न्यायालय हैं।
- **थाना प्रभारी (SHO), विवेचना अधिकारी (IO) और मोहर्रिर हेड कांस्टेबल (MHC):** SHO/IO पुलिस सत्यापन रिपोर्ट प्रस्तुत करते हैं; MHC मालखाना रिकॉर्ड का संधारण करता है (\`PENDING LOCAL VERIFICATION\` मालखाना रजिस्टर संख्या 19 के प्रारूप हेतु)।
- **क्रिमिनल अहलमद (Criminal Ahlmad) और रीडर:** न्यायालय कर्मचारी जो सुपुर्दगीनामा और जमानती दस्तावेज़ों का सत्यापन कर **रिलीज़ रोबकार (Release Robkar)** जारी करवाते हैं (\`PENDING LOCAL VERIFICATION\` संगरूर/सुनाम डेस्क प्रक्रिया हेतु)।

### भाग D: मूल वैधानिक ढांचे का संक्षिप्त मानचित्र

- **BNSS 2023 (अधिनियम संख्या 46 ऑफ 2023; 25-दिसंबर-2023 को अधिनियमित; 01-जुलाई-2024 से प्रवृत्त):** अध्याय XXXVI ("संपत्ति का व्ययन / Disposal of Property") अंतरिम अभिरक्षा, अंतिम निस्तारण, पुलिस ज़ब्ती रिपोर्ट, लावारिस संपत्ति और शीघ्र नष्ट होने वाली वस्तुओं को नियंत्रित करता है।
- **CrPC 1973 (व्यावृत्ति सहित निरस्त):** अध्याय XXXIV की धाराएं 451, 452, 457, 458 और 459 पूर्व प्रक्रिया को संचालित करती थीं।
- **संक्रमणकालीन नियम (Savings Rule):** धारा 531 BNSS 2023 के अंतर्गत 01.07.2024 से पूर्व लंबित अन्वेषण, जांच और विचारण CrPC 1973 के अधीन जारी रहते हैं (\`VERIFICATION PENDING — official primary source retrieval pending\` धारा 531(2)(a) के मूल पाठ हेतु)।

## लेवल 2 — विधि छात्र (वैधानिक संरचना और तुलनात्मक तालिका-रहित सूची)

### भाग E: अध्याय XXXVI BNSS 2023 का विस्तृत विश्लेषण

- **धारा 497 BNSS 2023 — विचारण (या अन्वेषण) के लंबित रहने के दौरान संपत्ति की अभिरक्षा और व्ययन का आदेश:**

  - यह पुरानी धारा 451 CrPC से अधिक व्यापक है क्योंकि यह स्पष्ट रूप से **अन्वेषण (investigation)** के चरण में न्यायालय या मजिस्ट्रेट के समक्ष प्रस्तुत संपत्ति को भी सम्मिलित करती है।
  - इसमें नई समय-सीमाएं जोड़ी गई हैं: न्यायालय या मजिस्ट्रेट संपत्ति प्रस्तुत होने से **14 दिनों** के भीतर **संपत्ति का विवरण (statement of the property)** तैयार करवाएगा, मोबाइल फोन या इलेक्ट्रॉनिक माध्यम से फोटोग्राफी और वीडियोग्राफी करवाएगा, तथा विवरण तैयार होने के **30 दिनों** के भीतर निस्तारण, विनाश, अधिहरण या सुपुर्दगी का आदेश पारित करेगा (\`VERIFICATION PENDING — official primary source retrieval pending\` धारा 497(1)–(5) के शब्दशः पाठ हेतु; धारा 497(2) BNSS 2023 के अधीन नियमों की पुष्टि \`https://egazette.gov.in/WriteReadData/2025/261448.pdf\` में है)।
  - तैयार किया गया विवरण, फोटो और वीडियो विचारण के दौरान साक्ष्य के रूप में उपयोग किए जाते हैं ताकि भारी वाहनों को थानों में रोककर न रखना पड़े (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 498 BNSS 2023 — विचारण की समाप्ति पर संपत्ति के व्ययन का आदेश:**

  - जांच या विचारण समाप्त होने पर न्यायालय संपत्ति के विनाश, अधिहरण या अधिकारी व्यक्ति को सौंपने का अंतिम आदेश दे सकता है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 503 BNSS 2023 — संपत्ति के अभिग्रहण पर पुलिस द्वारा प्रक्रिया:**

  - जहां पुलिस संपत्ति ज़ब्त कर मजिस्ट्रेट को रिपोर्ट करती है और संपत्ति अभी जांच या विचारण में न्यायालय के समक्ष प्रस्तुत नहीं हुई है, वहां मजिस्ट्रेट शर्तों सहित अधिकारी व्यक्ति को सुपुर्दगी का आदेश दे सकता है (धारा 503 और 504 BNSS का संदर्भ \`https://egazette.gov.in/WriteReadData/2024/253386.pdf\` में पुष्ट; मूल अंग्रेज़ी पाठ \`VERIFICATION PENDING — official primary source retrieval pending\`)।
  - *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) में सर्वोच्च न्यायालय ने धारा 503 BNSS को धारा 457 CrPC के समतुल्य और धारा 497 BNSS को धारा 451 CrPC के समतुल्य माना है।
- **धारा 504 BNSS 2023 — छह माह के भीतर कोई दावेदार न आने पर प्रक्रिया:**

  - उद्घोषणा के 6 माह के भीतर कोई दावेदार न आने पर मजिस्ट्रेट संपत्ति को राज्य सरकार के व्ययनाधीन करने का आदेश दे सकता है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 505 BNSS 2023 — शीघ्र नष्ट होने वाली संपत्ति को बेचने की शक्ति:**

  - शीघ्र और प्राकृतिक क्षय वाली या निर्धारित मूल्य सीमा से कम की संपत्ति को बेचने की शक्ति (पुरानी धारा 459 CrPC में ₹500 की सीमा को धारा 505 BNSS में ₹10,000 किया गया — \`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 531 BNSS 2023 — निरसन और व्यावृत्तियां (Repeal and Savings):**

  - CrPC 1973 को निरस्त करते हुए 01.07.2024 से पूर्व संस्थित कार्यवाहियों को सुरक्षित रखती है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।

### भाग F: वर्गीकृत वैधानिक तुलना (BNSS 2023 बनाम CrPC 1973)

- **धारा 497 BNSS 2023 बनाम धारा 451 CrPC 1973**

  - **स्थिति लेबल:** \`partial_correspondence\` (\`newly_introduced\` उप-प्रावधानों सहित)
  - **विश्लेषण:** अंतरिम अभिरक्षा की शक्ति को बनाए रखते हुए अन्वेषण चरण को स्पष्ट रूप से जोड़ती है और 14-दिन विवरण/फोटो/वीडियो तथा 30-दिन निस्तारण की \`newly_introduced\` समय-सीमाएं निर्धारित करती है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 498 BNSS 2023 बनाम धारा 452 CrPC 1973**

  - **स्थिति लेबल:** \`equivalent\`
  - **विश्लेषण:** विचारण के निष्कर्ष पर संपत्ति का अंतिम व्ययन (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 503 BNSS 2023 बनाम धारा 457 CrPC 1973**

  - **स्थिति लेबल:** \`equivalent\`
  - **विश्लेषण:** पुलिस ज़ब्ती की रिपोर्ट पर मजिस्ट्रेट द्वारा विचारण पूर्व सुपुर्दगी। *Denash v. State of Tamil Nadu*, \`2025 INSC 1258\` में इस समतुल्यता की पुष्टि की गई है।
- **धारा 504 BNSS 2023 बनाम धारा 458 CrPC 1973**

  - **स्थिति लेबल:** \`equivalent\`
  - **विश्लेषण:** 6 माह में कोई दावेदार न आने पर लावारिस संपत्ति का निस्तारण (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 505 BNSS 2023 बनाम धारा 459 CrPC 1973**

  - **स्थिति लेबल:** \`partial_correspondence\`
  - **विश्लेषण:** शीघ्र क्षयशील संपत्ति की बिक्री की शक्ति यथावत है किंतु मौद्रिक सीमा संशोधित की गई है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 531 BNSS 2023 बनाम CrPC 1973 (संपूर्ण अधिनियम)**

  - **स्थिति लेबल:** \`repealed\` (CrPC 1973 व्यावृत्ति सहित निरस्त) / \`newly_introduced\` (BNSS व्यावृत्ति धारा)
  - **विश्लेषण:** 01.07.2024 से पूर्व की FIR में CrPC और उसके बाद की FIR में BNSS लागू होता है (\`PENDING LOCAL VERIFICATION\` संगरूर/सुनाम फाइलिंग काउंटर प्रथा हेतु)।

### भाग G: विशेष कानूनों के साथ अंतःक्रिया (पंजाब जिला अभ्यास)

- **NDPS अधिनियम, 1985 — धारा 60(3) और 63:**

  - **धारा 60(3):** *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`, आधिकारिक \`api.sci.gov.in\` PDF) में पुष्ट विवरण के अनुसार, स्वापक औषधि या मनःप्रभावी पदार्थ ले जाने में प्रयुक्त कोई भी वाहन अधिहरण (confiscation) के योग्य है **जब तक स्वामी यह सिद्ध न कर दे** कि उसका उपयोग स्वामी, उसके अभिकर्ता और प्रभारी व्यक्ति की जानकारी या मिलीभगत के बिना हुआ था और उन्होंने सभी उचित सावधानियां बरती थीं।
  - **धारा 63(1) और (2):** अधिहरण का निर्णय न्यायालय विचारण के अंत में स्वामी को सुनवाई का अवसर देकर करता है; धारा 63(2) के परंतुक के अधीन शीघ्र क्षयशील गैर-प्रतिबंधित वस्तुओं की बिक्री की जा सकती है (*Denash* PDF में पुष्ट)।
  - **सर्वोच्च न्यायालय का समन्वित सिद्धांत:** *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`), *Tarun Kumar Majhi v. State of West Bengal* (आदेश दिनांक 03.03.2025), और *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) ने स्पष्ट किया कि NDPS अधिनियम में वाहन की अंतरिम सुपुर्दगी पर कोई विशिष्ट रोक नहीं है और NDPS Rules 2022 विशेष न्यायालय की धारा 451/457 CrPC (धारा 497/503 BNSS) के अधीन शक्ति को समाप्त नहीं कर सकते।
- **पंजाब आबकारी अधिनियम (Punjab Excise Act), 1914 — धारा 78(2) एवं सुरक्षा शर्तें:**

  - पंजाब के जिला न्यायालयों में अवैध शराब के मामलों में ज़ब्त वाहनों पर धारा 78(2) के अधीन अधिहरण तथा नकद प्रतिभूति/बैंक गारंटी की विशेष शर्तों का मुद्दा प्रमुखता से उठता है।
  - **सत्यापन नोट:** धारा 78(2) तथा नवीनतम पंजाब राजपत्र संशोधन के शब्दशः पाठ हेतु \`VERIFICATION PENDING — official primary source retrieval pending\`। राजपत्र देखे बिना किसी निश्चित प्रतिशत या शर्त का उल्लेख न करें।
- **मोटर वाहन अधिनियम, 1988 एवं हाइपोथिकेशन / बीमा:**

  - **पंजीकृत स्वामी बनाम फाइनेंसर:** RC पर हाइपोथिकेशन दर्ज होने पर न्यायालय फाइनेंसर की NOC या ऋण विवरण की जांच करते हैं (\`VERIFICATION PENDING — official primary source retrieval pending\` धारा 51 MVA के मूल पाठ हेतु)।
  - **अनिवार्य बीमा:** मोटर वाहन अधिनियम की धारा 146 के अंतर्गत तृतीय-पक्ष बीमा अनिवार्य है (\`2026 INSC 793\`, \`api.sci.gov.in\` PDF में पुष्ट); सड़क पर चलाने से पूर्व वैध बीमा आवश्यक माना जाता है (\`PENDING LOCAL VERIFICATION\`)।
  - **बीमा कंपनी के दावे:** *General Insurance Council & Ors. v. State of Andhra Pradesh*, (2010) 6 SCC 768 (\`api.sci.gov.in/jonew/judis/36239.pdf\`) के अधीन चोरी हुए वाहन का दावा चुकाने के पश्चात बीमा कंपनी भी रिहाई का आवेदन कर सकती है।

## लेवल 3 — जूनियर अधिवक्ता (पंजाब जिला न्यायालय कार्यप्रणाली और ड्राफ्टिंग)

### भाग H: पंजाब ट्रायल कोर्ट की चरणबद्ध कार्यप्रणाली (संगरूर / सुनाम)

1. **अधिकार क्षेत्र एवं अधिनियम सत्यापन:** FIR की तिथि (01.07.2024 से पूर्व या पश्चात) तथा सक्षम न्यायालय (संगरूर/सुनाम में इलाका मजिस्ट्रेट या NDPS हेतु विशेष न्यायाधीश संगरूर) की पुष्टि करें।
2. **सुपुर्दगी आवेदन दाखिल करना:** धारा 497/503 BNSS 2023 (या पूर्व-01.07.2024 FIR हेतु धारा 451/457 CrPC) के अधीन आवेदन, वकालतनामा, शपथपत्र, RC, बीमा और पहचान पत्र की प्रतियों सहित दाखिल करें (\`PENDING LOCAL VERIFICATION\` संगरूर/सुनाम फाइलिंग कोड और कोर्ट फीस हेतु)।
3. **नोटिस और पुलिस रिपोर्ट तलब करना:** न्यायालय राज्य (APP/Addl. PP) को नोटिस जारी करता है और संबंधित थाने (SHO/IO/MHC) से रिपोर्ट मंगाता है।
4. **पुलिस / MHC सत्यापन रिपोर्ट:** थाना रिपोर्ट में निम्न बिंदु सत्यापित किए जाते हैं:

   - वाहन की ज़ब्ती और मालखाना जमा प्रविष्टि (\`PENDING LOCAL VERIFICATION\` मालखाना रजिस्टर संख्या 19 के कॉलम हेतु)।
   - RC, ज़ब्ती फर्द और Vahan/RTO रिकॉर्ड के साथ इंजन नंबर व चेसिस नंबर का मिलान (\`PENDING LOCAL VERIFICATION\` स्थानीय RTO/Vahan SOP हेतु)।
   - क्या वाहन की विवेचना या फोरेंसिक जांच हेतु और आवश्यकता है।
   - क्या वाहन किसी अन्य FIR में वांछित या संलिप्त है।
   - क्या किसी विशेष अधिनियम (NDPS/Excise) के अंतर्गत अधिहरण कार्यवाही प्रारंभ हुई है।
5. **बहस और सशर्त रिहाई आदेश:** अधिवक्ता *Sunderbhai Ambalal Desai* (तथा NDPS में *Bishwajit Dey* / *Denash*) का उल्लेख करते हैं। स्वीकार होने पर न्यायालय **सुपुर्दगीनामा** राशि, जमानती और संरक्षण शर्तों सहित आदेश पारित करता है (\`PENDING LOCAL VERIFICATION\` बॉन्ड मूल्यांकन प्रथा हेतु)।
6. **क्रिमिनल अहलमद के समक्ष सुपुर्दगीनामा व जमानत दाखिल करना:** आवेदक सुपुर्दगीनामा निष्पादित करता है तथा सक्षम जमानती (solvent surety) संपत्ति दस्तावेज़ (जैसे जमाबंदी/फर्द — \`PENDING LOCAL VERIFICATION\`) व पहचान पत्र सहित रीडर/अहलमद के समक्ष सत्यापन कराता है।
7. **रिलीज़ रोबकार (Release Robkar) जारी होना:** बॉन्ड स्वीकृत होने पर न्यायालय संबंधित SHO के नाम औपचारिक **रिलीज़ रोबकार** जारी करता है।
8. **थाना मालखाने से वाहन की भौतिक सुपुर्दगी:** रोबकार थाने में प्रस्तुत की जाती है। MHC/IO रोबकार सत्यापित कर धारा 497 BNSS और न्यायालय आदेशानुसार फोटो/वीडियो और पंचनामा तैयार कर वाहन सौंपते हैं (\`PENDING LOCAL VERIFICATION\` स्थानीय रजिस्टर प्रविष्टि हेतु)।

### भाग I: दस्तावेज़ संकलन और फाइलिंग-पूर्व जांच

- **पंजीकृत स्वामी द्वारा व्यक्तिगत आवेदन:**

  - FIR / DDR / ज़ब्ती फर्द की प्रति (यदि उपलब्ध हो)।
  - पंजीकरण प्रमाणपत्र (RC) की प्रति (मूल प्रति सुनवाई के समय प्रस्तुत करने हेतु)।
  - वैध मोटर बीमा पॉलिसी (या रिहाई के तुरंत बाद नवीनीकरण का वचनपत्र)।
  - PUC प्रमाणपत्र (यदि उपलब्ध हो)।
  - आवेदक का सरकारी पहचान पत्र (\`[Identity Proof / Aadhaar Redacted]\`)।
  - हाइपोथिकेशन होने पर बैंक/फाइनेंसर की NOC या ऋण विवरण।
- **मुख्तार-ए-आम (GPA) / कंपनी प्रतिनिधि:**

  - पंजीकृत या नोटराइज्ड पावर ऑफ अटॉर्नी / बोर्ड प्रस्ताव (\`PENDING LOCAL VERIFICATION\` कि स्थानीय न्यायालय पंजीकृत GPA अनिवार्य मानता है या नहीं)।
- **विधिक उत्तराधिकारी (स्वामी की मृत्यु की स्थिति में):**

  - मृत्यु प्रमाणपत्र, उत्तराधिकार प्रमाण और सह-उत्तराधिकारियों के अनापत्ति शपथपत्र।
- **फाइनेंसर / बीमा कंपनी:**

  - ऋण-सह-हाइपोथिकेशन अनुबंध या सब्रोगेशन पत्र एवं प्राधिकार पत्र।

### भाग J: नमूना 1 — धारा 497 / 503 BNSS 2023 के अधीन सुपुर्दगी आवेदन

> **काल्पनिक शैक्षणिक नमूना · FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (न्यायालय में दाखिल करने योग्य नहीं)**
> *नीचे दिए गए सभी नाम, FIR संख्या, वाहन संख्या और तिथियां केवल शैक्षणिक प्रशिक्षण हेतु काल्पनिक हैं।*

**माननीय न्यायिक मजिस्ट्रेट प्रथम श्रेणी / इलाका मजिस्ट्रेट, सुनाम (जिला संगरूर, पंजाब) के न्यायालय में**
*(नोट: NDPS अधिनियम के मामलों में माननीय विशेष न्यायाधीश (NDPS), संगरूर को संबोधित करें।)*

**प्रकीर्ण आवेदन संख्या [FICTIONAL-01] वर्ष 2026**
**FIR संख्या [FICTIONAL-104] दिनांक [12.08.2026]**
**अंतर्गत धाराएं: [लागू BNS / विशेष अधिनियम धाराएं]**
**थाना: [काल्पनिक थाना सिटी सुनाम], जिला संगरूर**

**मामले में:**
**[काल्पनिक आवेदक: हरप्रीत सिंह]**, पुत्र [काल्पनिक पिता का नाम], निवासी [काल्पनिक ग्राम/वार्ड, तहसील सुनाम, जिला संगरूर, पंजाब]।
... **आवेदक (पंजीकृत स्वामी)**

**बनाम**

**पंजाब राज्य** द्वारा थाना प्रभारी (SHO), थाना [काल्पनिक थाना सिटी सुनाम], जिला संगरूर।
... **प्रत्यर्थी**

**भारतीय नागरिक सुरक्षा संहिता, 2023 की धारा 497 और 503 (पूर्व धारा 451 और 457 CrPC, 1973) के अधीन ज़ब्त वाहन की सुपुर्दगी पर रिहाई हेतु आवेदन।**

**सविनय निवेदन है कि:**

1. उपर्युक्त FIR संख्या [FICTIONAL-104] दिनांक [12.08.2026], थाना [काल्पनिक थाना सिटी सुनाम] में पुलिस द्वारा निम्नलिखित वाहन ज़ब्त किया गया है:

   - **मॉडल:** [काल्पनिक कार मॉडल]
   - **पंजीकरण संख्या:** [PB-13-XX-0000 — FICTIONAL]
   - **चेसिस संख्या:** [FICTIONAL-CHASSIS-0001]
   - **इंजन संख्या:** [FICTIONAL-ENGINE-0001]
2. आवेदक उक्त वाहन का वैध एवं एकमात्र पंजीकृत स्वामी है। RC की स्व-सत्यापित प्रति **संलग्नक A-1** के रूप में संलग्न है (मूल प्रति सुनवाई के समय प्रस्तुत की जाएगी)।
3. उक्त वाहन थाने के खुले परिसर में खड़ा है और धूप, वर्षा व जंग के कारण शीघ्र क्षतिग्रस्त हो रहा है।
4. धारा 497 BNSS 2023 और *Sunderbhai Ambalal Desai v. State of Gujarat*, (2002) 10 SCC 283 के सिद्धांतों के अनुसार विवरण, फोटोग्राफी व वीडियोग्राफी तैयार करने के पश्चात वाहन को थाने में रोककर रखना आवश्यक नहीं है।
5. *(यदि NDPS निर्दोष तृतीय-पक्ष स्वामी का मामला हो:)* आवेदक मामले में अभियुक्त नहीं है और उसकी कोई जानकारी या मिलीभगत नहीं थी; वह NDPS अधिनियम की धारा 60(3) तथा *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`) एवं *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) के अंतर्गत अंतरिम सुपुर्दगी का अधिकारी है।
6. दस्तावेज़ जांच सूची:

   - **संलग्नक A-1:** पंजीकरण प्रमाणपत्र (RC) की प्रति।
   - **संलग्नक A-2:** मोटर बीमा पॉलिसी की प्रति (या तत्काल नवीनीकरण का वचनपत्र)।
   - **संलग्नक A-3:** आवेदक का सरकारी पहचान पत्र (\`[Identity Proof / Aadhaar Redacted]\`)।
   - **संलग्नक A-4:** हाइपोथिकेशन NOC / ऋण-मुक्त होने का विवरण।
7. आवेदक माननीय न्यायालय की सभी शर्तों का पालन करने का वचन देता है:

   - विचारण लंबित रहने के दौरान न्यायालय की अनुमति के बिना वाहन का विक्रय, अंतरण या बंधक नहीं करेगा।
   - वाहन का रंग, इंजन, चेसिस या भौतिक पहचान परिवर्तित नहीं करेगा।
   - वाहन का उपयोग किसी अवैध कार्य में नहीं करेगा।
   - न्यायालय के निर्देश पर अपने व्यय पर वाहन प्रस्तुत करेगा तथा संतोषजनक सुपुर्दगीनामा व सक्षम जमानती दाखिल करेगा।

**प्रार्थना:**
प्रार्थना है कि संबंधित थाने से सत्यापन रिपोर्ट तलब कर वाहन संख्या [PB-13-XX-0000 — FICTIONAL] को आवेदक के पक्ष में सुपुर्दगी पर रिहा करने का आदेश पारित किया जाए।

**स्थान:** सुनाम, जिला संगरूर · **दिनांक:** [काल्पनिक तिथि]
**आवेदक** (द्वारा अधिवक्ता [काल्पनिक अधिवक्ता], सत्यापित शपथपत्र सहित)

### भाग K: नमूना 2 — सुपुर्दगीनामा बॉन्ड, जमानती शपथपत्र और पुलिस रिपोर्ट जांच सूची

> **काल्पनिक शैक्षणिक नमूना · FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (न्यायालय में दाखिल करने योग्य नहीं)**
> *संगरूर/सुनाम के वास्तविक बॉन्ड प्रारूप और सॉल्वेंसी नियमों हेतु \`PENDING LOCAL VERIFICATION\`।*

#### भाग 1: सुपुर्दगीनामा (Supurdarinama Bond) का प्रारूप

- **न्यायालय:** माननीय [JMIC / CJM / विशेष न्यायाधीश], [सुनाम / संगरूर]।
- **वाद संदर्भ:** राज्य बनाम [काल्पनिक अभियुक्त] · FIR संख्या [FICTIONAL-104] दिनांक [12.08.2026], थाना [काल्पनिक थाना सिटी सुनाम]।
- **बंधपत्र घोषणा:** मैं [काल्पनिक आवेदक], पुत्र [काल्पनिक पिता], निवासी [काल्पनिक पता], न्यायालय के आदेश दिनांक [काल्पनिक तिथि] के अंतर्गत वाहन [PB-13-XX-0000 — FICTIONAL] (चेसिस [FICTIONAL-CHASSIS-0001], इंजन [FICTIONAL-ENGINE-0001]) की सुपुर्दगी प्राप्त करते हुए पंजाब राज्य के प्रति ₹[काल्पनिक राशि] के बंधपत्र से आबद्ध होता हूं कि मैं वाहन को सुरक्षित रखूंगा, बिना अनुमति विक्रय या रूपांतरण नहीं करूंगा तथा निर्देशित किए जाने पर प्रस्तुत करूंगा। उल्लंघन की दशा में उक्त राशि पंजाब राज्य के पक्ष में ज़ब्त की जा सकेगी।

#### भाग 2: सक्षम जमानती (Solvent Surety) बॉन्ड व शपथपत्र सार

- **जमानती परिचय:** मैं [काल्पनिक जमानती], पुत्र [काल्पनिक पिता], निवासी [काल्पनिक पता], पहचान पत्र \`[Identity Proof / Aadhaar Redacted]\`, उपरोक्त सुपुर्ददार के लिए ₹[काल्पनिक राशि] का सक्षम जमानती बनता हूं।
- **सॉल्वेंसी विवरण:** मेरे पास [काल्पनिक जमाबंदी / संपत्ति संदर्भ — \`PENDING LOCAL VERIFICATION\`] के अनुसार पर्याप्त संपत्ति है। सुपुर्ददार द्वारा शर्तों के उल्लंघन की स्थिति में मैं उक्त राशि पंजाब राज्य को अदा करने के लिए आबद्ध रहूंगा।

#### भाग 3: MHC / IO पुलिस रिपोर्ट जांच सूची (अधिवक्ताओं हेतु)

- **पहचान मिलान:** क्या रिपोर्ट में पंजीकरण, इंजन और चेसिस संख्या RC व ज़ब्ती फर्द से पूर्णतः मेल खाती हैं?
- **मालखाना पुष्टि:** क्या वाहन के मालखाने में जमा होने की पुष्टि दर्ज है (\`PENDING LOCAL VERIFICATION\` रजिस्टर संख्या 19 कॉलम हेतु)?
- **विवेचना आवश्यकता:** क्या IO ने स्पष्ट किया है कि वाहन की आगे विवेचना हेतु आवश्यकता नहीं है, या कोई ठोस FSL/यांत्रिक परीक्षण लंबित बताया है?
- **अन्य FIR जांच:** क्या वाहन किसी अन्य मामले में वांछित या चोरी का तो नहीं?
- **विशेष अधिनियम आपत्ति:** क्या रिपोर्ट अनुचित रूप से दावा करती है कि Drug Disposal Committee के कारण न्यायालय सुपुर्दगी नहीं दे सकता?
- **छेड़छाड़ चेतावनी:** क्या इंजन/चेसिस नंबर मिटाए जाने का आरोप लगाया गया है?

## लेवल 4 — प्रैक्टिसिंग अधिवक्ता (न्यायालय बहस, आपत्तियां और उपचार)

### भाग L: अभियोजन / पुलिस की सामान्य आपत्तियां और संरचित उत्तर

- **आपत्ति 1: "वाहन केस प्रॉपर्टी है और विचारण में प्रदर्शित करने हेतु आवश्यक है।"**

  - **उत्तर:** धारा 497 BNSS 2023 (14 दिनों में विवरण/फोटो/वीडियो और 30 दिनों में निस्तारण — \`VERIFICATION PENDING\` मूल पाठ हेतु) और *Sunderbhai Ambalal Desai*, (2002) 10 SCC 283 का उल्लेख करें। फोटो/वीडियो पंचनामे के बाद वाहन को थाने में सड़ने देना अनावश्यक है।
- **आपत्ति 2: "NDPS मामले में 2022 नियमों के अधीन केवल Drug Disposal Committee को अधिकार है।"**

  - **उत्तर:** *Bishwajit Dey v. State of Assam* (\`2025 INSC 32\`), *Tarun Kumar Majhi* (03.03.2025), और *Denash v. State of Tamil Nadu* (\`2025 INSC 1258\`) प्रस्तुत करें। सर्वोच्च न्यायालय ने स्पष्ट किया कि 2022 के अधीनस्थ नियम मूल NDPS अधिनियम (धारा 60(3) और 63) तथा धारा 497/503 BNSS (451/457 CrPC) के अधीन न्यायालय की अधिकारिता को समाप्त नहीं कर सकते।
- **आपत्ति 3: "वाहन का पुनः अपराध में दुरुपयोग हो सकता है।"**

  - **उत्तर:** केवल आशंका के आधार पर संपत्ति को नष्ट नहीं किया जा सकता; कठोर वचनपत्र, सक्षम जमानती और पुनरावृत्ति पर सुपुर्दगी निरस्त करने की शर्त पर्याप्त सुरक्षा देती है।
- **आपत्ति 4: "आवेदक RC में पंजीकृत स्वामी नहीं है।"**

  - **उत्तर:** न्यायालय पंजीकृत स्वामी को प्राथमिकता देते हैं। अपंजीकृत विक्रय के मामले में पंजीकृत स्वामी की NOC या ठोस स्वामित्व दस्तावेज़ प्रस्तुत करना आवश्यक होता है।
- **आपत्ति 5: "इंजन/चेसिस संख्या का मिलान नहीं है या बीमा समाप्त है।"**

  - **उत्तर:** विसंगति की स्थिति में संयुक्त RTO/यांत्रिक सत्यापन की मांग करें। बीमा समाप्त होने पर धारा 146 MVA के अधीन रिहाई के तुरंत बाद बीमा कराने का लिखित वचन दें।

### भाग M: आवेदन खारिज होने या कठोर शर्तों को चुनौती देना

- **पुनरीक्षण (Revision) अधिकार क्षेत्र:** सुपुर्दगी आवेदन खारिज होने या अनुचित/अत्यधिक भारी शर्तों (जैसे अत्यधिक नकद जमा या बैंक गारंटी) के विरुद्ध सत्र न्यायाधीश, संगरूर या पंजाब एवं हरियाणा उच्च न्यायालय में क्रिमिनल रिवीजन (धारा 438 / 442 BNSS 2023; पूर्व धारा 397 / 401 CrPC) अथवा अंतर्वर्ती आदेश विवाद की स्थिति में धारा 528 BNSS 2023 (पूर्व धारा 482 CrPC) के अंतर्गत चुनौती दी जा सकती है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **शर्तों में संशोधन (Modification):** अत्यधिक बॉन्ड या बैंक गारंटी होने पर वाहन की बीमा IDV/मूल्यांकन रिपोर्ट के साथ संशोधन आवेदन प्रस्तुत किया जा सकता है।

### भाग N: मालखाना अभिरक्षा, फोटो/वीडियो अनुपालन और रिहाई-पश्चात कर्तव्य

- **भौतिक सुपुर्दगी से पूर्व फोटो/वीडियो:** वाहन के आगे, पीछे, नंबर प्लेट, चेसिस/इंजन नंबर और वर्तमान स्थिति के स्पष्ट फोटो/वीडियो पंचनामे के साथ रिकॉर्ड पर रखवाएं।
- **सुपुर्ददार के वैधानिक दायित्व:** सुपुर्ददार न्यायालय के अभिरक्षक (custodian) के रूप में वाहन रखता है। बिना अनुमति बेचने, रंग बदलने या साक्ष्य के समय प्रस्तुत न करने पर बॉन्ड ज़ब्ती की कार्यवाही (अध्याय XXXV BNSS / पूर्व धारा 446 CrPC — \`VERIFICATION PENDING\`) प्रारंभ हो सकती है।
- **बॉन्ड से मुक्ति:** विचारण समाप्त होने पर धारा 498 BNSS 2023 (पूर्व धारा 452 CrPC) के अंतर्गत सुपुर्दगी को अंतिम कराकर सुपुर्दगीनामा व जमानती को मुक्त कराएं।

## लेवल 5 — उन्नत शोध (न्यायशास्त्र, मेटाडेटा ऑडिट और शोध बिंदु)

### भाग O: प्रमुख सर्वोच्च न्यायालय निर्णय एवं §9 मेटाडेटा ऑडिट

1. ***Sunderbhai Ambalal Desai v. State of Gujarat***

   - **उद्धरण:** \`(2002) 10 SCC 283\` · \`[2002] Supp. 3 SCR 39\` (आधिकारिक \`api.sci.gov.in\` PDFs में उद्धरणों से पुष्ट; 2002 की सीधी मूल PDF \`VERIFICATION PENDING — official primary source retrieval pending\`)।
   - **मूल सिद्धांत:** ज़ब्त वाहनों को लंबे समय तक थानों में रखने का कोई लाभ नहीं; विस्तृत पंचनामे, फोटो और उपयुक्त सुरक्षा बॉन्ड पर शीघ्र रिहाई की जाए।
2. ***General Insurance Council & Ors. v. State of Andhra Pradesh***

   - **उद्धरण एवं मेटाडेटा:** \`(2010) 6 SCC 768\` · Writ Petition (C) No. 14 of 2008 · निर्णय तिथि: \`19 अप्रैल 2010\` · लेखक: माननीय न्यायमूर्ति दीपक वर्मा (पूर्ण पीठ ऑडिट: \`VERIFICATION PENDING\`)।
   - **आधिकारिक URL:** \`https://api.sci.gov.in/jonew/judis/36239.pdf\`।
   - **मूल सिद्धांत:** *Sunderbhai* के दिशा-निर्देशों को विस्तृत करते हुए स्वामियों और सामान्य बीमा कंपनियों के पक्ष में ज़ब्त/बरामद वाहनों की रिहाई हेतु निर्देश जारी किए।
3. ***Sainaba v. State of Kerala and Another***

   - **उद्धरण:** \`2022 SCC OnLine SC 1784\` (*Bishwajit Dey* आधिकारिक PDF के पैरा 33 में (*Sainaba* के पैरा 6 के उद्धरण के रूप में) पुष्ट; सीधी 2022 PDF \`VERIFICATION PENDING — official primary source retrieval pending\`)।
   - **मूल सिद्धांत:** NDPS अभियोजन में विशेष न्यायालय द्वारा निर्धारित उपयुक्त शर्तों पर वाहन की अंतरिम रिहाई की अनुमति दी।
4. ***Bishwajit Dey v. The State of Assam***

   - **उद्धरण एवं मेटाडेटा:** Neutral Citation \`2025 INSC 32\` · Criminal Appeal No. 87 of 2025 (SLP (Crl.) No. 13370 of 2024) · निर्णय तिथि: \`07 जनवरी 2025\` · लेखक: माननीय न्यायमूर्ति मनमोहन (सह-न्यायाधीश ऑडिट: \`VERIFICATION PENDING\`)।
   - **आधिकारिक URL:** \`https://api.sci.gov.in/supremecourt/2024/19464/19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf\`।
   - **मूल सिद्धांत:** NDPS अधिनियम के अंतर्गत ज़ब्त वाहन की अंतरिम रिहाई पर कोई विशिष्ट प्रतिबंध नहीं है; पैरा 29–30 में **चार परिदृश्य (four scenarios)** रेखांकित किए गए और निर्दोष तृतीय-पक्ष स्वामी के पक्ष में सुपुर्दगी का समर्थन किया गया।
5. ***Tarun Kumar Majhi v. The State of West Bengal***

   - **मेटाडेटा:** सर्वोच्च न्यायालय आदेश दिनांक \`03 मार्च 2025\` · पीठ में माननीय न्यायमूर्ति दीपांकर दत्ता सम्मिलित (पूर्ण पीठ ऑडिट: \`VERIFICATION PENDING\`)।
   - **आधिकारिक URL:** \`https://api.sci.gov.in/supremecourt/2024/45691/45691_2024_14_36_59720_Order_03-Mar-2025.pdf\`।
   - **मूल सिद्धांत:** *Bishwajit Dey* की पुष्टि करते हुए दोषमुक्त स्वामी के वाहन की रिहाई के संबंध में राहत प्रदान की।
6. ***Denash v. The State of Tamil Nadu***

   - **उद्धरण एवं मेटाडेटा:** Neutral Citation \`2025 INSC 1258\` · निर्णय तिथि: \`27 अक्टूबर 2025\` · पीठ: माननीय न्यायमूर्ति विक्रम नाथ और माननीय न्यायमूर्ति संदीप मेहता (लेखक: न्यायमूर्ति संदीप मेहता) · SLP (Crl.) No. 8698 of 2025।
   - **आधिकारिक URL:** \`https://api.sci.gov.in/supremecourt/2025/19950/19950_2025_3_1501_65256_Judgement_27-Oct-2025.pdf\`।
   - **मूल सिद्धांत:** स्पष्ट किया कि NDPS Disposal Rules, 2022 (नियम 17, 21, 22 — Drug Disposal Committee) मूल NDPS अधिनियम (धारा 60(3) और 63) तथा धारा 451/457 CrPC [धारा 497/503 BNSS] का अतिक्रमण नहीं कर सकते; विशेष न्यायालय के पास निर्दोष स्वामी को वाहन अंतरिम सुपुर्दगी पर देने का पूर्ण अधिकार क्षेत्र है।
7. **पंजाब एवं हरियाणा उच्च न्यायालय न्यायशास्त्र:**

   - *Gurbinder Singh @ Shinder v. State of Punjab* का संदर्भ *Bishwajit Dey* में दर्ज है, किंतु आधिकारिक \`highcourtchd.gov.in\` या \`judgments.ecourts.gov.in\` PDF इस सत्र में प्राप्त नहीं हुई। स्थिति: \`VERIFICATION PENDING — official primary source retrieval pending\`।

### भाग P: अनसुलझे वैधानिक एवं प्रक्रियात्मक बिंदु

- **धारा 497 BNSS की 14-दिन और 30-दिन समय-सीमाएं:** ये समय-सीमाएं बाध्यकारी (mandatory) हैं या निर्देशात्मक (directory), इस पर अपीलीय न्यायशास्त्र अभी विकसित हो रहा है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **01.07.2024 से पूर्व की FIR और धारा 531 BNSS:** पुरानी FIR में 01.07.2024 के पश्चात दायर सुपुर्दगी आवेदन पर CrPC लागू होगा या BNSS, इस पर पंजाब एवं हरियाणा उच्च न्यायालय के बाध्यकारी निर्णय का सत्यापन आवश्यक है (\`VERIFICATION PENDING — official primary source retrieval pending\`)।
- **धारा 497(2) BNSS के अंतर्गत पंजाब राज्य नियम:** पंजाब सरकार द्वारा अधिसूचित नियमों के राजपत्र की पुष्टि (\`VERIFICATION PENDING — official primary source retrieval pending\`)।

### भाग Q: अभ्यास शब्दावली (हिंदी देवनागरी + अंग्रेज़ी विधिक शब्द)

- **सुपुर्दगी (Supurdari):** अन्वेषण या विचारण के दौरान ज़ब्त चल संपत्ति की न्यायालय द्वारा प्रदत्त अंतरिम अभिरक्षा।
- **सुपुर्दगीनामा (Supurdarinama):** वाहन/संपत्ति सुरक्षित रखने, न बेचने और आदेश पर प्रस्तुत करने का लिखित बंधपत्र।
- **रिलीज़ रोबकार (Release Robkar):** न्यायालय द्वारा थाना प्रभारी (SHO) को संपत्ति रिहा करने हेतु जारी औपचारिक आदेश।
- **मालखाना (Malkhana):** थाने का भंडारगृह जहां ज़ब्त केस प्रॉपर्टी MHC की देखरेख में रखी जाती है।
- **हाइपोथिकेशन (Hypothecation):** वाहन ऋण के बदले बैंक या फाइनेंसर का RC पर दर्ज प्रतिभूति हित।
- **अधिहरण (Confiscation):** विचारण या विधिक प्रक्रिया के उपरांत संपत्ति का राज्य सरकार के पक्ष में अंतिम रूप से ज़ब्त होना।

### भाग R: मुख्य निष्कर्ष, सत्यापन चेतावनी और स्व-मूल्यांकन प्रश्न

- **मुख्य निष्कर्ष:**

  - सबसे पहले FIR की तिथि (धारा 531 BNSS) और लागू विशेष अधिनियम (BNS / NDPS / Punjab Excise) की जांच करें।
  - NDPS वाहन सुपुर्दगी में *Bishwajit Dey* (\`2025 INSC 32\`) और *Denash* (\`2025 INSC 1258\`) Drug Disposal Committee वाली आपत्ति का सीधा वैधानिक उत्तर देते हैं।
- **प्रकाशन से पूर्व अनिवार्य सत्यापन:** BNSS धारा 497, 498, 503, 504, 505, 531, पंजाब आबकारी अधिनियम धारा 78(2), तथा संगरूर/सुनाम की स्थानीय डेस्क प्रथाओं (\`PENDING LOCAL VERIFICATION\`) का आधिकारिक सत्यापन करें।
- **स्व-मूल्यांकन प्रश्न:**

  1. यदि संगरूर में किसी किसान का ट्रैक्टर ड्राइवर द्वारा NDPS मामले में पकड़े जाने पर ज़ब्त होता है और अभियोजन 2022 नियमों का तर्क देता है, तो बचाव में किन दो 2025 के सर्वोच्च न्यायालय निर्णयों का हवाला दिया जाएगा?
  2. अंतिम बहस से पहले पुलिस रिपोर्ट में इंजन/चेसिस नंबर और विवेचना आवश्यकता की जांच क्यों आवश्यक है?`,
        mcqs: [
          {
            id: "m05-l01-q1",
            question: "In Denash v. The State of Tamil Nadu (2025 INSC 1258), how did the Supreme Court rule on the State's contention that the NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 gave the Drug Disposal Committee exclusive authority over seized conveyances?",
            options: [
              "The 2022 Rules completely bar Special Courts from ordering interim release of seized vehicles.",
              "Subordinate rules framed under the 2022 Rules cannot travel beyond or override the parent NDPS Act (Section 60(3) & 63) read with Sections 451 and 457 CrPC (Sections 497 and 503 BNSS), so judicial power to grant interim release to an innocent owner remains intact.",
              "Only the High Court under Article 226, and never the Special Court, can order interim release of an NDPS vehicle.",
              "Bishwajit Dey v. State of Assam was declared per incuriam by the Supreme Court in Denash.",
            ],
            correctIndex: 1,
            explanation: "In Denash v. The State of Tamil Nadu (2025 INSC 1258, decided 27 October 2025, Vikram Nath & Sandeep Mehta, JJ.), the Supreme Court rejected the State's argument (para 10) that Bishwajit Dey was per incuriam/sub silentio and held that the 2022 Rules cannot override Section 60(3) & 63 NDPS Act read with Sections 451 and 457 CrPC (Sections 497 and 503 BNSS) so as to defeat an innocent third-party owner's remedy of interim release.",
            statuteRef: "Sections 60(3) & 63 NDPS Act, 1985 read with Sections 497 & 503 BNSS 2023 (Sections 451 & 457 CrPC 1973); Denash v. State of Tamil Nadu, 2025 INSC 1258",
          },
          {
            id: "m05-l01-q2",
            question: "Which of the following accurately describes the Supreme Court's holding in Bishwajit Dey v. The State of Assam (2025 INSC 32), as reiterated in Tarun Kumar Majhi v. State of West Bengal (Order dated 03 March 2025)?",
            options: [
              "The NDPS Act imposes an absolute statutory bar against interim release of any vehicle carrying narcotics.",
              "Every seized vehicle under the NDPS Act must be auctioned within 30 days of seizure regardless of ownership.",
              "There is no specific bar or restriction under the NDPS Act for interim release of a seized vehicle, and courts should evaluate interim release across four broad factual scenarios distinguishing accused owners from innocent third-party owners.",
              "Interim release is permissible only after the accused is acquitted at the end of trial.",
            ],
            correctIndex: 2,
            explanation: "In Bishwajit Dey v. The State of Assam (2025 INSC 32, Criminal Appeal No. 87 of 2025, decided 07 January 2025, Sanjay Karol & Manmohan, JJ.), the Supreme Court delineated four factual scenarios (paras 29-30) and held—as reiterated in Tarun Kumar Majhi (Order dated 03.03.2025, Dipankar Datta & Manmohan, JJ.)—that there is no specific bar/restriction under the NDPS Act against interim release of any seized vehicle.",
            statuteRef: "Sections 451 & 457 CrPC 1973 (Sections 497 & 503 BNSS 2023); Bishwajit Dey v. State of Assam, 2025 INSC 32",
          },
          {
            id: "m05-l01-q3",
            question: "Under Section 60(3) of the NDPS Act, 1985 (verified in the Gazette bare act and applied in Denash v. State of Tamil Nadu, 2025 INSC 1258), when is a conveyance used in carrying a narcotic drug or psychotropic substance saved from confiscation?",
            options: [
              "Whenever the vehicle is hypothecated to a nationalized bank.",
              "When the owner proves that such use occurred without the knowledge or connivance of the owner, their agent (if any), and the person-in-charge of the conveyance, and that each of them had taken all reasonable precautions against such use.",
              "Automatically whenever the seized quantity is less than commercial quantity.",
              "Automatically if the police fail to file the chargesheet within 60 days.",
            ],
            correctIndex: 1,
            explanation: "Section 60(3) of the NDPS Act, 1985 provides that any animal or conveyance used in carrying contraband is liable to confiscation unless the owner proves that it was so used without the knowledge or connivance of the owner himself, his agent (if any), and the person-in-charge of the conveyance, and that each of them had taken all reasonable precautions against such use.",
            statuteRef: "Section 60(3) NDPS Act, 1985; Denash v. State of Tamil Nadu, 2025 INSC 1258",
          },
          {
            id: "m05-l01-q4",
            question: "What core principle did the Supreme Court establish in Sunderbhai Ambalal Desai v. State of Gujarat, (2002) 10 SCC 283 (later supplemented by General Insurance Council & Ors. v. State of Andhra Pradesh, (2010) 6 SCC 768), regarding seized vehicles kept at police stations?",
            options: [
              "Seized vehicles must remain parked at the police station until final disposal of criminal appeals so the original vehicle can be physically produced at every hearing.",
              "It is of no use to keep seized vehicles at police stations for long periods, and courts should promptly order interim release upon appropriate security/bond and documentation.",
              "Police officers have unilateral power to release seized vehicles without any Magistrate's order.",
              "Only commercial transport vehicles, not private cars or two-wheelers, qualify for Supurdari.",
            ],
            correctIndex: 1,
            explanation: "As quoted and enforced in General Insurance Council & Ors. v. State of Andhra Pradesh, (2010) 6 SCC 768 (WP (C) No. 14/2008, 19.04.2010) and Bishwajit Dey (2025 INSC 32), Sunderbhai Ambalal Desai held that keeping seized vehicles idle at police stations for long periods serves no useful purpose and directed prompt judicial release on suitable security/bond and photographic record.",
            statuteRef: "Sections 451 & 457 CrPC 1973 (Sections 497 & 503 BNSS 2023); Sunderbhai Ambalal Desai (2002) 10 SCC 283; General Insurance Council (2010) 6 SCC 768",
          },
          {
            id: "m05-l01-q5",
            question: "Under Section 497 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (corresponding to Section 451 CrPC 1973, with Sections 497 & 503 BNSS cross-mapped in Denash, 2025 INSC 1258), what newly introduced statutory timelines govern property produced before a Criminal Court or Magistrate?",
            options: [
              "Preparation of a statement within 60 days and disposal order within 90 days.",
              "Preparation of a statement of the property within 14 days of production (with photography and, if necessary, videography on mobile phone or electronic media) and an order for disposal, destruction, confiscation, or delivery within 30 days thereafter.",
              "Mandatory auction within 7 days of seizure without judicial order.",
              "Retention at the Police Station Malkhana for a minimum of 180 days before any Supurdari application can be entertained.",
            ],
            correctIndex: 1,
            explanation: "Verified against the BNSS 2023 Gazette (CG-DL-E-25122023-250884), Section 497(2) mandates preparing a statement of the property within 14 days of production, Section 497(3)-(4) provides for photography and (if necessary) videography on mobile phone or electronic media usable as evidence, and Section 497(5) requires an order of disposal, destruction, confiscation, or delivery within 30 days thereafter.",
            statuteRef: "Sections 497(2)-(5) & 503 BNSS 2023 (Old Sections 451 & 457 CrPC 1973); Denash v. State of Tamil Nadu, 2025 INSC 1258",
          },
        ],
      },
      {
        id: 'm05-l02',
        slug: 'malkhana-verification-ndps-excise-confiscation-objections',
        courseSlug: 'module-5-superdari-seized-property-practice',
        title: 'Malkhana Register No. 19 Scrutiny & Special Statute (NDPS / Excise) Release Objections',
        titlePa: 'ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰਬਰ 19 ਅਤੇ NDPS/ਆਬਕਾਰੀ ਵਾਹਨ ਜ਼ਬਤੀ ਇਤਰਾਜ਼',
        titleHi: 'मालखाना रजिस्टर संख्या 19 एवं NDPS/आबकारी ज़ब्ती आपत्तियाँ',
        summary:
          'How to address statutory confiscation objections under the NDPS Act and Punjab Excise Act and verify Malkhana custody records.',
        summaryPa:
          'NDPS ਐਕਟ ਅਤੇ ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ ਅਧੀਨ ਵਾਹਨ ਜ਼ਬਤੀ (Confiscation) ਦੇ ਇਤਰਾਜ਼ਾਂ ਦਾ ਕਾਨੂੰਨੀ ਜਵਾਬ ਅਤੇ ਮਾਲਖਾਨਾ ਜਾਂਚ।',
        whoPerforms:
          'Defence / Applicant Advocate, Special Judge (NDPS) or Excise Collector / Magistrate, Police Station MHC.',
        whichOffice:
          'Special Court (NDPS) Sangrur, Collector (Excise) Office, and Police Station Malkhana.',
        requiredDocument:
          'Application distinguishing innocent owner vs accused, Copy of RC, Driver/Employee Authorization Record (if commercial transport), Revision Petition u/s 438 BNSS if erroneously rejected.',
        governingStatute:
          'Sections 60 & 63 NDPS Act, 1985; Section 78 Punjab Excise Act, 1914 (as amended for Punjab); Sections 497, 503 & 438 BNSS 2023.',
        nextStep:
          'Verify whether confiscation proceedings have actually been initiated -> Argue interim custody pending trial -> If rejected by Magistrate/Special Court, inspect availability of Criminal Revision u/s 438 BNSS.',
        commonObjections:
          'Prosecution contends that under Section 60(3) NDPS Act or Section 78(2) Punjab Excise Act the vehicle is liable to confiscation and cannot be released on Supurdari.',
        remedyProcedure:
          'Distinguish final confiscation (which arises at conclusion of trial u/s 63 NDPS Act after hearing the owner) from interim preservation u/s 497 BNSS, and establish absence of owner knowledge/connivance where applicable.',
        checklist: [
          'Check whether the registered owner is an accused in the FIR or an innocent third-party owner.',
          'Verify whether any formal confiscation notice or Collector proceeding has been served under Punjab Excise Act Sec. 78.',
          'Inspect Malkhana Register No. 19 entry to confirm exact engine/chassis numbers and condition of seized property.',
          'Prepare solvent surety / bank guarantee / Supurdarinama terms matching statutory conditions.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 60(3) & 63 NDPS Act 1985',
            newLaw: 'Sec. 60(3) & 63 NDPS Act 1985 (Special Act continues)',
            note: 'Confiscation of conveyance requires hearing the owner; an owner who proves use without knowledge or connivance is protected u/s 60(3).',
          },
          {
            oldLaw: 'Sec. 397 CrPC 1973',
            newLaw: 'Sec. 438 BNSS 2023',
            note: 'Revisional jurisdiction to test legality and propriety of orders affecting substantial property rights.',
          },
        ],
        contentEn: `In Punjab courts, routine Supurdari becomes sharply contested when a vehicle is seized under the **NDPS Act, 1985** or the **Punjab Excise Act, 1914**.\n\n**1. NDPS Conveyance Release Principles**\nUnder **Section 60(3) NDPS Act**, a conveyance used in carrying narcotics is liable to confiscation *unless* the owner proves it was used without their knowledge or connivance and that all reasonable precautions were taken. Crucially, final confiscation is adjudicated under **Section 63 NDPS Act** at the conclusion of trial after giving the owner an opportunity of being heard—meaning interim release applications must address preservation of value, strict non-alienation undertakings, and non-involvement (where the owner is not an accused).\n\n**2. Punjab Excise Act Safeguards**\nBefore moving for release in an Excise FIR, check **Section 78(2) of the Punjab Excise Act** (as amended in Punjab) regarding security / bank guarantee conditions and verify whether the District Collector / Excise authority has already initiated statutory confiscation proceedings.\n\n**3. Verifying Register No. 19 (Malkhana)**\nAlways cross-check that the description in the Seizure Memo (*Fard Kabza*) matches the MHC's Register No. 19 entry and the Vahan registration particulars so no mismatch stalls release at the Police Station gate.`,
        contentPa: `NDPS ਐਕਟ ਅਤੇ ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ ਅਧੀਨ ਜ਼ਬਤ ਵਾਹਨਾਂ ਦੀ ਸੁਪਰਦਾਰੀ ਵਿੱਚ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨੀ ਸ਼ਰਤਾਂ ਦੀ ਜਾਂਚ ਲਾਜ਼ਮੀ ਹੈ।\n\n**NDPS ਧਾਰਾ 60(3) ਅਤੇ 63:** ਵਾਹਨ ਦੀ ਅੰਤਿਮ ਜ਼ਬਤੀ (Confiscation) ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਵਿੱਚ ਮਾਲਕ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇ ਕੇ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਜੇਕਰ ਰਜਿਸਟਰਡ ਮਾਲਕ ਮੁਲਜ਼ਮ ਨਹੀਂ ਹੈ ਅਤੇ ਉਸ ਦੀ ਜਾਣਕਾਰੀ ਜਾਂ ਮਿਲੀਭੁਗਤ ਤੋਂ ਬਿਨਾਂ ਵਾਹਨ ਵਰਤਿਆ ਗਿਆ, ਤਾਂ ਧਾਰਾ 60(3) ਅਧੀਨ ਸੁਰੱਖਿਆ ਮਿਲਦੀ ਹੈ। ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ ਦੀ ਧਾਰਾ 78(2) ਅਧੀਨ ਜ਼ਮਾਨਤ/ਬੈਂਕ ਗਾਰੰਟੀ ਦੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਵੀ ਪੜਤਾਲ ਕਰੋ।`,
        contentHi: `NDPS अधिनियम की धारा 60(3) एवं 63 के अंतर्गत वाहन की अंतिम राजसात कार्रवाई मुकदमे के अंत में स्वामी को सुनवाई का अवसर देकर की जाती है। पंजाब आबकारी अधिनियम की धारा 78(2) की शर्तों एवं मालखाना रजिस्टर संख्या 19 की प्रविष्टियों का मिलान अवश्य करें।`,
        mcqs: [
          {
            id: 'mcq-m05-2',
            question:
              'Under Section 60(3) of the NDPS Act, 1985, when is a conveyance NOT liable to confiscation even if contraband was carried in it?',
            options: [
              'Whenever the vehicle is more than 5 years old',
              'When the owner proves the conveyance was used without their knowledge or connivance and all reasonable precautions were taken',
              'Whenever the FIR is registered at a rural police station',
              'Automatically if the accused is granted bail',
            ],
            correctIndex: 1,
            explanation:
              'Section 60(3) NDPS Act explicitly protects an owner who proves that the conveyance was used without the knowledge or connivance of the owner, their agent, or the person in charge, and that all reasonable precautions against such use were taken.',
            statuteRef: 'Section 60(3), NDPS Act 1985',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m06',
    slug: 'module-6-criminal-trial-charge-to-arguments',
    moduleNumber: 6,
    title: 'Module 6: Criminal Trial Academy — Charge, Evidence & Sec. 351 BNSS',
    titlePa: 'ਮੋਡੀਊਲ 6: ਫੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਕੈਡਮੀ — ਚਾਰਜ, ਗਵਾਹੀ ਅਤੇ ਧਾਰਾ 351 BNSS',
    titleHi: 'मॉड्यूल 6: फौजदारी मुकदमा अकादमी — आरोप, साक्ष्य एवं धारा 351 BNSS',
    subjectTag: 'Criminal Trial Advocacy',
    jurisdictionFocus: 'JMIC / CJM & Sessions Court, Sangrur',
    summary:
      'Complete courtroom trial progression: arguing Discharge within the 60-day BNSS window, scrutinising Charge Framing, managing Prosecution Evidence, preparing Accused Statements u/s 351 BNSS (313 CrPC), and submitting Written Arguments u/s 352 BNSS.',
    summaryPa:
      'ਡਿਸਚਾਰਜ ਬਹਿਸ (60 ਦਿਨਾਂ ਦੀ BNSS ਮਿਆਦ), ਦੋਸ਼ ਆਇਦ (Charge), ਇਸਤਗਾਸਾ ਗਵਾਹੀ, ਧਾਰਾ 351 BNSS (313 CrPC) ਬਿਆਨ ਅਤੇ ਅੰਤਿਮ ਲਿਖਤੀ ਦਲੀਲਾਂ ਦੀ ਅਮਲੀ ਸਿਖਲਾਈ।',
    lessons: [
      {
        id: 'm06-l01',
        slug: 'discharge-and-framing-of-charge-bnss-trial',
        courseSlug: 'module-6-criminal-trial-charge-to-arguments',
        title: 'Discharge Applications (60-Day BNSS Window) & Framing of Charge',
        titlePa: 'ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ (60 ਦਿਨ BNSS ਮਿਆਦ) ਅਤੇ ਦੋਸ਼ ਆਇਦ (Charge)',
        titleHi: 'उन्मोचन आवेदन (60 दिन BNSS अवधि) एवं आरोप विरचन (Charge)',
        summary:
          'How to audit the Challan before Charge arguments, invoke the 60-day discharge window in Sessions trials, and challenge defective charges in Revision.',
        summaryPa:
          'ਚਲਾਨ ਦੀ ਜਾਂਚ ਕਰਕੇ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਕਿਵੇਂ ਤਿਆਰ ਕਰਨੀ ਹੈ ਅਤੇ ਗਲਤ ਦੋਸ਼ ਆਇਦ (Charge) ਵਿਰੁੱਧ ਰਿਵੀਜ਼ਨ ਦਾਇਰ ਕਰਨ ਦੀ ਵਿਧੀ।',
        whoPerforms:
          'Sessions Judge / Additional Sessions Judge / JMIC, Public Prosecutor (opens case), Defence Advocate (Discharge arguments).',
        whichOffice:
          'Concerned Trial Courtroom (Sunam Sub-Division / Sessions Division Sangrur) after Supply of Copies u/s 230 BNSS.',
        requiredDocument:
          'Complete Challan Set (verified against Ahlmad judicial file), Written Discharge Application, Ingredient-to-Evidence Comparison Chart.',
        governingStatute:
          'Sections 250–251 (Sessions Trial) & Sections 262–263 (Warrant Case on Police Report) BNSS 2023 (Old Sections 227–228 & 239–240 CrPC 1973).',
        nextStep:
          'If Discharged, accused is freed (subject to revision); if Charge is framed, record plea of "Not guilty and claim trial" and check whether erroneous Charge Order warrants Criminal Revision u/s 438 BNSS.',
        commonObjections:
          'Prosecution argues that at Charge stage only prima facie grave suspicion is seen and defence documents cannot be looked into.',
        remedyProcedure:
          'Demonstrate from the prosecution’s OWN Challan papers (uncontested FIR, MLR, FSL report, Sec. 180 statements) that essential statutory ingredients of the alleged offence are completely absent or legally barred (e.g., lack of mandatory sanction u/s 218 BNSS / 197 CrPC).',
        checklist: [
          'Verify every page of the supplied Challan u/s 230 BNSS before addressing Charge arguments.',
          'In Sessions trials governed by BNSS, note the 60-day discharge application timeline from committal u/s 250(1) BNSS.',
          'In Warrant cases on Police Report, note the 60-day discharge application timeline from supply of copies u/s 262(1) BNSS.',
          'Map each charged BNS/IPC section against its mandatory statutory ingredients and verify sanction/jurisdiction bars.',
          'Check the formal Charge Sheet for exact date, time, place, and section particulars u/s 234–235 BNSS before signing.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 227–228 CrPC 1973',
            newLaw: 'Sec. 250–251 BNSS 2023',
            note: 'Sessions discharge & charge; BNSS introduces a 60-day window from committal to prefer discharge and 60-day outer timeline for framing charge.',
          },
          {
            oldLaw: 'Sec. 239–240 CrPC 1973',
            newLaw: 'Sec. 262–263 BNSS 2023',
            note: 'Magistrate warrant-case discharge & framing of charge with 60-day discharge window from supply of documents.',
          },
        ],
        contentEn: `Arguments on Charge are the decisive filter between a baseless prosecution and years of trial. Under **BNSS 2023**, Parliament introduced explicit procedural timelines that every Punjab criminal practitioner must diarise immediately upon receiving Challan copies.\n\n**1. New BNSS Timelines at Charge Stage**\n- **Sessions Trials (Sec. 250–251 BNSS):** The accused may prefer an application for discharge within **60 days from the date of committal** (Sec. 250(1)), and the Judge is required to frame charge within **60 days from the date of first hearing on charge** (Sec. 251(1)(b)).\n- **Magistrate Warrant Trials (Sec. 262–263 BNSS):** The accused may prefer a discharge application within **60 days from the date of supply of copies** under Section 230 BNSS.\n- Always check **Section 531 BNSS** for trials pending before 01 July 2024.\n\n**2. Building an Effective Discharge Argument**\nAt Charge stage, the court does not conduct a mini-trial or weigh witness credibility—but it *must* apply judicial mind to test whether the prosecution's own relied-upon record discloses **grave suspicion** of every statutory ingredient. Focus on:\n1. **Missing Statutory Ingredients** (e.g., absence of prior dishonest intention at inception in cheating u/s 318 BNS / 420 IPC).\n2. **Legal Bars & Missing Sanction** (Sec. 218 BNSS / Sec. 197 CrPC or limitation bar u/s 514 BNSS).\n3. **Zero Admissible Evidence Against Specific Co-Accused** (implicated solely on inadmissible co-accused custodial statement without independent recovery u/s 23 BSA).`,
        contentPa: `ਦੋਸ਼ ਆਇਦ (Charge) ਅਤੇ ਡਿਸਚਾਰਜ ਬਹਿਸ ਮੁਕੱਦਮੇ ਦਾ ਸਭ ਤੋਂ ਅਹਿਮ ਪੜਾਅ ਹੈ। BNSS 2023 ਅਧੀਨ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਲਈ ਨਵੀਆਂ ਸਮਾਂ-ਸੀਮਾਵਾਂ ਦਾ ਧਿਆਨ ਰੱਖਣਾ ਲਾਜ਼ਮੀ ਹੈ।\n\n**1. 60 ਦਿਨਾਂ ਦੀ ਮਿਆਦ:** ਸੈਸ਼ਨ ਟ੍ਰਾਇਲ ਵਿੱਚ ਕਮਿਟਲ (Committal) ਤੋਂ 60 ਦਿਨਾਂ ਅੰਦਰ (**ਧਾਰਾ 250(1) BNSS**) ਅਤੇ ਵਾਰੰਟ ਕੇਸ ਵਿੱਚ ਚਲਾਨ ਦੀਆਂ ਨਕਲਾਂ ਮਿਲਣ ਤੋਂ 60 ਦਿਨਾਂ ਅੰਦਰ (**ਧਾਰਾ 262(1) BNSS**) ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ।\n\n**2. ਬਹਿਸ ਦੇ ਮੁੱਖ ਨੁਕਤੇ:** ਇਸਤਗਾਸਾ ਦੇ ਆਪਣੇ ਚਲਾਨ ਵਿੱਚੋਂ ਸਾਬਤ ਕਰੋ ਕਿ ਕਾਨੂੰਨੀ ਤੱਤ (Ingredients) ਪੂਰੇ ਨਹੀਂ ਹੁੰਦੇ, ਲਾਜ਼ਮੀ ਮਨਜ਼ੂਰੀ (Sanction) ਨਹੀਂ ਲਈ ਗਈ, ਜਾਂ ਸਿਰਫ਼ ਸਹਿ-ਮੁਲਜ਼ਮ ਦੇ ਅਯੋਗ ਬਿਆਨ ਤੋਂ ਇਲਾਵਾ ਕੋਈ ਸਬੂਤ ਨਹੀਂ ਹੈ।`,
        contentHi: `BNSS 2023 की धारा 250(1) (सत्र विचारण में कमिटल से 60 दिन) एवं धारा 262(1) (वारंट मामले में प्रतियाँ मिलने से 60 दिन) के भीतर उन्मोचन (Discharge) आवेदन की समय-सीमा का पालन करते हुए चालान में वैधानिक तत्वों के अभाव को रेखांकित करें।`,
        mcqs: [
          {
            id: 'mcq-m06-1',
            question:
              'Under Section 250(1) of BNSS 2023, within what period from the date of committal may an accused prefer an application for discharge in a Sessions trial?',
            options: ['Within 15 days', 'Within 30 days', 'Within 60 days', 'Within 180 days'],
            correctIndex: 2,
            explanation:
              'Section 250(1) BNSS 2023 specifies that the accused may prefer an application for discharge within a period of 60 days from the date of committal under Section 232.',
            statuteRef: 'Section 250(1), BNSS 2023',
          },
        ],
      },
      {
        id: 'm06-l02',
        slug: 'statement-of-accused-351-bnss-defence-and-arguments',
        courseSlug: 'module-6-criminal-trial-charge-to-arguments',
        title: 'Accused Statement u/s 351 BNSS (313 CrPC), Defence Evidence & Written Arguments u/s 352',
        titlePa: 'ਮੁਲਜ਼ਮ ਬਿਆਨ ਧਾਰਾ 351 BNSS (313 CrPC), ਬਚਾਅ ਗਵਾਹੀ ਅਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ',
        titleHi: 'अभियुक्त बयान धारा 351 BNSS (313 CrPC), बचाव साक्ष्य एवं लिखित तर्क',
        summary:
          'How to review Section 351 BNSS questionnaires, file a crisp Written Statement u/s 351(5), decide on Defence Evidence, and present Written Arguments u/s 352 BNSS.',
        summaryPa:
          'ਧਾਰਾ 351 BNSS ਦੇ ਸਵਾਲ-ਜਵਾਬ ਦੀ ਜਾਂਚ, ਧਾਰਾ 351(5) ਅਧੀਨ ਲਿਖਤੀ ਬਿਆਨ, ਬਚਾਅ ਗਵਾਹੀ ਅਤੇ ਧਾਰਾ 352 BNSS ਅਧੀਨ ਅੰਤਿਮ ਦਲੀਲਾਂ ਤਿਆਰ ਕਰਨਾ।',
        whoPerforms:
          'Trial Judge (puts incriminating circumstances directly to accused), Defence Counsel (assists with written statement & DE/Final Arguments), Public Prosecutor.',
        whichOffice:
          'Trial Courtroom (Stenographer / Reader desk) & Nazir (for Defence Witness diet money deposits).',
        requiredDocument:
          'Complete Prosecution Deposition Transcripts, Written Statement u/s 351(5) BNSS, List of Defence Witnesses & Official Record Summoning Application, 2-Page Date-and-Exhibit Written Memorandum u/s 352 BNSS.',
        governingStatute:
          'Sections 351, 352, 353, 256 & 258 BNSS 2023 (Old Sections 313, 314, 315, 233 & 235 CrPC 1973).',
        nextStep:
          'Record Sec. 351 statement -> Lead targeted Defence Evidence (only if strengthening case) -> File concise Written Arguments u/s 352 BNSS -> Await Judgment (30-day BNSS timeline u/s 258, extendable to 45 days).',
        commonObjections:
          'Generic "It is incorrect" answers without explaining undisputed admitted circumstances (e.g., ownership or presence), or forgetting to deposit DW diet money in time.',
        remedyProcedure:
          'File a structured Written Statement under Section 351(5) BNSS setting out the coherent defence version (false implication, enmity, alibi, or civil dispute) without admitting unproved prosecution facts.',
        checklist: [
          'Read every drafted Sec. 351 BNSS question before the accused signs; note any incriminating circumstance omitted by the court.',
          'Prepare a concise Written Statement u/s 351(5) BNSS if the defence relies on specific documentary records or counter-enmity.',
          'Carefully weigh whether Defence Evidence (official DDR clerk, telecom nodal officer, hospital record) is needed; never call weak private witnesses.',
          'Serve copy of Written Arguments u/s 352 BNSS to the Public Prosecutor and place it formally on the judicial file.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 313 CrPC 1973',
            newLaw: 'Sec. 351 BNSS 2023',
            note: 'Power to examine the accused without oath to explain any circumstances appearing in evidence; Sec. 351(5) expressly allows a written statement.',
          },
          {
            oldLaw: 'Sec. 314 CrPC 1973',
            newLaw: 'Sec. 352 BNSS 2023',
            note: 'Oral arguments and written memorandum of arguments placed permanently on the judicial record.',
          },
        ],
        contentEn: `Once the prosecution closes its evidence, the trial enters its most strategic defence phases: **Section 351 BNSS** (old Section 313 CrPC), **Defence Evidence**, and **Final Arguments**.\n\n**1. Mastering the Section 351 BNSS Statement**\n- No oath is administered to the accused (Sec. 351(2)), and refusal or false answers do not render the accused liable to punishment (Sec. 351(3)).\n- **Golden Appellate Rule:** Any incriminating circumstance appearing in prosecution evidence that is *not* put to the accused during Section 351/313 examination cannot be used to convict.\n- Use **Section 351(5) BNSS** to file a crisp Written Statement articulating the defence narrative (e.g., prior civil litigation, DDR counter-complaint, or absence from spot) cleanly on the judicial file.\n\n**2. Strategic Defence Evidence & Section 352 Written Arguments**\n- Summon objective official witnesses (MHC for Roznamcha DDR entries, Telecom Nodal Officer for CDR/tower location, Hospital Record Clerk for defence MLR) rather than speculative oral witnesses.\n- At Final Arguments, file a structured **Written Memorandum of Arguments under Section 352 BNSS** containing: (a) Chronology Table (Occurrence → Ruqa → FIR → Special Report → Arrest → FSL), (b) Witness Contradiction Matrix, and (c) Mandatory Statutory Non-Compliance points.`,
        contentPa: `ਇਸਤਗਾਸਾ ਗਵਾਹੀ ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ **ਧਾਰਾ 351 BNSS** (ਪੁਰਾਣੀ 313 CrPC) ਅਧੀਨ ਮੁਲਜ਼ਮ ਦੇ ਬਿਆਨ ਦਰਜ ਹੁੰਦੇ ਹਨ। ਮੁਲਜ਼ਮ ਨੂੰ ਸਹੁੰ ਨਹੀਂ ਚੁਕਾਈ ਜਾਂਦੀ ਅਤੇ ਕੋਈ ਵੀ ਦੋਸ਼-ਸੂਚਕ ਤੱਥ ਜੋ ਮੁਲਜ਼ਮ ਦੇ ਸਾਹਮਣੇ ਨਹੀਂ ਰੱਖਿਆ ਗਿਆ, ਸਜ਼ਾ ਲਈ ਨਹੀਂ ਵਰਤਿਆ ਜਾ ਸਕਦਾ।\n\n**ਲਿਖਤੀ ਬਿਆਨ ਅਤੇ ਅੰਤਿਮ ਦਲੀਲਾਂ:** **ਧਾਰਾ 351(5) BNSS** ਅਧੀਨ ਸਪੱਸ਼ਟ ਲਿਖਤੀ ਬਿਆਨ ਦਾਇਰ ਕਰੋ। ਅੰਤਿਮ ਬਹਿਸ ਮੌਕੇ **ਧਾਰਾ 352 BNSS** ਅਧੀਨ ਤਾਰੀਖ਼-ਵਾਰ ਸੰਖੇਪ ਚਾਰਟ ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸਾਂ ਦੀ ਸੂਚੀ ਫਾਈਲ ਉੱਤੇ ਜ਼ਰੂਰ ਲਗਾਓ।`,
        contentHi: `अभियोजन साक्ष्य बंद होने पर धारा 351 BNSS (पूर्व 313 CrPC) के अंतर्गत अभियुक्त का बिना शपथ परीक्षण किया जाता है। धारा 351(5) में लिखित कथन एवं धारा 352 BNSS में कालानुक्रमिक लिखित तर्क ज्ञापन पत्रावली पर अवश्य दाखिल करें।`,
        mcqs: [
          {
            id: 'mcq-m06-2',
            question:
              'Which subsection of Section 351 BNSS 2023 permits the court to take the assistance of the Prosecutor and Defence Counsel in preparing relevant questions and allows the accused to file a written statement?',
            options: [
              'Section 351(1) BNSS',
              'Section 351(2) BNSS',
              'Section 351(5) BNSS',
              'Section 352(3) BNSS',
            ],
            correctIndex: 2,
            explanation:
              'Section 351(5) BNSS 2023 (mirroring Section 313(5) CrPC) allows the court to take help from Prosecutor and Defence Counsel in preparing questions and permits filing a written statement by the accused as sufficient compliance.',
            statuteRef: 'Section 351(5), BNSS 2023',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m07',
    slug: 'module-7-criminal-evidence-bsa-courtroom-proof',
    moduleNumber: 7,
    title: 'Module 7: Criminal Evidence Academy — BSA 2023 vs IEA 1872 Proof',
    titlePa: 'ਮੋਡੀਊਲ 7: ਫੌਜਦਾਰੀ ਸਬੂਤ ਅਕੈਡਮੀ — BSA 2023 ਬਨਾਮ IEA 1872',
    titleHi: 'मॉड्यूल 7: फौजदारी साक्ष्य अकादमी — BSA 2023 बनाम IEA 1872',
    subjectTag: 'Criminal Evidence Academy',
    jurisdictionFocus: 'Trial & Sessions Courts Across Punjab',
    summary:
      'Practical courtroom mastery of Bharatiya Sakshya Adhiniyam 2023 vs Indian Evidence Act 1872: relevancy & admissibility, Sec. 23 BSA discovery memos (Fard Inkishaf), primary vs secondary documentary proof, Examination-in-Chief foundation, and Exhibit vs Mark objections.',
    summaryPa:
      'ਭਾਰਤੀ ਸਾਕਸ਼ਿਆ ਅਧਿਨਿਯਮ 2023 ਬਨਾਮ IEA 1872: ਪ੍ਰਸੰਗਿਕਤਾ, ਧਾਰਾ 23 BSA ਫਰਦ ਇੰਕਿਸ਼ਾਫ਼, ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤ, Exhibit ਬਨਾਮ Mark ਅਤੇ ਅਦਾਲਤੀ ਇਤਰਾਜ਼।',
    lessons: [
      {
        id: 'm07-l01',
        slug: 'relevancy-confessions-and-section-23-bsa-discovery',
        courseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
        title: 'Relevancy, Bar on Police Confessions & Sec. 23 BSA (Old 25–27 IEA) Discovery Memos',
        titlePa: 'ਪ੍ਰਸੰਗਿਕਤਾ, ਪੁਲਿਸ ਇਕਬਾਲੀਆ ਬਿਆਨ ਉੱਤੇ ਰੋਕ ਅਤੇ ਧਾਰਾ 23 BSA (27 IEA)',
        titleHi: 'सुसंगति, पुलिस संस्वीकृति पर रोक एवं धारा 23 BSA (27 IEA) प्रकटीकरण',
        summary:
          'Separating admissible discovery facts from inadmissible custodial confessions in Punjab Police disclosure memos (Fard Inkishaf).',
        summaryPa:
          'ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਲਿਖੇ ਫਰਦ ਇੰਕਿਸ਼ਾਫ਼ ਵਿੱਚੋਂ ਕਾਨੂੰਨੀ ਤੌਰ ਉੱਤੇ ਯੋਗ ਅਤੇ ਅਯੋਗ ਹਿੱਸਿਆਂ ਦੀ ਪਛਾਣ ਕਰਨੀ।',
        whoPerforms:
          'Trial Judge, Public Prosecutor tendering Fard Inkishaf & Fard Baramadgi, Defence Counsel objecting to inadmissible portions.',
        whichOffice:
          'Trial Courtroom during Examination of Investigating Officer and Recovery Witnesses.',
        requiredDocument:
          'Disclosure Memo (Fard Inkishaf), Recovery Memo (Fard Baramadgi), Site Plan of Recovery Spot, Audio-Video Recording u/s 105 BNSS.',
        governingStatute:
          'Sections 3–50 & Section 23 BSA 2023 (Old Sections 5–55 & Sections 25–27 IEA 1872).',
        nextStep:
          'Object whenever prosecution attempts to read out self-incriminating confession portions of a disclosure memo beyond the exact fact distinctly discovered.',
        commonObjections:
          'Police record an entire narrative confession ("I murdered X with this weapon and hid it...") inside Fard Inkishaf and treat the whole memo as substantive evidence.',
        remedyProcedure:
          'Invoke Section 23(1)–(2) BSA (old Sections 25–26 IEA) so the court marks ONLY the narrow discovery portion leading to a *new* physical fact from a place exclusively within the accused’s knowledge—and test whether the place was open/accessible to all or already known to police.',
        checklist: [
          'Check whether the trial is governed by BSA 2023 or IEA 1872 (check commencement & pending status).',
          'Confirm accused was actually in police custody when the Sec. 23 proviso statement was recorded.',
          'Separate the inadmissible confession ("I committed the offence") from the narrow discovery statement ("I can get X recovered from Y").',
          'Verify whether the recovery spot was an open public area accessible to anyone or already known to the police prior to the disclosure.',
          'Check for independent witnesses and mandatory Sec. 105 BNSS audio-video recording of search/seizure.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sections 25, 26 & 27 IEA 1872',
            newLaw: 'Section 23(1), 23(2) & Proviso BSA 2023',
            note: 'BSA consolidates Sections 25, 26, and 27 IEA into a single unified Section 23.',
          },
          {
            oldLaw: 'Sections 5–55 IEA 1872',
            newLaw: 'Sections 3–50 BSA 2023',
            note: 'Relevancy of facts: res gestae (Sec. 4 BSA / Sec. 6 IEA), motive/conduct (Sec. 6 BSA / Sec. 8 IEA), dying declaration (Sec. 26 BSA / Sec. 32 IEA).',
          },
        ],
        contentEn: `One of the most frequent courtroom errors is treating **Relevancy** and **Admissibility** as identical. A fact may be logically relevant, yet strictly inadmissible if barred by statute—most classically a confession made to a police officer.\n\n**1. Section 23 BSA 2023 Consolidates Sections 25–27 IEA**\n- **Section 23(1) BSA** (old Sec. 25 IEA): No confession made to a police officer shall be proved as against a person accused of any offence.\n- **Section 23(2) BSA** (old Sec. 26 IEA): No confession made by any person while in police custody shall be proved against him unless made in the immediate presence of a Magistrate.\n- **Proviso to Section 23(2) BSA** (old Sec. 27 IEA): Only *so much* of information received from an accused in police custody as relates **distinctly to the fact thereby discovered** may be proved.\n\n**2. Scrutinising a Punjab Police *Fard Inkishaf* (Disclosure Memo)**\nWhen the IO produces a disclosure memo in court:\n1. Object immediately if the prosecution attempts to exhibit the confessional narrative.\n2. Test **prior knowledge**: If police already knew the location, nothing was "discovered" pursuant to the disclosure.\n3. Test **exclusive possession**: Recovery from an open field, unlocked shed, or common courtyard accessible to others carries weak evidentiary weight.`,
        contentPa: `ਅਦਾਲਤ ਵਿੱਚ **ਪ੍ਰਸੰਗਿਕਤਾ (Relevancy)** ਅਤੇ **ਗ੍ਰਾਹਣਯੋਗਤਾ (Admissibility)** ਦਾ ਫ਼ਰਕ ਸਮਝਣਾ ਬੇਹੱਦ ਜ਼ਰੂਰੀ ਹੈ।\n\n**ਧਾਰਾ 23 BSA 2023 (ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 25–27 IEA):** ਪੁਲਿਸ ਅਫ਼ਸਰ ਅੱਗੇ ਜਾਂ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਕੋਈ ਵੀ ਇਕਬਾਲੀਆ ਬਿਆਨ ਮੁਲਜ਼ਮ ਵਿਰੁੱਧ ਸਾਬਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ। ਸਿਰਫ਼ ਪ੍ਰੋਵਿਜ਼ੋ ਅਧੀਨ **ਫਰਦ ਇੰਕਿਸ਼ਾਫ਼** ਦਾ ਓਨਾ ਹੀ ਹਿੱਸਾ ਯੋਗ ਹੁੰਦਾ ਹੈ ਜੋ ਕਿਸੇ ਨਵੀਂ ਬਰਾਮਦਗੀ (Discovery of Fact) ਨਾਲ ਸਿੱਧਾ ਜੁੜਿਆ ਹੋਵੇ। ਖੁੱਲ੍ਹੀ ਜਾਂ ਆਮ ਪਹੁੰਚ ਵਾਲੀ ਥਾਂ ਤੋਂ ਬਰਾਮਦਗੀ ਉੱਤੇ ਜਿਰਾਹ ਵਿੱਚ ਸਵਾਲ ਖੜ੍ਹੇ ਕਰੋ।`,
        contentHi: `धारा 23 BSA 2023 (पूर्व धारा 25–27 IEA) के तहत पुलिस अधिकारी के समक्ष या पुलिस अभिरक्षा में की गई संस्वीकृति अग्राह्य है; केवल प्रकटीकरण का उतना ही अंश ग्राह्य है जिससे किसी नए तथ्य की स्पष्ट बरामदगी होती है।`,
        mcqs: [
          {
            id: 'mcq-m07-1',
            question:
              'Which single section of the Bharatiya Sakshya Adhiniyam (BSA), 2023 consolidates the bar on confessions to police officers and the discovery proviso previously contained in Sections 25, 26, and 27 of the IEA 1872?',
            options: ['Section 14 BSA', 'Section 23 BSA', 'Section 57 BSA', 'Section 148 BSA'],
            correctIndex: 1,
            explanation:
              'Section 23 BSA 2023 combines old Section 25 (23(1)), old Section 26 (23(2)), and old Section 27 (Proviso to 23(2)) into one consolidated provision.',
            statuteRef: 'Section 23, Bharatiya Sakshya Adhiniyam 2023',
          },
        ],
      },
      {
        id: 'm07-l02',
        slug: 'documentary-proof-exhibits-marks-and-objections',
        courseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
        title: 'Documentary Proof, Examination-in-Chief Foundation, Exhibits vs Marks & Objections',
        titlePa: 'ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤ, ਮੁੱਖ ਗਵਾਹੀ, Exhibit ਬਨਾਮ Mark ਅਤੇ ਅਦਾਲਤੀ ਇਤਰਾਜ਼',
        titleHi: 'दस्तावेज़ी साक्ष्य, मुख्य परीक्षा, Exhibit बनाम Mark एवं आपत्तियाँ',
        summary:
          'Exact courtroom procedure for proving primary and secondary documents u/s 56–60 BSA, tendering exhibits in chief, and raising timely mode-of-proof objections.',
        summaryPa:
          'ਧਾਰਾ 56–60 BSA ਅਧੀਨ ਪ੍ਰਾਇਮਰੀ ਅਤੇ ਸੈਕੰਡਰੀ ਦਸਤਾਵੇਜ਼ ਸਾਬਤ ਕਰਨਾ, ਮੁੱਖ ਗਵਾਹੀ (Examination-in-Chief) ਵਿੱਚ ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਕਰਨਾ ਅਤੇ Exhibit/Mark ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣੇ।',
        whoPerforms:
          'Examining Advocate (Prosecution or Defence), Opposing Counsel raising timely objections, Trial Judge recording exhibit endorsement.',
        whichOffice:
          'Trial Courtroom (Witness Box & Stenographer Record) during PE and DE.',
        requiredDocument:
          'Original Document (Primary Evidence u/s 57 BSA) or Certified Copy / Foundation for Secondary Evidence (Sec. 58 & 60 BSA), Proof of Execution Witness.',
        governingStatute:
          'Sections 56–60, 65, 74–78 & 142–143 BSA 2023 (Old Sections 61–65, 67, 74–79 & 137–138 IEA 1872).',
        nextStep:
          'Ensure the court records your exact objection ("Objected to as to mode of proof and admissibility") BEFORE the stenographer writes Ex.P/Ex.D on the document.',
        commonObjections:
          'Opposing counsel tenders an uncertified photocopy or a document authored by an absent third party and seeks an Exhibit number without proving execution or foundation for secondary evidence.',
        remedyProcedure:
          'Rise immediately before the exhibit mark is inscribed and request the Judge to mark it only as "Mark A/B" (for identification, not proved) or record a formal objection to mode of proof and admissibility.',
        checklist: [
          'Distinguish clearly: "Mark" = identified for reference only (NOT legally proved); "Exhibit (Ex. P / Ex. D)" = tendered and marked in evidence.',
          'Remember: Mere marking of an Exhibit does NOT dispense with proof of its truth/contents if execution is unproved.',
          'Never ask leading questions on disputed facts during Examination-in-Chief (barred u/s 146 BSA / Sec. 142 IEA).',
          'Raise mode-of-proof objections (e.g., photocopy without Sec. 60 BSA foundation or missing Sec. 63(4) certificate) IMMEDIATELY when tendered—do not wait for Final Arguments.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sections 61–65 IEA 1872',
            newLaw: 'Sections 56–60 BSA 2023',
            note: 'Primary and secondary documentary proof; Sec. 57 BSA expands Explanations to expressly include electronic/digital records stored simultaneously or sequentially.',
          },
          {
            oldLaw: 'Sections 137–138 & 142 IEA 1872',
            newLaw: 'Sections 142–143 & 146 BSA 2023',
            note: 'Order of examinations (Chief, Cross, Re-examination) and bar on leading questions in Examination-in-Chief without court permission.',
          },
        ],
        contentEn: `Many criminal appeals fail or succeed on a single sentence recorded—or omitted—during **Examination-in-Chief** when a document is handed to a witness.\n\n**1. Primary vs Secondary Evidence (Sec. 56–60 BSA)**\n- Documents must ordinarily be proved by **Primary Evidence** (the original document itself, Sec. 57 & 59 BSA).\n- **Secondary Evidence** (photocopies, certified copies, oral accounts u/s 58 BSA) is admissible *only* after laying statutory foundation under **Section 60 BSA** (e.g., original lost/destroyed, in possession of opposite party despite notice, or a public document).\n\n**2. Exhibit vs Mark — What Every Junior Advocate Must Watch**\n- **Mark (e.g., Mark A / Mark PW-1/1):** Used when a witness refers to a document that is *not* yet legally proved (such as an uncertified photocopy or document authored by someone else). A "Marked" document cannot ordinarily be read as substantive proved evidence.\n- **Exhibit (e.g., Ex. P1 / Ex. PA / Ex. D1):** Assigned when a document is formally tendered in evidence. However, **timely objection is critical**:\n  - Objections to **inherent inadmissibility** (e.g., police confession u/s 23 BSA) can be raised at any stage.\n  - Objections to **mode of proof** (e.g., tendering a photocopy instead of original) **must be raised immediately** when the document is tendered, otherwise the objection may be deemed waived in appeal.`,
        contentPa: `ਮੁੱਖ ਗਵਾਹੀ (Examination-in-Chief) ਦੌਰਾਨ ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ **Exhibit (Ex.P / Ex.D)** ਜਾਂ **Mark** ਲੱਗਣ ਸਮੇਂ ਵਕੀਲ ਦੀ ਚੌਕਸੀ ਬੇਹੱਦ ਅਹਿਮ ਹੈ।\n\n**1. Mark ਬਨਾਮ Exhibit:** ਜਦੋਂ ਕਿਸੇ ਦਸਤਾਵੇਜ਼ ਦੀ ਫੋਟੋਕਾਪੀ ਜਾਂ ਅਪ੍ਰਮਾਣਿਤ ਕਾਪੀ ਪੇਸ਼ ਕੀਤੀ ਜਾਵੇ, ਤਾਂ ਉਸ ਨੂੰ ਸਿਰਫ਼ **Mark** ਕਰਵਾਓ। **ਧਾਰਾ 57–60 BSA** ਅਧੀਨ ਅਸਲ ਦਸਤਾਵੇਜ਼ (Primary Evidence) ਤੋਂ ਬਿਨਾਂ ਸੈਕੰਡਰੀ ਸਬੂਤ ਦੀ ਕਾਨੂੰਨੀ ਨੀਂਹ (Foundation) ਲਾਜ਼ਮੀ ਹੈ।\n\n**2. ਸਮੇਂ ਸਿਰ ਇਤਰਾਜ਼:** ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਹੁੰਦੇ ਸਾਰ *"Objected to as to mode of proof and admissibility"* ਰਿਕਾਰਡ ਕਰਵਾਓ—ਅੰਤਿਮ ਬਹਿਸ ਤੱਕ ਉਡੀਕ ਨਾ ਕਰੋ।`,
        contentHi: `मुख्य परीक्षा के दौरान दस्तावेज़ प्रस्तुत करते समय 'Mark' (केवल पहचान) एवं 'Exhibit' (साक्ष्य में अंकित) का अंतर समझें। धारा 56–60 BSA के अंतर्गत साक्ष्य के तरीके (Mode of Proof) पर आपत्ति दस्तावेज़ प्रस्तुत होते ही तत्काल दर्ज कराएँ।`,
        mcqs: [
          {
            id: 'mcq-m07-2',
            question:
              'When must a trial advocate raise an objection regarding the "mode of proof" of a document (for example, an uncertified photocopy tendered without secondary-evidence foundation)?',
            options: [
              'For the first time during High Court appeal',
              'Only during Final Arguments under Section 352 BNSS',
              'Immediately at the moment the document is tendered in evidence before it is exhibited without objection',
              'Only after the Statement of Accused under Section 351 BNSS',
            ],
            correctIndex: 2,
            explanation:
              'An objection to the mode of proof must be taken promptly when the document is tendered in evidence so the tendering party has an opportunity to cure the defect; failing to object on time can result in waiver.',
            statuteRef: 'Sections 57–60 BSA 2023 / Trial Evidence Practice',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m08',
    slug: 'module-8-cross-examination-witness-impeachment',
    moduleNumber: 8,
    title: 'Module 8: Cross-Examination & Witness Impeachment Academy',
    titlePa: 'ਮੋਡੀਊਲ 8: ਜਿਰਾਹ (Cross-Examination) ਅਤੇ ਗਵਾਹ ਪਰਖ ਅਕੈਡਮੀ',
    titleHi: 'मॉड्यूल 8: प्रतिपरीक्षा (Cross-Examination) एवं साक्षी परीक्षण अकादमी',
    subjectTag: 'Cross-Examination Academy',
    jurisdictionFocus: 'Trial Courts (Sunam / Sangrur) & Sessions Trials',
    summary:
      'Disciplined courtroom cross-examination: the 3-step prior statement confrontation formula u/s 148 BSA (145 IEA), impeaching witness credit u/s 158 BSA, and structured matrices for Investigating Officers, Recovery Witnesses, and Medical Officers.',
    summaryPa:
      'ਧਾਰਾ 148 BSA (145 IEA) ਅਧੀਨ ਪਿਛਲੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨ ਦੀ 3-ਪੜਾਵੀ ਤਕਨੀਕ ਅਤੇ ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO), ਰਿਕਵਰੀ ਗਵਾਹਾਂ ਤੇ ਡਾਕਟਰ ਨਾਲ ਜਿਰਾਹ।',
    lessons: [
      {
        id: 'm08-l01',
        slug: 'prior-statement-contradiction-148-bsa-and-impeachment',
        courseSlug: 'module-8-cross-examination-witness-impeachment',
        title: 'Confronting Prior Statements (Sec. 148 BSA / 145 IEA) & Proving Omissions Through IO',
        titlePa: 'ਪਿਛਲੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ (ਧਾਰਾ 148 BSA) ਅਤੇ IO ਰਾਹੀਂ ਓਮਿਸ਼ਨ ਸਾਬਤ ਕਰਨਾ',
        titleHi: 'पूर्व कथनों से विरोधाभास (धारा 148 BSA) एवं IO द्वारा लोप सिद्ध करना',
        summary:
          'How to execute legally flawless confrontations with Sec. 180 BNSS (161 CrPC) statements and FIRs so contradictions hold up in judgment and appeal.',
        summaryPa:
          'ਧਾਰਾ 180 BNSS (161 CrPC) ਦੇ ਬਿਆਨਾਂ ਅਤੇ FIR ਨਾਲ ਗਵਾਹ ਦੇ ਵਿਰੋਧਾਭਾਸ ਨੂੰ ਕਾਨੂੰਨੀ ਤੌਰ ਉੱਤੇ ਸਹੀ ਢੰਗ ਨਾਲ ਰਿਕਾਰਡ ਕਰਵਾਉਣ ਦੀ ਵਿਧੀ।',
        whoPerforms:
          'Cross-Examining Defence Advocate, Witness in Witness Box, Investigating Officer (subsequently proving omissions), Trial Judge.',
        whichOffice:
          'Trial Courtroom during Prosecution Evidence (PE).',
        requiredDocument:
          'Highlighted Copies of FIR, Sec. 180 BNSS (161 CrPC) Statements, Sec. 183 BNSS (164 CrPC) Statements, and Witness Cross-Examination Preparation Sheet.',
        governingStatute:
          'Sections 143, 146, 148, 149 & 158 BSA 2023 (Old Sections 138, 143, 145, 146 & 155 IEA 1872); Section 181 BNSS 2023 (Old Section 162 CrPC).',
        nextStep:
          'After confronting the witness with marked portions (Ex. DA / Ex. DB), keep a running IO Cross-Examination Log so every single omission/contradiction is formally proved when the IO testifies.',
        commonObjections:
          'Advocate argues contradictions during Final Arguments without ever drawing the witness’s attention to the exact portion of the prior statement during cross-examination.',
        remedyProcedure:
          'Always follow the mandatory 3-step statutory loop under Section 148 BSA + Section 181 BNSS: (1) Lock the court statement, (2) Confront with the exact marked lines of the prior statement, and (3) Prove the omission/exact recording through the Investigating Officer.',
        checklist: [
          'Use short, single-fact leading questions (permitted in cross-examination u/s 146(4) BSA).',
          'Never ask "Why?"—asking a witness to explain gives them space to repair the contradiction.',
          'Mark confronted portions clearly on the Sec. 180 BNSS statement (e.g., Portion A to A1, Ex. DA).',
          'For material omissions (a crucial fact stated in court for the first time, missing from Sec. 180 statement), ask the witness if they told police, confront them with its absence, and prove the omission via the IO.',
          'Put your specific defence suggestions cleanly at the close of cross-examination.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 145 IEA 1872',
            newLaw: 'Sec. 148 BSA 2023',
            note: 'Mandatory procedure to draw witness’s attention to specific parts of a previous written statement intended to contradict them.',
          },
          {
            oldLaw: 'Sec. 162 CrPC 1973',
            newLaw: 'Sec. 181 BNSS 2023',
            note: 'Police statements u/s 180 BNSS cannot be used to corroborate a prosecution witness—only to contradict them in the manner provided by Sec. 148 BSA.',
          },
        ],
        contentEn: `Cross-examination is not an argument with a witness—it is a disciplined statutory extraction of facts for the Judge and appellate court.\n\n**The Mandatory 3-Step Statutory Confrontation Formula (Sec. 148 BSA + Sec. 181 BNSS)**\n1. **Step 1 — Lock the Testimony:** Confirm the exact assertion the witness just made in court without alerting them to the trap (*"You stated before police that accused A was holding an iron rod?"*).\n2. **Step 2 — Confront with Prior Writing:** Draw the witness's attention to their exact **Section 180 BNSS (161 CrPC)** statement (*"Attention of the witness is drawn to statement Ex. DA where the words 'iron rod' are not recorded"*).\n3. **Step 3 — Prove Through the Investigating Officer:** Because police statements are unsigned, if the witness denies or claims *"I told police, I don't know why they didn't write it"*, the contradiction or omission is **legally incomplete** until you ask the Investigating Officer in cross-examination: *"Did PW-1 state to you that accused A carried an iron rod?"* — *"No, he did not state so, I recorded verbatim what he stated."*\n\n**Testing Credit u/s 149 & 158 BSA**\nTest veracity, station in life, prior enmity/litigation, natural opportunity to observe (lighting, distance, visibility), and conduct immediately after the alleged occurrence.`,
        contentPa: `ਜਿਰਾਹ (Cross-Examination) ਗਵਾਹ ਨਾਲ ਬਹਿਸ ਕਰਨਾ ਨਹੀਂ, ਸਗੋਂ ਕਾਨੂੰਨੀ ਤਰੀਕੇ ਨਾਲ ਸੱਚ ਅਤੇ ਵਿਰੋਧਾਭਾਸ ਰਿਕਾਰਡ ਉੱਤੇ ਲਿਆਉਣਾ ਹੈ।\n\n**ਧਾਰਾ 148 BSA ਅਤੇ 181 BNSS ਦਾ 3-ਪੜਾਵੀ ਨਿਯਮ:**\n1. ਪਹਿਲਾਂ ਗਵਾਹ ਦੇ ਅਦਾਲਤੀ ਬਿਆਨ ਨੂੰ ਪੱਕਾ ਕਰੋ।\n2. ਉਸ ਦਾ ਧਿਆਨ ਧਾਰਾ 180 BNSS (161 CrPC) ਦੇ ਪਿਛਲੇ ਲਿਖਤੀ ਬਿਆਨ ਦੇ ਖ਼ਾਸ ਹਿੱਸੇ (Ex. DA) ਵੱਲ ਦਿਵਾਓ।\n3. ਜਦੋਂ ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO) ਗਵਾਹੀ ਦੇਣ ਆਵੇ, ਤਾਂ IO ਕੋਲੋਂ ਉਹ ਓਮਿਸ਼ਨ/ਵਿਰੋਧਾਭਾਸ ਪੱਕੇ ਤੌਰ ਉੱਤੇ ਸਾਬਤ ਕਰਵਾਓ—ਇਸ ਤੋਂ ਬਿਨਾਂ ਵਿਰੋਧਾਭਾਸ ਅਧੂਰਾ ਰਹਿ ਜਾਂਦਾ ਹੈ।`,
        contentHi: `धारा 148 BSA एवं धारा 181 BNSS के अंतर्गत पूर्व पुलिस कथन से विरोधाभास सिद्ध करने के लिए साक्षी का ध्यान विशिष्ट अंश की ओर आकृष्ट करें और उसके पश्चात् विवेचना अधिकारी (IO) से लोप/विरोधाभास की औपचारिक पुष्टि कराएँ।`,
        mcqs: [
          {
            id: 'mcq-m08-1',
            question:
              'If a prosecution witness claims in court that they told a crucial fact to police during investigation, but it is absent from their Section 180 BNSS (161 CrPC) statement, what final step completes proof of that omission?',
            options: [
              'Asking the Court Reader to highlight the FIR',
              'Proving through the Investigating Officer in cross-examination that the witness never stated that fact and the statement was recorded verbatim',
              'Submitting an unsigned copy of the statement during Final Arguments',
              'Calling the Complainant again in Re-examination',
            ],
            correctIndex: 1,
            explanation:
              'After confronting the witness under Section 148 BSA with the omission, the defence must prove the omission through the Investigating Officer who recorded the Section 180 BNSS statement.',
            statuteRef: 'Section 148 BSA 2023 & Section 181 BNSS 2023',
          },
        ],
      },
      {
        id: 'm08-l02',
        slug: 'cross-examining-io-recovery-and-medical-witnesses',
        courseSlug: 'module-8-cross-examination-witness-impeachment',
        title: 'Structured Cross-Examination of Investigating Officer, Recovery Witnesses & Medical Officer',
        titlePa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO), ਰਿਕਵਰੀ ਗਵਾਹਾਂ ਅਤੇ ਡਾਕਟਰ (MLR/PMR) ਨਾਲ ਜਿਰਾਹ',
        titleHi: 'विवेचना अधिकारी (IO), बरामदगी साक्षी एवं चिकित्सा अधिकारी की प्रतिपरीक्षा',
        summary:
          'Targeted Punjab trial cross-examination checklists for Police IOs, Recovery/Malkhana officials, and Medical Officers proving MLRs and Post-Mortem Reports.',
        summaryPa:
          'ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ IO, ਮਾਲਖਾਨਾ MHC, ਰਿਕਵਰੀ ਗਵਾਹਾਂ ਅਤੇ MLR/ਪੋਸਟਮਾਰਟਮ ਡਾਕਟਰ ਨਾਲ ਜਿਰਾਹ ਕਰਨ ਦੇ ਸਟੀਕ ਨੁਕਤੇ।',
        whoPerforms:
          'Defence Advocate cross-examining IO, Recovery Witness / MHC, and Government Medical Officer (Civil Hospital Sunam / Sangrur).',
        whichOffice:
          'Trial Courtroom (JMIC / Sessions Court / Special Court NDPS).',
        requiredDocument:
          'Roznamcha DDR Extracts (Departure/Arrival), Site Plan (Naksha Mauka), Recovery Memos, Register No. 19, Road Certificate, MLR / PMR & X-Ray/Ortho Opinion.',
        governingStatute:
          'Sections 39, 143, 148 & 149 BSA 2023; Sections 105, 176 & 192 BNSS 2023; Punjab Police Rules Ch. 22.',
        nextStep:
          'Record every proved contradiction, timeline gap, seal discrepancy, or medical-ocular inconsistency straight into your Final Arguments Synopsis.',
        commonObjections:
          'Random unplanned questioning of an experienced Investigating Officer often allows the IO to fill gaps in the prosecution case.',
        remedyProcedure:
          'Follow a disciplined topic-bound cross-examination matrix: (1) Timelines (Ruqa vs FIR vs DDR Rawangi/Amad vs Special Report), (2) Place & Independent Witnesses, (3) Seal & Malkhana Chain, and (4) Medical-Ocular alignment (weapon type, injury duration, direction).',
        checklist: [
          'IO Matrix: Compare FIR number appearing on spot recovery memos prepared BEFORE the constable returned with the FIR number.',
          'IO Matrix: Check DDR departure/arrival entries, private vehicle log, and omission of independent public witnesses in populated areas.',
          'Malkhana MHC Matrix: Verify Register No. 19 deposit time, specimen seal custody (who kept the seal after use?), and Road Certificate dispatch date.',
          'Medical Officer Matrix: Check probable duration of injury, blunt vs sharp weapon consistency, superficial/friendly-hand possibility, and absence of patient history naming assailants.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 45 IEA 1872',
            newLaw: 'Sec. 39 BSA 2023',
            note: 'Opinions of experts (Medical Officers, FSL/CFSL examiners, electronic experts) are advisory and tested against ocular and scientific consistency.',
          },
          {
            oldLaw: 'Sec. 172 CrPC 1973',
            newLaw: 'Sec. 192 BNSS 2023',
            note: 'Police Case Diary (Zimni) rules: accused cannot routinely inspect diary unless used by IO to refresh memory or by Court to contradict IO.',
          },
        ],
        contentEn: `Experienced Investigating Officers and Medical Officers have testified in hundreds of trials. Unstructured cross-examination helps the prosecution; structured, document-anchored questioning exposes real flaws.\n\n**1. Investigating Officer (IO) & Recovery Witness Matrix**\n- **Timeline Alignment:** Cross-check exact times across the *Ruqa*, FIR registration, Special Report receipt by the Magistrate, and Police Station *Roznamcha* departure/arrival entries.\n- **FIR Number on Pre-FIR Memos:** Ask when the *Fard Baramadgi* or *Consent Memo* was written versus when the FIR was registered—if the FIR number appears in the same ink and flow on a pre-FIR memo without explanation, record the admission.\n- **Seal Integrity & Link Evidence:** Ask whose seal was affixed, to whom the seal was handed after use, and when it was returned.\n\n**2. Medical Officer (MLR / PMR) Matrix**\n- **Duration of Injuries:** Compare medical duration (*"within 6 hours"* / *"12–24 hours"*) with the alleged occurrence time.\n- **Weapon & Seat of Injury:** Test whether an alleged sharp-edged weapon (*kirpan / gandasa*) matches a lacerated (blunt) wound or incised wound, and check whether the MLR records the history of assault and assailant names.`,
        contentPa: `ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO) ਅਤੇ ਡਾਕਟਰ ਨਾਲ ਜਿਰਾਹ ਹਮੇਸ਼ਾ ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ ਅਧਾਰਿਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ:\n\n**1. IO ਅਤੇ ਰਿਕਵਰੀ ਗਵਾਹ:** ਰੁੱਕੇ, FIR, ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਅਤੇ ਰੋਜ਼ਨਾਮਚਾ ਰਵਾਂਗੀ/ਆਮਦ ਦੇ ਸਮੇਂ ਦਾ ਮਿਲਾਣ ਕਰੋ; FIR ਤੋਂ ਪਹਿਲਾਂ ਬਣੇ ਮੈਮੋ ਉੱਤੇ FIR ਨੰਬਰ ਲਿਖੇ ਹੋਣ ਅਤੇ ਸੀਲ ਕਿਸ ਨੂੰ ਸੌਂਪੀ ਗਈ, ਇਸ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛੋ।\n\n**2. ਡਾਕਟਰ (MLR/PMR):** ਸੱਟਾਂ ਦੀ ਮਿਆਦ (Duration), ਤੇਜ਼ਧਾਰ ਬਨਾਮ ਖੁੰਢੇ ਹਥਿਆਰ ਦਾ ਮਿਲਾਣ, ਅਤੇ ਮਰੀਜ਼ ਵੱਲੋਂ ਦਾਖ਼ਲੇ ਸਮੇਂ ਲਿਖਵਾਏ ਇਤਿਹਾਸ ਦੀ ਜਾਂਚ ਕਰੋ।`,
        contentHi: `विवेचना अधिकारी की प्रतिपरीक्षा में रुक्का, प्राथमिकी, विशेष रिपोर्ट, रोजनामचा प्रविष्टियों और सील की अभिरक्षा का मिलान करें; चिकित्सा अधिकारी से चोटों की अवधि और हथियार की प्रकृति के वैज्ञानिक सामंजस्य का परीक्षण करें।`,
        mcqs: [
          {
            id: 'mcq-m08-2',
            question:
              'Under Section 192 BNSS 2023 (old Section 172 CrPC), when does the defence acquire a right to inspect relevant entries of the Police Case Diary (Zimni)?',
            options: [
              'Automatically along with the FIR copy',
              'When the Investigating Officer uses the diary to refresh memory in the witness box, or the Court uses it to contradict the police officer',
              'Only after conviction in the High Court',
              'Never under any circumstance',
            ],
            correctIndex: 1,
            explanation:
              'Section 192(3) BNSS 2023 preserves the rule that while an accused cannot call for police diaries as of right, if they are used by the police officer to refresh memory or by the Court to contradict him, Sections 148 and 164 BSA apply.',
            statuteRef: 'Section 192(3), BNSS 2023',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m09',
    slug: 'module-9-criminal-appeals-revisions-hc-quashing',
    moduleNumber: 9,
    title: 'Module 9: Criminal Appeals, Revisions & P&H High Court Quashing (CRM-M)',
    titlePa: 'ਮੋਡੀਊਲ 9: ਫੌਜਦਾਰੀ ਅਪੀਲ, ਰਿਵੀਜ਼ਨ ਅਤੇ ਹਾਈ ਕੋਰਟ ਕੁਆਸ਼ਿੰਗ (CRM-M)',
    titleHi: 'मॉड्यूल 9: फौजदारी अपील, पुनरीक्षण एवं उच्च न्यायालय निरस्तीकरण (CRM-M)',
    subjectTag: 'Appellate & High Court Practice',
    jurisdictionFocus: 'Sessions Court Sangrur & Punjab and Haryana High Court, Chandigarh',
    summary:
      'Post-judgment and High Court remedies: certified copy limitation exclusion, Criminal Appeal u/s 415 BNSS, Suspension of Sentence u/s 430 BNSS, Revision u/s 438–442 BNSS, and Section 528 BNSS / 482 CrPC quashing petitions.',
    summaryPa:
      'ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਤੇ ਮਿਆਦ, ਧਾਰਾ 415 BNSS ਅਪੀਲ, ਧਾਰਾ 430 BNSS ਸਜ਼ਾ ਮੁਅੱਤਲੀ, ਰਿਵੀਜ਼ਨ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਧਾਰਾ 528 BNSS ਕੁਆਸ਼ਿੰਗ (CRM-M)।',
    lessons: [
      {
        id: 'm09-l01',
        slug: 'appeals-suspension-of-sentence-and-528-bnss-quashing',
        courseSlug: 'module-9-criminal-appeals-revisions-hc-quashing',
        title: 'Criminal Appeals, Suspension of Sentence (Sec. 430 BNSS) & Sec. 528 BNSS Quashing',
        titlePa: 'ਫੌਜਦਾਰੀ ਅਪੀਲ, ਸਜ਼ਾ ਮੁਅੱਤਲੀ (430 BNSS) ਅਤੇ ਧਾਰਾ 528 BNSS ਕੁਆਸ਼ਿੰਗ',
        titleHi: 'फौजदारी अपील, दंड स्थगन (430 BNSS) एवं धारा 528 BNSS निरस्तीकरण',
        summary:
          'Complete procedural roadmap from the day of conviction judgment to admission of Appeal, Suspension of Sentence, or High Court CRM-M Quashing.',
        summaryPa:
          'ਸਜ਼ਾ ਦੇ ਫ਼ੈਸਲੇ ਵਾਲੇ ਦਿਨ ਤੋਂ ਲੈ ਕੇ ਅਪੀਲ ਦਾਖ਼ਲੇ, ਸਜ਼ਾ ਮੁਅੱਤਲੀ ਅਤੇ ਹਾਈ ਕੋਰਟ ਕੁਆਸ਼ਿੰਗ (CRM-M) ਤੱਕ ਦੀ ਅਮਲੀ ਕਾਰਵਾਈ।',
        whoPerforms:
          'Appellate / High Court Advocate, Copying Agency Clerk, Sessions Judge (against JMIC judgment) or Punjab & Haryana High Court Bench.',
        whichOffice:
          'Copying Agency (Sunam/Sangrur), Sessions Filing Counter Sangrur, and Filing Registry (CRM-M / CRA-S Branch), Punjab and Haryana High Court, Chandigarh.',
        requiredDocument:
          'Certified Copy of Judgment & Sentence Order, Grounds of Appeal, Application for Suspension of Sentence u/s 430 BNSS, Custody Certificate, Sec. 5 Limitation Condonation Application (if delayed), Compromise Deed & Affidavits (for compromise quashing).',
        governingStatute:
          'Sections 415, 419, 430, 438–442, 528 & 531 BNSS 2023 (Old Sections 374, 378, 389, 397–401 & 482 CrPC 1973); Limitation Act, 1963 (Art. 115 & Sec. 12).',
        nextStep:
          'If sentence is up to 3 years and accused was on bail, move interim bail u/s 430(3) BNSS on judgment day itself -> Apply for certified copy same day -> File Appeal & Suspension within 30/60 days.',
        commonObjections:
          'Missing limitation window (30 days to Sessions / 60 days to High Court), filing under BNSS when transitional rule u/s 531 requires CrPC (or vice versa), or concealing PO status in compromise quashing.',
        remedyProcedure:
          'Apply for certified copy immediately (copying time is excluded u/s 12 Limitation Act), verify transitional applicability u/s 531 BNSS, and disclose all co-accused & PO status candidly in CRM-M petitions.',
        checklist: [
          'On conviction up to 3 years (where accused was on bail), immediately file interim bail u/s 430(3) BNSS (old 389(3) CrPC) before the Trial Court.',
          'Apply for Certified Copy on the very day of judgment to preserve Sec. 12 Limitation Act exclusion.',
          'Verify statutory forum: JMIC conviction -> Sessions Judge (30 days); Sessions conviction -> High Court (60 days).',
          'For P&H High Court compromise quashing (CRM-M u/s 528 BNSS), check that the offence is not heinous/non-quashable and confirm zero undisclosed PO orders.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 374 & 389 CrPC 1973',
            newLaw: 'Sec. 415 & 430 BNSS 2023',
            note: 'Appeals from convictions and suspension of sentence pending appeal (including Trial Court interim bail u/s 430(3) for sentences up to 3 years).',
          },
          {
            oldLaw: 'Sec. 482 CrPC 1973',
            newLaw: 'Sec. 528 BNSS 2023',
            note: 'Saving of inherent powers of the High Court to prevent abuse of process or secure ends of justice.',
          },
        ],
        contentEn: `The critical hours immediately after a criminal judgment determine whether a client goes to jail or secures uninterrupted liberty pending appeal.\n\n**1. Judgment-Day Action Plan**\n- **Sentence up to 3 Years (Accused on Bail):** Immediately move an application before the convicting court itself under **Section 430(3) BNSS** (old Sec. 389(3) CrPC) for interim bail to enable filing of appeal.\n- **Certified Copy & Limitation (Art. 115 Limitation Act):** Limitation is **30 days** to the Sessions Court and **60 days** to the High Court. Apply for a certified copy the same day so the copying period is excluded under **Section 12 Limitation Act**.\n- **Transitional Check:** Verify **Section 531 BNSS** carefully before titling the appeal under BNSS vs CrPC.\n\n**2. P&H High Court Quashing Practice (Sec. 528 BNSS / 482 CrPC — CRM-M)**\nIn Punjab and Haryana High Court compromise quashing petitions:\n1. Ensure the dispute is predominantly private, commercial, or matrimonial—heinous offences (murder, rape, commercial NDPS) cannot be quashed on compromise.\n2. Disclose truthfully whether all accused are party to the compromise and whether any accused is a Proclaimed Offender.\n3. Once the High Court directs parties to appear before the Illaqa Magistrate (Sunam/Sangrur) to record statements on voluntariness, appear promptly with original IDs so the Magistrate transmits the verification report ahead of the next High Court date.`,
        contentPa: `ਸਜ਼ਾ ਦੇ ਫ਼ੈਸਲੇ ਵਾਲੇ ਦਿਨ ਤੁਰੰਤ ਕਾਨੂੰਨੀ ਕਦਮ ਚੁੱਕਣਾ ਲਾਜ਼ਮੀ ਹੈ:\n\n**1. ਅੰਤਰਿਮ ਜ਼ਮਾਨਤ (ਧਾਰਾ 430(3) BNSS):** ਜੇ ਸਜ਼ਾ 3 ਸਾਲ ਤੱਕ ਹੈ ਅਤੇ ਮੁਲਜ਼ਮ ਜ਼ਮਾਨਤ ਉੱਤੇ ਸੀ, ਤਾਂ ਉਸੇ ਦਿਨ ਟ੍ਰਾਇਲ ਕੋਰਟ ਅੱਗੇ ਅਪੀਲ ਦਾਇਰ ਕਰਨ ਲਈ ਅੰਤਰਿਮ ਜ਼ਮਾਨਤ ਲਓ। ਸੈਸ਼ਨ ਕੋਰਟ ਵਿੱਚ ਅਪੀਲ ਦੀ ਮਿਆਦ 30 ਦਿਨ ਅਤੇ ਹਾਈ ਕੋਰਟ ਵਿੱਚ 60 ਦਿਨ ਹੁੰਦੀ ਹੈ।\n\n**2. ਹਾਈ ਕੋਰਟ ਕੁਆਸ਼ਿੰਗ (ਧਾਰਾ 528 BNSS / 482 CrPC):** ਸਮਝੌਤੇ ਦੇ ਅਧਾਰ ਉੱਤੇ FIR ਰੱਦ ਕਰਵਾਉਣ (CRM-M) ਸਮੇਂ ਸਾਰੇ ਮੁਲਜ਼ਮਾਂ ਅਤੇ ਭਗੌੜਾ (PO) ਸਥਿਤੀ ਬਾਰੇ ਸੱਚਾ ਵੇਰਵਾ ਦਿਓ ਅਤੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਸਮੇਂ ਸਿਰ ਬਿਆਨ ਦਰਜ ਕਰਵਾਓ।`,
        contentHi: `तीन वर्ष तक की सजा होने पर निर्णय के दिन ही धारा 430(3) BNSS के अंतर्गत अंतरिम ज़मानत प्राप्त करें और प्रमाणित प्रति का आवेदन तुरंत दाखिल करें। उच्च न्यायालय में धारा 528 BNSS निरस्तीकरण याचिका में सभी अभियुक्तों एवं PO स्थिति का सत्य विवरण दें।`,
        mcqs: [
          {
            id: 'mcq-m09-1',
            question:
              'When an accused who was on bail is sentenced to imprisonment not exceeding 3 years, under which provision of BNSS 2023 can the convicting Trial Court itself grant interim bail to enable filing of an appeal?',
            options: [
              'Section 482 BNSS',
              'Section 430(3) BNSS',
              'Section 528 BNSS',
              'Section 250 BNSS',
            ],
            correctIndex: 1,
            explanation:
              'Section 430(3) BNSS 2023 (corresponding to Section 389(3) CrPC) empowers the convicting court to release a convicted person on bail for a period sufficient to present the appeal when the sentence does not exceed 3 years and the accused was on bail.',
            statuteRef: 'Section 430(3), BNSS 2023',
          },
        ],
      },
    ],
  },
  {
    id: 'course-m10',
    slug: 'module-10-private-complaints-ni-act-po-remedies',
    moduleNumber: 10,
    title: 'Module 10: Private Complaints (Istighasa), Sec. 138 NI Act & PO Remedies',
    titlePa: 'ਮੋਡੀਊਲ 10: ਇਸਤਗਾਸਾ (Private Complaint), ਧਾਰਾ 138 NI ਐਕਟ ਅਤੇ ਭਗੌੜਾ (PO) ਉਪਾਅ',
    titleHi: 'मॉड्यूल 10: निजी परिवाद (इस्तगासा), धारा 138 NI अधिनियम एवं उद्घोषित अपराधी (PO) उपाय',
    subjectTag: 'Magistrate Complaints & Special Remedies',
    jurisdictionFocus: 'JMIC / SDJM Courts (Sunam / Sangrur) & P&H High Court',
    summary:
      'High-frequency Magistrate practice: filing Private Criminal Complaints under the brand-new Section 223 BNSS pre-cognizance notice rule, mastering Section 138 NI Act cheque-bounce statutory timelines, and challenging defective Section 84 BNSS (82 CrPC) Proclaimed Offender orders.',
    summaryPa:
      'ਧਾਰਾ 223 BNSS ਅਧੀਨ ਨਵਾਂ ਪ੍ਰੀ-ਕੌਗਨੀਜ਼ੈਂਸ ਨੋਟਿਸ, ਧਾਰਾ 138 NI ਐਕਟ ਚੈੱਕ ਬਾਊਂਸ ਦੀਆਂ ਸਖ਼ਤ ਸਮਾਂ-ਸੀਮਾਵਾਂ ਅਤੇ ਧਾਰਾ 84 BNSS (82 CrPC) ਗਲਤ PO ਹੁਕਮ ਰੱਦ ਕਰਵਾਉਣੇ।',
    lessons: [
      {
        id: 'm10-l01',
        slug: 'private-complaints-223-bnss-ni-act-and-po-quashing',
        courseSlug: 'module-10-private-complaints-ni-act-po-remedies',
        title: 'Sec. 223 BNSS Pre-Cognizance Hearing, Sec. 138 NI Act Timelines & Challenging PO Orders',
        titlePa: 'ਧਾਰਾ 223 BNSS ਨੋਟਿਸ, 138 NI ਐਕਟ ਸਮਾਂ-ਸੀਮਾ ਅਤੇ PO ਹੁਕਮ ਰੱਦ ਕਰਵਾਉਣਾ',
        titleHi: 'धारा 223 BNSS सुनवाई, धारा 138 NI समय-सीमा एवं PO आदेश निरस्तीकरण',
        summary:
          'Essential statutory checkpoints for Magistrate private complaints (Istighasa), cheque dishonour litigation, and Section 84 BNSS proclamation scrutiny.',
        summaryPa:
          'ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਇਸਤਗਾਸਾ, 138 NI ਐਕਟ ਚੈੱਕ ਬਾਊਂਸ ਮਿਆਦ ਅਤੇ 30 ਦਿਨਾਂ ਦੇ ਲਾਜ਼ਮੀ PO ਇਸ਼ਤਿਹਾਰ ਦੀ ਜਾਂਚ।',
        whoPerforms:
          'Complainant / Defence Counsel, Judicial Magistrate First Class (JMIC / SDJM), Serving Constable (for Sec. 84 BNSS proclamation).',
        whichOffice:
          'Filing Counter & JMIC / SDJM Courts (Sunam / Sangrur) and P&H High Court (for quashing defective PO orders).',
        requiredDocument:
          'Private Complaint (Istighasa) with List of Witnesses, Original Dishonoured Cheque, Bank Return Memo, Legal Demand Notice (30 days), Postal Receipt & Tracking Report, Certified Zimni Orders & Serving Constable Statement (for PO challenge).',
        governingStatute:
          'Sections 223–227 & 84 BNSS 2023 (Old Sections 200–204 & 82 CrPC 1973); Sections 138, 141, 142 & 143A Negotiable Instruments Act, 1881.',
        nextStep:
          'Verify all 3 statutory NI Act clock windows before filing; for BNSS private complaints, prepare for the mandatory proviso hearing of the proposed accused before cognizance; for PO challenges, inspect the serving constable’s zimni statement for the 30-clear-day rule.',
        commonObjections:
          'Premature Sec. 138 complaint filed before expiry of 15-day notice period, missing array of Company u/s 141 NI Act, or defective PO proclamation granting less than 30 clear days.',
        remedyProcedure:
          'Audit every date on a timeline chart before filing NI Act complaints; to challenge a defective PO order, obtain certified copies of the proclamation warrant, constable statement, and zimni orders to prove non-compliance with Sec. 84(1)–(2) BNSS.',
        checklist: [
          'Sec. 223(1) Proviso BNSS: No cognizance of a private complaint shall be taken by the Magistrate without giving the accused an opportunity of being heard.',
          'Sec. 138 NI Act Clock: Present cheque within validity (3 months) -> Demand Notice within 30 days of Bank Return Memo -> Wait 15 clear days after receipt -> File complaint within 30 days thereafter.',
          'Sec. 141 NI Act: If cheque is drawn on a Company/Partnership account, verify the entity itself is arrayed as an accused.',
          'Sec. 84 BNSS (Old 82 CrPC) PO Audit: Verify (1) 30 CLEAR days between actual publication and court appearance date, (2) public reading in town/village, (3) affixation at house & courthouse.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 200 CrPC 1973',
            newLaw: 'Sec. 223(1) Proviso BNSS 2023',
            note: 'Landmark BNSS shift: Magistrate must hear the proposed accused before taking cognizance on a private complaint.',
          },
          {
            oldLaw: 'Sec. 82 CrPC 1973',
            newLaw: 'Sec. 84 BNSS 2023',
            note: 'Proclamation for person absconding requires a mandatory minimum of 30 clear days from date of publication.',
          },
        ],
        contentEn: `Magistrate courts in Sunam and Sangrur handle hundreds of Private Criminal Complaints (*Istighasa*), Section 138 NI Act trials, and Proclaimed Offender (PO) matters every month.\n\n**1. Landmark Change in Private Complaints: Section 223(1) Proviso BNSS**\nUnlike Section 200 CrPC—where the proposed accused had no right of hearing prior to summoning—the **first proviso to Section 223(1) BNSS 2023** mandates that *no cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard*. Draft private complaints with documentary precision because the proposed accused can now point out glaring legal bars before cognizance.\n\n**2. Section 138 NI Act Statutory Timelines (Strict Calculation)**\n1. Cheque presentation within **3 months** (validity period).\n2. Written Legal Demand Notice within **30 days** of receiving the Bank Return Memo.\n3. Drawer gets **15 clear days** from receipt of notice to make payment.\n4. Cause of action arises on the 16th day; file complaint within **30 days** thereafter (Sec. 142(1)(b) NI Act). Also note interim compensation up to **20%** under **Section 143A NI Act**.\n\n**3. Auditing a Defective Proclaimed Offender Order (Sec. 84 BNSS / 82 CrPC)**\nBefore moving to quash a PO order, inspect the Ahlmad file and verify three mandatory requirements of Section 84(1)–(2) BNSS:\n- Were **30 clear days** given between the *actual date of publication* by the serving constable and the court appearance date?\n- Was the proclamation **publicly read** in a conspicuous place of the town/village AND affixed both to the house and courthouse?\n- Was the accused actually residing abroad when service was pasted at an unoccupied Indian address?`,
        contentPa: `ਸੁਨਾਮ ਅਤੇ ਸੰਗਰੂਰ ਦੀਆਂ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤਾਂ ਵਿੱਚ ਇਸਤਗਾਸਾ, 138 NI ਐਕਟ ਅਤੇ ਭਗੌੜਾ (PO) ਕਾਰਵਾਈ ਰੋਜ਼ਾਨਾ ਅਭਿਆਸ ਦਾ ਵੱਡਾ ਹਿੱਸਾ ਹਨ।\n\n**1. ਧਾਰਾ 223(1) BNSS ਦਾ ਨਵਾਂ ਨਿਯਮ:** ਨਵੇਂ ਕਾਨੂੰਨ ਅਧੀਨ ਪ੍ਰਾਈਵੇਟ ਕੰਪਲੇਂਟ (ਇਸਤਗਾਸਾ) ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਕੌਗਨੀਜ਼ੈਂਸ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਪ੍ਰਸਤਾਵਿਤ ਮੁਲਜ਼ਮ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇਵੇਗਾ।\n\n**2. 138 NI ਐਕਟ ਸਮਾਂ-ਸੀਮਾ:** ਬੈਂਕ ਮੈਮੋ ਤੋਂ 30 ਦਿਨਾਂ ਅੰਦਰ ਲੀਗਲ ਨੋਟਿਸ -> ਨੋਟਿਸ ਮਿਲਣ ਤੋਂ 15 ਦਿਨ ਉਡੀਕ -> ਅਗਲੇ 30 ਦਿਨਾਂ ਅੰਦਰ ਅਦਾਲਤ ਵਿੱਚ ਕੰਪਲੇਂਟ।\n\n**3. ਭਗੌੜਾ (PO) ਹੁਕਮ ਦੀ ਜਾਂਚ (ਧਾਰਾ 84 BNSS):** ਇਸ਼ਤਿਹਾਰ ਚਸਪਾ ਹੋਣ ਦੀ ਤਾਰੀਖ਼ ਅਤੇ ਪੇਸ਼ੀ ਦੀ ਤਾਰੀਖ਼ ਵਿਚਕਾਰ **ਪੂਰੇ 30 ਦਿਨ (30 clear days)** ਅਤੇ ਪਿੰਡ/ਸ਼ਹਿਰ ਵਿੱਚ ਜਨਤਕ ਪੜ੍ਹਤ ਲਾਜ਼ਮੀ ਹੈ।`,
        contentHi: `धारा 223(1) BNSS के परंतुक के अनुसार निजी परिवाद पर संज्ञान लेने से पूर्व अभियुक्त को सुनवाई का अवसर देना अनिवार्य है। धारा 138 NI अधिनियम की 30-15-30 दिन की समय-सीमा एवं धारा 84 BNSS उद्घोषणा में 30 स्पष्ट दिनों के नियम का सूक्ष्म परीक्षण करें।`,
        mcqs: [
          {
            id: 'mcq-m10-1',
            question:
              'What new pre-cognizance safeguard does the first proviso to Section 223(1) of BNSS 2023 introduce in Magistrate private criminal complaints?',
            options: [
              'Private complaints can only be filed in the High Court',
              'No cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard',
              'The complainant is exempt from examination on oath',
              'Police FIR is automatically registered on every private complaint',
            ],
            correctIndex: 1,
            explanation:
              'The first proviso to Section 223(1) BNSS 2023 expressly provides that no cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard.',
            statuteRef: 'Section 223(1) Proviso, BNSS 2023',
          },
          {
            id: 'mcq-m10-2',
            question:
              'Under Section 84(1) BNSS 2023 (old Section 82(1) CrPC), what is the minimum mandatory notice period that must be provided between publication of a proclamation and the specified date of appearance?',
            options: [
              'Not less than 7 days',
              'Not less than 15 days',
              'Not less than 30 days',
              'Not less than 60 days',
            ],
            correctIndex: 2,
            explanation:
              'Section 84(1) BNSS 2023 mandates specifying a place and time not less than 30 days from the date of publishing such proclamation.',
            statuteRef: 'Section 84(1), BNSS 2023',
          },
        ],
      },
    ],
  },
];
