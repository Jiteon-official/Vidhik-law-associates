import type {
  AnswerMap,
  FirstIntakeAssessment,
  PracticeAreaId,
  UrgencyAndSafetyAssessment,
} from '@/types/legal-intake';

const practiceAreaId: PracticeAreaId = 'civil-litigation';

export interface CivilLitigationAssessmentInput {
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

export function buildCivilLitigationClientSummary(
  answers: AnswerMap
): string {
  const sections: string[] = [];

  const initialDescription = getText(
    answers,
    'cl-initial-description'
  );

  const partyInvolved = getText(
    answers,
    'cl-person-or-party-involved'
  );

  const matterTypes = getList(
    answers,
    'cl-matter-type'
  );

  const disputeStarted = getText(
    answers,
    'cl-dispute-started'
  );

  const clientPosition = getText(
    answers,
    'cl-client-position'
  );

  const propertyInvolved = getBoolean(
    answers,
    'cl-property-involved'
  );

  const propertyType = getText(
    answers,
    'cl-property-type'
  );

  const propertyLocation = getText(
    answers,
    'cl-property-location'
  );

  const propertyDetails = getText(
    answers,
    'cl-property-dispute-details'
  );

  const moneyAmount = getText(
    answers,
    'cl-money-amount'
  );

  const moneyContext = getText(
    answers,
    'cl-money-context'
  );

  const contractExists = getBoolean(
    answers,
    'cl-contract-exists'
  );

  const contractDate = getText(
    answers,
    'cl-contract-date'
  );

  const contractParties = getText(
    answers,
    'cl-contract-parties'
  );

  const contractDetails = getText(
    answers,
    'cl-contract-dispute-details'
  );

  const partitionDetails = getText(
    answers,
    'cl-partition-details'
  );

  const possessionDetails = getText(
    answers,
    'cl-possession-details'
  );

  const injunctionPurpose = getText(
    answers,
    'cl-injunction-purpose'
  );

  const declarationPurpose = getText(
    answers,
    'cl-declaration-purpose'
  );

  const damagesDetails = getText(
    answers,
    'cl-damages-details'
  );

  const existingCase = getBoolean(
    answers,
    'cl-existing-case'
  );

  const caseDetails = getText(
    answers,
    'cl-case-details'
  );

  const appealDetails = getText(
    answers,
    'cl-appeal-details'
  );

  const legalNotice = getBoolean(
    answers,
    'cl-legal-notice'
  );

  const noticeDetails = getText(
    answers,
    'cl-notice-details'
  );

  const evidence = getList(
    answers,
    'cl-evidence-available'
  );

  const upcomingDeadline = getBoolean(
    answers,
    'cl-upcoming-deadline'
  );

  const deadlineDetails = getText(
    answers,
    'cl-deadline-details'
  );

  const objective = getText(
    answers,
    'cl-client-objective'
  );

  if (initialDescription) {
    sections.push(
      `Initial client description: ${initialDescription}`
    );
  }

  if (partyInvolved) {
    sections.push(
      `Person or party involved: ${partyInvolved}`
    );
  }

  if (matterTypes.length) {
    sections.push(
      `Reported matter types: ${matterTypes.join(', ')}`
    );
  }

  if (disputeStarted) {
    sections.push(
      `Reported dispute start or relevant period: ${disputeStarted}`
    );
  }

  if (clientPosition) {
    sections.push(
      `Client-reported position or claim: ${clientPosition}`
    );
  }

  if (propertyInvolved !== undefined) {
    sections.push(
      `Property involved: ${
        propertyInvolved ? 'Yes' : 'No'
      }`
    );
  }

  if (propertyType) {
    sections.push(
      `Property type: ${propertyType}`
    );
  }

  if (propertyLocation) {
    sections.push(
      `Property location: ${propertyLocation}`
    );
  }

  if (propertyDetails) {
    sections.push(
      `Client-reported property dispute: ${propertyDetails}`
    );
  }

  if (moneyAmount) {
    sections.push(
      `Reported amount involved: ${moneyAmount}`
    );
  }

  if (moneyContext) {
    sections.push(
      `Money recovery context: ${moneyContext}`
    );
  }

  if (contractExists !== undefined) {
    sections.push(
      `Agreement or contract reported: ${
        contractExists ? 'Yes' : 'No'
      }`
    );
  }

  if (contractDate) {
    sections.push(
      `Reported agreement date: ${contractDate}`
    );
  }

  if (contractParties) {
    sections.push(
      `Reported agreement parties: ${contractParties}`
    );
  }

  if (contractDetails) {
    sections.push(
      `Client-reported contract dispute: ${contractDetails}`
    );
  }

  if (partitionDetails) {
    sections.push(
      `Partition dispute details: ${partitionDetails}`
    );
  }

  if (possessionDetails) {
    sections.push(
      `Possession dispute details: ${possessionDetails}`
    );
  }

  if (injunctionPurpose) {
    sections.push(
      `Injunction-related concern: ${injunctionPurpose}`
    );
  }

  if (declarationPurpose) {
    sections.push(
      `Declaration-related concern: ${declarationPurpose}`
    );
  }

  if (damagesDetails) {
    sections.push(
      `Reported damages or loss: ${damagesDetails}`
    );
  }

  if (existingCase !== undefined) {
    sections.push(
      `Existing civil proceeding reported: ${
        existingCase ? 'Yes' : 'No'
      }`
    );
  }

  if (caseDetails) {
    sections.push(
      `Existing proceeding details: ${caseDetails}`
    );
  }

  if (appealDetails) {
    sections.push(
      `Civil appeal details: ${appealDetails}`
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

export function buildCivilLitigationAssessment(
  input: CivilLitigationAssessmentInput
): FirstIntakeAssessment {
  const preparedAt =
    input.createdAt || new Date().toISOString();

  return {
    matterId: input.matterId,
    practiceAreaIds: [practiceAreaId],
    intentIds: input.intentIds,
    clientReportedSummary:
      buildCivilLitigationClientSummary(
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

export default buildCivilLitigationAssessment;