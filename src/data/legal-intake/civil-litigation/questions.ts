import type { QuestionDefinition } from '@/types/legal-intake';

export const civilLitigationQuestions: QuestionDefinition[] = [
  {
    id: 'cl-initial-description',
    informationGoal:
      'Understand the client’s initial description of the civil legal concern.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-person-or-party-involved',
    informationGoal:
      'Identify the person, company, organisation, or other party involved in the dispute.',
    clientPrompt: "Who was involved in person, company, organisation, or other party involved in the dispute?",
    responseType: 'short-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-matter-type',
    informationGoal:
      'Identify the main type of civil matter reported by the client.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'multiple-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    options: [
      {
        id: 'property',
        label: 'Property dispute',
        value: 'property',
      },
      {
        id: 'money-recovery',
        label: 'Money recovery',
        value: 'money-recovery',
      },
      {
        id: 'contract',
        label: 'Contract or agreement dispute',
        value: 'contract',
      },
      {
        id: 'injunction',
        label: 'Injunction matter',
        value: 'injunction',
      },
      {
        id: 'declaration',
        label: 'Declaration matter',
        value: 'declaration',
      },
      {
        id: 'partition',
        label: 'Partition dispute',
        value: 'partition',
      },
      {
        id: 'possession',
        label: 'Possession dispute',
        value: 'possession',
      },
      {
        id: 'damages',
        label: 'Damages or compensation',
        value: 'damages',
      },
      {
        id: 'specific-performance',
        label: 'Specific performance',
        value: 'specific-performance',
      },
      {
        id: 'appeal',
        label: 'Civil appeal',
        value: 'appeal',
      },
      {
        id: 'existing-case',
        label: 'Existing civil case',
        value: 'existing-case',
      },
      {
        id: 'notice',
        label: 'Legal notice',
        value: 'notice',
      },
      {
        id: 'other',
        label: 'Other civil matter',
        value: 'other',
      },
    ],
  },
  {
    id: 'cl-dispute-started',
    informationGoal:
      'Establish when the reported civil dispute or issue began.',
    clientPrompt: "When the civil dispute or issue began?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-client-position',
    informationGoal:
      'Understand what right, claim, payment, property interest, or other relief the client reports seeking.',
    clientPrompt: "What are you hoping to achieve in this matter?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-property-involved',
    informationGoal:
      'Determine whether the civil matter involves property.',
    clientPrompt: "Does this matter involve property?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-property-type',
    informationGoal:
      'Identify the general type of property involved in the reported dispute.',
    clientPrompt: "Please tell us about general type of property involved in the dispute.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'property-dispute',
      'partition',
      'possession-dispute',
    ],
    options: [
      {
        id: 'residential',
        label: 'Residential property',
        value: 'residential',
      },
      {
        id: 'commercial',
        label: 'Commercial property',
        value: 'commercial',
      },
      {
        id: 'agricultural',
        label: 'Agricultural or land property',
        value: 'agricultural',
      },
      {
        id: 'mixed',
        label: 'Mixed or other property',
        value: 'mixed',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },
  {
    id: 'cl-property-location',
    informationGoal:
      'Identify the general location of the property involved.',
    clientPrompt: "Please tell us about general location of the property involved.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'property-dispute',
      'partition',
      'possession-dispute',
    ],
  },
  {
    id: 'cl-property-dispute-details',
    informationGoal:
      'Capture the client’s description of the property-related dispute.',
    clientPrompt: "Please describe the property-related dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'property-dispute',
      'partition',
      'possession-dispute',
    ],
  },
  {
    id: 'cl-money-amount',
    informationGoal:
      'Capture the approximate amount of money reportedly involved in the dispute.',
    clientPrompt: "What approximate amount of money is involved in the dispute?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['money-recovery', 'damages-compensation'],
  },
  {
    id: 'cl-money-context',
    informationGoal:
      'Understand why the client reports that money is due or recoverable.',
    clientPrompt: "Why do you believe this amount is owed?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['money-recovery'],
  },
  {
    id: 'cl-contract-exists',
    informationGoal:
      'Determine whether a written or other agreement is connected with the dispute.',
    clientPrompt: "Is there a written or other agreement related to the dispute?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'contract-dispute',
      'breach-of-agreement',
      'specific-performance',
    ],
  },
  {
    id: 'cl-contract-date',
    informationGoal:
      'Identify the date or approximate date of the relevant agreement.',
    clientPrompt: "What date was date or approximate date of the agreement?",
    responseType: 'date',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'contract-dispute',
      'breach-of-agreement',
      'specific-performance',
    ],
  },
  {
    id: 'cl-contract-parties',
    informationGoal:
      'Identify the parties who entered into the relevant agreement.',
    clientPrompt: "Please tell us about parties who entered into the agreement.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'contract-dispute',
      'breach-of-agreement',
      'specific-performance',
    ],
  },
  {
    id: 'cl-contract-dispute-details',
    informationGoal:
      'Capture the client’s description of the contractual dispute or alleged breach.',
    clientPrompt: "Please describe the contractual dispute or alleged breach.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: [
      'contract-dispute',
      'breach-of-agreement',
      'specific-performance',
    ],
  },
  {
    id: 'cl-partition-details',
    informationGoal:
      'Understand the reported circumstances surrounding the partition dispute.',
    clientPrompt: "Please tell us about circumstances surrounding the partition dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['partition'],
  },
  {
    id: 'cl-possession-details',
    informationGoal:
      'Understand the reported circumstances concerning possession of the property.',
    clientPrompt: "Please tell us about circumstances concerning possession of the property.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['possession-dispute'],
  },
  {
    id: 'cl-injunction-purpose',
    informationGoal:
      'Understand what conduct or situation the client reports seeking protection or restraint from.',
    clientPrompt: "What would you like the other party to stop or avoid doing?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['injunction'],
  },
  {
    id: 'cl-declaration-purpose',
    informationGoal:
      'Understand the right, status, or entitlement the client reports seeking to have declared.',
    clientPrompt: "What would you like clarified about your rights or status?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['declaration'],
  },
  {
    id: 'cl-damages-details',
    informationGoal:
      'Capture the client’s description of the reported loss or damage.',
    clientPrompt: "Please describe the loss or damage.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['damages-compensation'],
  },
  {
    id: 'cl-existing-case',
    informationGoal:
      'Determine whether an existing civil court proceeding is connected with the matter.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['existing-civil-proceeding'],
  },
  {
    id: 'cl-case-details',
    informationGoal:
      'Capture basic information about the existing civil proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['existing-civil-proceeding'],
  },
  {
    id: 'cl-appeal-details',
    informationGoal:
      'Capture basic information about the judgment, order, or decision the client reports wanting to challenge.',
    clientPrompt: "Please describe the judgment, order, or decision you would like to challenge.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['civil-appeal'],
  },
  {
    id: 'cl-legal-notice',
    informationGoal:
      'Determine whether a legal notice has been sent or received.',
    clientPrompt: "Has a legal notice been sent or received?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'cl-notice-details',
    informationGoal:
      'Capture basic details of the legal notice.',
    clientPrompt: "Please share any details you know about the legal notice.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'cl-evidence-available',
    informationGoal:
      'Determine whether supporting documents or evidence are available.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
    options: [
      {
        id: 'agreement',
        label: 'Contracts or agreements',
        value: 'agreement',
      },
      {
        id: 'property',
        label: 'Property documents',
        value: 'property',
      },
      {
        id: 'financial',
        label: 'Financial records',
        value: 'financial',
      },
      {
        id: 'messages',
        label: 'Messages or emails',
        value: 'messages',
      },
      {
        id: 'photos',
        label: 'Photos',
        value: 'photos',
      },
      {
        id: 'notice',
        label: 'Legal notices',
        value: 'notice',
      },
      {
        id: 'court',
        label: 'Court documents',
        value: 'court',
      },
      {
        id: 'receipts',
        label: 'Receipts or payment records',
        value: 'receipts',
      },
      {
        id: 'witnesses',
        label: 'Witnesses',
        value: 'witnesses',
      },
      {
        id: 'other',
        label: 'Other documents or evidence',
        value: 'other',
      },
      {
        id: 'none',
        label: 'No supporting evidence currently available',
        value: 'none',
      },
    ],
  },
  {
    id: 'cl-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming hearing, filing deadline, notice deadline, or other time-sensitive event.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-deadline-details',
    informationGoal:
      'Capture the relevant upcoming hearing, deadline, or time-sensitive event.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
  {
    id: 'cl-client-objective',
    informationGoal:
      'Understand what assistance the client is seeking from the advocate.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['civil-litigation'],
  },
];

export default civilLitigationQuestions;