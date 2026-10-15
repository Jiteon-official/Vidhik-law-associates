import type {
  AnswerMap,
  FirstIntakeAssessment,
  PracticeAreaId,
  UrgencyAndSafetyAssessment,
} from '@/types/legal-intake';

const practiceAreaId: PracticeAreaId = 'child-custody-family';

export interface ChildCustodyFamilyAssessmentInput {
  matterId: string;
  answers: AnswerMap;
  intentIds: string[];
  missingInformation: string[];
  outstandingEvidence: string[];
  urgencyAndSafety: UrgencyAndSafetyAssessment;
  consultation?: FirstIntakeAssessment['consultation'];
  createdAt?: string;
}

const getAnswer = (
  answers: AnswerMap,
  questionId: string
) => answers[questionId];

const getText = (
  answers: AnswerMap,
  questionId: string
): string | undefined => {
  const value = getAnswer(answers, questionId);

  if (typeof value === 'string') {
    return value.trim() || undefined;
  }

  if (Array.isArray(value)) {
    const values = value.filter(
      (item): item is string => typeof item === 'string'
    );

    return values.length ? values.join(', ') : undefined;
  }

  if (value !== null && value !== undefined) {
    return String(value);
  }

  return undefined;
};

const getBoolean = (
  answers: AnswerMap,
  questionId: string
): boolean | undefined => {
  const value = getAnswer(answers, questionId);

  return typeof value === 'boolean' ? value : undefined;
};

const getList = (
  answers: AnswerMap,
  questionId: string
): string[] => {
  const value = getAnswer(answers, questionId);

  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === 'string'
    );
  }

  if (typeof value === 'string' && value.trim()) {
    return [value.trim()];
  }

  return [];
};

export function buildChildCustodyFamilyClientSummary(
  answers: AnswerMap
): string {
  const sections: string[] = [];

  const initialDescription = getText(
    answers,
    'ccf-initial-description'
  );

  const personInvolved = getText(
    answers,
    'ccf-person-involved'
  );

  const matterTypes = getList(
    answers,
    'ccf-matter-type'
  );

  const childCount = getAnswer(
    answers,
    'ccf-child-count'
  );

  const childAges = getText(
    answers,
    'ccf-child-ages'
  );

  const childResidence = getText(
    answers,
    'ccf-child-current-residence'
  );

  const parentRelationship = getText(
    answers,
    'ccf-parent-relationship'
  );

  const custodyStatus = getText(
    answers,
    'ccf-custody-status'
  );

  const custodyDispute = getText(
    answers,
    'ccf-custody-dispute'
  );

  const guardianshipPurpose = getText(
    answers,
    'ccf-guardianship-purpose'
  );

  const visitationCurrent = getText(
    answers,
    'ccf-visitation-current'
  );

  const visitationDispute = getText(
    answers,
    'ccf-visitation-dispute'
  );

  const maintenanceNeeded = getBoolean(
    answers,
    'ccf-maintenance-needed'
  );

  const maintenanceContext = getText(
    answers,
    'ccf-maintenance-context'
  );

  const parentingDispute = getText(
    answers,
    'ccf-parenting-dispute'
  );

  const familySettlementDetails = getText(
    answers,
    'ccf-family-settlement-details'
  );

  const adoptionDetails = getText(
    answers,
    'ccf-adoption-details'
  );

  const childSafety = getText(
    answers,
    'ccf-child-safety'
  );

  const childHarm = getBoolean(
    answers,
    'ccf-child-harm'
  );

  const childHarmDetails = getText(
    answers,
    'ccf-child-harm-details'
  );

  const existingCase = getBoolean(
    answers,
    'ccf-existing-case'
  );

  const caseDetails = getText(
    answers,
    'ccf-case-details'
  );

  const legalNotice = getBoolean(
    answers,
    'ccf-legal-notice'
  );

  const noticeDetails = getText(
    answers,
    'ccf-notice-details'
  );

  const policeInvolvement = getBoolean(
    answers,
    'ccf-police-involvement'
  );

  const policeDetails = getText(
    answers,
    'ccf-police-details'
  );

  const evidence = getList(
    answers,
    'ccf-evidence-available'
  );

  const upcomingDeadline = getBoolean(
    answers,
    'ccf-upcoming-deadline'
  );

  const deadlineDetails = getText(
    answers,
    'ccf-deadline-details'
  );

  const objective = getText(
    answers,
    'ccf-client-objective'
  );

  if (initialDescription) {
    sections.push(
      `Initial client description: ${initialDescription}`
    );
  }

  if (personInvolved) {
    sections.push(
      `People involved: ${personInvolved}`
    );
  }

  if (matterTypes.length) {
    sections.push(
      `Reported matter types: ${matterTypes.join(', ')}`
    );
  }

  if (
    childCount !== null &&
    childCount !== undefined
  ) {
    sections.push(
      `Number of children reported: ${String(childCount)}`
    );
  }

  if (childAges) {
    sections.push(
      `Reported child age(s): ${childAges}`
    );
  }

  if (childResidence) {
    sections.push(
      `Children's current residence: ${childResidence}`
    );
  }

  if (parentRelationship) {
    sections.push(
      `Parents' reported relationship status: ${parentRelationship}`
    );
  }

  if (custodyStatus) {
    sections.push(
      `Current custody arrangement: ${custodyStatus}`
    );
  }

  if (custodyDispute) {
    sections.push(
      `Client-reported custody dispute: ${custodyDispute}`
    );
  }

  if (guardianshipPurpose) {
    sections.push(
      `Guardianship matter: ${guardianshipPurpose}`
    );
  }

  if (visitationCurrent) {
    sections.push(
      `Current visitation/access arrangement: ${visitationCurrent}`
    );
  }

  if (visitationDispute) {
    sections.push(
      `Client-reported visitation/access dispute: ${visitationDispute}`
    );
  }

  if (maintenanceNeeded !== undefined) {
    sections.push(
      `Child maintenance/support involved: ${
        maintenanceNeeded ? 'Yes' : 'No'
      }`
    );
  }

  if (maintenanceContext) {
    sections.push(
      `Child maintenance/support context: ${maintenanceContext}`
    );
  }

  if (parentingDispute) {
    sections.push(
      `Client-reported parenting dispute: ${parentingDispute}`
    );
  }

  if (familySettlementDetails) {
    sections.push(
      `Family settlement details: ${familySettlementDetails}`
    );
  }

  if (adoptionDetails) {
    sections.push(
      `Adoption-related matter: ${adoptionDetails}`
    );
  }

  if (childSafety) {
    sections.push(
      `Child safety status: ${childSafety}`
    );
  }

  if (childHarm !== undefined) {
    sections.push(
      `Reported child harm, abuse, neglect, or threat: ${
        childHarm ? 'Yes' : 'No'
      }`
    );
  }

  if (childHarmDetails) {
    sections.push(
      `Client-reported child safety details: ${childHarmDetails}`
    );
  }

  if (existingCase !== undefined) {
    sections.push(
      `Existing legal proceeding reported: ${
        existingCase ? 'Yes' : 'No'
      }`
    );
  }

  if (caseDetails) {
    sections.push(
      `Existing proceeding details: ${caseDetails}`
    );
  }

  if (legalNotice !== undefined) {
    sections.push(
      `Legal notice reported: ${
        legalNotice ? 'Yes' : 'No'
      }`
    );
  }

  if (noticeDetails) {
    sections.push(
      `Legal notice details: ${noticeDetails}`
    );
  }

  if (policeInvolvement !== undefined) {
    sections.push(
      `Police involvement reported: ${
        policeInvolvement ? 'Yes' : 'No'
      }`
    );
  }

  if (policeDetails) {
    sections.push(
      `Police involvement details: ${policeDetails}`
    );
  }

  if (evidence.length) {
    sections.push(
      `Evidence reported as available: ${evidence.join(', ')}`
    );
  }

  if (upcomingDeadline !== undefined) {
    sections.push(
      `Upcoming deadline or hearing: ${
        upcomingDeadline ? 'Yes' : 'No'
      }`
    );
  }

  if (deadlineDetails) {
    sections.push(
      `Upcoming deadline details: ${deadlineDetails}`
    );
  }

  if (objective) {
    sections.push(
      `Client's stated objective: ${objective}`
    );
  }

  return sections.length
    ? sections.join('\n\n')
    : 'No client-reported information was captured.';
}

export function buildChildCustodyFamilyAssessment(
  input: ChildCustodyFamilyAssessmentInput
): FirstIntakeAssessment {
  const preparedAt =
    input.createdAt || new Date().toISOString();

  return {
    matterId: input.matterId,
    practiceAreaIds: [practiceAreaId],
    intentIds: input.intentIds,
    clientReportedSummary:
      buildChildCustodyFamilyClientSummary(
        input.answers
      ),
    urgencyAndSafety: input.urgencyAndSafety,
    missingInformation: input.missingInformation,
    outstandingEvidence: input.outstandingEvidence,
    consultation: input.consultation || {
      status: 'not-requested',
    },
    preparedAt,
    preparedBy: 'website-intake-assistant',
    disclaimer:
      'This assessment is based on information reported by the client during the initial website intake. Reported facts, allegations, documents, and circumstances require review and verification by the advocate.',
  };
}

export default buildChildCustodyFamilyAssessment;