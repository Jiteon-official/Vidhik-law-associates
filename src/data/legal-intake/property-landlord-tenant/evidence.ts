import type { EvidenceRequirement } from '@/types/legal-intake';

export const propertyLandlordTenantEvidence: EvidenceRequirement[] = [
  {
    id: 'plt-evidence-title',
    informationGoal:
      'Title deeds, ownership records, sale deeds, gift deeds, partition deeds, or other documents relating to property ownership.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-property-records',
    informationGoal:
      'Land records, mutation records, property tax records, maps, survey records, or other property records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-sale-purchase',
    informationGoal:
      'Documents relating to a property sale or purchase, including agreements, receipts, or transaction records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-partition-inheritance',
    informationGoal:
      'Partition documents, succession records, inheritance documents, wills, family settlement records, or related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-lease',
    informationGoal:
      'Lease agreements, rent agreements, tenancy documents, renewal records, or related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-rent',
    informationGoal:
      'Rent receipts, bank transfers, payment records, rent statements, or other tenancy payment records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'plt-evidence-security-deposit',
    informationGoal:
      'Security deposit receipts, payment records, correspondence, or documents concerning deposit recovery.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-legal-notice',
    informationGoal:
      'Legal notices, eviction notices, termination notices, replies, or other formal communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-court',
    informationGoal:
      'Court petitions, orders, judgments, decrees, summons, applications, or other court records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-police',
    informationGoal:
      'Police complaints, reports, acknowledgements, or other police-related records concerning the property dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-messages',
    informationGoal:
      'Messages, emails, chats, or other communications relevant to the property or tenancy dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-photos',
    informationGoal:
      'Photographs showing property condition, possession, encroachment, boundaries, construction, or damage.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['image/*'],
  },

  {
    id: 'plt-evidence-video',
    informationGoal:
      'Video recordings relevant to possession, encroachment, construction, damage, or other reported circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['video/*'],
  },

  {
    id: 'plt-evidence-financial',
    informationGoal:
      'Bank records, transaction records, invoices, receipts, or other financial documents relevant to the matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'plt-evidence-witness',
    informationGoal:
      'Information about people who may have directly witnessed relevant property or tenancy events.',
    required: false,
    sensitive: true,
  },

  {
    id: 'plt-evidence-identity',
    informationGoal:
      'Identity or relationship documents where relevant to ownership, inheritance, tenancy, or legal proceedings.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'plt-evidence-other',
    informationGoal:
      'Other documents, records, photographs, or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default propertyLandlordTenantEvidence;