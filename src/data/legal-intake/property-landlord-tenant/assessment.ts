import type {
  AnswerMap,
  FirstIntakeAssessment,
  LegalMatter,
} from '@/types/legal-intake';

export interface PropertyLandlordTenantAssessmentInput {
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

export function buildPropertyLandlordTenantClientSummary(
  input: PropertyLandlordTenantAssessmentInput
): string {
  const { answers } = input;
  const sections: string[] = [];

  addSection(
    sections,
    'Initial Client Description',
    getText(answers, 'plt-initial-description')
  );

  addSection(
    sections,
    'Person / Party Involved',
    getText(answers, 'plt-person-or-party-involved')
  );

  addSection(
    sections,
    'Matter Type',
    getText(answers, 'plt-matter-type')
  );

  addSection(
    sections,
    'Property Type',
    getText(answers, 'plt-property-type')
  );

  addSection(
    sections,
    'Property Location',
    getText(answers, 'plt-property-location')
  );

  addSection(
    sections,
    'Ownership Status',
    getText(answers, 'plt-ownership-status')
  );

  addSection(
    sections,
    'Ownership / Title Details',
    getText(answers, 'plt-ownership-details')
  );

  addSection(
    sections,
    'Possession Status',
    getText(answers, 'plt-possession-status')
  );

  addSection(
    sections,
    'Possession Details',
    getText(answers, 'plt-possession-details')
  );

  addSection(
    sections,
    'Partition Details',
    getText(answers, 'plt-partition-details')
  );

  addSection(
    sections,
    'Inheritance Details',
    getText(answers, 'plt-inheritance-details')
  );

  addSection(
    sections,
    'Sale / Purchase Details',
    getText(answers, 'plt-sale-purchase-details')
  );

  addSection(
    sections,
    'Registration / Documentation Details',
    getText(answers, 'plt-registration-details')
  );

  addSection(
    sections,
    'Encroachment Details',
    getText(answers, 'plt-encroachment-details')
  );

  addSection(
    sections,
    'Boundary Details',
    getText(answers, 'plt-boundary-details')
  );

  addSection(
    sections,
    'Construction / Development Details',
    getText(answers, 'plt-construction-details')
  );

  addSection(
    sections,
    'Landlord / Tenant Role',
    getText(answers, 'plt-landlord-tenant-role')
  );

  addSection(
    sections,
    'Tenancy Details',
    getText(answers, 'plt-tenancy-details')
  );

  addSection(
    sections,
    'Rent Details',
    getText(answers, 'plt-rent-details')
  );

  addSection(
    sections,
    'Eviction Details',
    getText(answers, 'plt-eviction-details')
  );

  addSection(
    sections,
    'Security Deposit Details',
    getText(answers, 'plt-security-deposit-details')
  );

  addSection(
    sections,
    'Lease Details',
    getText(answers, 'plt-lease-details')
  );

  addSection(
    sections,
    'Property Damage Details',
    getText(answers, 'plt-damage-details')
  );

  addSection(
    sections,
    'Injunction Purpose',
    getText(answers, 'plt-injunction-purpose')
  );

  const existingCase = getBoolean(
    answers,
    'plt-existing-case'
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
    'Existing Case Details',
    getText(answers, 'plt-case-details')
  );

  const legalNotice = getBoolean(
    answers,
    'plt-legal-notice'
  );

  if (legalNotice !== undefined) {
    sections.push(
      `Legal Notice:\n${
        legalNotice ? 'Yes' : 'No'
      }`
    );
  }

  addSection(
    sections,
    'Legal Notice Details',
    getText(answers, 'plt-notice-details')
  );

  const evidence = getList(
    answers,
    'plt-evidence-available'
  );

  if (evidence.length) {
    sections.push(
      `Evidence Reported as Available:\n${evidence.join(', ')}`
    );
  }

  const upcomingDeadline = getBoolean(
    answers,
    'plt-upcoming-deadline'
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
    getText(answers, 'plt-deadline-details')
  );

  addSection(
    sections,
    'Client Objective',
    getText(answers, 'plt-client-objective')
  );

  return sections.join('\n\n');
}

export function buildPropertyLandlordTenantAssessment(
  input: PropertyLandlordTenantAssessmentInput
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
    buildPropertyLandlordTenantClientSummary(input);

  return {
    matterId: matter.id,
    practiceAreaIds: ['property-landlord-tenant'],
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
      'This is an initial website intake based on information reported by the client. Statements, allegations, documents, ownership claims, tenancy claims, and other facts require review and verification by the advocate. This intake does not constitute legal advice or a legal opinion.',
  };
}

export default buildPropertyLandlordTenantAssessment;