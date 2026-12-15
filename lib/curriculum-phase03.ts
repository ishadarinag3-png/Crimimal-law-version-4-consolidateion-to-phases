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
          'Confirm whether charge-sheet/inquiry is pending (Sec. 497 BNSS) or property is still at investigation stage (Sec. 503 BNSS).',
          'Annex clear copies of Registration Certificate (RC), valid Insurance, and applicant ID; carry originals to court for inspection.',
          'Check whether any special statute confiscation bar applies (e.g., Punjab Excise Act or NDPS Act proceedings).',
          'Track the Police Report through the Naib Court so the SHO does not delay Malkhana verification.',
          'After the release order is passed, ensure colour photographs and panchnama are placed on record before taking delivery from MHC.',
        ],
        bareActRefs: [
          {
            oldLaw: 'Sec. 451 CrPC 1973',
            newLaw: 'Sec. 497 BNSS 2023',
            note: 'Order for custody and disposal of property pending trial; BNSS adds 14-day preparation of statement and photography/videography mandate.',
          },
          {
            oldLaw: 'Sec. 457 CrPC 1973',
            newLaw: 'Sec. 503 BNSS 2023',
            note: 'Procedure by police upon seizure of property when not yet produced before court during inquiry or trial.',
          },
        ],
        contentEn: `Vehicles, tractors, motorcycles, mobile phones, and commercial goods seized in Punjab criminal cases rapidly deteriorate when left parked in open Police Station Malkhanas. Junior advocates handle Supurdari applications almost weekly in Sunam and Sangrur courts.\n\n**1. Choosing the Right Statutory Provision**\n- **Section 497 BNSS 2023** (old Section 451 CrPC): Applies when property is produced before the court or is in judicial custody during inquiry or trial. Notably, **Section 497(2)–(3) BNSS** requires the Court or Magistrate to prepare a statement of the property within **14 days**, photograph/videograph it, and order disposal, destruction, confiscation, or delivery within **30 days**.\n- **Section 503 BNSS 2023** (old Section 457 CrPC): Applies when police report seizure to the Magistrate during investigation before production at trial.\n- Always verify **Section 531 BNSS** for FIRs registered before 01 July 2024.\n\n**2. The Four-Step Punjab Court Workflow**\n1. **Filing & Notice to SHO:** Move the Supurdari application before the Illaqa Magistrate (or Special Court in NDPS cases). The court issues notice to the SHO / Naib Court for a verification report.\n2. **Verification of Ownership & Malkhana Entry:** The IO/MHC confirms Register No. 19 entry, engine/chassis numbers, and whether the vehicle is wanted in any other FIR.\n3. **Conditional Release Order:** The court imposes standard conditions—no alteration of colour/identity, no sale/transfer without court leave, and production as directed—along with a **Supurdarinama** bond of specified value.\n4. **Furnishing Bond & Collection:** File the Supurdarinama and solvent surety proof before the Ahlmad, obtain the Magistrate's release warrant (**Robkar**), and collect the vehicle from the Police Station MHC after signing Register No. 19.`,
        contentPa: `ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਜ਼ਬਤ ਵਾਹਨਾਂ ਅਤੇ ਕੇਸ ਪ੍ਰਾਪਰਟੀ ਦੀ ਸੁਪਰਦਾਰੀ ਜੂਨੀਅਰ ਵਕੀਲਾਂ ਦਾ ਸਭ ਤੋਂ ਆਮ ਅਤੇ ਜ਼ਰੂਰੀ ਅਮਲੀ ਕੰਮ ਹੈ।\n\n**1. ਲਾਗੂ ਧਾਰਾਵਾਂ:** **ਧਾਰਾ 497 BNSS 2023** (ਪੁਰਾਣੀ 451 CrPC) ਅਧੀਨ ਅਦਾਲਤ 14 ਦਿਨਾਂ ਅੰਦਰ ਜ਼ਬਤ ਸਮਾਨ ਦਾ ਬਿਆਨ ਅਤੇ ਫੋਟੋਗ੍ਰਾਫੀ/ਵੀਡੀਓਗ੍ਰਾਫੀ ਕਰਵਾ ਕੇ 30 ਦਿਨਾਂ ਅੰਦਰ ਸੁਪਰਦਾਰੀ ਜਾਂ ਨਿਪਟਾਰੇ ਦਾ ਹੁਕਮ ਕਰ ਸਕਦੀ ਹੈ। ਤਫ਼ਤੀਸ਼ ਦੌਰਾਨ ਜ਼ਬਤ ਸਮਾਨ ਲਈ **ਧਾਰਾ 503 BNSS** (ਪੁਰਾਣੀ 457 CrPC) ਲਾਗੂ ਹੁੰਦੀ ਹੈ।\n\n**2. ਅਦਾਲਤੀ ਕਾਰਵਾਈ:** ਅਰਜ਼ੀ ਨਾਲ RC, ਬੀਮਾ ਅਤੇ ਆਧਾਰ ਲਗਾ ਕੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਦਾਇਰ ਕਰੋ। ਥਾਣੇ ਤੋਂ ਪੁਲਿਸ ਰਿਪੋਰਟ (ਰਜਿਸਟਰ ਨੰਬਰ 19 ਅਤੇ ਇੰਜਣ/ਚੈਸੀ ਨੰਬਰ ਤਸਦੀਕ) ਆਉਣ ਉਪਰੰਤ ਸੁਪਰਦਾਰੀਨਾਮਾ ਭਰ ਕੇ ਅਹਿਲਮਦ ਤੋਂ ਰੋਬਕਾਰ (Release Order) ਪ੍ਰਾਪਤ ਕਰੋ।`,
        contentHi: `धारा 497 एवं 503 BNSS 2023 (पूर्व धारा 451 एवं 457 CrPC) के अंतर्गत ज़ब्त वाहन एवं केस प्रॉपर्टी को सुपुर्दगी पर छुड़वाने हेतु पंजीकरण प्रमाण-पत्र (RC), बीमा, पुलिस मालखाना रिपोर्ट और सुपुर्दगीनामा बांड प्रस्तुत कर रोबकार प्राप्त की जाती है।`,
        mcqs: [
          {
            id: 'mcq-m05-1',
            question:
              'Under Section 497(2) of BNSS 2023, within how many days is the Court or Magistrate required to prepare a statement of seized property produced before it (along with photography/videography)?',
            options: ['Within 7 days', 'Within 14 days', 'Within 45 days', 'Within 90 days'],
            correctIndex: 1,
            explanation:
              'Section 497(2) BNSS 2023 mandates preparation of a statement of the property within 14 days from production, accompanied by photography or videography, followed by an order within 30 days under Section 497(3).',
            statuteRef: 'Section 497(2)–(3), BNSS 2023',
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
