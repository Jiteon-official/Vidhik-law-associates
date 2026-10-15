import type { QuestionDefinition } from '@/types/legal-intake';

export const divorceMatrimonialQuestions: QuestionDefinition[] = [
  {
    id: 'dm-initial-description',
    informationGoal:
      'Understand the client’s initial description of the matrimonial concern.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-marriage-date',
    informationGoal:
      'Establish the date or approximate date of marriage.',
    clientPrompt: "What date was date or approximate date of marriage?",
    responseType: 'date',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-marriage-location',
    informationGoal:
      'Identify where the marriage took place.',
    clientPrompt: "Where the marriage took place?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-current-status',
    informationGoal:
      'Understand the current living and relationship status of the spouses.',
    clientPrompt: "Who was involved in current living and relationship status of the spouses?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    options: [
      {
        id: 'living-together',
        label: 'Living together',
        value: 'living-together',
      },
      {
        id: 'living-separately',
        label: 'Living separately',
        value: 'living-separately',
      },
      {
        id: 'spouse-left',
        label: 'Spouse has left the shared home',
        value: 'spouse-left',
      },
      {
        id: 'client-left',
        label: 'I have left the shared home',
        value: 'client-left',
      },
      {
        id: 'unknown',
        label: 'Not sure / Other',
        value: 'unknown',
      },
    ],
  },
  {
    id: 'dm-dispute-type',
    informationGoal:
      'Identify the main types of matrimonial concerns reported by the client.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'multiple-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    options: [
      {
        id: 'divorce',
        label: 'Divorce',
        value: 'divorce',
      },
      {
        id: 'separation',
        label: 'Separation',
        value: 'separation',
      },
      {
        id: 'cruelty',
        label: 'Cruelty or abuse',
        value: 'cruelty',
      },
      {
        id: 'desertion',
        label: 'Desertion or abandonment',
        value: 'desertion',
      },
      {
        id: 'maintenance',
        label: 'Maintenance or alimony',
        value: 'maintenance',
      },
      {
        id: 'domestic-violence',
        label: 'Domestic violence',
        value: 'domestic-violence',
      },
      {
        id: 'dowry',
        label: 'Dowry-related concern',
        value: 'dowry',
      },
      {
        id: 'child',
        label: 'Child-related dispute',
        value: 'child',
      },
      {
        id: 'notice',
        label: 'Legal notice',
        value: 'notice',
      },
      {
        id: 'existing-case',
        label: 'Existing legal case',
        value: 'existing-case',
      },
      {
        id: 'other',
        label: 'Other matrimonial concern',
        value: 'other',
      },
    ],
  },
  {
    id: 'dm-divorce-type',
    informationGoal:
      'Determine whether the client is considering mutual or contested divorce.',
    clientPrompt: "Are you considering a mutual or contested divorce?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['mutual-divorce', 'contested-divorce'],
    options: [
      {
        id: 'mutual',
        label: 'Mutual consent',
        value: 'mutual',
      },
      {
        id: 'contested',
        label: 'Contested',
        value: 'contested',
      },
      {
        id: 'not-sure',
        label: 'Not sure',
        value: 'not-sure',
      },
    ],
  },
  {
    id: 'dm-divorce-discussed',
    informationGoal:
      'Determine whether divorce has already been discussed between the spouses.',
    clientPrompt: "Have you and your spouse discussed divorce?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['mutual-divorce', 'contested-divorce'],
  },
  {
    id: 'dm-spouse-agreement',
    informationGoal:
      'Understand whether the spouse currently agrees with the proposed divorce.',
    clientPrompt: "Does your spouse currently agree with the proposed divorce?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['mutual-divorce', 'contested-divorce'],
    options: [
      {
        id: 'agrees',
        label: 'Spouse agrees',
        value: 'agrees',
      },
      {
        id: 'does-not-agree',
        label: 'Spouse does not agree',
        value: 'does-not-agree',
      },
      {
        id: 'unclear',
        label: 'Not clear',
        value: 'unclear',
      },
    ],
  },
  {
    id: 'dm-separation-duration',
    informationGoal:
      'Establish the approximate duration of the current separation.',
    clientPrompt: "Please tell us about approximate duration of the current separation.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['desertion', 'judicial-separation'],
  },
  {
    id: 'dm-separation-reason',
    informationGoal:
      'Capture the client’s description of why the spouses are living separately.',
    clientPrompt: "Please tell us about your description of why the spouses are living separately.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['desertion', 'judicial-separation'],
  },
  {
    id: 'dm-cruelty-type',
    informationGoal:
      'Identify the types of conduct the client describes as cruelty or abuse.',
    clientPrompt: "Please tell us about types of conduct you describes as cruelty or abuse.",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['cruelty'],
    options: [
      {
        id: 'physical',
        label: 'Physical harm',
        value: 'physical',
      },
      {
        id: 'emotional',
        label: 'Emotional or verbal abuse',
        value: 'emotional',
      },
      {
        id: 'financial',
        label: 'Financial control or deprivation',
        value: 'financial',
      },
      {
        id: 'threats',
        label: 'Threats or intimidation',
        value: 'threats',
      },
      {
        id: 'sexual',
        label: 'Sexual misconduct or abuse',
        value: 'sexual',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },
  {
    id: 'dm-cruelty-details',
    informationGoal:
      'Capture the client’s description of the reported cruelty or abuse.',
    clientPrompt: "Please describe the cruelty or abuse.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['cruelty'],
  },
  {
    id: 'dm-dowry-concern',
    informationGoal:
      'Determine whether a dowry-related demand or harassment is reported.',
    clientPrompt: "Does this matter involve a dowry-related demand or harassment?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['dowry-harassment'],
  },
  {
    id: 'dm-dowry-details',
    informationGoal:
      'Capture the client’s description of the dowry-related concern.',
    clientPrompt: "Please describe the dowry-related concern.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['dowry-harassment'],
  },
  {
    id: 'dm-maintenance-needed',
    informationGoal:
      'Determine whether the client is seeking or responding to a maintenance or alimony issue.',
    clientPrompt: "Are you seeking or responding to a maintenance or alimony request?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['maintenance-alimony'],
  },
  {
    id: 'dm-maintenance-context',
    informationGoal:
      'Understand the basic financial support context reported by the client.',
    clientPrompt: "Please tell us about financial support context by you.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['maintenance-alimony'],
  },
  {
    id: 'dm-income-information',
    informationGoal:
      'Capture broad income information relevant to the financial support dispute.',
    clientPrompt: "Please tell us about broad income information to the financial support dispute.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['maintenance-alimony'],
  },
  {
    id: 'dm-children-involved',
    informationGoal:
      'Determine whether children are involved in the matrimonial matter.',
    clientPrompt: "Are children involved in this matter?",
    responseType: 'boolean',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-child-count',
    informationGoal:
      'Identify the number of children involved.',
    clientPrompt: "Please tell us about number of children involved.",
    responseType: 'number',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['child-related-matrimonial-dispute'],
    validation: {
      min: 1,
      max: 20,
    },
  },
  {
    id: 'dm-child-residence',
    informationGoal:
      'Determine where the children currently live.',
    clientPrompt: "Where the children currently live?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['child-related-matrimonial-dispute'],
  },
  {
    id: 'dm-child-dispute',
    informationGoal:
      'Understand the nature of the reported child-related dispute.',
    clientPrompt: "Please describe the disagreement involving the child.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['child-related-matrimonial-dispute'],
  },
  {
    id: 'dm-domestic-violence',
    informationGoal:
      'Determine whether domestic violence is reported as part of the matrimonial matter.',
    clientPrompt: "Does this matter involve domestic violence?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['domestic-violence'],
  },
  {
    id: 'dm-safety-status',
    informationGoal:
      'Determine whether the client currently has a safety concern.',
    clientPrompt: "Do you have any safety concerns right now?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    options: [
      {
        id: 'safe',
        label: 'I am currently safe',
        value: 'safe',
      },
      {
        id: 'concern',
        label: 'I have safety concerns',
        value: 'concern',
      },
      {
        id: 'immediate-danger',
        label: 'I believe I may be in immediate danger',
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
    id: 'dm-police-complaint',
    informationGoal:
      'Determine whether a police complaint or FIR is connected with the matter.',
    clientPrompt: "Has a police complaint or FIR been made or registered?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-police-details',
    informationGoal:
      'Capture basic details of any reported police complaint or FIR.',
    clientPrompt: "Please share any details you know about the complaint or FIR.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-existing-case',
    informationGoal:
      'Determine whether a court, family, police, mediation, or other legal proceeding already exists.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['existing-matrimonial-proceeding'],
  },
  {
    id: 'dm-case-details',
    informationGoal:
      'Capture basic information about an existing matrimonial proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['existing-matrimonial-proceeding'],
  },
  {
    id: 'dm-legal-notice',
    informationGoal:
      'Determine whether a legal notice has been sent or received.',
    clientPrompt: "Has a legal notice been sent or received?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'dm-notice-details',
    informationGoal:
      'Capture basic details of the legal notice.',
    clientPrompt: "Please share any details you know about the legal notice.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
    intentIds: ['legal-notice'],
  },
  {
    id: 'dm-evidence-available',
    informationGoal:
      'Determine whether supporting documents or evidence are available.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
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
        id: 'audio',
        label: 'Audio recordings',
        value: 'audio',
      },
      {
        id: 'video',
        label: 'Videos',
        value: 'video',
      },
      {
        id: 'medical',
        label: 'Medical records',
        value: 'medical',
      },
      {
        id: 'financial',
        label: 'Financial records',
        value: 'financial',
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
        id: 'notice',
        label: 'Legal notices',
        value: 'notice',
      },
      {
        id: 'marriage',
        label: 'Marriage-related documents',
        value: 'marriage',
      },
      {
        id: 'other',
        label: 'Other documents',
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
    id: 'dm-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming hearing, notice deadline, or other time-sensitive event.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-deadline-details',
    informationGoal:
      'Capture the relevant upcoming hearing, deadline, or time-sensitive event.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
  {
    id: 'dm-immediate-danger-check', informationGoal: 'Check whether the client is in immediate danger.', clientPrompt: 'Are you in immediate danger right now?',
    responseType: 'single-choice', required: true, sensitive: true, practiceAreaIds: ['divorce-matrimonial'],
    options: [
      { id: 'yes', label: 'Yes', value: 'yes' },
      { id: 'no', label: 'No', value: 'no' },
      { id: 'unsure', label: "I'm not sure", value: 'unsure' },
    ],
    showWhen: { match: 'any', conditions: [
      { questionId: 'dm-safety-status', operator: 'equals', value: 'concern' },
      { questionId: 'dm-safety-status', operator: 'equals', value: 'immediate-danger' },
    ] },
  },
  {
    id: 'dm-client-objective',
    informationGoal:
      'Understand what assistance the client is seeking from the advocate.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['divorce-matrimonial'],
  },
];

export default divorceMatrimonialQuestions;