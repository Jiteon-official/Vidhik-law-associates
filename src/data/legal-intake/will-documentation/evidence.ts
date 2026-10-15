import type { EvidenceRequirement } from '@/types/legal-intake';

export const willDocumentationEvidence: EvidenceRequirement[] = [
  {
    id: 'wd-evidence-existing-will',
    informationGoal:
      'Existing will, codicil, amendment, or related testamentary document.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-property-records',
    informationGoal:
      'Property documents, title records, deeds, ownership records, or other asset-related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-identity',
    informationGoal:
      'Identity or address documents of relevant persons where required for documentation.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-family-records',
    informationGoal:
      'Marriage certificates, birth records, family records, or other documents establishing relevant relationships.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-financial-records',
    informationGoal:
      'Bank statements, investment records, financial account documents, or other financial asset records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'wd-evidence-business-records',
    informationGoal:
      'Company records, shareholding documents, partnership records, or other business asset documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-deeds',
    informationGoal:
      'Gift deeds, sale deeds, agreements, powers of attorney, affidavits, or other legal documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-court-records',
    informationGoal:
      'Court orders, petitions, judgments, succession proceedings, or other legal proceeding records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-registration-records',
    informationGoal:
      'Registration, attestation, execution, or authority records relevant to the documentation.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-communications',
    informationGoal:
      'Relevant emails, messages, correspondence, or written communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'wd-evidence-witness',
    informationGoal:
      'Information about witnesses or persons with direct knowledge of relevant events or execution.',
    required: false,
    sensitive: true,
  },

  {
    id: 'wd-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default willDocumentationEvidence;