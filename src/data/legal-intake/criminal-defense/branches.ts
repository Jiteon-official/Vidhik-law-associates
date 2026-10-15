import type { BranchDefinition } from '@/types/legal-intake';

export const criminalDefenseBranches: BranchDefinition[] = [
  {
    id: 'cd-complaint-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'complaint',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-complaint'],
      },
      {
        type: 'add-questions',
        questionIds: ['cd-allegation-summary', 'cd-fir-registered'],
      },
    ],
  },

  {
    id: 'cd-fir-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'fir',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['fir-related'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-fir-registered',
          'cd-police-station',
          'cd-fir-details',
        ],
      },
    ],
  },

  {
    id: 'cd-fir-registered-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-fir-registered',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['fir-related'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-fir-details',
          'cd-police-station',
        ],
      },
    ],
  },

  {
    id: 'cd-arrest-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'arrest',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['arrest-custody'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-arrest-status',
          'cd-arrest-details',
        ],
      },
    ],
  },

  {
    id: 'cd-arrest-status-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'arrested',
        },
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'custody',
        },
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'released',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['arrest-custody'],
      },
      {
        type: 'add-questions',
        questionIds: ['cd-arrest-details'],
      },
    ],
  },

  {
    id: 'cd-bail-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'bail',
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'cd-arrest-status',
          'cd-bail-status',
          'cd-bail-details',
        ],
      },
    ],
  },

  {
    id: 'cd-anticipatory-bail-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'not-arrested',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['anticipatory-bail'],
      },
    ],
  },

  {
    id: 'cd-regular-bail-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'arrested',
        },
        {
          questionId: 'cd-arrest-status',
          operator: 'equals',
          value: 'custody',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['regular-bail'],
      },
    ],
  },

  {
    id: 'cd-investigation-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'investigation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-investigation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-investigation-status',
          'cd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'cd-trial-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'trial',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-trial', 'existing-criminal-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-existing-case',
          'cd-case-details',
          'cd-court-details',
        ],
      },
    ],
  },

  {
    id: 'cd-appeal-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'appeal',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-appeal'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-existing-case',
          'cd-case-details',
          'cd-court-details',
        ],
      },
    ],
  },

  {
    id: 'cd-quashing-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'quashing',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['quashing-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-fir-registered',
          'cd-fir-details',
          'cd-existing-case',
          'cd-case-details',
        ],
      },
    ],
  },

  {
    id: 'cd-cyber-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'cyber',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['cyber-crime'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-cyber-details',
          'cd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'cd-fraud-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'fraud',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['fraud-cheating'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-fraud-details',
          'cd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'cd-threat-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'threats',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-threats'],
      },
      {
        type: 'add-questions',
        questionIds: ['cd-threat-details'],
      },
    ],
  },

  {
    id: 'cd-assault-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'assault',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-assault'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-assault-details',
          'cd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'cd-domestic-violence-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'domestic-violence',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-domestic-violence'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-domestic-violence-details',
          'cd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'cd-notice-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-matter-type',
          operator: 'contains',
          value: 'notice',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-notice-received',
          'cd-notice-details',
        ],
      },
    ],
  },

  {
    id: 'cd-existing-case-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['existing-criminal-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'cd-case-details',
          'cd-court-details',
        ],
      },
    ],
  },

  {
    id: 'cd-deadline-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['criminal-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: ['cd-deadline-details'],
      },
    ],
  },

  {
    id: 'cd-immediate-safety-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-immediate-safety',
          operator: 'equals',
          value: 'safety-concern',
        },
        {
          questionId: 'cd-immediate-safety',
          operator: 'equals',
          value: 'immediate-danger',
        },
        {
          questionId: 'cd-immediate-safety',
          operator: 'equals',
          value: 'arrest-risk',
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
];

export default criminalDefenseBranches;