import type { EvidenceRequirement } from '@/types/legal-intake';

export const divorceMatrimonialEvidence: EvidenceRequirement[] = [
  {
    id: 'dm-evidence-marriage',
    informationGoal:
      'Documents that may establish the marriage or relevant matrimonial relationship.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-messages',
    informationGoal:
      'Messages, emails, or chats relevant to the reported matrimonial dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-photos',
    informationGoal:
      'Photographs relevant to reported incidents, injuries, property, or matrimonial circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-audio-video',
    informationGoal:
      'Audio or video recordings relevant to the reported dispute or communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'audio/*',
      'video/*',
    ],
  },
  {
    id: 'dm-evidence-medical',
    informationGoal:
      'Medical records or treatment documents connected with reported physical harm or injury.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-financial',
    informationGoal:
      'Financial records relevant to maintenance, alimony, household expenses, or reported financial circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },
  {
    id: 'dm-evidence-police',
    informationGoal:
      'Police complaints, FIR documents, acknowledgements, or related police records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-court',
    informationGoal:
      'Court petitions, orders, summons, applications, or other court records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-legal-notice',
    informationGoal:
      'Legal notices sent or received in connection with the matrimonial matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-child',
    informationGoal:
      'Relevant documents concerning children involved in the matrimonial matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-property',
    informationGoal:
      'Property or residence-related documents relevant to the matrimonial dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'dm-evidence-witness',
    informationGoal:
      'Information about people who may have directly witnessed relevant events.',
    required: false,
    sensitive: true,
  },
  {
    id: 'dm-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default divorceMatrimonialEvidence;