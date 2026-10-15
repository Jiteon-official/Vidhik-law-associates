import type {
  AnswerMap,
  FirstIntakeAssessment,
  LegalMatter,
} from '@/types/legal-intake';

export interface CorporateCommercialAssessmentInput {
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

  if (typeof value === 'string') {
    return value.trim();
  }

  return '';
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

export function buildCorporateCommercialClientSummary(
  input: CorporateCommercialAssessmentInput
): string {
  const { answers } = input;
  const sections: string[] = [];

  addSection(
    sections,
    'Initial Client Description',
    getText(answers, 'cc-initial-description')
  );

  addSection(
    sections,
    'Person / Entity Involved',
    getText(answers, 'cc-person-or-entity-involved')
  );

  addSection(
    sections,
    'Business Type',
    getText(answers, 'cc-business-type')
  );

  addSection(
    sections,
    'Matter Type',
    getText(answers, 'cc-matter-type')
  );

  addSection(
    sections,
    'Business Background',
    getText(answers, 'cc-business-background')
  );

  const contractExists = getBoolean(
    answers,
    'cc-contract-exists'
  );

  if (contractExists !== undefined) {
    sections.push(
      `Contract / Agreement Exists:\n${
        contractExists ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Contract Type',
    getText(answers, 'cc-contract-type')
  );

  addSection(
    sections,
    'Contract Date',
    getText(answers, 'cc-contract-date')
  );

  addSection(
    sections,
    'Contract Parties',
    getText(answers, 'cc-contract-parties')
  );

  addSection(
    sections,
    'Contract Details',
    getText(answers, 'cc-contract-details')
  );

  addSection(
    sections,
    'Reported Breach / Non-Performance',
    getText(answers, 'cc-breach-details')
  );

  const moneyAmount = getAnswer(
    answers,
    'cc-money-amount'
  );

  if (
    typeof moneyAmount === 'number' &&
    Number.isFinite(moneyAmount)
  ) {
    sections.push(
      `Approximate Amount Involved:\n${moneyAmount}`
    );
  }

  addSection(
    sections,
    'Money Recovery Context',
    getText(answers, 'cc-money-context')
  );

  addSection(
    sections,
    'Partnership Details',
    getText(answers, 'cc-partnership-details')
  );

  addSection(
    sections,
    'Shareholder Details',
    getText(answers, 'cc-shareholder-details')
  );

  addSection(
    sections,
    'Company Management / Governance Details',
    getText(answers, 'cc-management-details')
  );

  addSection(
    sections,
    'Business Formation Details',
    getText(answers, 'cc-formation-details')
  );

  addSection(
    sections,
    'Business Restructuring Details',
    getText(answers, 'cc-restructuring-details')
  );

  addSection(
    sections,
    'Employment Details',
    getText(answers, 'cc-employment-details')
  );

  addSection(
    sections,
    'Vendor / Supplier Details',
    getText(answers, 'cc-vendor-details')
  );

  addSection(
    sections,
    'Customer / Client Details',
    getText(answers, 'cc-customer-details')
  );

  addSection(
    sections,
    'Intellectual Property Details',
    getText(answers, 'cc-ip-details')
  );

  const noticeReceived = getBoolean(
    answers,
    'cc-notice-received'
  );

  if (noticeReceived !== undefined) {
    sections.push(
      `Commercial Legal Notice:\n${
        noticeReceived ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Legal Notice Details',
    getText(answers, 'cc-notice-details')
  );

  const existingCase = getBoolean(
    answers,
    'cc-existing-case'
  );

  if (existingCase !== undefined) {
    sections.push(
      `Existing Legal Proceeding:\n${
        existingCase ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Existing Case / Proceeding Details',
    getText(answers, 'cc-case-details')
  );

  addSection(
    sections,
    'Regulatory / Compliance Details',
    getText(answers, 'cc-compliance-details')
  );

  addSection(
    sections,
    'Business Documentation Requirement',
    getText(answers, 'cc-documentation-details')
  );

  const evidence = getList(
    answers,
    'cc-evidence-available'
  );

  if (evidence.length) {
    sections.push(
      `Evidence Reported as Available:\n${evidence.join(', ')}`
    );
  }

  const upcomingDeadline = getBoolean(
    answers,
    'cc-upcoming-deadline'
  );

  if (upcomingDeadline !== undefined) {
    sections.push(
      `Upcoming Deadline / Urgent Event:\n${
        upcomingDeadline ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Deadline / Urgent Event Details',
    getText(answers, 'cc-deadline-details')
  );

  addSection(
    sections,
    'Client Objective',
    getText(answers, 'cc-client-objective')
  );

  return sections.join('\n\n');
}

export function buildCorporateCommercialAssessment(
  input: CorporateCommercialAssessmentInput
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
    buildCorporateCommercialClientSummary(input);

  return {
    matterId: matter.id,
    practiceAreaIds: ['corporate-commercial'],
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
      'This is an initial website intake based on information reported by the client. Statements, allegations, contractual positions, business records, and other facts require review and verification by the advocate. This intake does not constitute legal advice or a legal opinion.',
  };
}

export default buildCorporateCommercialAssessment;