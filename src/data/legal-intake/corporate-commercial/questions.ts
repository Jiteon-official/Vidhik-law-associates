import type { QuestionDefinition } from '@/types/legal-intake';

export const corporateCommercialQuestions: QuestionDefinition[] = [
  {
    id: 'cc-initial-description',
    informationGoal: 'Understand the client’s initial description of the business or commercial matter.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-person-or-entity-involved',
    informationGoal: 'Identify the person, company, partner, shareholder, customer, vendor, employee, or other party involved.',
    clientPrompt: "Who was involved in person, company, partner, shareholder, customer, vendor, employee, or other party involved?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-business-type',
    informationGoal: 'Understand the type of business or commercial entity involved.',
    clientPrompt: "Please tell us about type of business or commercial entity involved.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
    options: [
      {
        id: 'private-company',
        label: 'Private company',
        value: 'private-company',
      },
      {
        id: 'public-company',
        label: 'Public company',
        value: 'public-company',
      },
      {
        id: 'llp',
        label: 'LLP',
        value: 'llp',
      },
      {
        id: 'partnership',
        label: 'Partnership',
        value: 'partnership',
      },
      {
        id: 'proprietorship',
        label: 'Proprietorship',
        value: 'proprietorship',
      },
      {
        id: 'startup',
        label: 'Startup / early-stage business',
        value: 'startup',
      },
      {
        id: 'individual-business',
        label: 'Individual / business owner',
        value: 'individual-business',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'cc-matter-type',
    informationGoal: 'Identify the primary type of corporate or commercial matter.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
    options: [
      {
        id: 'commercial-contract',
        label: 'Commercial contract',
        value: 'commercial-contract',
      },
      {
        id: 'contract-drafting',
        label: 'Contract drafting',
        value: 'contract-drafting',
      },
      {
        id: 'contract-review',
        label: 'Contract review',
        value: 'contract-review',
      },
      {
        id: 'breach-of-contract',
        label: 'Breach of contract',
        value: 'breach-of-contract',
      },
      {
        id: 'commercial-dispute',
        label: 'Commercial dispute',
        value: 'commercial-dispute',
      },
      {
        id: 'money-recovery',
        label: 'Business money recovery',
        value: 'money-recovery-business',
      },
      {
        id: 'partnership',
        label: 'Partnership dispute',
        value: 'partnership-dispute',
      },
      {
        id: 'shareholder',
        label: 'Shareholder dispute',
        value: 'shareholder-dispute',
      },
      {
        id: 'management',
        label: 'Company management / governance',
        value: 'company-management',
      },
      {
        id: 'formation',
        label: 'Business formation',
        value: 'business-formation',
      },
      {
        id: 'restructuring',
        label: 'Business restructuring',
        value: 'business-restructuring',
      },
      {
        id: 'employment',
        label: 'Employment / employee matter',
        value: 'employment-commercial',
      },
      {
        id: 'vendor',
        label: 'Vendor / supplier dispute',
        value: 'vendor-supplier-dispute',
      },
      {
        id: 'customer',
        label: 'Customer / client dispute',
        value: 'customer-commercial-dispute',
      },
      {
        id: 'intellectual-property',
        label: 'Business intellectual property',
        value: 'intellectual-property-business',
      },
      {
        id: 'legal-notice',
        label: 'Commercial legal notice',
        value: 'business-notice',
      },
      {
        id: 'litigation',
        label: 'Commercial litigation',
        value: 'business-litigation',
      },
      {
        id: 'compliance',
        label: 'Regulatory compliance',
        value: 'regulatory-compliance',
      },
      {
        id: 'documentation',
        label: 'Business documentation',
        value: 'business-documentation',
      },
      {
        id: 'other',
        label: 'Other commercial matter',
        value: 'other',
      },
    ],
  },

  {
    id: 'cc-business-background',
    informationGoal: 'Understand the relevant business background and commercial relationship.',
    clientPrompt: "Who was involved in business background and commercial relationship?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-contract-exists',
    informationGoal: 'Determine whether a written or oral contract or agreement exists.',
    clientPrompt: "Is there a written or oral contract or agreement?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-contract-type',
    informationGoal: 'Identify the type of contract or agreement involved.',
    clientPrompt: "Please tell us about type of contract or agreement involved.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
    options: [
      {
        id: 'service',
        label: 'Service agreement',
        value: 'service',
      },
      {
        id: 'vendor',
        label: 'Vendor / supplier agreement',
        value: 'vendor',
      },
      {
        id: 'employment',
        label: 'Employment agreement',
        value: 'employment',
      },
      {
        id: 'partnership',
        label: 'Partnership agreement',
        value: 'partnership',
      },
      {
        id: 'shareholder',
        label: 'Shareholder agreement',
        value: 'shareholder',
      },
      {
        id: 'sale',
        label: 'Sale / purchase agreement',
        value: 'sale',
      },
      {
        id: 'lease',
        label: 'Lease / rental agreement',
        value: 'lease',
      },
      {
        id: 'nda',
        label: 'NDA / confidentiality agreement',
        value: 'nda',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'cc-contract-date',
    informationGoal: 'Capture the reported date of the contract or agreement.',
    clientPrompt: "What date was date of the contract or agreement?",
    responseType: 'date',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-contract-parties',
    informationGoal: 'Identify the parties to the reported contract or agreement.',
    clientPrompt: "Please tell us about parties to the contract or agreement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-contract-details',
    informationGoal: 'Understand the relevant contractual terms, obligations, and reported dispute.',
    clientPrompt: "Please tell us about contractual terms, obligations, and dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-breach-details',
    informationGoal: 'Understand the reported breach, non-performance, or contractual failure.',
    clientPrompt: "Please tell us about breach, non-performance, or contractual failure.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-money-amount',
    informationGoal: 'Capture the approximate amount involved in the reported commercial money dispute.',
    clientPrompt: "Please tell us about approximate amount involved in the commercial money dispute.",
    responseType: 'number',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
    validation: {
      min: 0,
    },
  },

  {
    id: 'cc-money-context',
    informationGoal: 'Understand why the reported amount is allegedly due or disputed.',
    clientPrompt: "Please tell us about why the amount is allegedly due or disputed.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-partnership-details',
    informationGoal: 'Understand the reported partnership structure and dispute.',
    clientPrompt: "Please tell us about partnership structure and dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-shareholder-details',
    informationGoal: 'Understand the reported shareholder ownership, rights, or management dispute.',
    clientPrompt: "Please tell us about shareholder ownership, rights, or management dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-management-details',
    informationGoal: 'Understand the reported corporate management, governance, or decision-making issue.',
    clientPrompt: "Please tell us about corporate management, governance, or decision-making issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-formation-details',
    informationGoal: 'Understand the business formation, structure, and documentation requirements.',
    clientPrompt: "Please tell us about business formation, structure, and documentation requirements.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-restructuring-details',
    informationGoal: 'Understand the reported business restructuring or reorganization requirement.',
    clientPrompt: "Who was involved in business restructuring or reorganization requirement?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-employment-details',
    informationGoal: 'Understand the reported employment or employee-related business matter.',
    clientPrompt: "Please tell us about employment or employee-related business matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-vendor-details',
    informationGoal: 'Understand the reported vendor or supplier relationship and dispute.',
    clientPrompt: "Who was involved in vendor or supplier relationship and dispute?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-customer-details',
    informationGoal: 'Understand the reported customer or client commercial dispute.',
    clientPrompt: "Please tell us about the disagreement with the customer or client.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-ip-details',
    informationGoal: 'Understand the reported business intellectual property matter.',
    clientPrompt: "Please tell us about business intellectual property matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-notice-received',
    informationGoal: 'Determine whether a commercial legal notice has been sent or received.',
    clientPrompt: "Has a commercial legal notice been sent or received?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-notice-details',
    informationGoal: 'Capture details of the commercial legal notice and any response deadline.',
    clientPrompt: "Please share any details you know about the commercial legal notice and any response deadline.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-existing-case',
    informationGoal: 'Determine whether an existing court, arbitration, authority, or other legal proceeding exists.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-case-details',
    informationGoal: 'Capture details of the existing commercial legal proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-compliance-details',
    informationGoal: 'Understand the reported regulatory or compliance requirement.',
    clientPrompt: "Please tell us about regulatory or compliance requirement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-documentation-details',
    informationGoal: 'Understand the business documents the client needs prepared or reviewed.',
    clientPrompt: "Please tell us about business documents you needs prepared or reviewed.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-evidence-available',
    informationGoal: 'Identify documents or evidence currently available.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
    options: [
      {
        id: 'contracts',
        label: 'Contracts / agreements',
        value: 'contracts',
      },
      {
        id: 'company-documents',
        label: 'Company / business documents',
        value: 'company-documents',
      },
      {
        id: 'financial',
        label: 'Invoices / payment records',
        value: 'financial',
      },
      {
        id: 'bank-records',
        label: 'Bank / transaction records',
        value: 'bank-records',
      },
      {
        id: 'emails',
        label: 'Emails / messages',
        value: 'emails',
      },
      {
        id: 'notices',
        label: 'Legal / regulatory notices',
        value: 'notices',
      },
      {
        id: 'court-records',
        label: 'Court / proceeding records',
        value: 'court-records',
      },
      {
        id: 'corporate-records',
        label: 'Corporate records',
        value: 'corporate-records',
      },
      {
        id: 'employment-records',
        label: 'Employment records',
        value: 'employment-records',
      },
      {
        id: 'ip-documents',
        label: 'Intellectual property documents',
        value: 'ip-documents',
      },
      {
        id: 'other',
        label: 'Other documents',
        value: 'other',
      },
    ],
  },

  {
    id: 'cc-upcoming-deadline',
    informationGoal: 'Determine whether there is an upcoming commercial, contractual, regulatory, or court deadline.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-deadline-details',
    informationGoal: 'Capture details of the reported upcoming deadline or urgent commercial event.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },

  {
    id: 'cc-client-objective',
    informationGoal: 'Understand what legal assistance or business outcome the client is seeking.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['corporate-commercial'],
  },
];

export default corporateCommercialQuestions;