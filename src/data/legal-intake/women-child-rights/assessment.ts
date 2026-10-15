import type {
  AnswerMap,
  FirstIntakeAssessment,
  PracticeAreaId,
  UrgencyAndSafetyAssessment,
} from '@/types/legal-intake';

const practiceAreaId: PracticeAreaId = 'women-child-rights';

export interface WomenChildRightsAssessmentInput {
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
    return value.filter(
      (item): item is string => typeof item === 'string'
    ).join(', ') || undefined;
  }

  return value !== null && value !== undefined
    ? String(value)
    : undefined;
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

export function buildWomenChildRightsClientSummary(
  answers: AnswerMap
): string {
  const sections: string[] = [];

  const initialDescription = getText(
    answers,
    'wcr-initial-description'
  );

  const personInvolved = getText(
    answers,
    'wcr-person-involved'
  );

  const incidentTypes = getList(
    answers,
    'wcr-incident-type'
  );

  const recentIncident = getText(
    answers,
    'wcr-most-recent-incident'
  );

  const repeatedIncident = getBoolean(
    answers,
    'wcr-repeated-incident'
  );

  const residence = getText(
    answers,
    'wcr-current-residence'
  );

  const childrenInvolved = getBoolean(
    answers,
    'wcr-children-involved'
  );

  const childSafety = getText(
    answers,
    'wcr-child-safety'
  );

  const childHarmed = getBoolean(
    answers,
    'wcr-child-harmed'
  );

  const policeComplaint = getBoolean(
    answers,
    'wcr-police-complaint'
  );

  const courtProceeding = getBoolean(
    answers,
    'wcr-court-proceeding'
  );

  const evidence = getList(
    answers,
    'wcr-evidence-available'
  );

  const objective = getText(
    answers,
    'wcr-client-objective'
  );

  if (initialDescription) {
    sections.push(`Initial client description: ${initialDescription}`);
  }

  if (personInvolved) {
    sections.push(`Person involved: ${personInvolved}`);
  }

  if (incidentTypes.length) {
    sections.push(
      `Reported concern types: ${incidentTypes.join(', ')}`
    );
  }

  if (recentIncident) {
    sections.push(
      `Most recent reported incident: ${recentIncident}`
    );
  }

  if (repeatedIncident !== undefined) {
    sections.push(
      `Reported repeated conduct: ${repeatedIncident ? 'Yes' : 'No'}`
    );
  }

  if (residence) {
    sections.push(`Current residence situation: ${residence}`);
  }

  if (childrenInvolved !== undefined) {
    sections.push(
      `Children involved: ${childrenInvolved ? 'Yes' : 'No'}`
    );
  }

  if (childSafety) {
    sections.push(`Child safety status: ${childSafety}`);
  }

  if (childHarmed !== undefined) {
    sections.push(
      `Reported child harm or threat: ${childHarmed ? 'Yes' : 'No'}`
    );
  }

  if (policeComplaint !== undefined) {
    sections.push(
      `Police complaint/FIR reported: ${
        policeComplaint ? 'Yes' : 'No'
      }`
    );
  }

  if (courtProceeding !== undefined) {
    sections.push(
      `Existing legal proceeding reported: ${
        courtProceeding ? 'Yes' : 'No'
      }`
    );
  }

  if (evidence.length) {
    sections.push(
      `Evidence reported as available: ${evidence.join(', ')}`
    );
  }

  if (objective) {
    sections.push(`Client's stated objective: ${objective}`);
  }

  return sections.length
    ? sections.join('\n\n')
    : 'No client-reported information was captured.';
}

export function buildWomenChildRightsAssessment(
  input: WomenChildRightsAssessmentInput
): FirstIntakeAssessment {
  const preparedAt =
    input.createdAt || new Date().toISOString();

  return {
    matterId: input.matterId,
    practiceAreaIds: [practiceAreaId],
    intentIds: input.intentIds,
    clientReportedSummary:
      buildWomenChildRightsClientSummary(input.answers),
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

export default buildWomenChildRightsAssessment;