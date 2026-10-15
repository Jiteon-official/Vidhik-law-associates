import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import divorceMatrimonialIntents from './intents';
import divorceMatrimonialQuestions from './questions';
import divorceMatrimonialBranches from './branches';
import divorceMatrimonialEvidence from './evidence';
import buildDivorceMatrimonialAssessment from './assessment';

export const divorceMatrimonialIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['divorce-matrimonial'],
  intents: divorceMatrimonialIntents,
  questions: divorceMatrimonialQuestions,
  branches: divorceMatrimonialBranches,
  evidenceRequirements: divorceMatrimonialEvidence,
};

export {
  divorceMatrimonialIntents,
  divorceMatrimonialQuestions,
  divorceMatrimonialBranches,
  divorceMatrimonialEvidence,
  buildDivorceMatrimonialAssessment,
};

export default divorceMatrimonialIntake;

// import type { LegalIntentDefinition } from '@/types/legal-intake';

// export const divorceMatrimonialIntents: LegalIntentDefinition[] = [
//   {
//     id: 'mutual-divorce',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Mutual Consent Divorce',
//     description:
//       'Client is considering or pursuing divorce by mutual consent with the spouse.',
//   },
//   {
//     id: 'contested-divorce',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Contested Divorce',
//     description:
//       'Client reports that the divorce is disputed or the spouse does not agree to the proposed divorce.',
//   },
//   {
//     id: 'cruelty',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Cruelty or Marital Abuse',
//     description:
//       'Client reports physical, emotional, verbal, financial, or other harmful conduct within the marriage.',
//   },
//   {
//     id: 'desertion',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Desertion or Separation',
//     description:
//       'Client reports prolonged separation, abandonment, or a spouse leaving the matrimonial relationship.',
//   },
//   {
//     id: 'maintenance-alimony',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Maintenance or Alimony',
//     description:
//       'Client seeks assistance concerning financial support, maintenance, or alimony.',
//   },
//   {
//     id: 'domestic-violence',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Domestic Violence',
//     description:
//       'Client reports domestic violence or abuse connected with the matrimonial relationship.',
//   },
//   {
//     id: 'dowry-harassment',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Dowry Harassment',
//     description:
//       'Client reports harassment, demands, threats, or abuse connected with dowry-related issues.',
//   },
//   {
//     id: 'restitution-of-conjugal-rights',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Restitution of Conjugal Rights',
//     description:
//       'Client reports a dispute involving withdrawal from the matrimonial relationship and related proceedings.',
//   },
//   {
//     id: 'judicial-separation',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Judicial Separation',
//     description:
//       'Client is seeking or responding to a matter concerning judicial separation.',
//   },
//   {
//     id: 'marriage-dispute',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Marriage Dispute',
//     description:
//       'Client reports a broader matrimonial dispute requiring advocate review.',
//   },
//   {
//     id: 'child-related-matrimonial-dispute',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Child-Related Matrimonial Dispute',
//     description:
//       'Client reports that children are involved in the matrimonial dispute or separation.',
//   },
//   {
//     id: 'existing-matrimonial-proceeding',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Existing Matrimonial Proceeding',
//     description:
//       'Client reports an existing matrimonial, family, court, mediation, or related legal proceeding.',
//   },
//   {
//     id: 'legal-notice',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Legal Notice',
//     description:
//       'Client has sent or received a legal notice connected with the matrimonial matter.',
//   },
//   {
//     id: 'immediate-safety-risk',
//     practiceAreaId: 'divorce-matrimonial',
//     name: 'Immediate Safety Concern',
//     description:
//       'Client indicates a current or imminent safety concern involving themselves or a child.',
//   },
// ];

// export default divorceMatrimonialIntents;