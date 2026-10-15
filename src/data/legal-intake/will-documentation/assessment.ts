import type {
  AnswerMap,
  FirstIntakeAssessment,
  LegalMatter,
} from '@/types/legal-intake';

export interface WillDocumentationAssessmentInput {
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

export function buildWillDocumentationClientSummary(
  input: WillDocumentationAssessmentInput
): string {
  const { answers } = input;
  const sections: string[] = [];

  addSection(
    sections,
    'Initial Client Description',
    getText(answers, 'wd-initial-description')
  );

  addSection(
    sections,
    'Person / Party Involved',
    getText(answers, 'wd-person-or-party-involved')
  );

  addSection(
    sections,
    'Matter Type',
    getText(answers, 'wd-matter-type')
  );

  addSection(
    sections,
    'Testator / Client Status',
    getText(answers, 'wd-testator-status')
  );

  const existingDocument = getBoolean(
    answers,
    'wd-existing-document'
  );

  if (existingDocument !== undefined) {
    sections.push(
      `Existing Legal Document:\n${
        existingDocument ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Document Type',
    getText(answers, 'wd-document-type')
  );

  addSection(
    sections,
    'Document Date',
    getText(answers, 'wd-document-date')
  );

  addSection(
    sections,
    'Document Details',
    getText(answers, 'wd-document-details')
  );

  addSection(
    sections,
    'Beneficiaries',
    getText(answers, 'wd-beneficiaries')
  );

  addSection(
    sections,
    'Assets',
    getText(answers, 'wd-assets')
  );

  addSection(
    sections,
    'Property Details',
    getText(answers, 'wd-property-details')
  );

  addSection(
    sections,
    'Bank / Financial Assets',
    getText(answers, 'wd-bank-financial-assets')
  );

  addSection(
    sections,
    'Business Assets',
    getText(answers, 'wd-business-assets')
  );

  addSection(
    sections,
    'Family Details',
    getText(answers, 'wd-family-details')
  );

  addSection(
    sections,
    'Executor / Representative Details',
    getText(answers, 'wd-executor-details')
  );

  addSection(
    sections,
    'Guardian Details',
    getText(answers, 'wd-guardian-details')
  );

  addSection(
    sections,
    'Dispute Details',
    getText(answers, 'wd-dispute-details')
  );

  addSection(
    sections,
    'Inheritance Details',
    getText(answers, 'wd-inheritance-details')
  );

  addSection(
    sections,
    'Family Settlement Details',
    getText(answers, 'wd-family-settlement-details')
  );

  addSection(
    sections,
    'Partition Details',
    getText(answers, 'wd-partition-details')
  );

  addSection(
    sections,
    'Gift Deed Details',
    getText(answers, 'wd-gift-deed-details')
  );

  addSection(
    sections,
    'Power of Attorney Details',
    getText(answers, 'wd-power-of-attorney-details')
  );

  addSection(
    sections,
    'Affidavit Details',
    getText(answers, 'wd-affidavit-details')
  );

  addSection(
    sections,
    'Agreement Details',
    getText(answers, 'wd-agreement-details')
  );

  addSection(
    sections,
    'Registration / Documentation Details',
    getText(answers, 'wd-registration-details')
  );

  const evidence = getList(
    answers,
    'wd-evidence-available'
  );

  if (evidence.length) {
    sections.push(
      `Evidence Reported as Available:\n${evidence.join(', ')}`
    );
  }

  const upcomingDeadline = getBoolean(
    answers,
    'wd-upcoming-deadline'
  );

  if (upcomingDeadline !== undefined) {
    sections.push(
      `Upcoming Documentation Deadline:\n${
        upcomingDeadline ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Deadline Date',
    getText(answers, 'wd-deadline-date')
  );

  addSection(
    sections,
    'Deadline Details',
    getText(answers, 'wd-deadline-details')
  );

  addSection(
    sections,
    'Client Objective',
    getText(answers, 'wd-client-objective')
  );

  return sections.join('\n\n');
}

export function buildWillDocumentationAssessment(
  input: WillDocumentationAssessmentInput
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
    buildWillDocumentationClientSummary(input);

  return {
    matterId: matter.id,
    practiceAreaIds: ['will-documentation'],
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
      'This is an initial website intake based on information reported by the client. Document contents, family relationships, ownership, testamentary intentions, and other facts require review and verification by the advocate. This intake does not constitute legal advice or a legal opinion.',
  };
}

export default buildWillDocumentationAssessment;