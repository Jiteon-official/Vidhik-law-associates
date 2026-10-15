import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import willDocumentationIntents from './intents';
import willDocumentationQuestions from './questions';
import willDocumentationBranches from './branches';
import willDocumentationEvidence from './evidence';
import buildWillDocumentationAssessment from './assessment';

export const willDocumentationIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['will-documentation'],
  intents: willDocumentationIntents,
  questions: willDocumentationQuestions,
  branches: willDocumentationBranches,
  evidenceRequirements: willDocumentationEvidence,
};

export {
  willDocumentationIntents,
  willDocumentationQuestions,
  willDocumentationBranches,
  willDocumentationEvidence,
  buildWillDocumentationAssessment,
};

export default willDocumentationIntake;