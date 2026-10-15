import type {
  EvidenceRequirement,
} from '@/types/legal-intake';

export const womenChildRightsEvidence: EvidenceRequirement[] = [
  {
    id: 'wcr-evidence-messages',
    informationGoal:
      'Messages or chats that may document the reported communication, threats, harassment, or demands.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'image/*',
      'application/pdf',
    ],
  },
  {
    id: 'wcr-evidence-photos',
    informationGoal:
      'Photographs that may document injuries, damaged property, or relevant circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-videos',
    informationGoal:
      'Video recordings relevant to the reported incident or circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'video/*',
    ],
  },
  {
    id: 'wcr-evidence-audio',
    informationGoal:
      'Audio recordings relevant to the reported incident, threats, or communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'audio/*',
    ],
  },
  {
    id: 'wcr-evidence-medical',
    informationGoal:
      'Medical records, prescriptions, reports, discharge summaries, or treatment records connected with reported injuries.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-police',
    informationGoal:
      'Police complaints, FIR copies, acknowledgements, notices, or related police documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-court',
    informationGoal:
      'Court filings, orders, notices, summons, applications, or other court documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-legal-notice',
    informationGoal:
      'Legal notices sent or received in relation to the matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-financial',
    informationGoal:
      'Financial records relevant to reported economic abuse, maintenance, expenses, or financial transactions.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },
  {
    id: 'wcr-evidence-property',
    informationGoal:
      'Documents relating to personal property, jewellery, gifts, belongings, or residence where relevant.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-identity',
    informationGoal:
      'Identity or relationship documents where required for case processing.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'wcr-evidence-witness',
    informationGoal:
      'Information identifying people who may have directly witnessed relevant events.',
    required: false,
    sensitive: true,
  },
  {
    id: 'wcr-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default womenChildRightsEvidence;