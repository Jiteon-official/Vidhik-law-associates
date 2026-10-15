import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import criminalDefenseIntents from './intents';
import criminalDefenseQuestions from './questions';
import criminalDefenseBranches from './branches';
import criminalDefenseEvidence from './evidence';
import buildCriminalDefenseAssessment from './assessment';

export const criminalDefenseIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['criminal-defense'],
  intents: criminalDefenseIntents,
  questions: criminalDefenseQuestions,
  branches: criminalDefenseBranches,
  evidenceRequirements: criminalDefenseEvidence,
};

export {
  criminalDefenseIntents,
  criminalDefenseQuestions,
  criminalDefenseBranches,
  criminalDefenseEvidence,
  buildCriminalDefenseAssessment,
};

export default criminalDefenseIntake;