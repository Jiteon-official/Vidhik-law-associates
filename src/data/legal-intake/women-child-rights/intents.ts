import type { LegalIntentDefinition } from '@/types/legal-intake';

export const womenChildRightsIntents: LegalIntentDefinition[] = [
  {
    id: 'domestic-violence',
    practiceAreaId: 'women-child-rights',
    name: 'Domestic Violence',
    description:
      'Client reports physical, emotional, verbal, sexual, or economic abuse within a domestic relationship.',
  },
  {
    id: 'physical-assault',
    practiceAreaId: 'women-child-rights',
    name: 'Physical Assault',
    description:
      'Client reports being physically harmed or assaulted by a spouse, family member, partner, or another person.',
  },
  {
    id: 'dowry-harassment',
    practiceAreaId: 'women-child-rights',
    name: 'Dowry Harassment',
    description:
      'Client reports harassment, demands, threats, or abuse connected with dowry or matrimonial demands.',
  },
  {
    id: 'emotional-verbal-abuse',
    practiceAreaId: 'women-child-rights',
    name: 'Emotional or Verbal Abuse',
    description:
      'Client reports repeated threats, humiliation, intimidation, controlling behaviour, or verbal abuse.',
  },
  {
    id: 'sexual-abuse',
    practiceAreaId: 'women-child-rights',
    name: 'Sexual Abuse or Sexual Violence',
    description:
      'Client reports unwanted sexual conduct, sexual violence, coercion, or related concerns.',
  },
  {
    id: 'economic-abuse',
    practiceAreaId: 'women-child-rights',
    name: 'Economic or Financial Abuse',
    description:
      'Client reports financial control, denial of money or resources, withholding income, or other economic control.',
  },
  {
    id: 'maintenance-support',
    practiceAreaId: 'women-child-rights',
    name: 'Maintenance or Financial Support',
    description:
      'Client seeks information or assistance regarding financial support or maintenance.',
  },
  {
    id: 'stridhan-property',
    practiceAreaId: 'women-child-rights',
    name: 'Stridhan or Personal Property',
    description:
      'Client reports issues involving jewellery, gifts, belongings, money, or other personal property.',
  },
  {
    id: 'threats-intimidation',
    practiceAreaId: 'women-child-rights',
    name: 'Threats or Intimidation',
    description:
      'Client reports threats, intimidation, coercion, stalking, or fear of further harm.',
  },
  {
    id: 'residence-protection',
    practiceAreaId: 'women-child-rights',
    name: 'Residence or Housing Concern',
    description:
      'Client reports being removed, threatened with removal, denied access, or facing a dispute concerning residence.',
  },
  {
    id: 'child-safety',
    practiceAreaId: 'women-child-rights',
    name: 'Child Safety or Abuse',
    description:
      'Client reports that a child may be experiencing abuse, violence, neglect, threats, or another safety concern.',
  },
  {
    id: 'child-protection',
    practiceAreaId: 'women-child-rights',
    name: 'Child Protection Matter',
    description:
      'Client seeks assistance concerning protection of a child from abuse, exploitation, or other harm.',
  },
  {
    id: 'police-complaint',
    practiceAreaId: 'women-child-rights',
    name: 'Police Complaint or FIR',
    description:
      'Client has made, received, or is considering a police complaint or FIR related to the matter.',
  },
  {
    id: 'medical-injury',
    practiceAreaId: 'women-child-rights',
    name: 'Medical Injury or Treatment',
    description:
      'Client reports injuries or medical treatment connected with the incident.',
  },
  {
    id: 'legal-proceeding',
    practiceAreaId: 'women-child-rights',
    name: 'Existing Legal Proceeding',
    description:
      'Client reports an existing court, police, mediation, or other legal proceeding.',
  },
  {
    id: 'immediate-safety-risk',
    practiceAreaId: 'women-child-rights',
    name: 'Immediate Safety Concern',
    description:
      'Client indicates a current or imminent risk to their own safety or the safety of a child.',
  },
];

export default womenChildRightsIntents;