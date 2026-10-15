import type {
  AnswerMap,
  FirstIntakeAssessment,
  PracticeAreaId,
  UrgencyAndSafetyAssessment,
} from '@/types/legal-intake';

const practiceAreaId: PracticeAreaId = 'criminal-defense';

export interface CriminalDefenseAssessmentInput {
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

export function buildCriminalDefenseClientSummary(
  answers: AnswerMap
): string {
  const sections: string[] = [];

  const initialDescription = getText(
    answers,
    'cd-initial-description'
  );

  const personInvolved = getText(
    answers,
    'cd-person-or-party-involved'
  );

  const matterTypes = getList(
    answers,
    'cd-matter-type'
  );

  const incidentDate = getText(
    answers,
    'cd-incident-date'
  );

  const incidentLocation = getText(
    answers,
    'cd-incident-location'
  );

  const clientRole = getText(
    answers,
    'cd-client-role'
  );

  const allegationSummary = getText(
    answers,
    'cd-allegation-summary'
  );

  const firRegistered = getText(
    answers,
    'cd-fir-registered'
  );

  const complaintDirection = getText(
    answers,
    'cd-complaint-direction'
  );
  const firDetails = getText(
    answers,
    'cd-fir-details'
  );

  const policeStation = getText(
    answers,
    'cd-police-station'
  );

  const arrestStatus = getText(
    answers,
    'cd-arrest-status'
  );

  const arrestDetails = getText(
    answers,
    'cd-arrest-details'
  );

  const bailStatus = getText(
    answers,
    'cd-bail-status'
  );

  const bailDetails = getText(
    answers,
    'cd-bail-details'
  );

  const investigationStatus = getText(
    answers,
    'cd-investigation-status'
  );

  const noticeReceived = getBoolean(
    answers,
    'cd-notice-received'
  );

  const noticeDetails = getText(
    answers,
    'cd-notice-details'
  );

  const existingCase = getBoolean(
    answers,
    'cd-existing-case'
  );

  const caseDetails = getText(
    answers,
    'cd-case-details'
  );

  const courtDetails = getText(
    answers,
    'cd-court-details'
  );

  const cyberDetails = getText(
    answers,
    'cd-cyber-details'
  );

  const fraudDetails = getText(
    answers,
    'cd-fraud-details'
  );

  const threatDetails = getText(
    answers,
    'cd-threat-details'
  );

  const assaultDetails = getText(
    answers,
    'cd-assault-details'
  );

  const domesticViolenceDetails = getText(
    answers,
    'cd-domestic-violence-details'
  );

  const evidence = getList(
    answers,
    'cd-evidence-available'
  );

  const upcomingDeadline = getBoolean(
    answers,
    'cd-upcoming-deadline'
  );

  const deadlineDetails = getText(
    answers,
    'cd-deadline-details'
  );

  const immediateSafety = getText(
    answers,
    'cd-immediate-safety'
  );

  const objective = getText(
    answers,
    'cd-client-objective'
  );

  if (initialDescription) {
    sections.push(
      `Initial client description: ${initialDescription}`
    );
  }

  if (personInvolved) {
    sections.push(
      `Person or party involved: ${personInvolved}`
    );
  }

  if (matterTypes.length) {
    sections.push(
      `Reported matter types: ${matterTypes.join(', ')}`
    );
  }

  if (incidentDate) {
    sections.push(
      `Reported incident date: ${incidentDate}`
    );
  }

  if (incidentLocation) {
    sections.push(
      `Reported incident location: ${incidentLocation}`
    );
  }

  if (clientRole) {
    sections.push(
      `Client's reported role: ${clientRole}`
    );
  }

  if (allegationSummary) {
    sections.push(
      `Client-reported allegation or incident: ${allegationSummary}`
    );
  }

  if (firRegistered) {
    sections.push(`Police complaint or FIR status reported: ${firRegistered}`);
  }
  if (complaintDirection) {
    sections.push(`Client-reported complaint/FIR direction: ${complaintDirection}`);
  }

  if (firDetails) {
    sections.push(
      `FIR details reported by client: ${firDetails}`
    );
  }

  if (policeStation) {
    sections.push(
      `Police station: ${policeStation}`
    );
  }

  if (arrestStatus) {
    sections.push(
      `Reported arrest/custody status: ${arrestStatus}`
    );
  }

  if (arrestDetails) {
    sections.push(
      `Arrest/custody details: ${arrestDetails}`
    );
  }

  if (bailStatus) {
    sections.push(
      `Reported bail status: ${bailStatus}`
    );
  }

  if (bailDetails) {
    sections.push(
      `Bail proceeding details: ${bailDetails}`
    );
  }

  if (investigationStatus) {
    sections.push(
      `Reported investigation status: ${investigationStatus}`
    );
  }

  if (noticeReceived !== undefined) {
    sections.push(
      `Notice received: ${
        noticeReceived ? 'Yes' : 'No'
      }`
    );
  }

  if (noticeDetails) {
    sections.push(
      `Notice details: ${noticeDetails}`
    );
  }

  if (existingCase !== undefined) {
    sections.push(
      `Existing criminal proceeding reported: ${
        existingCase ? 'Yes' : 'No'
      }`
    );
  }

  if (caseDetails) {
    sections.push(
      `Existing proceeding details: ${caseDetails}`
    );
  }

  if (courtDetails) {
    sections.push(
      `Court details: ${courtDetails}`
    );
  }

  if (cyberDetails) {
    sections.push(
      `Cyber-related details reported by client: ${cyberDetails}`
    );
  }

  if (fraudDetails) {
    sections.push(
      `Fraud/cheating details reported by client: ${fraudDetails}`
    );
  }

  if (threatDetails) {
    sections.push(
      `Threat/intimidation details reported by client: ${threatDetails}`
    );
  }

  if (assaultDetails) {
    sections.push(
      `Assault/physical harm details reported by client: ${assaultDetails}`
    );
  }

  if (domesticViolenceDetails) {
    sections.push(
      `Domestic-violence-related details reported by client: ${domesticViolenceDetails}`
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

  if (immediateSafety) {
    sections.push(
      `Client-reported immediate safety status: ${immediateSafety}`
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

export function buildCriminalDefenseAssessment(
  input: CriminalDefenseAssessmentInput
): FirstIntakeAssessment {
  const preparedAt =
    input.createdAt || new Date().toISOString();

  return {
    matterId: input.matterId,
    practiceAreaIds: [practiceAreaId],
    intentIds: input.intentIds,
    clientReportedSummary:
      buildCriminalDefenseClientSummary(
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
      'This assessment is based on information reported by the client during the initial website intake. Allegations, documents, circumstances, and other reported facts require review and verification by the advocate.',
  };
}

export default buildCriminalDefenseAssessment;