export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type CaseStatus = 'INTAKE' | 'EVIDENCE_REVIEW' | 'DRAFT_READY' | 'ATTORNEY_REVIEW' | 'FILED';
export type RoleType = 'Client' | 'Paralegal' | 'Attorney' | 'Admin';

export interface ClientProfile {
  id: string;
  full_name: string;
  origin_country: string;
  primary_language: 'Spanish' | 'Bangla' | 'Arabic' | 'Ukrainian' | 'English';
  entry_date: string;
  visa_category: 'I-589 Asylum' | 'I-765 EAD' | 'I-485 AOS' | 'N-400 Naturalization' | 'H-1B Specialty';
  a_number_masked: string;
  preferred_dialect: string;
}

export interface ImmigrationCase {
  id: string;
  client_id: string;
  form_type: 'I-589' | 'I-765' | 'I-485' | 'N-400' | 'H-1B';
  attorney_name: string;
  status: CaseStatus;
  statutory_deadline: string;
  days_remaining: number;
  readiness_score: number;
  risk_level: RiskLevel;
  cited_rule_id: string;
  has_date_conflict: boolean;
  conflict_detail?: string;
}

export interface EvidenceExhibit {
  id: string;
  case_id: string;
  title: string;
  source_language: string;
  translation_status: 'VERIFIED' | 'AI_DRAFT' | 'NEEDS_REVIEW';
  ocr_confidence: number;
  extracted_dates: { label: string; value: string }[];
  verified_by_attorney: boolean;
  sample_source_text: string;
  sample_english_translation: string;
}

export interface KnowledgeRule {
  rule_id: string;
  statute_ref: string;
  title: string;
  rule_text: string;
  deadline_days: number;
  category: 'Asylum' | 'EAD' | 'RFE' | 'Translation' | 'Adjustment' | 'Naturalization';
}

export interface FormDraft {
  id: string;
  case_id: string;
  form_code: 'I-589' | 'I-765' | 'I-485' | 'N-400';
  populated_fields: Record<string, string>;
  validation_errors_count: number;
  updated_at: string;
  status: 'DRAFT' | 'LOCKED';
}

export interface InterviewSession {
  id: string;
  client_id: string;
  officer_persona: 'Asylum Officer (Strict)' | 'Consular Officer (Formal)' | 'Naturalization Examiner';
  prompt_question: string;
  user_answer: string;
  consistency_score: number;
  coaching_notes: string;
  follow_up_question: string;
}

export interface ClientMessage {
  id: string;
  case_id: string;
  language: 'Bangla' | 'Spanish' | 'Arabic' | 'Ukrainian';
  original_text: string;
  translated_text: string;
  sent_by_role: RoleType;
  timestamp: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor_role: RoleType | 'AI_HARNESS';
  action: string;
  target_id: string;
  rule_id_cited: string;
  ai_confidence: number;
  hash_digest: string;
}

export interface ApprovalItem {
  id: string;
  case_id: string;
  client_name: string;
  action_type: 'DATE_CONFLICT_OVERRIDE' | 'PACKET_FINAL_LOCK' | 'LOW_CONFIDENCE_OCR';
  summary: string;
  risk_level: RiskLevel;
  rule_id: string;
  ai_confidence: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rationale?: string;
}

export interface FeatureClaim {
  id: string;
  title: string;
  where: string;
  doAction: string;
  seeResult: string;
  status: 'Built' | 'Not built';
}

export interface AiEvalCase {
  id: string;
  name: string;
  category: string;
  expectedRuleId: string;
  passed: boolean;
  confidence: number;
  details: string;
}
