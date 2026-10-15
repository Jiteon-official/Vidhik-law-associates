import type { QuestionDefinition } from '@/types/legal-intake';

export const tribunalRegulatoryQuestions: QuestionDefinition[] = [
  {
    id: 'tr-initial-description',
    informationGoal:
      'Understand the client’s initial description of the tribunal or regulatory matter.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
  },

  {
    id: 'tr-person-or-entity-involved',
    informationGoal:
      'Identify the person, business, department, authority, or organization involved.',
    clientPrompt: "Who was involved in person, business, department, authority, or organization involved?",
    responseType: 'short-text',
    required: true,
    sensitive: true,
  },

  {
    id: 'tr-matter-type',
    informationGoal:
      'Identify the primary type of tribunal or regulatory matter.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    options: [
      {
        id: 'tribunal-proceeding',
        label: 'Tribunal proceeding',
        value: 'tribunal-proceeding',
      },
      {
        id: 'regulatory-notice',
        label: 'Regulatory notice',
        value: 'regulatory-notice',
      },
      {
        id: 'government-notice',
        label: 'Government notice',
        value: 'government-notice',
      },
      {
        id: 'administrative-order',
        label: 'Administrative order / decision',
        value: 'administrative-order',
      },
      {
        id: 'regulatory-compliance',
        label: 'Regulatory compliance',
        value: 'regulatory-compliance',
      },
      {
        id: 'regulatory-appeal',
        label: 'Regulatory appeal',
        value: 'regulatory-appeal',
      },
      {
        id: 'regulatory-review',
        label: 'Regulatory review / challenge',
        value: 'regulatory-review',
      },
      {
        id: 'licensing-permit',
        label: 'License / permit matter',
        value: 'licensing-permit',
      },
      {
        id: 'tax-regulatory',
        label: 'Tax / revenue matter',
        value: 'tax-regulatory',
      },
      {
        id: 'employment-tribunal',
        label: 'Employment tribunal matter',
        value: 'employment-tribunal',
      },
      {
        id: 'consumer-tribunal',
        label: 'Consumer tribunal matter',
        value: 'consumer-tribunal',
      },
      {
        id: 'company-regulatory',
        label: 'Company regulatory matter',
        value: 'company-regulatory',
      },
      {
        id: 'environmental-regulatory',
        label: 'Environmental regulatory matter',
        value: 'environmental-regulatory',
      },
      {
        id: 'professional-regulatory',
        label: 'Professional regulatory matter',
        value: 'professional-regulatory',
      },
      {
        id: 'government-decision-challenge',
        label: 'Challenge to government decision',
        value: 'government-decision-challenge',
      },
      {
        id: 'regulatory-documentation',
        label: 'Regulatory documentation',
        value: 'regulatory-documentation',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'tr-authority-name',
    informationGoal:
      'Identify the tribunal, commission, department, regulator, or public authority involved.',
    clientPrompt: "Who was involved in tribunal, commission, department, regulator, or public authority involved?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-authority-location',
    informationGoal:
      'Identify the location or jurisdiction of the relevant authority or tribunal.',
    clientPrompt: "Who was involved in location or jurisdiction of the authority or tribunal?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-business-or-individual',
    informationGoal:
      'Understand whether the matter concerns an individual, business, organization, or other entity.',
    clientPrompt: "Is this matter about you personally, a business, an organization, or someone else?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    options: [
      {
        id: 'individual',
        label: 'Individual',
        value: 'individual',
      },
      {
        id: 'business',
        label: 'Business / company',
        value: 'business',
      },
      {
        id: 'organization',
        label: 'Organization / institution',
        value: 'organization',
      },
      {
        id: 'professional',
        label: 'Professional',
        value: 'professional',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'tr-matter-background',
    informationGoal:
      'Understand the factual and procedural background of the matter.',
    clientPrompt: "Please tell us about factual and procedural background of the matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-notice-received',
    informationGoal:
      'Determine whether the client has received a notice or formal communication.',
    clientPrompt: "Have you received a notice or other formal communication?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-notice-date',
    informationGoal:
      'Identify the date shown on the relevant notice.',
    clientPrompt: "What date was date shown on the notice?",
    responseType: 'date',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-notice-details',
    informationGoal:
      'Understand the contents and purpose of the notice.',
    clientPrompt: "Please tell us about contents and purpose of the notice.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-order-exists',
    informationGoal:
      'Determine whether an order, decision, direction, assessment, or other authority action already exists.',
    clientPrompt: "Has an authority issued an order, decision, direction, or assessment?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-order-details',
    informationGoal:
      'Understand the relevant order or administrative decision.',
    clientPrompt: "Please describe the order or administrative decision.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-proceeding-exists',
    informationGoal:
      'Determine whether a tribunal, court, commission, or regulatory proceeding is already pending.',
    clientPrompt: "Is a tribunal, court, commission, or regulatory case already underway?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-proceeding-details',
    informationGoal:
      'Capture case number, forum, parties, stage, and other known proceeding details.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-appeal-details',
    informationGoal:
      'Understand the decision or order the client is considering challenging or appealing.',
    clientPrompt: "What decision or order are you considering challenging or appealing?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-compliance-details',
    informationGoal:
      'Understand the regulatory or statutory compliance issue involved.',
    clientPrompt: "Please tell us about regulatory or statutory compliance issue involved.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-license-permit-details',
    informationGoal:
      'Understand the relevant license, registration, permit, renewal, suspension, or cancellation issue.',
    clientPrompt: "Please tell us about license, registration, permit, renewal, suspension, or cancellation issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-tax-details',
    informationGoal:
      'Understand the tax, assessment, demand, recovery, or revenue-related issue.',
    clientPrompt: "Please tell us about tax, assessment, demand, recovery, or revenue-related issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-employment-details',
    informationGoal:
      'Understand the employment-related tribunal or regulatory dispute.',
    clientPrompt: "Please tell us about employment-related tribunal or regulatory dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-consumer-details',
    informationGoal:
      'Understand the consumer dispute and relevant transaction or service.',
    clientPrompt: "Please tell us about consumer dispute and transaction or service.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-company-details',
    informationGoal:
      'Understand the company-related regulatory issue, filing, order, or proceeding.',
    clientPrompt: "Please tell us about company-related regulatory issue, filing, order, or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-environmental-details',
    informationGoal:
      'Understand the environmental permission, notice, compliance, or enforcement issue.',
    clientPrompt: "Please tell us about environmental permission, notice, compliance, or enforcement issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-professional-details',
    informationGoal:
      'Understand the professional regulatory or disciplinary issue.',
    clientPrompt: "Please tell us about professional regulatory or disciplinary issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-documentation-details',
    informationGoal:
      'Understand the regulatory or administrative document the client needs prepared or reviewed.',
    clientPrompt: "Please tell us about regulatory or administrative document you needs prepared or reviewed.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-evidence-available',
    informationGoal:
      'Identify documents and evidence currently available to the client.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    options: [
      {
        id: 'notice',
        label: 'Notice / authority communication',
        value: 'notice',
      },
      {
        id: 'order',
        label: 'Order / decision',
        value: 'order',
      },
      {
        id: 'petition',
        label: 'Petition / application',
        value: 'petition',
      },
      {
        id: 'court-records',
        label: 'Court / tribunal records',
        value: 'court-records',
      },
      {
        id: 'government-records',
        label: 'Government records',
        value: 'government-records',
      },
      {
        id: 'financial',
        label: 'Financial / tax records',
        value: 'financial',
      },
      {
        id: 'license-permit',
        label: 'License / permit documents',
        value: 'license-permit',
      },
      {
        id: 'business-records',
        label: 'Business / corporate records',
        value: 'business-records',
      },
      {
        id: 'emails',
        label: 'Emails / messages',
        value: 'emails',
      },
      {
        id: 'identity',
        label: 'Identity documents',
        value: 'identity',
      },
      {
        id: 'other',
        label: 'Other documents',
        value: 'other',
      },
    ],
  },

  {
    id: 'tr-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming hearing, response, filing, payment, compliance, or other deadline.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-deadline-date',
    informationGoal:
      'Identify the date of the upcoming deadline where known.',
    clientPrompt: "What is the date, if you know it?",
    responseType: 'date',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-deadline-details',
    informationGoal:
      'Understand what action is required and why the deadline matters.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-client-objective',
    informationGoal:
      'Understand what outcome or assistance the client is seeking.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
  },
];

export default tribunalRegulatoryQuestions;