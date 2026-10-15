import type { BranchDefinition } from '@/types/legal-intake';

export const womenChildRightsBranches: BranchDefinition[] = [
  {
    id: 'wcr-physical-assault-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'physical',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['physical-assault', 'domestic-violence'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-injury',
          'wcr-medical-treatment',
          'wcr-medical-record',
        ],
      },
    ],
  },

  {
    id: 'wcr-domestic-violence-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'physical',
        },
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'emotional',
        },
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'financial',
        },
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'dowry',
        },
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'threats',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['domestic-violence'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-current-residence',
          'wcr-repeated-incident',
        ],
      },
    ],
  },

  {
    id: 'wcr-child-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-children-involved',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-safety', 'child-protection'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-child-count',
          'wcr-child-safety',
          'wcr-child-harmed',
        ],
      },
    ],
  },

  {
    id: 'wcr-dowry-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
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
          'wcr-dowry-demand',
          'wcr-dowry-details',
        ],
      },
    ],
  },

  {
    id: 'wcr-financial-abuse-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'financial',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['economic-abuse', 'maintenance-support'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-financial-control',
          'wcr-financial-details',
        ],
      },
    ],
  },

  {
    id: 'wcr-threat-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'threats',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['threats-intimidation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-threats',
          'wcr-threat-details',
        ],
      },
    ],
  },

  {
    id: 'wcr-residence-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-incident-type',
          operator: 'contains',
          value: 'residence',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['residence-protection'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-current-residence',
        ],
      },
    ],
  },

  {
    id: 'wcr-police-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-police-complaint',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['police-complaint'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-police-details',
        ],
      },
    ],
  },

  {
    id: 'wcr-existing-proceeding-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-court-proceeding',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['legal-proceeding'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wcr-proceeding-details',
        ],
      },
    ],
  },

  {
    id: 'wcr-safety-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-current-safety',
          operator: 'equals',
          value: 'concern',
        },
        {
          questionId: 'wcr-current-safety',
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
    id: 'wcr-child-safety-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-child-safety',
          operator: 'equals',
          value: 'concern',
        },
        {
          questionId: 'wcr-child-safety',
          operator: 'equals',
          value: 'immediate-danger',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['child-safety', 'immediate-safety-risk'],
      },
    ],
  },

  {
    id: 'wcr-evidence-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-evidence-available',
          operator: 'exists',
        },
      ],
    },
    actions: [],
  },

  {
    id: 'wcr-deadline-branch',
    when: {
      match: 'any',
      conditions: [
        {
          questionId: 'wcr-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'wcr-deadline-details',
        ],
      },
    ],
  },
];

export default womenChildRightsBranches;