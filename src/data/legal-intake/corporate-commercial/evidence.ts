import type { EvidenceRequirement } from '@/types/legal-intake';

export const corporateCommercialEvidence: EvidenceRequirement[] = [
  {
    id: 'cc-evidence-contracts',
    informationGoal:
      'Contracts, agreements, purchase orders, work orders, or other documents establishing the commercial relationship.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-company-documents',
    informationGoal:
      'Company incorporation documents, constitutional documents, registrations, licenses, or other business records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-corporate-records',
    informationGoal:
      'Board resolutions, shareholder records, registers, meeting records, corporate filings, or other governance documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-financial',
    informationGoal:
      'Invoices, receipts, payment records, account statements, or other financial documents relevant to the commercial matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'cc-evidence-bank',
    informationGoal:
      'Bank statements, transaction records, payment confirmations, or other banking evidence.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'cc-evidence-emails',
    informationGoal:
      'Emails, messages, chats, or other communications relevant to the business matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-notices',
    informationGoal:
      'Commercial, legal, regulatory, demand, or other formal notices sent or received.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-court',
    informationGoal:
      'Court petitions, orders, judgments, summons, applications, or other litigation records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-employment',
    informationGoal:
      'Employment agreements, offer letters, HR records, disciplinary records, or other employment documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-ip',
    informationGoal:
      'Trademark, copyright, patent, licensing, ownership, or other intellectual property documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-partnership',
    informationGoal:
      'Partnership deeds, partner records, accounts, settlement documents, or other partnership records.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-shareholder',
    informationGoal:
      'Share certificates, shareholder agreements, ownership records, resolutions, or related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-regulatory',
    informationGoal:
      'Regulatory filings, government notices, licenses, compliance records, or authority communications.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-witness',
    informationGoal:
      'Information about people who may have directly witnessed relevant business events or transactions.',
    required: false,
    sensitive: true,
  },

  {
    id: 'cc-evidence-identity',
    informationGoal:
      'Identity or authorization documents where relevant to the business matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'cc-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default corporateCommercialEvidence;