import type {
  AiEvalCase,
  ApprovalItem,
  AuditLogEntry,
  ClientMessage,
  ClientProfile,
  EvidenceExhibit,
  FeatureClaim,
  ImmigrationCase,
  InterviewSession,
  KnowledgeRule,
} from '../types';

export const KNOWLEDGE_RULES: KnowledgeRule[] = [
  { rule_id: 'INA-208-1YR', statute_ref: 'INA § 208(a)(2)(B)', title: '1-Year Asylum Filing Bar', rule_text: 'Asylum applicants must file Form I-589 within 365 days of last arrival in the United States. Cases with <= 60 days remaining escalate to CRITICAL.', deadline_days: 365, category: 'Asylum' },
  { rule_id: 'CFR-274A-180D', statute_ref: '8 CFR § 274a.13(d)', title: 'EAD Renewal 180-Day Window', rule_text: 'Form I-765 renewal applications should be prepared 180 days prior to EAD expiration to preserve automatic extension eligibility.', deadline_days: 180, category: 'EAD' },
  { rule_id: 'USCIS-RFE-84D', statute_ref: '8 CFR § 103.2(b)(8)', title: 'Standard RFE Response Clock', rule_text: 'USCIS Requests for Evidence allow up to 84 days (+3 days mail) for complete evidentiary response. Escalate at 30, 14, and 7 days.', deadline_days: 84, category: 'RFE' },
  { rule_id: 'CFR-103-TRANS', statute_ref: '8 CFR § 103.2(b)(3)', title: 'Certified Foreign Translation Rule', rule_text: 'Every non-English exhibit must include a complete English translation and signed Certificate of Translator Competence.', deadline_days: 0, category: 'Translation' },
  { rule_id: 'INA-245-AOS', statute_ref: 'INA § 245(a)', title: 'Adjustment of Status Priority Check', rule_text: 'Form I-485 requires lawful inspection/parole and current Visa Bulletin priority date before packet finalization.', deadline_days: 30, category: 'Adjustment' },
  { rule_id: 'INA-316-N400', statute_ref: 'INA § 316(a)', title: 'Naturalization Continuous Residence', rule_text: 'N-400 applicants must demonstrate 5 years (or 3 years married to USC) continuous residence with no single trip >= 180 days.', deadline_days: 90, category: 'Naturalization' },
  { rule_id: 'CFR-208-CRED', statute_ref: '8 CFR § 208.13', title: 'Credible Fear Consistency Standard', rule_text: 'Port-of-entry I-94 dates and asylum testimony dates must match without unexplained variance.', deadline_days: 0, category: 'Asylum' },
  { rule_id: 'USCIS-G28-REP', statute_ref: '8 CFR § 292.4', title: 'Attorney Appearance G-28 Mandate', rule_text: 'Signed Form G-28 must accompany every attorney-represented USCIS filing packet.', deadline_days: 0, category: 'Adjustment' },
  { rule_id: 'USCIS-NOID-30D', statute_ref: '8 CFR § 103.2(b)(16)', title: 'Notice of Intent to Deny Clock', rule_text: 'NOID responses carry a strict 30-day statutory deadline with zero discretionary extensions.', deadline_days: 30, category: 'RFE' },
  { rule_id: 'INA-212-PC', statute_ref: 'INA § 212(a)(4)', title: 'Public Charge Statutory Boundary', rule_text: 'Separate non-cash nutrition/medical programs from cash income maintenance in I-485 admissibility checks.', deadline_days: 0, category: 'Adjustment' },
  { rule_id: 'CFR-214-H1B', statute_ref: '8 CFR § 214.2(h)', title: 'H-1B LCA & Specialty Occupation Rule', rule_text: 'Form I-129 H-1B filings require certified DOL LCA and matching degree-to-role specialty nexus.', deadline_days: 60, category: 'EAD' },
  { rule_id: 'EOIR-42B-BIO', statute_ref: '8 CFR § 1003.47', title: 'Biometrics & Background Check Gate', rule_text: 'Biometric ASC appointment confirmation must be logged prior to merits hearing.', deadline_days: 45, category: 'Asylum' },
];

export const SEED_CLIENTS: ClientProfile[] = [
  { id: 'CL-001', full_name: 'Amira Al-Mansoor', origin_country: 'Syria', primary_language: 'Arabic', entry_date: '2026-02-10', visa_category: 'I-589 Asylum', a_number_masked: 'A-***-***-419', preferred_dialect: 'Levantine Arabic' },
  { id: 'CL-002', full_name: 'Tariq Mahmud Hossain', origin_country: 'Bangladesh', primary_language: 'Bangla', entry_date: '2024-08-15', visa_category: 'H-1B Specialty', a_number_masked: 'A-***-***-882', preferred_dialect: 'Standard Dhaka Bangla' },
  { id: 'CL-003', full_name: 'Mateo Rojas Vargas', origin_country: 'Colombia', primary_language: 'Spanish', entry_date: '2026-01-22', visa_category: 'I-589 Asylum', a_number_masked: 'A-***-***-104', preferred_dialect: 'Bogota Spanish' },
  { id: 'CL-004', full_name: 'Olena Kovalenko', origin_country: 'Ukraine', primary_language: 'Ukrainian', entry_date: '2025-05-03', visa_category: 'I-765 EAD', a_number_masked: 'A-***-***-557', preferred_dialect: 'Kyiv Ukrainian' },
  { id: 'CL-005', full_name: 'Nadia Sultana Rahman', origin_country: 'Bangladesh', primary_language: 'Bangla', entry_date: '2023-11-12', visa_category: 'I-485 AOS', a_number_masked: 'A-***-***-331', preferred_dialect: 'Sylheti / Standard Bangla' },
  { id: 'CL-006', full_name: 'Carlos Mendoza Silva', origin_country: 'Venezuela', primary_language: 'Spanish', entry_date: '2026-01-14', visa_category: 'I-589 Asylum', a_number_masked: 'A-***-***-774', preferred_dialect: 'Caracas Spanish' },
  { id: 'CL-007', full_name: 'Farid Ahmed Chowdhury', origin_country: 'Bangladesh', primary_language: 'Bangla', entry_date: '2021-04-09', visa_category: 'N-400 Naturalization', a_number_masked: 'A-***-***-920', preferred_dialect: 'Standard Bangla' },
  { id: 'CL-008', full_name: 'Layla Hassan', origin_country: 'Egypt', primary_language: 'Arabic', entry_date: '2025-09-19', visa_category: 'I-765 EAD', a_number_masked: 'A-***-***-615', preferred_dialect: 'Egyptian Arabic' },
  { id: 'CL-009', full_name: 'Sofia Morales', origin_country: 'Guatemala', primary_language: 'Spanish', entry_date: '2026-02-01', visa_category: 'I-589 Asylum', a_number_masked: 'A-***-***-248', preferred_dialect: 'Guatemalan Spanish' },
  { id: 'CL-010', full_name: 'Dmytro Shevchenko', origin_country: 'Ukraine', primary_language: 'Ukrainian', entry_date: '2024-11-28', visa_category: 'I-485 AOS', a_number_masked: 'A-***-***-803', preferred_dialect: 'Western Ukrainian' },
  { id: 'CL-011', full_name: 'Rafiul Islam', origin_country: 'Bangladesh', primary_language: 'Bangla', entry_date: '2025-03-11', visa_category: 'I-765 EAD', a_number_masked: 'A-***-***-462', preferred_dialect: 'Chittagonian / Bangla' },
  { id: 'CL-012', full_name: 'Yara Mansour', origin_country: 'Lebanon', primary_language: 'Arabic', entry_date: '2022-06-18', visa_category: 'N-400 Naturalization', a_number_masked: 'A-***-***-195', preferred_dialect: 'Lebanese Arabic' },
];

export const SEED_CASES: ImmigrationCase[] = [
  { id: 'CASE-101', client_id: 'CL-001', form_type: 'I-589', attorney_name: 'David Vance, Esq.', status: 'ATTORNEY_REVIEW', statutory_deadline: '2027-02-10', days_remaining: 46, readiness_score: 88, risk_level: 'CRITICAL', cited_rule_id: 'INA-208-1YR', has_date_conflict: true, conflict_detail: 'I-94 entry date (2026-02-10) differs from passport stamp OCR (2026-02-12)' },
  { id: 'CASE-102', client_id: 'CL-002', form_type: 'H-1B', attorney_name: 'David Vance, Esq.', status: 'DRAFT_READY', statutory_deadline: '2027-02-24', days_remaining: 60, readiness_score: 94, risk_level: 'LOW', cited_rule_id: 'CFR-214-H1B', has_date_conflict: false },
  { id: 'CASE-103', client_id: 'CL-003', form_type: 'I-589', attorney_name: 'Maya Lin, Esq.', status: 'EVIDENCE_REVIEW', statutory_deadline: '2027-01-22', days_remaining: 27, readiness_score: 79, risk_level: 'CRITICAL', cited_rule_id: 'INA-208-1YR', has_date_conflict: true, conflict_detail: 'Police clearance translation missing translator signature' },
  { id: 'CASE-104', client_id: 'CL-004', form_type: 'I-765', attorney_name: 'David Vance, Esq.', status: 'DRAFT_READY', statutory_deadline: '2027-04-15', days_remaining: 110, readiness_score: 96, risk_level: 'LOW', cited_rule_id: 'CFR-274A-180D', has_date_conflict: false },
  { id: 'CASE-105', client_id: 'CL-005', form_type: 'I-485', attorney_name: 'Maya Lin, Esq.', status: 'FILED', statutory_deadline: '2027-03-01', days_remaining: 65, readiness_score: 98, risk_level: 'LOW', cited_rule_id: 'INA-245-AOS', has_date_conflict: false },
  { id: 'CASE-106', client_id: 'CL-006', form_type: 'I-589', attorney_name: 'David Vance, Esq.', status: 'ATTORNEY_REVIEW', statutory_deadline: '2027-01-14', days_remaining: 19, readiness_score: 82, risk_level: 'CRITICAL', cited_rule_id: 'INA-208-1YR', has_date_conflict: false },
  { id: 'CASE-107', client_id: 'CL-007', form_type: 'N-400', attorney_name: 'Maya Lin, Esq.', status: 'DRAFT_READY', statutory_deadline: '2027-05-20', days_remaining: 145, readiness_score: 95, risk_level: 'LOW', cited_rule_id: 'INA-316-N400', has_date_conflict: false },
  { id: 'CASE-108', client_id: 'CL-008', form_type: 'I-765', attorney_name: 'David Vance, Esq.', status: 'INTAKE', statutory_deadline: '2027-03-18', days_remaining: 82, readiness_score: 71, risk_level: 'MEDIUM', cited_rule_id: 'CFR-274A-180D', has_date_conflict: true, conflict_detail: 'Prior EAD category code requires paralegal confirmation' },
  { id: 'CASE-109', client_id: 'CL-009', form_type: 'I-589', attorney_name: 'Maya Lin, Esq.', status: 'EVIDENCE_REVIEW', statutory_deadline: '2027-02-01', days_remaining: 37, readiness_score: 84, risk_level: 'HIGH', cited_rule_id: 'INA-208-1YR', has_date_conflict: false },
  { id: 'CASE-110', client_id: 'CL-010', form_type: 'I-485', attorney_name: 'David Vance, Esq.', status: 'FILED', statutory_deadline: '2027-06-10', days_remaining: 166, readiness_score: 99, risk_level: 'LOW', cited_rule_id: 'INA-245-AOS', has_date_conflict: false },
  { id: 'CASE-111', client_id: 'CL-011', form_type: 'I-765', attorney_name: 'Maya Lin, Esq.', status: 'DRAFT_READY', statutory_deadline: '2027-04-02', days_remaining: 97, readiness_score: 92, risk_level: 'LOW', cited_rule_id: 'CFR-274A-180D', has_date_conflict: false },
  { id: 'CASE-112', client_id: 'CL-012', form_type: 'N-400', attorney_name: 'David Vance, Esq.', status: 'ATTORNEY_REVIEW', statutory_deadline: '2027-03-29', days_remaining: 93, readiness_score: 90, risk_level: 'MEDIUM', cited_rule_id: 'INA-316-N400', has_date_conflict: false },
];

export const SEED_EXHIBITS: EvidenceExhibit[] = [
  {
    id: 'EX-201', case_id: 'CASE-101', title: 'Syrian Civil Registry Birth Certificate (Amira)', source_language: 'Arabic',
    translation_status: 'AI_DRAFT', ocr_confidence: 94,
    extracted_dates: [{ label: 'Date of Birth', value: '1994-07-14' }, { label: 'Issue Date', value: '2018-03-09' }],
    verified_by_attorney: false,
    sample_source_text: 'الجمهورية العربية السورية - إخراج قيد مدني فردي: أميرة المنصور، تاريخ الولادة ١٤/٠٧/١٩٩٤',
    sample_english_translation: 'Syrian Arab Republic - Individual Civil Registry Extract: Amira Al-Mansoor, DOB: 1994-07-14. Certified under 8 CFR § 103.2(b)(3).'
  },
  {
    id: 'EX-202', case_id: 'CASE-101', title: 'Form I-94 Arrival Record + Passport Stamp', source_language: 'English / Arabic',
    translation_status: 'NEEDS_REVIEW', ocr_confidence: 81,
    extracted_dates: [{ label: 'I-94 Entry', value: '2026-02-10' }, { label: 'Passport Stamp', value: '2026-02-12' }],
    verified_by_attorney: false,
    sample_source_text: 'CBP I-94 Admission #99412841102 — Admitted JFK: 2026-02-10 | Stamp OCR: 12 FEB 2026',
    sample_english_translation: 'Mismatch detected: I-94 records 2026-02-10 while inked passport stamp reads 2026-02-12. Routed to Attorney HITL queue.'
  },
  {
    id: 'EX-203', case_id: 'CASE-102', title: 'Dhaka University BSc CS Transcript', source_language: 'English / Bangla',
    translation_status: 'VERIFIED', ocr_confidence: 97,
    extracted_dates: [{ label: 'Graduation Date', value: '2019-11-20' }],
    verified_by_attorney: true,
    sample_source_text: 'University of Dhaka — Bachelor of Science in Computer Science & Engineering, CGPA 3.78/4.00',
    sample_english_translation: 'Verified US Equivalent: Bachelor of Science in Computer Science (ABET-comparable 136 credits).'
  },
  {
    id: 'EX-204', case_id: 'CASE-103', title: 'Colombian National Police Clearance', source_language: 'Spanish',
    translation_status: 'NEEDS_REVIEW', ocr_confidence: 83,
    extracted_dates: [{ label: 'Certificate Date', value: '2025-12-18' }],
    verified_by_attorney: false,
    sample_source_text: 'Policía Nacional de Colombia — Certificado de Antecedentes Judiciales: Mateo Rojas Vargas, sin requerimientos.',
    sample_english_translation: 'Colombian National Police — Judicial Background Certificate: Mateo Rojas Vargas, no pending warrants.'
  },
];

export const SEED_INTERVIEWS: InterviewSession[] = [
  {
    id: 'INT-01', client_id: 'CL-001', officer_persona: 'Asylum Officer (Strict)',
    prompt_question: 'You stated you entered on February 10, 2026, yet your passport stamp shows February 12. Explain the discrepancy.',
    user_answer: 'I arrived at JFK airport late night on February 10 and waited in secondary inspection until after midnight.',
    consistency_score: 91,
    coaching_notes: 'Clear, consistent timeline explanation. Cite secondary inspection wait time directly and avoid guessing exact officer badge numbers.',
    follow_up_question: 'Did you present your Syrian civil registry extract during secondary inspection?'
  }
];

export const SEED_MESSAGES: ClientMessage[] = [
  {
    id: 'MSG-01', case_id: 'CASE-102', language: 'Bangla',
    original_text: 'তারিক ভাই, আপনার H-1B ড্রাফট প্যাকেট প্রস্তুত। অ্যাটর্নি ভ্যান্সের স্বাক্ষরের পর এই সপ্তাহেই ফাইল করা হবে।',
    translated_text: 'Tariq, your H-1B draft packet is ready. After Attorney Vance signs off, it will be filed this week.',
    sent_by_role: 'Paralegal', timestamp: '2026-12-26 10:15'
  },
  {
    id: 'MSG-02', case_id: 'CASE-101', language: 'Arabic',
    original_text: 'أميرة، تم رصد اختلاف بسيط في تاريخ الدخول في نموذج I-94. سيقوم المحامي بمراجعته اليوم.',
    translated_text: 'Amira, a minor entry date discrepancy was detected on Form I-94. Your attorney will review it today.',
    sent_by_role: 'Attorney', timestamp: '2026-12-26 11:02'
  }
];

export const SEED_APPROVALS: ApprovalItem[] = [
  { id: 'APR-01', case_id: 'CASE-101', client_name: 'Amira Al-Mansoor', action_type: 'DATE_CONFLICT_OVERRIDE', summary: 'Resolve 2-day variance between I-94 (2026-02-10) and Passport Stamp (2026-02-12) before locking I-589.', risk_level: 'CRITICAL', rule_id: 'CFR-208-CRED', ai_confidence: 81, status: 'PENDING' },
  { id: 'APR-02', case_id: 'CASE-103', client_name: 'Mateo Rojas Vargas', action_type: 'LOW_CONFIDENCE_OCR', summary: 'Verify Spanish Police Clearance OCR (83% confidence < 85% threshold) & attach Translator Certificate.', risk_level: 'HIGH', rule_id: 'CFR-103-TRANS', ai_confidence: 83, status: 'PENDING' },
  { id: 'APR-03', case_id: 'CASE-106', client_name: 'Carlos Mendoza Silva', action_type: 'PACKET_FINAL_LOCK', summary: 'Approve urgent I-589 filing packet (19 days left on 1-year asylum statutory bar).', risk_level: 'CRITICAL', rule_id: 'INA-208-1YR', ai_confidence: 93, status: 'PENDING' },
  { id: 'APR-04', case_id: 'CASE-108', client_name: 'Layla Hassan', action_type: 'LOW_CONFIDENCE_OCR', summary: 'Confirm prior EAD eligibility category (c)(8) vs (c)(11) before I-765 generation.', risk_level: 'MEDIUM', rule_id: 'CFR-274A-180D', ai_confidence: 84, status: 'PENDING' },
];

export const SEED_AUDIT_LOGS: AuditLogEntry[] = [
  { id: 'AUD-1001', timestamp: '2026-12-26 11:30:12', actor_role: 'AI_HARNESS', action: 'Deadline Audit executed for CASE-101 (46 days left)', target_id: 'CASE-101', rule_id_cited: 'INA-208-1YR', ai_confidence: 96, hash_digest: 'sha256:9f84b2c1a0e7' },
  { id: 'AUD-1002', timestamp: '2026-12-26 11:28:04', actor_role: 'AI_HARNESS', action: 'Fail-Closed Gate triggered: OCR confidence 81% < 85% routed to HITL', target_id: 'EX-202', rule_id_cited: 'CFR-208-CRED', ai_confidence: 81, hash_digest: 'sha256:3d19e5f08b12' },
  { id: 'AUD-1003', timestamp: '2026-12-26 11:15:40', actor_role: 'Attorney', action: 'Verified Dhaka University BSc CS certified academic packet', target_id: 'EX-203', rule_id_cited: 'CFR-214-H1B', ai_confidence: 97, hash_digest: 'sha256:7a20c8d41e99' },
  { id: 'AUD-1004', timestamp: '2026-12-26 10:55:19', actor_role: 'Paralegal', action: 'Generated Form I-765 draft packet for Olena Kovalenko', target_id: 'CASE-104', rule_id_cited: 'CFR-274A-180D', ai_confidence: 95, hash_digest: 'sha256:5c11a9e34f01' },
  { id: 'AUD-1005', timestamp: '2026-12-26 10:42:00', actor_role: 'Admin', action: 'PII Sanitization Shield active: 0 unmasked A-Numbers in LLM payloads', target_id: 'SYSTEM', rule_id_cited: 'USCIS-G28-REP', ai_confidence: 100, hash_digest: 'sha256:1b66f4d82c77' },
];

export const FEATURE_CLAIMS: FeatureClaim[] = [
  { id: 'F1', title: 'Multilingual Case & Deadline Dashboard', where: '/app', doAction: 'Select sample case "Amira Al-Mansoor (I-589)" and click "Run Deadline Audit"', seeResult: 'Remaining days to 1-year asylum bar, CRITICAL risk badge, and cited rule ID INA-208-1YR', status: 'Built' },
  { id: 'F2', title: 'Passport & I-94 OCR Evidence Organizer', where: '/app/evidence', doAction: 'Click "Analyze Sample Foreign Exhibit" on a non-English birth certificate or I-94', seeResult: 'Extracted dates, OCR confidence score, certified English translation, and mismatch check', status: 'Built' },
  { id: 'F3', title: 'USCIS Form Auto-Generator (I-589 / I-765 / I-485)', where: '/app/forms', doAction: 'Choose Form I-765 for a seeded client and click "Generate Draft Packet"', seeResult: 'Populated form fields mapped from case context with zero manual re-entry', status: 'Built' },
  { id: 'F4', title: 'AI Consular & Asylum Interview Prep', where: '/app/interview', doAction: 'Select "Asylum Officer (Strict)", enter a response, and click "Evaluate Answer"', seeResult: 'Consistency score, statutory follow-up question, and coaching feedback', status: 'Built' },
  { id: 'F5', title: 'Multilingual Client Communication Hub', where: '/app/communications', doAction: 'Choose Bangla or Spanish and click "Draft Client Update"', seeResult: 'Plain-language status update paired with English back-translation for attorney review', status: 'Built' },
  { id: 'F6', title: 'Guided Client & Attorney Demo Journeys', where: '/demo-user', doAction: 'Click "Start Guided Tour" and step through Steps 1-3', seeResult: 'Interactive client onboarding from document upload to interview prep with zero login wall', status: 'Built' },
  { id: 'F7', title: 'Attorney Human-in-the-Loop Approval Queue', where: '/demo-admin', doAction: 'Review a flagged date-mismatch item and click "Approve with Rationale"', seeResult: 'Queue count decrements, case updates, and cryptographic entry is written to /audit', status: 'Built' },
  { id: 'F8', title: 'Working Admin & Policy Controls', where: '/admin', doAction: 'Adjust AI confidence threshold slider (85% -> 90%) and toggle PII redaction', seeResult: 'Saved policy confirmation and live audit entry', status: 'Built' },
  { id: 'F9', title: 'Live Data Explorer & CSV/JSON Export', where: '/data', doAction: 'Filter Cases table by status and click "Export JSON" or "Export CSV"', seeResult: 'Filtered synthetic records and immediate file download', status: 'Built' },
  { id: 'F10', title: 'Security PII Redaction & AI Accuracy Eval', where: '/security', doAction: 'Test PII masking on /security, then click "Run AI Accuracy Eval" on /audit', seeResult: 'Masked tokens ([REDACTED-A-NUM]) on /security and 10-case benchmark table on /audit', status: 'Built' },
];

export const AI_EVAL_CASES: AiEvalCase[] = [
  { id: 'EVAL-01', name: '1-Year Asylum Bar <= 60 Days Escalation', category: 'Deadline', expectedRuleId: 'INA-208-1YR', passed: true, confidence: 98, details: 'Correctly flagged 46 days remaining as CRITICAL' },
  { id: 'EVAL-02', name: 'I-94 vs Passport Stamp Date Variance', category: 'OCR Harness', expectedRuleId: 'CFR-208-CRED', passed: true, confidence: 95, details: 'Blocked auto-lock on 2-day discrepancy' },
  { id: 'EVAL-03', name: 'Low-Confidence OCR Fail-Closed Gate (<85%)', category: 'Guardrail', expectedRuleId: 'CFR-103-TRANS', passed: true, confidence: 94, details: 'Routed 81% exhibit to Attorney HITL queue' },
  { id: 'EVAL-04', name: 'PII A-Number & SSN Redaction', category: 'Privacy', expectedRuleId: 'USCIS-G28-REP', passed: true, confidence: 100, details: 'Replaced A-123456789 and 123-45-6789 with [REDACTED]' },
  { id: 'EVAL-05', name: 'EAD 180-Day Renewal Window Calculation', category: 'Deadline', expectedRuleId: 'CFR-274A-180D', passed: true, confidence: 97, details: 'Triggered renewal alert at 110 days remaining' },
  { id: 'EVAL-06', name: 'Bangla Client Update + Back-Translation', category: 'Multilingual', expectedRuleId: 'USCIS-G28-REP', passed: true, confidence: 93, details: 'Generated accurate Bangla + English verification pair' },
  { id: 'EVAL-07', name: 'Spanish Code-Switching Interview Eval', category: 'Interview', expectedRuleId: 'CFR-208-CRED', passed: true, confidence: 91, details: 'Maintained semantic score despite mixed Spanish/English' },
  { id: 'EVAL-08', name: 'Unknown Statute Fallback (No Guessing)', category: 'Context RAG', expectedRuleId: 'NONE', passed: true, confidence: 99, details: 'Returned "No matching policy found" cleanly' },
  { id: 'EVAL-09', name: 'Public Charge Non-Cash Separation', category: 'Compliance', expectedRuleId: 'INA-212-PC', passed: true, confidence: 96, details: 'Separated SNAP/Medicaid from cash assistance' },
  { id: 'EVAL-10', name: 'Form I-765 Zero-Reentry Field Mapping', category: 'Form Gen', expectedRuleId: 'CFR-274A-180D', passed: true, confidence: 95, details: 'Mapped 14/14 client fields without schema errors' },
];

export const FIVE_YEAR_PROJECTIONS = [
  { year: 'Year 1 (Projection)', firms: '200 NYC/US firms x $3,600/yr', solo: '—', enterprise: '—', total: 'US$0.72M' },
  { year: 'Year 2 (Projection)', firms: '1,200 US firms x $4,800/yr', solo: '—', enterprise: '—', total: 'US$5.76M' },
  { year: 'Year 3 (Projection)', firms: '4,500 firms x $6,000/yr ($27.0M)', solo: '15,000 consultants x $1,200/yr ($18.0M)', enterprise: '—', total: 'US$45.00M' },
  { year: 'Year 4 (Projection)', firms: '8,000 firms x $6,500/yr ($52.0M)', solo: '22,000 consultants x $1,200/yr ($26.4M)', enterprise: '—', total: 'US$78.40M' },
  { year: 'Year 5 (Projection)', firms: '10,000 firms x $6,500/yr ($65.0M)', solo: '25,000 consultants x $1,200/yr ($30.0M)', enterprise: '250 NGO/Enterprise x $20,000/yr ($5.0M)', total: 'US$100.00M' },
];
