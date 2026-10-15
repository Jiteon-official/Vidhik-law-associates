import type { BranchDefinition } from '@/types/legal-intake';

export const divorceMatrimonialBranches: BranchDefinition[] = [
  {
    id: 'dm-divorce-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'divorce',
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'dm-divorce-type',
          'dm-divorce-discussed',
          'dm-spouse-agreement',
        ],
      },
    ],
  },

  {
    id: 'dm-mutual-divorce-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-divorce-type',
          operator: 'equals',
          value: 'mutual',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['mutual-divorce'],
      },
    ],
  },

  {
    id: 'dm-contested-divorce-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-divorce-type',
          operator: 'equals',
          value: 'contested',
        },
        {
          questionId: 'dm-spouse-agreement',
          operator: 'equals',
          value: 'does-not-agree',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['contested-divorce'],
      },
    ],
  },

  {
    id: 'dm-separation-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'separation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['judicial-separation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-separation-duration',
          'dm-separation-reason',
        ],
      },
    ],
  },

  {
    id: 'dm-desertion-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'desertion',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['desertion'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-separation-duration',
          'dm-separation-reason',
        ],
      },
    ],
  },

  {
    id: 'dm-cruelty-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'cruelty',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['cruelty'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-cruelty-type',
          'dm-cruelty-details',
        ],
      },
    ],
  },

  {
    id: 'dm-maintenance-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'maintenance',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['maintenance-alimony'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-maintenance-needed',
          'dm-maintenance-context',
          'dm-income-information',
        ],
      },
    ],
  },

  {
    id: 'dm-domestic-violence-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'domestic-violence',
        },
        {
          questionId: 'dm-domestic-violence',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['domestic-violence'],
      },
    ],
  },

  {
    id: 'dm-dowry-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'dowry',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['dowry-harassment'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-dowry-concern',
          'dm-dowry-details',
        ],
      },
    ],
  },

  {
    id: 'dm-child-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'child',
        },
        {
          questionId: 'dm-children-involved',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-related-matrimonial-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-child-count',
          'dm-child-residence',
          'dm-child-dispute',
        ],
      },
    ],
  },

  {
    id: 'dm-children-followup-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-children-involved',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-related-matrimonial-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-child-count',
          'dm-child-residence',
          'dm-child-dispute',
        ],
      },
    ],
  },

  {
    id: 'dm-existing-case-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-existing-case',
          operator: 'equals',
          value: true,
        },
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'existing-case',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-matrimonial-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'dm-case-details',
        ],
      },
    ],
  },

  {
    id: 'dm-notice-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-dispute-type',
          operator: 'contains',
          value: 'notice',
        },
        {
          questionId: 'dm-legal-notice',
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
          'dm-notice-details',
        ],
      },
    ],
  },

  {
    id: 'dm-police-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-police-complaint',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'dm-police-details',
        ],
      },
    ],
  },

  {
    id: 'dm-safety-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-safety-status',
          operator: 'equals',
          value: 'concern',
        },
        {
          questionId: 'dm-safety-status',
          operator: 'equals',
          value: 'immediate-danger',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['immediate-safety-risk'],
      },
    ],
  },

  {
    id: 'dm-deadline-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'dm-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'dm-deadline-details',
        ],
      },
    ],
  },
];

export default divorceMatrimonialBranches;