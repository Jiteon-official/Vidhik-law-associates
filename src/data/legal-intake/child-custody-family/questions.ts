import type { QuestionDefinition } from '@/types/legal-intake';

export const childCustodyFamilyQuestions: QuestionDefinition[] = [
  {
    id: 'ccf-initial-description',
    informationGoal:
      'Understand the client’s initial description of the child or family concern.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-person-involved',
    informationGoal:
      'Identify the people involved in the reported family or child-related matter.',
    clientPrompt: "Please tell us about people involved in the family or child-related matter.",
    responseType: 'short-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-matter-type',
    informationGoal:
      'Identify the main types of child or family matters reported by the client.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'multiple-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    options: [
      {
        id: 'custody',
        label: 'Child custody',
        value: 'custody',
      },
      {
        id: 'guardianship',
        label: 'Guardianship',
        value: 'guardianship',
      },
      {
        id: 'visitation',
        label: 'Visitation or access',
        value: 'visitation',
      },
      {
        id: 'maintenance',
        label: 'Child maintenance or financial support',
        value: 'maintenance',
      },
      {
        id: 'parenting',
        label: 'Parenting dispute',
        value: 'parenting',
      },
      {
        id: 'family-settlement',
        label: 'Family settlement',
        value: 'family-settlement',
      },
      {
        id: 'adoption',
        label: 'Adoption-related matter',
        value: 'adoption',
      },
      {
        id: 'safety',
        label: 'Child safety or protection',
        value: 'safety',
      },
      {
        id: 'existing-case',
        label: 'Existing legal proceeding',
        value: 'existing-case',
      },
      {
        id: 'notice',
        label: 'Legal notice',
        value: 'notice',
      },
      {
        id: 'other',
        label: 'Other family matter',
        value: 'other',
      },
    ],
  },
  {
    id: 'ccf-child-count',
    informationGoal:
      'Identify the number of children involved in the matter.',
    clientPrompt: "How many children are involved?",
    responseType: 'number',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    validation: {
      min: 1,
      max: 20,
    },
  },
  {
    id: 'ccf-child-ages',
    informationGoal:
      'Capture the ages or approximate ages of the children involved.',
    clientPrompt: "How old is each child? Approximate ages are fine.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-child-current-residence',
    informationGoal:
      'Determine where the child or children currently live.',
    clientPrompt: "Where does the child or children live now?",
    responseType: 'short-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-parent-relationship',
    informationGoal:
      'Understand the relationship between the child’s parents or guardians.',
    clientPrompt: "What is the relationship between the child’s parents or guardians?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    options: [
      {
        id: 'married',
        label: 'Parents are married',
        value: 'married',
      },
      {
        id: 'separated',
        label: 'Parents are separated',
        value: 'separated',
      },
      {
        id: 'divorced',
        label: 'Parents are divorced',
        value: 'divorced',
      },
      {
        id: 'unmarried',
        label: 'Parents are unmarried',
        value: 'unmarried',
      },
      {
        id: 'one-parent',
        label: 'Only one parent is currently involved',
        value: 'one-parent',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },
  {
    id: 'ccf-custody-status',
    informationGoal:
      'Understand the current custody arrangement reported by the client.',
    clientPrompt: "Please tell us about current custody arrangement by you.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-custody'],
    options: [
      {
        id: 'both-parents',
        label: 'Both parents currently share care',
        value: 'both-parents',
      },
      {
        id: 'client',
        label: 'Child is currently with me',
        value: 'client',
      },
      {
        id: 'other-parent',
        label: 'Child is currently with the other parent',
        value: 'other-parent',
      },
      {
        id: 'guardian',
        label: 'Child is currently with another guardian or relative',
        value: 'guardian',
      },
      {
        id: 'unclear',
        label: 'Not clear',
        value: 'unclear',
      },
    ],
  },
  {
    id: 'ccf-custody-dispute',
    informationGoal:
      'Understand the nature of the reported custody dispute.',
    clientPrompt: "Please describe the disagreement about the child’s care or custody.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-custody'],
  },
  {
    id: 'ccf-guardianship-purpose',
    informationGoal:
      'Understand why guardianship assistance is being sought.',
    clientPrompt: "Please tell us about why guardianship assistance is being sought.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['guardianship'],
  },
  {
    id: 'ccf-visitation-current',
    informationGoal:
      'Determine the current visitation or access arrangement.',
    clientPrompt: "Please tell us about current visitation or access arrangement.",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['visitation-access'],
    options: [
      {
        id: 'regular',
        label: 'Regular visitation or contact',
        value: 'regular',
      },
      {
        id: 'limited',
        label: 'Limited visitation or contact',
        value: 'limited',
      },
      {
        id: 'denied',
        label: 'Visitation or contact is being denied',
        value: 'denied',
      },
      {
        id: 'none',
        label: 'No current visitation or contact',
        value: 'none',
      },
      {
        id: 'unclear',
        label: 'Not clear',
        value: 'unclear',
      },
    ],
  },
  {
    id: 'ccf-visitation-dispute',
    informationGoal:
      'Capture the client’s description of the visitation or access dispute.',
    clientPrompt: "Please describe the visitation or access dispute.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['visitation-access'],
  },
  {
    id: 'ccf-maintenance-needed',
    informationGoal:
      'Determine whether child maintenance or financial support is involved.',
    clientPrompt: "Is child maintenance or financial support part of your matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-maintenance'],
  },
  {
    id: 'ccf-maintenance-context',
    informationGoal:
      'Understand the reported child support or maintenance circumstances.',
    clientPrompt: "Please describe the child support or maintenance issue.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-maintenance'],
  },
  {
    id: 'ccf-parenting-dispute',
    informationGoal:
      'Understand the nature of the reported parenting disagreement.',
    clientPrompt: "Please describe the disagreement about parenting arrangements.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['parenting-dispute'],
  },
  {
    id: 'ccf-family-settlement-details',
    informationGoal:
      'Capture the client’s description of the proposed or existing family settlement.',
    clientPrompt: "Please describe the proposed or existing family settlement.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['family-settlement'],
  },
  {
    id: 'ccf-adoption-details',
    informationGoal:
      'Understand the basic nature of the adoption-related matter.',
    clientPrompt: "Please tell us a little about the adoption matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['adoption-related'],
  },
  {
    id: 'ccf-child-safety',
    informationGoal:
      'Determine whether the child is currently exposed to a safety concern.',
    clientPrompt: "Is the child currently safe?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-safety'],
    options: [
      {
        id: 'safe',
        label: 'No immediate safety concern',
        value: 'safe',
      },
      {
        id: 'concern',
        label: 'There is a safety concern',
        value: 'concern',
      },
      {
        id: 'immediate-danger',
        label: 'The child may be in immediate danger',
        value: 'immediate-danger',
      },
      {
        id: 'unknown',
        label: 'I am not sure',
        value: 'unknown',
      },
    ],
  },
  {
    id: 'ccf-child-harm',
    informationGoal:
      'Determine whether the client reports abuse, neglect, violence, threats, or other harm involving the child.',
    clientPrompt: "Has the child experienced abuse, neglect, violence, threats, or other harm?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-safety'],
  },
  {
    id: 'ccf-child-harm-details',
    informationGoal:
      'Capture the client’s description of the reported child safety concern.',
    clientPrompt: "Please describe the child safety concern.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['child-safety'],
  },
  {
    id: 'ccf-existing-case',
    informationGoal:
      'Determine whether an existing court, family, police, mediation, or other legal proceeding exists.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['existing-family-proceeding'],
  },
  {
    id: 'ccf-case-details',
    informationGoal:
      'Capture basic information about an existing family or child-related proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['existing-family-proceeding'],
  },
  {
    id: 'ccf-legal-notice',
    informationGoal:
      'Determine whether a legal notice has been sent or received.',
    clientPrompt: "Has a legal notice been sent or received?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'ccf-notice-details',
    informationGoal:
      'Capture basic details of the legal notice.',
    clientPrompt: "Please share any details you know about the legal notice.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'ccf-police-involvement',
    informationGoal:
      'Determine whether police involvement or a police complaint is connected with the matter.',
    clientPrompt: "Is a police complaint or other police involvement connected with this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-police-details',
    informationGoal:
      'Capture basic details of reported police involvement.',
    clientPrompt: "Please share any details you know about the complaint or FIR.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-evidence-available',
    informationGoal:
      'Determine whether supporting documents or evidence are available.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
    options: [
      {
        id: 'messages',
        label: 'Messages or chats',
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
        id: 'audio',
        label: 'Audio recordings',
        value: 'audio',
      },
      {
        id: 'school',
        label: 'School or education records',
        value: 'school',
      },
      {
        id: 'medical',
        label: 'Medical records',
        value: 'medical',
      },
      {
        id: 'police',
        label: 'Police documents',
        value: 'police',
      },
      {
        id: 'court',
        label: 'Court documents',
        value: 'court',
      },
      {
        id: 'financial',
        label: 'Financial records',
        value: 'financial',
      },
      {
        id: 'notice',
        label: 'Legal notices',
        value: 'notice',
      },
      {
        id: 'other',
        label: 'Other documents or evidence',
        value: 'other',
      },
      {
        id: 'none',
        label: 'No supporting evidence currently available',
        value: 'none',
      },
    ],
  },
  {
    id: 'ccf-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming hearing, notice deadline, or other time-sensitive event.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-deadline-details',
    informationGoal:
      'Capture the relevant upcoming hearing, deadline, or time-sensitive event.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
  {
    id: 'ccf-immediate-danger-check', informationGoal: 'Check whether the child is in immediate danger.', clientPrompt: 'Is the child in immediate danger right now?',
    responseType: 'single-choice', required: true, sensitive: true, practiceAreaIds: ['child-custody-family'],
    options: [
      { id: 'yes', label: 'Yes', value: 'yes' },
      { id: 'no', label: 'No', value: 'no' },
      { id: 'unsure', label: "I'm not sure", value: 'unsure' },
    ],
    showWhen: { match: 'any', conditions: [
      { questionId: 'ccf-child-safety', operator: 'equals', value: 'concern' },
      { questionId: 'ccf-child-safety', operator: 'equals', value: 'immediate-danger' },
    ] },
  },
  {
    id: 'ccf-client-objective',
    informationGoal:
      'Understand what assistance the client is seeking from the advocate.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['child-custody-family'],
  },
];

export default childCustodyFamilyQuestions;