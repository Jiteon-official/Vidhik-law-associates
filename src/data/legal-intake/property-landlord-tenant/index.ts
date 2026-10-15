import type { PracticeAreaIntakeDefinition } from '@/types/legal-intake';

import { practiceAreaRegistry } from '../registry';
import propertyLandlordTenantIntents from './intents';
import propertyLandlordTenantQuestions from './questions';
import propertyLandlordTenantBranches from './branches';
import propertyLandlordTenantEvidence from './evidence';
import buildPropertyLandlordTenantAssessment from './assessment';

export const propertyLandlordTenantIntake: PracticeAreaIntakeDefinition = {
  practiceArea: practiceAreaRegistry['property-landlord-tenant'],
  intents: propertyLandlordTenantIntents,
  questions: propertyLandlordTenantQuestions,
  branches: propertyLandlordTenantBranches,
  evidenceRequirements: propertyLandlordTenantEvidence,
};

export {
  propertyLandlordTenantIntents,
  propertyLandlordTenantQuestions,
  propertyLandlordTenantBranches,
  propertyLandlordTenantEvidence,
  buildPropertyLandlordTenantAssessment,
};

export default propertyLandlordTenantIntake;