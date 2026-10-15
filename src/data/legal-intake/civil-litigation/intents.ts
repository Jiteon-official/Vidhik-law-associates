import type { LegalIntentDefinition } from '@/types/legal-intake';

export const civilLitigationIntents: LegalIntentDefinition[] = [
  {
    id: 'property-dispute',
    practiceAreaId: 'civil-litigation',
    name: 'Property Dispute',
    description:
      'Client reports a civil dispute concerning ownership, possession, use, transfer, or rights in property.',
  },
  {
    id: 'money-recovery',
    practiceAreaId: 'civil-litigation',
    name: 'Money Recovery',
    description:
      'Client seeks assistance concerning recovery of money allegedly due from another person or entity.',
  },
  {
    id: 'contract-dispute',
    practiceAreaId: 'civil-litigation',
    name: 'Contract Dispute',
    description:
      'Client reports a dispute concerning performance, breach, interpretation, or enforcement of a contract or agreement.',
  },
  {
    id: 'injunction',
    practiceAreaId: 'civil-litigation',
    name: 'Injunction Matter',
    description:
      'Client seeks assistance concerning a request to restrain or require specific conduct through civil proceedings.',
  },
  {
    id: 'declaration',
    practiceAreaId: 'civil-litigation',
    name: 'Declaration Matter',
    description:
      'Client seeks assistance concerning a civil claim involving declaration of a legal right, status, or entitlement.',
  },
  {
    id: 'partition',
    practiceAreaId: 'civil-litigation',
    name: 'Partition Dispute',
    description:
      'Client reports a dispute concerning division or separate possession of jointly held or inherited property.',
  },
  {
    id: 'possession-dispute',
    practiceAreaId: 'civil-litigation',
    name: 'Possession Dispute',
    description:
      'Client reports a dispute concerning possession or recovery of possession of property.',
  },
  {
    id: 'breach-of-agreement',
    practiceAreaId: 'civil-litigation',
    name: 'Breach of Agreement',
    description:
      'Client reports that another party allegedly failed to perform obligations under an agreement.',
  },
  {
    id: 'damages-compensation',
    practiceAreaId: 'civil-litigation',
    name: 'Damages or Compensation',
    description:
      'Client seeks assistance concerning a civil claim for damages, compensation, or financial loss.',
  },
  {
    id: 'specific-performance',
    practiceAreaId: 'civil-litigation',
    name: 'Specific Performance',
    description:
      'Client seeks assistance concerning enforcement of contractual or other civil obligations through a court proceeding.',
  },
  {
    id: 'civil-appeal',
    practiceAreaId: 'civil-litigation',
    name: 'Civil Appeal',
    description:
      'Client reports a need concerning an appeal or challenge to an existing civil court order or judgment.',
  },
  {
    id: 'existing-civil-proceeding',
    practiceAreaId: 'civil-litigation',
    name: 'Existing Civil Proceeding',
    description:
      'Client reports an existing civil court proceeding, order, decree, or related litigation.',
  },
  {
    id: 'legal-notice',
    practiceAreaId: 'civil-litigation',
    name: 'Legal Notice',
    description:
      'Client has sent or received a legal notice concerning the civil dispute.',
  },
  {
    id: 'limitation-deadline',
    practiceAreaId: 'civil-litigation',
    name: 'Deadline or Time-Sensitive Matter',
    description:
      'Client reports an upcoming hearing, notice deadline, filing deadline, or other time-sensitive event.',
  },
];

export default civilLitigationIntents;