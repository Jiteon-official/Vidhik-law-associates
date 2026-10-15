import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import tribunalRegulatoryIntents from './intents';
import tribunalRegulatoryQuestions from './questions';
import tribunalRegulatoryBranches from './branches';
import tribunalRegulatoryEvidence from './evidence';
import buildTribunalRegulatoryAssessment from './assessment';

export const tribunalRegulatoryIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['tribunal-regulatory'],
  intents: tribunalRegulatoryIntents,
  questions: tribunalRegulatoryQuestions,
  branches: tribunalRegulatoryBranches,
  evidenceRequirements: tribunalRegulatoryEvidence,
};

export {
  tribunalRegulatoryIntents,
  tribunalRegulatoryQuestions,
  tribunalRegulatoryBranches,
  tribunalRegulatoryEvidence,
  buildTribunalRegulatoryAssessment,
};

export default tribunalRegulatoryIntake;