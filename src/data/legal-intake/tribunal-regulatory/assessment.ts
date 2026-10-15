import type {
  AnswerMap,
  FirstIntakeAssessment,
  LegalMatter,
} from '@/types/legal-intake';

export interface TribunalRegulatoryAssessmentInput {
  matter: LegalMatter;
  answers: AnswerMap;
}

function getAnswer(
  answers: AnswerMap,
  questionId: string
) {
  return answers[questionId];
}

function getText(
  answers: AnswerMap,
  questionId: string
): string {
  const value = getAnswer(answers, questionId);

  return typeof value === 'string' ? value.trim() : '';
}

function getBoolean(
  answers: AnswerMap,
  questionId: string
): boolean | undefined {
  const value = getAnswer(answers, questionId);

  return typeof value === 'boolean' ? value : undefined;
}

function getList(
  answers: AnswerMap,
  questionId: string
): string[] {
  const value = getAnswer(answers, questionId);

  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === 'string'
    );
  }

  return [];
}

function addSection(
  sections: string[],
  title: string,
  value: string
) {
  if (value.trim()) {
    sections.push(`${title}:\n${value.trim()}`);
  }
}

export function buildTribunalRegulatoryClientSummary(
  input: TribunalRegulatoryAssessmentInput
): string {
  const { answers } = input;
  const sections: string[] = [];

  addSection(
    sections,
    'Initial Client Description',
    getText(answers, 'tr-initial-description')
  );

  addSection(
    sections,
    'Person / Entity Involved',
    getText(answers, 'tr-person-or-entity-involved')
  );

  addSection(
    sections,
    'Matter Type',
    getText(answers, 'tr-matter-type')
  );

  addSection(
    sections,
    'Authority / Tribunal',
    getText(answers, 'tr-authority-name')
  );

  addSection(
    sections,
    'Authority / Tribunal Location',
    getText(answers, 'tr-authority-location')
  );

  addSection(
    sections,
    'Client / Entity Type',
    getText(answers, 'tr-business-or-individual')
  );

  addSection(
    sections,
    'Matter Background',
    getText(answers, 'tr-matter-background')
  );

  const noticeReceived = getBoolean(
    answers,
    'tr-notice-received'
  );

  if (noticeReceived !== undefined) {
    sections.push(
      `Notice Received:\n${
        noticeReceived ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Notice Date',
    getText(answers, 'tr-notice-date')
  );

  addSection(
    sections,
    'Notice Details',
    getText(answers, 'tr-notice-details')
  );

  const orderExists = getBoolean(
    answers,
    'tr-order-exists'
  );

  if (orderExists !== undefined) {
    sections.push(
      `Order / Decision Exists:\n${
        orderExists ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Order / Decision Details',
    getText(answers, 'tr-order-details')
  );

  const proceedingExists = getBoolean(
    answers,
    'tr-proceeding-exists'
  );

  if (proceedingExists !== undefined) {
    sections.push(
      `Existing Proceeding:\n${
        proceedingExists ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Proceeding Details',
    getText(answers, 'tr-proceeding-details')
  );

  addSection(
    sections,
    'Appeal / Challenge Details',
    getText(answers, 'tr-appeal-details')
  );

  addSection(
    sections,
    'Compliance Details',
    getText(answers, 'tr-compliance-details')
  );

  addSection(
    sections,
    'License / Permit Details',
    getText(answers, 'tr-license-permit-details')
  );

  addSection(
    sections,
    'Tax / Revenue Details',
    getText(answers, 'tr-tax-details')
  );

  addSection(
    sections,
    'Employment Details',
    getText(answers, 'tr-employment-details')
  );

  addSection(
    sections,
    'Consumer Matter Details',
    getText(answers, 'tr-consumer-details')
  );

  addSection(
    sections,
    'Company Regulatory Details',
    getText(answers, 'tr-company-details')
  );

  addSection(
    sections,
    'Environmental Matter Details',
    getText(answers, 'tr-environmental-details')
  );

  addSection(
    sections,
    'Professional Regulatory Details',
    getText(answers, 'tr-professional-details')
  );

  addSection(
    sections,
    'Regulatory Documentation Details',
    getText(answers, 'tr-documentation-details')
  );

  const evidence = getList(
    answers,
    'tr-evidence-available'
  );

  if (evidence.length) {
    sections.push(
      `Evidence Reported as Available:\n${evidence.join(', ')}`
    );
  }

  const upcomingDeadline = getBoolean(
    answers,
    'tr-upcoming-deadline'
  );

  if (upcomingDeadline !== undefined) {
    sections.push(
      `Upcoming Deadline:\n${
        upcomingDeadline ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Deadline Date',
    getText(answers, 'tr-deadline-date')
  );

  addSection(
    sections,
    'Deadline Details',
    getText(answers, 'tr-deadline-details')
  );

  addSection(
    sections,
    'Client Objective',
    getText(answers, 'tr-client-objective')
  );

  return sections.join('\n\n');
}

export function buildTribunalRegulatoryAssessment(
  input: TribunalRegulatoryAssessmentInput
): FirstIntakeAssessment {
  const { matter, answers } = input;

  const missingInformation = Object.entries(answers)
    .filter(([, value]) => {
      if (value === null || value === undefined) {
        return true;
      }

      if (typeof value === 'string') {
        return value.trim().length === 0;
      }

      if (Array.isArray(value)) {
        return value.length === 0;
      }

      return false;
    })
    .map(([questionId]) => questionId);

  const clientReportedSummary =
    buildTribunalRegulatoryClientSummary(input);

  return {
    matterId: matter.id,
    practiceAreaIds: ['tribunal-regulatory'],
    intentIds: matter.intentIds ?? [],
    clientReportedSummary,
    advocateVerifiedSummary:
      'No advocate-verified facts have been established through this website intake.',
    urgencyAndSafety: matter.urgencyAndSafety,
    missingInformation,
    outstandingEvidence: matter.evidenceItems
      .filter(
        item =>
          item.verificationStatus !== 'verified'
      )
      .map(item => item.requirementId),
    consultation: matter.consultation,
    preparedAt: new Date().toISOString(),
    disclaimer:
      'This is an initial website intake based on information reported by the client. Statements, allegations, notices, orders, regulatory positions, and other facts require review and verification by the advocate. This intake does not constitute legal advice or a legal opinion.',
  };
}

export default buildTribunalRegulatoryAssessment;