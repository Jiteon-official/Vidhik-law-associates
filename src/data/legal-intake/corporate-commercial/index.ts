import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import corporateCommercialIntents from './intents';
import corporateCommercialQuestions from './questions';
import corporateCommercialBranches from './branches';
import corporateCommercialEvidence from './evidence';
import buildCorporateCommercialAssessment from './assessment';

export const corporateCommercialIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['corporate-commercial'],
  intents: corporateCommercialIntents,
  questions: corporateCommercialQuestions,
  branches: corporateCommercialBranches,
  evidenceRequirements: corporateCommercialEvidence,
};

export {
  corporateCommercialIntents,
  corporateCommercialQuestions,
  corporateCommercialBranches,
  corporateCommercialEvidence,
  buildCorporateCommercialAssessment,
};

export default corporateCommercialIntake;