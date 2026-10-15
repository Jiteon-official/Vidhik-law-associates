import type {
  AnswerMap,
  FirstIntakeAssessment,
  PracticeAreaId,
  UrgencyAndSafetyAssessment,
} from '@/types/legal-intake';

const practiceAreaId: PracticeAreaId = 'divorce-matrimonial';

export interface DivorceMatrimonialAssessmentInput {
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

export function buildDivorceMatrimonialClientSummary(
  answers: AnswerMap
): string {
  const sections: string[] = [];

  const initialDescription = getText(
    answers,
    'dm-initial-description'
  );

  const marriageDate = getText(
    answers,
    'dm-marriage-date'
  );

  const marriageLocation = getText(
    answers,
    'dm-marriage-location'
  );

  const currentStatus = getText(
    answers,
    'dm-current-status'
  );

  const disputeTypes = getList(
    answers,
    'dm-dispute-type'
  );

  const divorceType = getText(
    answers,
    'dm-divorce-type'
  );

  const spouseAgreement = getText(
    answers,
    'dm-spouse-agreement'
  );

  const separationDuration = getText(
    answers,
    'dm-separation-duration'
  );

  const crueltyType = getList(
    answers,
    'dm-cruelty-type'
  );

  const crueltyDetails = getText(
    answers,
    'dm-cruelty-details'
  );

  const dowryDetails = getText(
    answers,
    'dm-dowry-details'
  );

  const maintenanceContext = getText(
    answers,
    'dm-maintenance-context'
  );

  const childrenInvolved = getBoolean(
    answers,
    'dm-children-involved'
  );

  const childCount = getAnswer(
    answers,
    'dm-child-count'
  );

  const childResidence = getText(
    answers,
    'dm-child-residence'
  );

  const childDispute = getText(
    answers,
    'dm-child-dispute'
  );

  const policeComplaint = getBoolean(
    answers,
    'dm-police-complaint'
  );

  const existingCase = getBoolean(
    answers,
    'dm-existing-case'
  );

  const legalNotice = getBoolean(
    answers,
    'dm-legal-notice'
  );

  const noticeDetails = getText(
    answers,
    'dm-notice-details'
  );

  const evidence = getList(
    answers,
    'dm-evidence-available'
  );

  const deadline = getBoolean(
    answers,
    'dm-upcoming-deadline'
  );

  const deadlineDetails = getText(
    answers,
    'dm-deadline-details'
  );

  const objective = getText(
    answers,
    'dm-client-objective'
  );

  if (initialDescription) {
    sections.push(
      `Initial client description: ${initialDescription}`
    );
  }

  if (marriageDate) {
    sections.push(`Marriage date: ${marriageDate}`);
  }

  if (marriageLocation) {
    sections.push(
      `Marriage location: ${marriageLocation}`
    );
  }

  if (currentStatus) {
    sections.push(
      `Current matrimonial status: ${currentStatus}`
    );
  }

  if (disputeTypes.length) {
    sections.push(
      `Reported matter types: ${disputeTypes.join(', ')}`
    );
  }

  if (divorceType) {
    sections.push(
      `Reported divorce type: ${divorceType}`
    );
  }

  if (spouseAgreement) {
    sections.push(
      `Spouse's reported position: ${spouseAgreement}`
    );
  }

  if (separationDuration) {
    sections.push(
      `Reported separation duration: ${separationDuration}`
    );
  }

  if (crueltyType.length) {
    sections.push(
      `Reported cruelty or abuse types: ${crueltyType.join(', ')}`
    );
  }

  if (crueltyDetails) {
    sections.push(
      `Client-reported cruelty details: ${crueltyDetails}`
    );
  }

  if (dowryDetails) {
    sections.push(
      `Client-reported dowry-related details: ${dowryDetails}`
    );
  }

  if (maintenanceContext) {
    sections.push(
      `Maintenance/alimony context: ${maintenanceContext}`
    );
  }

  if (childrenInvolved !== undefined) {
    sections.push(
      `Children involved: ${
        childrenInvolved ? 'Yes' : 'No'
      }`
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

  if (childResidence) {
    sections.push(
      `Children's current residence: ${childResidence}`
    );
  }

  if (childDispute) {
    sections.push(
      `Child-related dispute: ${childDispute}`
    );
  }

  if (policeComplaint !== undefined) {
    sections.push(
      `Police complaint/FIR reported: ${
        policeComplaint ? 'Yes' : 'No'
      }`
    );
  }

  if (existingCase !== undefined) {
    sections.push(
      `Existing legal proceeding reported: ${
        existingCase ? 'Yes' : 'No'
      }`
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

  if (evidence.length) {
    sections.push(
      `Evidence reported as available: ${evidence.join(', ')}`
    );
  }

  if (deadline !== undefined) {
    sections.push(
      `Upcoming deadline or hearing: ${
        deadline ? 'Yes' : 'No'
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

export function buildDivorceMatrimonialAssessment(
  input: DivorceMatrimonialAssessmentInput
): FirstIntakeAssessment {
  const preparedAt =
    input.createdAt || new Date().toISOString();

  return {
    matterId: input.matterId,
    practiceAreaIds: [practiceAreaId],
    intentIds: input.intentIds,
    clientReportedSummary:
      buildDivorceMatrimonialClientSummary(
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

export default buildDivorceMatrimonialAssessment;