import type { EvidenceRequirement } from '@/types/legal-intake';

export const criminalDefenseEvidence: EvidenceRequirement[] = [
  {
    id: 'cd-evidence-fir',
    informationGoal:
      'FIR copy, complaint, police report, or other police-record document relevant to the matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-court',
    informationGoal:
      'Court orders, petitions, judgments, summons, warrants, bail orders, or other court records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-notice',
    informationGoal:
      'Police notices, court notices, legal notices, summons, or other official communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-messages',
    informationGoal:
      'Messages, emails, chats, or other communications relevant to the reported matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-photos',
    informationGoal:
      'Photographs relevant to the reported incident, injury, property, or other circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['image/*'],
  },

  {
    id: 'cd-evidence-video',
    informationGoal:
      'Video recordings relevant to the reported incident or investigation.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['video/*'],
  },

  {
    id: 'cd-evidence-audio',
    informationGoal:
      'Audio recordings relevant to the reported matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['audio/*'],
  },

  {
    id: 'cd-evidence-medical',
    informationGoal:
      'Medical records, injury reports, prescriptions, hospital records, or related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-financial',
    informationGoal:
      'Bank records, transaction records, payment records, invoices, or other financial evidence.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*', 'text/csv'],
  },

  {
    id: 'cd-evidence-digital',
    informationGoal:
      'Digital records, account information, electronic files, screenshots, or other electronic evidence.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/plain',
    ],
  },

  {
    id: 'cd-evidence-identity',
    informationGoal:
      'Identity or relationship documents where relevant to the criminal matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-witness',
    informationGoal:
      'Information about people who may have directly witnessed relevant events or circumstances.',
    required: false,
    sensitive: true,
  },

  {
    id: 'cd-evidence-bail',
    informationGoal:
      'Previous bail applications, orders, rejection orders, or related bail documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cd-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default criminalDefenseEvidence;