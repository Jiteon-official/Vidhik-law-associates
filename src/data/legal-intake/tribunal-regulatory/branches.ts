import type { BranchDefinition } from '@/types/legal-intake';

export const tribunalRegulatoryBranches: BranchDefinition[] = [
  {
    id: 'tr-matter-tribunal-proceeding',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'tribunal-proceeding',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['tribunal-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-matter-background',
          'tr-proceeding-exists',
          'tr-proceeding-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-regulatory-notice',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'regulatory-notice',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-notice-received',
          'tr-notice-date',
          'tr-notice-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-government-notice',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'government-notice',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['government-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-notice-received',
          'tr-notice-date',
          'tr-notice-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-administrative-order',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'administrative-order',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['administrative-order'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-order-exists',
          'tr-order-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-compliance',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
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
          'tr-authority-name',
          'tr-matter-background',
          'tr-compliance-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-appeal',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'regulatory-appeal',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-appeal'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-order-exists',
          'tr-order-details',
          'tr-appeal-details',
          'tr-upcoming-deadline',
          'tr-deadline-date',
          'tr-deadline-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-review',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'regulatory-review',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-review'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-order-exists',
          'tr-order-details',
          'tr-appeal-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-license-permit',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'licensing-permit',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['licensing-permit'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-license-permit-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-tax',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'tax-regulatory',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['tax-regulatory'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-tax-details',
          'tr-notice-received',
          'tr-notice-details',
          'tr-order-exists',
          'tr-order-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-employment',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'employment-tribunal',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['employment-tribunal'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-employment-details',
          'tr-proceeding-exists',
          'tr-proceeding-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-consumer',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'consumer-tribunal',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['consumer-tribunal'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-consumer-details',
          'tr-proceeding-exists',
          'tr-proceeding-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-company',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'company-regulatory',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['company-regulatory'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-company-details',
          'tr-compliance-details',
          'tr-notice-received',
          'tr-notice-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-environmental',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'environmental-regulatory',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['environmental-regulatory'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-environmental-details',
          'tr-notice-received',
          'tr-notice-details',
          'tr-compliance-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-professional',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'professional-regulatory',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['professional-regulatory'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-professional-details',
          'tr-notice-received',
          'tr-notice-details',
          'tr-proceeding-exists',
          'tr-proceeding-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-government-challenge',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'government-decision-challenge',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['government-decision-challenge'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-authority-location',
          'tr-order-exists',
          'tr-order-details',
          'tr-appeal-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-matter-documentation',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-matter-type',
          operator: 'equals',
          value: 'regulatory-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-authority-name',
          'tr-documentation-details',
          'tr-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'tr-notice-follow-up',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-notice-received',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-notice-date',
          'tr-notice-details',
        ],
      },
    ],
  },

  {
    id: 'tr-order-follow-up',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-order-exists',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: ['tr-order-details'],
      },
    ],
  },

  {
    id: 'tr-existing-proceeding',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-proceeding-exists',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-tribunal-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: ['tr-proceeding-details'],
      },
    ],
  },

  {
    id: 'tr-deadline-follow-up',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'tr-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regulatory-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'tr-deadline-date',
          'tr-deadline-details',
        ],
      },
    ],
  },
];

export default tribunalRegulatoryBranches;