import type { QuestionDefinition } from '@/types/legal-intake';

export const willDocumentationQuestions: QuestionDefinition[] = [
  {
    id: 'wd-initial-description',
    informationGoal:
      'Understand the client’s initial description of the documentation matter.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
  },

  {
    id: 'wd-person-or-party-involved',
    informationGoal:
      'Identify the person, family member, beneficiary, organization, or other party involved.',
    clientPrompt: "Who was involved in person, family member, beneficiary, organization, or other party involved?",
    responseType: 'short-text',
    required: true,
    sensitive: true,
  },

  {
    id: 'wd-matter-type',
    informationGoal:
      'Identify the primary type of will or documentation matter.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    options: [
      {
        id: 'will-drafting',
        label: 'Draft a new will',
        value: 'will-drafting',
      },
      {
        id: 'will-review',
        label: 'Review an existing will',
        value: 'will-review',
      },
      {
        id: 'will-modification',
        label: 'Modify / update a will',
        value: 'will-modification',
      },
      {
        id: 'will-execution',
        label: 'Will execution / witnessing',
        value: 'will-execution',
      },
      {
        id: 'will-revocation',
        label: 'Revoke / cancel a will',
        value: 'will-revocation',
      },
      {
        id: 'will-dispute',
        label: 'Will / testamentary dispute',
        value: 'will-dispute',
      },
      {
        id: 'inheritance-documentation',
        label: 'Inheritance documentation',
        value: 'inheritance-documentation',
      },
      {
        id: 'family-settlement',
        label: 'Family settlement',
        value: 'family-settlement',
      },
      {
        id: 'partition-documentation',
        label: 'Partition documentation',
        value: 'partition-documentation',
      },
      {
        id: 'gift-deed',
        label: 'Gift deed documentation',
        value: 'gift-deed',
      },
      {
        id: 'power-of-attorney',
        label: 'Power of attorney',
        value: 'power-of-attorney',
      },
      {
        id: 'affidavit-documentation',
        label: 'Affidavit / declaration',
        value: 'affidavit-documentation',
      },
      {
        id: 'agreement-drafting',
        label: 'Agreement drafting',
        value: 'agreement-drafting',
      },
      {
        id: 'legal-document-review',
        label: 'Legal document review',
        value: 'legal-document-review',
      },
      {
        id: 'succession-documentation',
        label: 'Succession documentation',
        value: 'succession-documentation',
      },
      {
        id: 'estate-documentation',
        label: 'Estate documentation',
        value: 'estate-documentation',
      },
      {
        id: 'registration-documentation',
        label: 'Registration / documentation process',
        value: 'registration-documentation',
      },
      {
        id: 'documentation-dispute',
        label: 'Documentation dispute',
        value: 'documentation-dispute',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'wd-testator-status',
    informationGoal:
      'Understand who is making or concerned with the will.',
    clientPrompt: "Who is making or concerned with the will?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    options: [
      {
        id: 'self',
        label: 'I am making my own will',
        value: 'self',
      },
      {
        id: 'family-member',
        label: 'Family member',
        value: 'family-member',
      },
      {
        id: 'executor',
        label: 'Executor / representative',
        value: 'executor',
      },
      {
        id: 'beneficiary',
        label: 'Beneficiary',
        value: 'beneficiary',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'wd-existing-document',
    informationGoal:
      'Determine whether an existing will or legal document is available.',
    clientPrompt: "Do you have an existing will or other legal document?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-document-type',
    informationGoal:
      'Identify the type of existing document.',
    clientPrompt: "Please tell us about type of existing document.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    options: [
      {
        id: 'will',
        label: 'Will',
        value: 'will',
      },
      {
        id: 'codicil',
        label: 'Codicil / amendment',
        value: 'codicil',
      },
      {
        id: 'agreement',
        label: 'Agreement',
        value: 'agreement',
      },
      {
        id: 'poa',
        label: 'Power of attorney',
        value: 'poa',
      },
      {
        id: 'affidavit',
        label: 'Affidavit',
        value: 'affidavit',
      },
      {
        id: 'deed',
        label: 'Deed',
        value: 'deed',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'wd-document-date',
    informationGoal:
      'Identify the date of the existing document where known.',
    clientPrompt: "What date was date of the existing document where known?",
    responseType: 'date',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-document-details',
    informationGoal:
      'Understand the relevant contents, purpose, or concerns regarding the existing document.',
    clientPrompt: "Please tell us about contents, purpose, or concerns regarding the existing document.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-beneficiaries',
    informationGoal:
      'Understand the intended beneficiaries or persons receiving assets or rights.',
    clientPrompt: "Who was involved in intended beneficiaries or persons receiving assets or rights?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-assets',
    informationGoal:
      'Understand the major assets or property intended to be covered by the document.',
    clientPrompt: "Please tell us about major assets or property intended to be covered by the document.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-property-details',
    informationGoal:
      'Capture relevant property details, ownership, location, or identifying information.',
    clientPrompt: "At a high level, what type of property is involved? You do not need to share detailed ownership or valuation information now.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-bank-financial-assets',
    informationGoal:
      'Identify bank accounts, investments, financial assets, or other financial interests relevant to the document.',
    clientPrompt: "What broad types of financial assets should this document cover? Please do not include account numbers or exact balances at this stage.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-business-assets',
    informationGoal:
      'Identify business interests, partnership interests, shares, or other business assets relevant to the document.',
    clientPrompt: "Please tell us about business interests, partnership interests, shares, or other business assets to the document.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-family-details',
    informationGoal:
      'Understand relevant family relationships and potential beneficiaries or interested persons.',
    clientPrompt: "Who was involved in family relationships and potential beneficiaries or interested persons?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-executor-details',
    informationGoal:
      'Identify the proposed or existing executor, representative, or person responsible for carrying out the document.',
    clientPrompt: "Who was involved in proposed or existing executor, representative, or person responsible for carrying out the document?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-guardian-details',
    informationGoal:
      'Identify any proposed guardian or arrangements concerning minor children.',
    clientPrompt: "Please tell us about proposed guardian or arrangements concerning minor children.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-dispute-details',
    informationGoal:
      'Understand the reported dispute concerning the will or legal document.',
    clientPrompt: "Please tell us about dispute concerning the will or legal document.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-inheritance-details',
    informationGoal:
      'Understand the inheritance or succession circumstances relevant to the documentation request.',
    clientPrompt: "Please describe the inheritance or succession matter related to these documents.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-family-settlement-details',
    informationGoal:
      'Understand the proposed family settlement or arrangement.',
    clientPrompt: "Please tell us about proposed family settlement or arrangement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-partition-details',
    informationGoal:
      'Understand the property or assets proposed to be divided and the persons involved.',
    clientPrompt: "Who was involved in property or assets proposed to be divided and the persons involved?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-gift-deed-details',
    informationGoal:
      'Understand the proposed gift, donor, recipient, and relevant property or asset.',
    clientPrompt: "Please tell us about proposed gift, donor, recipient, and property or asset.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-power-of-attorney-details',
    informationGoal:
      'Understand the purpose, parties, and authority intended under the power of attorney.',
    clientPrompt: "Who was involved in purpose, parties, and authority intended under the power of attorney?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-affidavit-details',
    informationGoal:
      'Understand the purpose and factual contents of the proposed affidavit or declaration.',
    clientPrompt: "Please tell us about purpose and factual contents of the proposed affidavit or declaration.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-agreement-details',
    informationGoal:
      'Understand the parties, purpose, and key terms of the agreement.',
    clientPrompt: "Please tell us about parties, purpose, and key terms of the agreement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-registration-details',
    informationGoal:
      'Understand the registration, attestation, execution, or documentation process involved.',
    clientPrompt: "Please tell us about registration, attestation, execution, or documentation process involved.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-evidence-available',
    informationGoal:
      'Identify documents and records currently available to the client.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    options: [
      {
        id: 'existing-will',
        label: 'Existing will',
        value: 'existing-will',
      },
      {
        id: 'property-records',
        label: 'Property records',
        value: 'property-records',
      },
      {
        id: 'identity',
        label: 'Identity documents',
        value: 'identity',
      },
      {
        id: 'family-records',
        label: 'Family / relationship records',
        value: 'family-records',
      },
      {
        id: 'financial-records',
        label: 'Financial records',
        value: 'financial-records',
      },
      {
        id: 'business-records',
        label: 'Business / company records',
        value: 'business-records',
      },
      {
        id: 'deeds',
        label: 'Deeds / agreements',
        value: 'deeds',
      },
      {
        id: 'court-records',
        label: 'Court / proceeding records',
        value: 'court-records',
      },
      {
        id: 'registration-records',
        label: 'Registration records',
        value: 'registration-records',
      },
      {
        id: 'other',
        label: 'Other documents',
        value: 'other',
      },
    ],
  },

  {
    id: 'wd-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming deadline or urgent documentation requirement.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-deadline-date',
    informationGoal:
      'Identify the upcoming deadline date where known.',
    clientPrompt: "What is the date, if you know it?",
    responseType: 'date',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-deadline-details',
    informationGoal:
      'Understand what documentation action is required and why the deadline matters.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-client-objective',
    informationGoal:
      'Understand what document, assistance, or outcome the client is seeking.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
  },
];

export default willDocumentationQuestions;