import type { BranchDefinition } from '@/types/legal-intake';

export const propertyLandlordTenantBranches: BranchDefinition[] = [
  {
    id: 'plt-matter-ownership',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-ownership',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-ownership'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-ownership-status',
          'plt-ownership-details',
          'plt-possession-status',
          'plt-possession-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-possession',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-possession',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-possession'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-possession-status',
          'plt-possession-details',
          'plt-ownership-status',
          'plt-ownership-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-partition',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-partition',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-partition'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-ownership-status',
          'plt-partition-details',
          'plt-possession-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-inheritance',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-inheritance',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-inheritance'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-inheritance-details',
          'plt-ownership-status',
          'plt-possession-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-sale-purchase',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-sale-purchase',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-sale-purchase'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-sale-purchase-details',
          'plt-ownership-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-registration',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-registration',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-registration'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-registration-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-encroachment',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'encroachment',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['encroachment'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-encroachment-details',
          'plt-ownership-status',
          'plt-possession-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-boundary',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-boundary',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-boundary'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-boundary-details',
          'plt-ownership-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-construction',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-construction',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-construction'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-construction-details',
          'plt-ownership-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-landlord-tenant',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'landlord-tenant',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['landlord-tenant'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-landlord-tenant-role',
          'plt-tenancy-details',
          'plt-lease-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-rent',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'rent-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['rent-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-landlord-tenant-role',
          'plt-tenancy-details',
          'plt-rent-details',
          'plt-lease-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-eviction',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'eviction',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['eviction'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-landlord-tenant-role',
          'plt-tenancy-details',
          'plt-eviction-details',
          'plt-lease-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-security-deposit',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'security-deposit',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['security-deposit'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-landlord-tenant-role',
          'plt-tenancy-details',
          'plt-security-deposit-details',
          'plt-lease-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-lease',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'lease-agreement',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['lease-agreement'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-landlord-tenant-role',
          'plt-tenancy-details',
          'plt-lease-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-damage',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-damage',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-damage'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-damage-details',
          'plt-ownership-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-injunction',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-injunction',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-injunction'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-injunction-purpose',
          'plt-ownership-status',
          'plt-possession-status',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-existing-case',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'existing-property-proceeding',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-property-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
          'plt-existing-case',
          'plt-case-details',
        ],
      },
    ],
  },

  {
    id: 'plt-matter-legal-notice',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-legal-notice',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-legal-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'plt-legal-notice',
          'plt-notice-details',
        ],
      },
    ],
  },

  {
    id: 'plt-existing-case-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-property-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: ['plt-case-details'],
      },
    ],
  },

  {
    id: 'plt-legal-notice-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-legal-notice',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-legal-notice'],
      },
      {
        type: 'add-questions',
        questionIds: ['plt-notice-details'],
      },
    ],
  },

  {
    id: 'plt-deadline-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'plt-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: ['plt-deadline-details'],
      },
    ],
  },

  {
    id: 'plt-common-property-context',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-ownership',
        },
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-possession',
        },
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-partition',
        },
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'encroachment',
        },
        {
          questionId: 'plt-matter-type',
          operator: 'equals',
          value: 'property-boundary',
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'plt-property-type',
          'plt-property-location',
        ],
      },
    ],
  },
];

export default propertyLandlordTenantBranches;