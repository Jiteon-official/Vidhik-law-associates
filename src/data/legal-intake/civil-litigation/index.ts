import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import civilLitigationIntents from './intents';
import civilLitigationQuestions from './questions';
import civilLitigationBranches from './branches';
import civilLitigationEvidence from './evidence';
import buildCivilLitigationAssessment from './assessment';

export const civilLitigationIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['civil-litigation'],
  intents: civilLitigationIntents,
  questions: civilLitigationQuestions,
  branches: civilLitigationBranches,
  evidenceRequirements: civilLitigationEvidence,
};

export {
  civilLitigationIntents,
  civilLitigationQuestions,
  civilLitigationBranches,
  civilLitigationEvidence,
  buildCivilLitigationAssessment,
};

export default civilLitigationIntake;