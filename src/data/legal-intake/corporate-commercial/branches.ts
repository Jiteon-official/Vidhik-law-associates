import type { BranchDefinition } from '@/types/legal-intake';

export const corporateCommercialBranches: BranchDefinition[] = [
  {
    id: 'cc-matter-commercial-contract',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'commercial-contract',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['commercial-contract'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-contract-exists',
          'cc-contract-type',
          'cc-contract-date',
          'cc-contract-parties',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-contract-drafting',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'contract-drafting',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['contract-drafting'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-contract-type',
          'cc-contract-parties',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-contract-review',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'contract-review',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['contract-review'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-contract-exists',
          'cc-contract-type',
          'cc-contract-date',
          'cc-contract-parties',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-breach',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'breach-of-contract',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['breach-of-contract'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-contract-exists',
          'cc-contract-type',
          'cc-contract-date',
          'cc-contract-parties',
          'cc-contract-details',
          'cc-breach-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-commercial-dispute',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'commercial-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['commercial-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-money-recovery',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'money-recovery-business',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['money-recovery-business'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-money-amount',
          'cc-money-context',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-partnership',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'partnership-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['partnership-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-type',
          'cc-partnership-details',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-shareholder',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'shareholder-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['shareholder-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-type',
          'cc-shareholder-details',
          'cc-management-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-management',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'company-management',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['company-management'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-type',
          'cc-management-details',
          'cc-business-background',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-formation',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'business-formation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-formation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-type',
          'cc-formation-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-restructuring',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'business-restructuring',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-restructuring'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-type',
          'cc-restructuring-details',
          'cc-business-background',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-employment',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'employment-commercial',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['employment-commercial'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-employment-details',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-vendor',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'vendor-supplier-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['vendor-supplier-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-vendor-details',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-customer',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'customer-commercial-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['customer-commercial-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-customer-details',
          'cc-contract-exists',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-ip',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'intellectual-property-business',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['intellectual-property-business'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-ip-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-notice',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'business-notice',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-notice-received',
          'cc-notice-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-litigation',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'business-litigation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-litigation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-existing-case',
          'cc-case-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-compliance',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'regulatory-compliance',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-compliance'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-compliance-details',
        ],
      },
    ],
  },

  {
    id: 'cc-matter-documentation',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-matter-type',
          operator: 'equals',
          value: 'business-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cc-business-background',
          'cc-documentation-details',
        ],
      },
    ],
  },

  {
    id: 'cc-contract-exists',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-contract-exists',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'cc-contract-type',
          'cc-contract-date',
          'cc-contract-parties',
          'cc-contract-details',
        ],
      },
    ],
  },

  {
    id: 'cc-notice-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-notice-received',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-notice'],
      },
      {
        type: 'add-questions',
        questionIds: ['cc-notice-details'],
      },
    ],
  },

  {
    id: 'cc-existing-case-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['business-litigation'],
      },
      {
        type: 'add-questions',
        questionIds: ['cc-case-details'],
      },
    ],
  },

  {
    id: 'cc-deadline-yes',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'cc-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['commercial-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: ['cc-deadline-details'],
      },
    ],
  },
];

export default corporateCommercialBranches;