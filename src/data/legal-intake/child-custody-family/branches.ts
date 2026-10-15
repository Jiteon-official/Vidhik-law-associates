import type { BranchDefinition } from '@/types/legal-intake';

export const childCustodyFamilyBranches: BranchDefinition[] = [
  {
    id: 'ccf-custody-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'custody',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-custody'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-custody-status',
          'ccf-custody-dispute',
        ],
      },
    ],
  },

  {
    id: 'ccf-guardianship-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'guardianship',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['guardianship'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-guardianship-purpose',
        ],
      },
    ],
  },

  {
    id: 'ccf-visitation-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'visitation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['visitation-access'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-visitation-current',
          'ccf-visitation-dispute',
        ],
      },
    ],
  },

  {
    id: 'ccf-maintenance-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'maintenance',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-maintenance'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-maintenance-needed',
          'ccf-maintenance-context',
        ],
      },
    ],
  },

  {
    id: 'ccf-parenting-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'parenting',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['parenting-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-parenting-dispute',
        ],
      },
    ],
  },

  {
    id: 'ccf-family-settlement-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'family-settlement',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['family-settlement'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-family-settlement-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-adoption-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'adoption',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['adoption-related'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-adoption-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-safety-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'safety',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-safety'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-child-safety',
          'ccf-child-harm',
          'ccf-child-harm-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-safety-status-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-child-safety',
          operator: 'equals',
          value: 'concern',
        },
        {
          questionId: 'ccf-child-safety',
          operator: 'equals',
          value: 'immediate-danger',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: [
          'child-safety',
          'immediate-safety-risk',
        ],
      },
    ],
  },

  {
    id: 'ccf-existing-case-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'existing-case',
        },
        {
          questionId: 'ccf-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-family-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'ccf-case-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-notice-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-matter-type',
          operator: 'contains',
          value: 'notice',
        },
        {
          questionId: 'ccf-legal-notice',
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
          'ccf-notice-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-police-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-police-involvement',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'ccf-police-details',
        ],
      },
    ],
  },

  {
    id: 'ccf-deadline-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'ccf-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'ccf-deadline-details',
        ],
      },
    ],
  },
];

export default childCustodyFamilyBranches;