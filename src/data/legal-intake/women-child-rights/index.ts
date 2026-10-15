import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import womenChildRightsIntents from './intents';
import womenChildRightsQuestions from './questions';
import womenChildRightsBranches from './branches';
import womenChildRightsEvidence from './evidence';
import buildWomenChildRightsAssessment from './assessment';

export const womenChildRightsIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['women-child-rights'],
  intents: womenChildRightsIntents,
  questions: womenChildRightsQuestions,
  branches: womenChildRightsBranches,
  evidenceRequirements: womenChildRightsEvidence,
};

export {
  womenChildRightsIntents,
  womenChildRightsQuestions,
  womenChildRightsBranches,
  womenChildRightsEvidence,
  buildWomenChildRightsAssessment,
};

export default womenChildRightsIntake;