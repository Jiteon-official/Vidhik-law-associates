/** Shared data contracts for configurable legal client intake flows. */

/** Stable identifiers for the practice areas supported by the intake system. */
export type PracticeAreaId =
  | 'women-child-rights'
  | 'divorce-matrimonial'
  | 'child-custody-family'
  | 'civil-litigation'
  | 'criminal-defense'
  | 'property-landlord-tenant'
  | 'corporate-commercial'
  | 'tribunal-regulatory'
  | 'will-documentation';

export type IntentId = string;
export type QuestionId = string;
export type BranchId = string;
export type FactId = string;
export type ISODateTime = string;

export interface PracticeAreaDefinition {
  id: PracticeAreaId;
  /** Display name supplied by the application. */
  name: string;
  description?: string;
  intents?: LegalIntentDefinition[];
}

/** A configurable intent or sub-matter within a practice area. */
export interface LegalIntentDefinition {
  id: IntentId;
  practiceAreaId: PracticeAreaId;
  name: string;
  description?: string;
}

export type AnswerScalar = string | number | boolean | null;
export type AnswerValue = AnswerScalar | AnswerScalar[];
export type AnswerMap = Record<QuestionId, AnswerValue>;

export type QuestionResponseType =
  | 'short-text'
  | 'long-text'
  | 'single-choice'
  | 'multiple-choice'
  | 'boolean'
  | 'number'
  | 'date'
  | 'phone'
  | 'email'
  | 'file-reference';

export interface QuestionOption {
  id: string;
  label: string;
  value: AnswerScalar;
}

export interface AnswerCondition {
  /** Stable ID of the earlier question whose answer is evaluated. */
  questionId: QuestionId;
  operator:
    | 'equals'
    | 'not-equals'
    | 'contains'
    | 'not-contains'
    | 'exists'
    | 'not-exists'
    | 'greater-than'
    | 'less-than';
  value?: AnswerValue;
}

export interface ConditionGroup {
  match: 'all' | 'any';
  conditions: AnswerCondition[];
}

export interface QuestionDefinition {
  /** Stable, unique identifier used to store and reference the answer. */
  id: QuestionId;
  /** Describes the information this question is intended to collect. */
  informationGoal: string;
  /** Natural-language prompt shown to the client. */
  clientPrompt: string;
  responseType: QuestionResponseType;
  required: boolean;
  sensitive: boolean;
  practiceAreaIds?: PracticeAreaId[];
  intentIds?: IntentId[];
  options?: QuestionOption[];
  /** Controls whether the question is applicable, based on prior answers. */
  showWhen?: ConditionGroup;
  /** Optional stable identifiers of related evidence items. */
  evidenceRequirementIds?: string[];
  validation?: AnswerValidation;
}

export interface AnswerValidation {
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
}

export type BranchAction =
  | { type: 'add-questions'; questionIds: QuestionId[] }
  | { type: 'skip-questions'; questionIds: QuestionId[] }
  | { type: 'select-intents'; intentIds: IntentId[] }
  | { type: 'select-practice-areas'; practiceAreaIds: PracticeAreaId[] };

/** A declarative rule that triggers additional intake steps from prior answers. */
export interface BranchDefinition {
  id: BranchId;
  when: ConditionGroup;
  actions: BranchAction[];
}

export interface ClientAnswer {
  questionId: QuestionId;
  value: AnswerValue;
  answeredAt: ISODateTime;
  /** Answers are client-reported unless separately verified as a fact. */
  source: 'client';
}

export type FactSource = 'client' | 'advocate' | 'document' | 'other';
export type FactVerificationStatus = 'unverified' | 'verified' | 'disputed';

/** Keeps reported information distinct from information verified by an advocate. */
export interface IntakeFact {
  id: FactId;
  statement: string;
  source: FactSource;
  verificationStatus: FactVerificationStatus;
  recordedAt: ISODateTime;
  sourceQuestionId?: QuestionId;
  verifiedBy?: string;
  verifiedAt?: ISODateTime;
}

export interface EvidenceRequirement {
  id: string;
  informationGoal: string;
  required: boolean;
  sensitive: boolean;
  acceptedMediaTypes?: string[];
}

export interface EvidenceItem {
  requirementId: string;
  /** Opaque application or storage reference; no file contents. */
  reference: string;
  providedAt: ISODateTime;
  providedBy: 'client' | 'advocate';
  verificationStatus: FactVerificationStatus;
}

export type UrgencyLevel = 'immediate' | 'soon' | 'routine' | 'undetermined';
export type SafetyLevel = 'urgent-risk' | 'heightened-concern' | 'no-known-concern' | 'undetermined';

export interface UrgencyAndSafetyAssessment {
  urgency: UrgencyLevel;
  safety: SafetyLevel;
  clientReportedSummary?: string;
  assessedAt?: ISODateTime;
  assessedBy?: string;
}

export interface ClientInformation {
  fullName?: string;
  phone?: string;
  email?: string;
  preferredLanguage?: string;
  preferredContactMethod?: 'phone' | 'whatsapp' | 'email' | 'other';
  contactConsent?: boolean;
  /** Extensible consent and accessibility preferences without collecting legal advice. */
  preferences?: Record<string, string | boolean>;
}

export interface ConsultationInformation {
  preferredMode?: 'phone' | 'whatsapp' | 'office' | 'video' | 'other';
  preferredTime?: string;
  timeZone?: string;
  scheduledAt?: ISODateTime;
  status?: 'not-requested' | 'requested' | 'scheduled' | 'completed' | 'cancelled';
}

/** One client matter may concern several practice areas and intents. */
export interface LegalMatter {
  id: string;
  practiceAreaIds: PracticeAreaId[];
  intentIds?: IntentId[];
  clientInformation: ClientInformation;
  answers: ClientAnswer[];
  clientReportedFacts: IntakeFact[];
  advocateVerifiedFacts: IntakeFact[];
  evidenceItems: EvidenceItem[];
  urgencyAndSafety: UrgencyAndSafetyAssessment;
  consultation: ConsultationInformation;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

/** Preliminary administrative intake view; this is not legal advice. */
export interface FirstIntakeAssessment {
  matterId: string;
  practiceAreaIds: PracticeAreaId[];
  intentIds: IntentId[];
  clientReportedSummary: string;
  advocateVerifiedSummary?: string;
  urgencyAndSafety: UrgencyAndSafetyAssessment;
  missingInformation: QuestionId[];
  outstandingEvidence: string[];
  consultation: ConsultationInformation;
  preparedAt: ISODateTime;
  preparedBy?: string;
  disclaimer?: string;
}

/** Structured content prepared for an advocate handoff through WhatsApp. */
export interface AdvocateWhatsAppSummary {
  matterId: string;
  recipientPhone: string;
  message: string;
  generatedAt: ISODateTime;
  practiceAreaIds: PracticeAreaId[];
  urgency: UrgencyLevel;
  includesSensitiveInformation: boolean;
}

/** Full reusable definition of a practice-area intake flow. */
export interface PracticeAreaIntakeDefinition {
  practiceArea: PracticeAreaDefinition;
  intents: LegalIntentDefinition[];
  questions: QuestionDefinition[];
  branches: BranchDefinition[];
  evidenceRequirements: EvidenceRequirement[];
}
