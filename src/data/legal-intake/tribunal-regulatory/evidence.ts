import type { EvidenceRequirement } from '@/types/legal-intake';

export const tribunalRegulatoryEvidence: EvidenceRequirement[] = [
  {
    id: 'tr-evidence-notice',
    informationGoal:
      'Notice, show-cause notice, demand notice, regulatory communication, or government notice.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-order',
    informationGoal:
      'Administrative order, tribunal order, assessment order, decision, direction, or other authority action.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-petition',
    informationGoal:
      'Petition, application, appeal, reply, representation, or other filing submitted to an authority or tribunal.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-tribunal-records',
    informationGoal:
      'Tribunal, commission, court, or proceeding records relevant to the matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-government-records',
    informationGoal:
      'Government records, department communications, certificates, permissions, or official correspondence.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-financial-tax',
    informationGoal:
      'Tax records, assessments, invoices, payment records, account statements, or other financial documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: [
      'application/pdf',
      'image/*',
      'text/csv',
    ],
  },

  {
    id: 'tr-evidence-license-permit',
    informationGoal:
      'Licenses, permits, registrations, renewal records, suspension notices, or related documents.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-business-records',
    informationGoal:
      'Company, business, employment, compliance, or other organizational records relevant to the matter.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-emails',
    informationGoal:
      'Emails, messages, correspondence, or other communications relevant to the dispute or proceeding.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-identity',
    informationGoal:
      'Identity or authorization documents where relevant to the proceeding.',
    required: false,
    sensitive: true,
    acceptedMediaTypes: ['application/pdf', 'image/*'],
  },

  {
    id: 'tr-evidence-witness',
    informationGoal:
      'Information about people who may have direct knowledge of relevant events or transactions.',
    required: false,
    sensitive: true,
  },

  {
    id: 'tr-evidence-other',
    informationGoal:
      'Other documents or materials the client believes may be relevant.',
    required: false,
    sensitive: true,
  },
];

export default tribunalRegulatoryEvidence;