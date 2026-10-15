import type { LegalIntentDefinition } from '@/types/legal-intake';

export const willDocumentationIntents: LegalIntentDefinition[] = [
  {
    id: 'will-drafting',
    practiceAreaId: 'will-documentation',
    name: 'Will Drafting',
    description:
      'Client seeks assistance with preparing or drafting a will.',
  },
  {
    id: 'will-review',
    practiceAreaId: 'will-documentation',
    name: 'Will Review',
    description:
      'Client seeks assistance reviewing an existing or proposed will.',
  },
  {
    id: 'will-modification',
    practiceAreaId: 'will-documentation',
    name: 'Will Modification',
    description:
      'Client seeks assistance changing, updating, or replacing an existing will.',
  },
  {
    id: 'will-execution',
    practiceAreaId: 'will-documentation',
    name: 'Will Execution',
    description:
      'Client seeks assistance concerning execution, witnessing, or formal completion of a will.',
  },
  {
    id: 'will-revocation',
    practiceAreaId: 'will-documentation',
    name: 'Will Revocation',
    description:
      'Client seeks assistance concerning cancellation or revocation of an existing will.',
  },
  {
    id: 'will-dispute',
    practiceAreaId: 'will-documentation',
    name: 'Will / Testamentary Dispute',
    description:
      'Client reports a dispute concerning the validity, interpretation, or contents of a will.',
  },
  {
    id: 'inheritance-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Inheritance Documentation',
    description:
      'Client seeks assistance concerning documentation required for inheritance or succession matters.',
  },
  {
    id: 'family-settlement',
    practiceAreaId: 'will-documentation',
    name: 'Family Settlement',
    description:
      'Client seeks assistance preparing or reviewing a family settlement or arrangement concerning assets.',
  },
  {
    id: 'partition-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Partition Documentation',
    description:
      'Client seeks assistance preparing or reviewing documentation relating to division of family or jointly held property.',
  },
  {
    id: 'gift-deed',
    practiceAreaId: 'will-documentation',
    name: 'Gift Deed Documentation',
    description:
      'Client seeks assistance preparing or reviewing documentation for transfer of property or assets as a gift.',
  },
  {
    id: 'power-of-attorney',
    practiceAreaId: 'will-documentation',
    name: 'Power of Attorney',
    description:
      'Client seeks assistance preparing, reviewing, or understanding a power of attorney document.',
  },
  {
    id: 'affidavit-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Affidavit Documentation',
    description:
      'Client seeks assistance preparing or reviewing an affidavit or declaration.',
  },
  {
    id: 'agreement-drafting',
    practiceAreaId: 'will-documentation',
    name: 'Agreement Drafting',
    description:
      'Client seeks assistance preparing or reviewing a legal agreement or written arrangement.',
  },
  {
    id: 'legal-document-review',
    practiceAreaId: 'will-documentation',
    name: 'Legal Document Review',
    description:
      'Client seeks assistance reviewing an existing legal document for clarity, obligations, or identified concerns.',
  },
  {
    id: 'succession-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Succession Documentation',
    description:
      'Client seeks assistance concerning documents related to succession or transfer of assets after death.',
  },
  {
    id: 'estate-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Estate Documentation',
    description:
      'Client seeks assistance organizing or preparing legal documentation concerning an estate.',
  },
  {
    id: 'registration-documentation',
    practiceAreaId: 'will-documentation',
    name: 'Registration / Documentation Process',
    description:
      'Client seeks assistance concerning registration, attestation, execution, or procedural documentation requirements.',
  },
  {
    id: 'documentation-dispute',
    practiceAreaId: 'will-documentation',
    name: 'Documentation Dispute',
    description:
      'Client reports a dispute concerning the authenticity, contents, execution, or interpretation of a legal document.',
  },
  {
    id: 'documentation-deadline',
    practiceAreaId: 'will-documentation',
    name: 'Documentation Deadline / Urgent Matter',
    description:
      'Client reports an upcoming deadline or urgent requirement involving a legal document or documentation process.',
  },
];

export default willDocumentationIntents;