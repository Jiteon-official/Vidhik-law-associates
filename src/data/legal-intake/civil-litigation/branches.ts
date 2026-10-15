import type { BranchDefinition } from '@/types/legal-intake';

export const civilLitigationBranches: BranchDefinition[] = [
  {
    id: 'cl-property-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'property',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['property-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-property-involved',
          'cl-property-type',
          'cl-property-location',
          'cl-property-dispute-details',
        ],
      },
    ],
  },

  {
    id: 'cl-money-recovery-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'money-recovery',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['money-recovery'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-money-amount',
          'cl-money-context',
        ],
      },
    ],
  },

  {
    id: 'cl-contract-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'contract',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['contract-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-contract-exists',
          'cl-contract-date',
          'cl-contract-parties',
          'cl-contract-dispute-details',
        ],
      },
    ],
  },

  {
    id: 'cl-injunction-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'injunction',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['injunction'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-injunction-purpose',
        ],
      },
    ],
  },

  {
    id: 'cl-declaration-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'declaration',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['declaration'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-declaration-purpose',
        ],
      },
    ],
  },

  {
    id: 'cl-partition-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'partition',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['partition'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-property-involved',
          'cl-property-type',
          'cl-property-location',
          'cl-partition-details',
        ],
      },
    ],
  },

  {
    id: 'cl-possession-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'possession',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['possession-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-property-involved',
          'cl-property-type',
          'cl-property-location',
          'cl-possession-details',
        ],
      },
    ],
  },

  {
    id: 'cl-damages-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'damages',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['damages-compensation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-money-amount',
          'cl-damages-details',
        ],
      },
    ],
  },

  {
    id: 'cl-specific-performance-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'specific-performance',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['specific-performance'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-contract-exists',
          'cl-contract-date',
          'cl-contract-parties',
          'cl-contract-dispute-details',
        ],
      },
    ],
  },

  {
    id: 'cl-appeal-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'appeal',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['civil-appeal'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-appeal-details',
        ],
      },
    ],
  },

  {
    id: 'cl-existing-case-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'existing-case',
        },
        {
          questionId: 'cl-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-civil-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-case-details',
        ],
      },
    ],
  },

  {
    id: 'cl-notice-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-matter-type',
          operator: 'contains',
          value: 'notice',
        },
        {
          questionId: 'cl-legal-notice',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['legal-notice'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-notice-details',
        ],
      },
    ],
  },

  {
    id: 'cl-deadline-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cl-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['limitation-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cl-deadline-details',
        ],
      },
    ],
  },
];

export default civilLitigationBranches;