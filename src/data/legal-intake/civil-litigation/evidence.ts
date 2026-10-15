import type { EvidenceRequirement } from '@/types/legal-intake';

export const civilLitigationEvidence: EvidenceRequirement[] = [
  {
    id: 'cl-evidence-contract',
    informationGoal:
      'Contracts, agreements, work orders, or other documents establishing the reported contractual relationship.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-property',
    informationGoal:
      'Property documents, title records, sale documents, deeds, maps, or other property-related records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-financial',
    informationGoal:
      'Payment records, bank records, invoices, receipts, statements, or other financial documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },
  {
    id: 'cl-evidence-messages',
    informationGoal:
      'Messages, emails, or other communications relevant to the reported civil dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-legal-notice',
    informationGoal:
      'Legal notices sent or received in connection with the civil matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-court',
    informationGoal:
      'Court petitions, orders, judgments, decrees, summons, applications, or other court records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-receipts',
    informationGoal:
      'Receipts, payment acknowledgements, invoices, or transaction records relevant to the dispute.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-photos',
    informationGoal:
      'Photographs relevant to property condition, damage, possession, or other reported circumstances.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'image/*',
    ],
  },
  {
    id: 'cl-evidence-witness',
    informationGoal:
      'Information about people who may have directly witnessed relevant events or transactions.',
    required: false,
    sensitive: true,
  },
  {
    id: 'cl-evidence-identity',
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
    id: 'cl-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default civilLitigationEvidence;