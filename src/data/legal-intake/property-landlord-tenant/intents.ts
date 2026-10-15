import type { LegalIntentDefinition } from '@/types/legal-intake';

export const propertyLandlordTenantIntents: LegalIntentDefinition[] = [
  {
    id: 'property-ownership',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Ownership Dispute',
    description:
      'Client reports a dispute concerning ownership, title, or legal rights in property.',
  },
  {
    id: 'property-possession',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Possession',
    description:
      'Client reports a dispute concerning possession, recovery of possession, or occupation of property.',
  },
  {
    id: 'property-partition',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Partition',
    description:
      'Client reports a dispute concerning division or separate possession of jointly held or inherited property.',
  },
  {
    id: 'property-inheritance',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Inherited Property',
    description:
      'Client seeks assistance concerning property received or claimed through inheritance or succession.',
  },
  {
    id: 'property-sale-purchase',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Sale or Purchase',
    description:
      'Client seeks assistance concerning a property sale, purchase, transfer, or related transaction.',
  },
  {
    id: 'property-registration',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Registration or Documentation',
    description:
      'Client seeks assistance concerning registration, deeds, title documents, or other property documentation.',
  },
  {
    id: 'encroachment',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Encroachment',
    description:
      'Client reports alleged unauthorized occupation or encroachment upon property.',
  },
  {
    id: 'property-boundary',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Boundary Dispute',
    description:
      'Client reports a dispute concerning property boundaries, measurements, access, or demarcation.',
  },
  {
    id: 'property-construction',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Construction or Development Dispute',
    description:
      'Client reports a dispute concerning construction, development, building work, or property use.',
  },
  {
    id: 'landlord-tenant',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Landlord-Tenant Dispute',
    description:
      'Client reports a dispute between a landlord and tenant concerning tenancy or occupancy.',
  },
  {
    id: 'rent-dispute',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Rent Dispute',
    description:
      'Client reports a dispute concerning rent, arrears, payment, or rent-related obligations.',
  },
  {
    id: 'eviction',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Eviction Matter',
    description:
      'Client seeks assistance concerning eviction, termination of tenancy, or recovery of premises.',
  },
  {
    id: 'security-deposit',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Security Deposit Dispute',
    description:
      'Client reports a dispute concerning a rental security deposit or its recovery.',
  },
  {
    id: 'lease-agreement',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Lease or Rent Agreement',
    description:
      'Client seeks assistance concerning preparation, interpretation, breach, or enforcement of a lease or rent agreement.',
  },
  {
    id: 'property-damage',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Damage',
    description:
      'Client reports damage to property or a dispute concerning responsibility for property damage.',
  },
  {
    id: 'property-injunction',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Injunction',
    description:
      'Client seeks assistance concerning an order to restrain or require conduct relating to property.',
  },
  {
    id: 'existing-property-proceeding',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Existing Property Proceeding',
    description:
      'Client reports an existing court, authority, or other legal proceeding concerning property or tenancy.',
  },
  {
    id: 'property-legal-notice',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Legal Notice',
    description:
      'Client has sent or received a legal notice concerning property, tenancy, rent, or possession.',
  },
  {
    id: 'property-deadline',
    practiceAreaId: 'property-landlord-tenant',
    name: 'Property Deadline or Urgent Matter',
    description:
      'Client reports an upcoming hearing, notice deadline, transaction date, eviction date, or other time-sensitive event.',
  },
];

export default propertyLandlordTenantIntents;