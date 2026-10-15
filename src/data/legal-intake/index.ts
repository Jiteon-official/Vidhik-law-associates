import type {
  PracticeAreaId,
  PracticeAreaIntakeDefinition,
} from '@/types/legal-intake';

import {
  practiceAreas,
  practiceAreaRegistry,
  getPracticeAreaDefinition,
} from './registry';

import womenChildRightsIntake from './women-child-rights';
import divorceMatrimonialIntake from './divorce-matrimonial';
import childCustodyFamilyIntake from './child-custody-family';
import civilLitigationIntake from './civil-litigation';
import criminalDefenseIntake from './criminal-defense';
import propertyLandlordTenantIntake from './property-landlord-tenant';
import corporateCommercialIntake from './corporate-commercial';
import tribunalRegulatoryIntake from './tribunal-regulatory';
import willDocumentationIntake from './will-documentation';

export { practiceAreas, practiceAreaRegistry, getPracticeAreaDefinition };

export const intakeModules: Record<PracticeAreaId, PracticeAreaIntakeDefinition> = {
  'women-child-rights': womenChildRightsIntake,
  'divorce-matrimonial': divorceMatrimonialIntake,
  'child-custody-family': childCustodyFamilyIntake,
  'civil-litigation': civilLitigationIntake,
  'criminal-defense': criminalDefenseIntake,
  'property-landlord-tenant': propertyLandlordTenantIntake,
  'corporate-commercial': corporateCommercialIntake,
  'tribunal-regulatory': tribunalRegulatoryIntake,
  'will-documentation': willDocumentationIntake,
};

export function getIntakeModule(
  id: PracticeAreaId,
): PracticeAreaIntakeDefinition {
  return intakeModules[id];
}
