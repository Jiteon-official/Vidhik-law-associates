import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import childCustodyFamilyIntents from './intents';
import childCustodyFamilyQuestions from './questions';
import childCustodyFamilyBranches from './branches';
import childCustodyFamilyEvidence from './evidence';
import buildChildCustodyFamilyAssessment from './assessment';

export const childCustodyFamilyIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['child-custody-family'],
  intents: childCustodyFamilyIntents,
  questions: childCustodyFamilyQuestions,
  branches: childCustodyFamilyBranches,
  evidenceRequirements: childCustodyFamilyEvidence,
};

export {
  childCustodyFamilyIntents,
  childCustodyFamilyQuestions,
  childCustodyFamilyBranches,
  childCustodyFamilyEvidence,
  buildChildCustodyFamilyAssessment,
};

export default childCustodyFamilyIntake;