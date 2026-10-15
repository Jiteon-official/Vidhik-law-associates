import type { BranchDefinition } from '@/types/legal-intake';

export const willDocumentationBranches: BranchDefinition[] = [
  {
    id: 'wd-matter-will-drafting',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-drafting',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-drafting'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-testator-status',
          'wd-beneficiaries',
          'wd-assets',
          'wd-property-details',
          'wd-bank-financial-assets',
          'wd-business-assets',
          'wd-family-details',
          'wd-executor-details',
          'wd-guardian-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-will-review',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-review',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-review'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-testator-status',
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-beneficiaries',
          'wd-assets',
          'wd-family-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-will-modification',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-modification',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-modification'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-beneficiaries',
          'wd-assets',
          'wd-family-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-will-execution',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-execution',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-execution'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-registration-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-will-revocation',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-revocation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-revocation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-will-dispute',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'will-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['will-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-dispute-details',
          'wd-beneficiaries',
          'wd-assets',
          'wd-family-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-inheritance',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'inheritance-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['inheritance-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-family-details',
          'wd-inheritance-details',
          'wd-assets',
          'wd-property-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-family-settlement',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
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
          'wd-family-details',
          'wd-family-settlement-details',
          'wd-assets',
          'wd-property-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-partition',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'partition-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['partition-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-family-details',
          'wd-partition-details',
          'wd-assets',
          'wd-property-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-gift-deed',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'gift-deed',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['gift-deed'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-gift-deed-details',
          'wd-property-details',
          'wd-assets',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-poa',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'power-of-attorney',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['power-of-attorney'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-power-of-attorney-details',
          'wd-person-or-party-involved',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-affidavit',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'affidavit-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['affidavit-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-affidavit-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-agreement',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'agreement-drafting',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['agreement-drafting'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-agreement-details',
          'wd-existing-document',
          'wd-document-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-document-review',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'legal-document-review',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['legal-document-review'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-succession',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'succession-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['succession-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-family-details',
          'wd-inheritance-details',
          'wd-assets',
          'wd-property-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-estate',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'estate-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['estate-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-family-details',
          'wd-assets',
          'wd-property-details',
          'wd-bank-financial-assets',
          'wd-business-assets',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-registration',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'registration-documentation',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['registration-documentation'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-details',
          'wd-registration-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-matter-document-dispute',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-matter-type',
          operator: 'equals',
          value: 'documentation-dispute',
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['documentation-dispute'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-existing-document',
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
          'wd-dispute-details',
          'wd-evidence-available',
        ],
      },
    ],
  },

  {
    id: 'wd-existing-document-follow-up',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-existing-document',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'add-questions',
        questionIds: [
          'wd-document-type',
          'wd-document-date',
          'wd-document-details',
        ],
      },
    ],
  },

  {
    id: 'wd-deadline-follow-up',
    when: {
      match: 'all',
      conditions: [
        {
          questionId: 'wd-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
    actions: [
      {
        type: 'select-intents',
        intentIds: ['documentation-deadline'],
      },
      {
        type: 'add-questions',
        questionIds: [
          'wd-deadline-date',
          'wd-deadline-details',
        ],
      },
    ],
  },
];

export default willDocumentationBranches;