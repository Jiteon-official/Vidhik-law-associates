import type { QuestionDefinition } from '@/types/legal-intake';

export const propertyLandlordTenantQuestions: QuestionDefinition[] = [
  {
    id: 'plt-initial-description',
    informationGoal: 'Understand the client’s initial description of the matter.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-person-or-party-involved',
    informationGoal: 'Identify the person, family member, tenant, landlord, buyer, seller, or other party involved.',
    clientPrompt: "Who was involved in person, family member, tenant, landlord, buyer, seller, or other party involved?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-matter-type',
    informationGoal: 'Identify the primary type of property or tenancy matter.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'ownership',
        label: 'Ownership / title dispute',
        value: 'property-ownership',
      },
      {
        id: 'possession',
        label: 'Possession dispute',
        value: 'property-possession',
      },
      {
        id: 'partition',
        label: 'Partition',
        value: 'property-partition',
      },
      {
        id: 'inheritance',
        label: 'Inherited property',
        value: 'property-inheritance',
      },
      {
        id: 'sale-purchase',
        label: 'Property sale / purchase',
        value: 'property-sale-purchase',
      },
      {
        id: 'registration',
        label: 'Registration / documentation',
        value: 'property-registration',
      },
      {
        id: 'encroachment',
        label: 'Encroachment',
        value: 'encroachment',
      },
      {
        id: 'boundary',
        label: 'Boundary dispute',
        value: 'property-boundary',
      },
      {
        id: 'construction',
        label: 'Construction / development',
        value: 'property-construction',
      },
      {
        id: 'landlord-tenant',
        label: 'Landlord / tenant dispute',
        value: 'landlord-tenant',
      },
      {
        id: 'rent',
        label: 'Rent dispute',
        value: 'rent-dispute',
      },
      {
        id: 'eviction',
        label: 'Eviction',
        value: 'eviction',
      },
      {
        id: 'security-deposit',
        label: 'Security deposit',
        value: 'security-deposit',
      },
      {
        id: 'lease',
        label: 'Lease / rent agreement',
        value: 'lease-agreement',
      },
      {
        id: 'damage',
        label: 'Property damage',
        value: 'property-damage',
      },
      {
        id: 'injunction',
        label: 'Property injunction',
        value: 'property-injunction',
      },
      {
        id: 'existing-case',
        label: 'Existing legal proceeding',
        value: 'existing-property-proceeding',
      },
      {
        id: 'legal-notice',
        label: 'Legal notice',
        value: 'property-legal-notice',
      },
      {
        id: 'other',
        label: 'Other property matter',
        value: 'other',
      },
    ],
  },

  {
    id: 'plt-property-type',
    informationGoal: 'Identify the type of property involved.',
    clientPrompt: "Please tell us about type of property involved.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'residential',
        label: 'Residential property',
        value: 'residential',
      },
      {
        id: 'commercial',
        label: 'Commercial property',
        value: 'commercial',
      },
      {
        id: 'agricultural',
        label: 'Agricultural / farmland',
        value: 'agricultural',
      },
      {
        id: 'plot',
        label: 'Plot / vacant land',
        value: 'plot',
      },
      {
        id: 'flat',
        label: 'Flat / apartment',
        value: 'flat',
      },
      {
        id: 'house',
        label: 'House',
        value: 'house',
      },
      {
        id: 'shop',
        label: 'Shop / commercial unit',
        value: 'shop',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'plt-property-location',
    informationGoal: 'Identify where the property is located.',
    clientPrompt: "Where the property is located?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-ownership-status',
    informationGoal: 'Understand the client’s reported ownership or title position.',
    clientPrompt: "Please tell us about your ownership or title position.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'owned',
        label: 'Client claims ownership',
        value: 'client-claims-ownership',
      },
      {
        id: 'joint',
        label: 'Joint / shared ownership',
        value: 'joint-ownership',
      },
      {
        id: 'inherited',
        label: 'Inherited / succession claim',
        value: 'inherited',
      },
      {
        id: 'purchased',
        label: 'Purchased property',
        value: 'purchased',
      },
      {
        id: 'disputed',
        label: 'Ownership is disputed',
        value: 'disputed',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },

  {
    id: 'plt-ownership-details',
    informationGoal: 'Capture the client’s reported ownership or title history.',
    clientPrompt: "Please tell us about your ownership or title history.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-possession-status',
    informationGoal: 'Understand who currently has possession or occupation of the property.',
    clientPrompt: "Who currently has possession or occupation of the property?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'client',
        label: 'Client has possession',
        value: 'client',
      },
      {
        id: 'other-party',
        label: 'Other party has possession',
        value: 'other-party',
      },
      {
        id: 'shared',
        label: 'Shared possession',
        value: 'shared',
      },
      {
        id: 'vacant',
        label: 'Property is vacant',
        value: 'vacant',
      },
      {
        id: 'disputed',
        label: 'Possession is disputed',
        value: 'disputed',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },

  {
    id: 'plt-possession-details',
    informationGoal: 'Understand the reported possession or occupation dispute.',
    clientPrompt: "Please tell us about possession or occupation dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-partition-details',
    informationGoal: 'Understand the reported partition or division dispute.',
    clientPrompt: "Please tell us about partition or division dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-inheritance-details',
    informationGoal: 'Understand the reported inheritance or succession background.',
    clientPrompt: "Please tell us about the inheritance or succession background related to the property.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-sale-purchase-details',
    informationGoal: 'Understand the reported property sale or purchase transaction.',
    clientPrompt: "Please tell us about property sale or purchase transaction.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-registration-details',
    informationGoal: 'Understand the reported registration or documentation issue.',
    clientPrompt: "Please tell us about registration or documentation issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-encroachment-details',
    informationGoal: 'Understand the reported encroachment and affected property area.',
    clientPrompt: "Please tell us about encroachment and affected property area.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-boundary-details',
    informationGoal: 'Understand the reported boundary or demarcation dispute.',
    clientPrompt: "Please tell us about boundary or demarcation dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-construction-details',
    informationGoal: 'Understand the reported construction or development dispute.',
    clientPrompt: "Please tell us about construction or development dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-landlord-tenant-role',
    informationGoal: 'Identify whether the client is the landlord, tenant, or another party.',
    clientPrompt: "Are you the landlord, tenant, or another person involved?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'landlord',
        label: 'Landlord',
        value: 'landlord',
      },
      {
        id: 'tenant',
        label: 'Tenant',
        value: 'tenant',
      },
      {
        id: 'owner',
        label: 'Property owner',
        value: 'owner',
      },
      {
        id: 'occupant',
        label: 'Occupant',
        value: 'occupant',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'plt-tenancy-details',
    informationGoal: 'Understand the reported tenancy relationship and dispute.',
    clientPrompt: "Who was involved in tenancy relationship and dispute?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-rent-details',
    informationGoal: 'Understand the reported rent amount, payment history, arrears, or rent dispute.',
    clientPrompt: "Please tell us about rent amount, payment history, arrears, or rent dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-eviction-details',
    informationGoal: 'Understand the reported eviction or termination issue.',
    clientPrompt: "Please tell us about eviction or termination issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-security-deposit-details',
    informationGoal: 'Understand the reported security deposit and recovery dispute.',
    clientPrompt: "Please tell us about security deposit and recovery dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-lease-details',
    informationGoal: 'Understand the reported lease or rent agreement.',
    clientPrompt: "Please tell us about lease or rent agreement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-damage-details',
    informationGoal: 'Understand the reported property damage and circumstances.',
    clientPrompt: "Please describe the damage to the property.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-injunction-purpose',
    informationGoal: 'Understand what conduct or property-related action the client wants addressed through an injunction.',
    clientPrompt: "What conduct or property-related action you wants addressed through an injunction?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-existing-case',
    informationGoal: 'Determine whether a court, authority, or other legal proceeding already exists.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-case-details',
    informationGoal: 'Capture details of the existing property or tenancy proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-legal-notice',
    informationGoal: 'Determine whether a property or tenancy legal notice has been sent or received.',
    clientPrompt: "Has a property or tenancy legal notice been sent or received?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-notice-details',
    informationGoal: 'Capture details of the legal notice, sender, recipient, and response deadline.',
    clientPrompt: "Please share any details you know about the legal notice, sender, recipient, and response deadline.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-evidence-available',
    informationGoal: 'Identify documents or evidence currently available.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
    options: [
      {
        id: 'title-documents',
        label: 'Title / ownership documents',
        value: 'title-documents',
      },
      {
        id: 'sale-deed',
        label: 'Sale deed / transfer documents',
        value: 'sale-deed',
      },
      {
        id: 'property-records',
        label: 'Land / property records',
        value: 'property-records',
      },
      {
        id: 'lease',
        label: 'Lease / rent agreement',
        value: 'lease',
      },
      {
        id: 'rent-records',
        label: 'Rent / payment records',
        value: 'rent-records',
      },
      {
        id: 'messages',
        label: 'Messages / emails',
        value: 'messages',
      },
      {
        id: 'photos',
        label: 'Photos',
        value: 'photos',
      },
      {
        id: 'videos',
        label: 'Videos',
        value: 'videos',
      },
      {
        id: 'court-records',
        label: 'Court documents',
        value: 'court-records',
      },
      {
        id: 'legal-notice',
        label: 'Legal notice',
        value: 'legal-notice',
      },
      {
        id: 'police-records',
        label: 'Police records',
        value: 'police-records',
      },
      {
        id: 'witnesses',
        label: 'Witness information',
        value: 'witnesses',
      },
      {
        id: 'other',
        label: 'Other documents',
        value: 'other',
      },
    ],
  },

  {
    id: 'plt-upcoming-deadline',
    informationGoal: 'Determine whether there is an upcoming deadline, hearing, eviction date, transaction date, or other time-sensitive event.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-deadline-details',
    informationGoal: 'Capture details of the reported upcoming deadline or urgent event.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },

  {
    id: 'plt-client-objective',
    informationGoal: 'Understand what outcome or assistance the client is seeking.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['property-landlord-tenant'],
  },
];

export default propertyLandlordTenantQuestions;