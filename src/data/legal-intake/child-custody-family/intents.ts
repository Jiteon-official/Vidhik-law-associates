import type { LegalIntentDefinition } from '@/types/legal-intake';

export const childCustodyFamilyIntents: LegalIntentDefinition[] = [
  {
    id: 'child-custody',
    practiceAreaId: 'child-custody-family',
    name: 'Child Custody',
    description:
      'Client seeks assistance concerning physical or legal custody of a child.',
  },
  {
    id: 'guardianship',
    practiceAreaId: 'child-custody-family',
    name: 'Guardianship',
    description:
      'Client seeks assistance concerning guardianship or decision-making responsibility for a child.',
  },
  {
    id: 'visitation-access',
    practiceAreaId: 'child-custody-family',
    name: 'Visitation or Access',
    description:
      'Client reports a dispute concerning visitation, access, or contact with a child.',
  },
  {
    id: 'child-maintenance',
    practiceAreaId: 'child-custody-family',
    name: 'Child Maintenance or Support',
    description:
      'Client seeks assistance concerning financial support or maintenance for a child.',
  },
  {
    id: 'parenting-dispute',
    practiceAreaId: 'child-custody-family',
    name: 'Parenting Dispute',
    description:
      'Client reports a disagreement between parents concerning care, education, residence, or other parenting decisions.',
  },
  {
    id: 'family-settlement',
    practiceAreaId: 'child-custody-family',
    name: 'Family Settlement',
    description:
      'Client seeks assistance concerning a family settlement involving children or family rights.',
  },
  {
    id: 'adoption-related',
    practiceAreaId: 'child-custody-family',
    name: 'Adoption-Related Matter',
    description:
      'Client seeks assistance concerning an adoption-related legal matter.',
  },
  {
    id: 'child-safety',
    practiceAreaId: 'child-custody-family',
    name: 'Child Safety or Protection',
    description:
      'Client reports that a child may be exposed to abuse, neglect, threats, violence, or another safety concern.',
  },
  {
    id: 'existing-family-proceeding',
    practiceAreaId: 'child-custody-family',
    name: 'Existing Family Proceeding',
    description:
      'Client reports an existing court, family, mediation, or other legal proceeding involving the child or family matter.',
  },
  {
    id: 'legal-notice',
    practiceAreaId: 'child-custody-family',
    name: 'Legal Notice',
    description:
      'Client has sent or received a legal notice concerning the child or family matter.',
  },
  {
    id: 'immediate-safety-risk',
    practiceAreaId: 'child-custody-family',
    name: 'Immediate Safety Concern',
    description:
      'Client indicates a current or imminent safety concern involving a child or another person.',
  },
];

export default childCustodyFamilyIntents;