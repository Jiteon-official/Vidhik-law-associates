import type { QuestionDefinition } from '@/types/legal-intake';

export const criminalDefenseQuestions: QuestionDefinition[] = [
  {
    id: 'cd-initial-description',
    informationGoal:
      'Understand the client’s own description of the criminal matter.',
    clientPrompt: "Please briefly tell us what happened.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      minLength: 10,
      maxLength: 3000,
    },
  },

  {
    id: 'cd-person-or-party-involved',
    informationGoal:
      'Identify the persons, organizations, or authorities involved.',
    clientPrompt: "Who was involved? Please include people, organizations, or authorities if you know them.",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2000,
    },
  },

  {
    id: 'cd-matter-type',
    informationGoal:
      'Identify the main type of criminal matter reported by the client.',
    clientPrompt: "Which option best describes your matter?",
    responseType: 'multiple-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'complaint',
        label: 'Criminal complaint',
        value: 'complaint',
      },
      {
        id: 'fir',
        label: 'FIR',
        value: 'fir',
      },
      {
        id: 'arrest',
        label: 'Arrest / custody',
        value: 'arrest',
      },
      {
        id: 'bail',
        label: 'Bail',
        value: 'bail',
      },
      {
        id: 'investigation',
        label: 'Police investigation / inquiry',
        value: 'investigation',
      },
      {
        id: 'trial',
        label: 'Criminal court case / trial',
        value: 'trial',
      },
      {
        id: 'appeal',
        label: 'Criminal appeal',
        value: 'appeal',
      },
      {
        id: 'quashing',
        label: 'Challenge / quashing of proceeding',
        value: 'quashing',
      },
      {
        id: 'cyber',
        label: 'Cyber crime',
        value: 'cyber',
      },
      {
        id: 'fraud',
        label: 'Fraud / cheating',
        value: 'fraud',
      },
      {
        id: 'threats',
        label: 'Threats / intimidation',
        value: 'threats',
      },
      {
        id: 'assault',
        label: 'Assault / physical harm',
        value: 'assault',
      },
      {
        id: 'domestic-violence',
        label: 'Domestic violence related matter',
        value: 'domestic-violence',
      },
      {
        id: 'notice',
        label: 'Police notice / summons / legal document',
        value: 'notice',
      },
      {
        id: 'other',
        label: 'Other criminal matter',
        value: 'other',
      },
    ],
  },

  {
    id: 'cd-incident-date',
    informationGoal:
      'Understand when the reported incident or relevant event occurred.',
    clientPrompt: "When did this happen?",
    responseType: 'date',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
  },

  {
    id: 'cd-incident-location',
    informationGoal:
      'Identify where the reported incident or relevant event occurred.',
    clientPrompt: "Where the incident or event occurred?",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 1000,
    },
  },

  {
    id: 'cd-client-role',
    informationGoal:
      'Understand whether the client is reporting an allegation against them, an allegation made by them, or another role.',
    clientPrompt: "Which option best describes your role in this matter?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'accused',
        label: 'I am the person accused / named',
        value: 'accused',
      },
      {
        id: 'complainant',
        label: 'I am the complainant / affected person',
        value: 'complainant',
      },
      {
        id: 'victim-family',
        label: 'I am a family member / representative of the affected person',
        value: 'victim-family',
      },
      {
        id: 'witness',
        label: 'I am a witness or other involved person',
        value: 'witness',
      },
      {
        id: 'other',
        label: 'Other',
        value: 'other',
      },
    ],
  },

  {
    id: 'cd-allegation-summary',
    informationGoal:
      'Capture the client-reported allegation or criminal event in their own words.',
    clientPrompt: "Please tell us about allegation or criminal event in their own words.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 4000,
    },
  },

  {
    id: 'cd-fir-registered',
    informationGoal:
      'Determine whether an FIR has been registered.',
    clientPrompt: "Has anyone made a police complaint or FIR about this matter yet?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
  },

  {
    id: 'cd-complaint-direction',
    informationGoal: 'Clarify who made the complaint and whether an FIR was registered.',
    clientPrompt: 'Which best describes the police complaint or FIR?',
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      { id: 'complaint-by-client', label: 'I made a police complaint, but I do not know of an FIR', value: 'complaint-by-client' },
      { id: 'fir-by-client', label: 'An FIR was registered on my complaint', value: 'fir-by-client' },
      { id: 'against-client', label: 'A complaint or FIR was made against me', value: 'against-client' },
      { id: 'other-person', label: 'A complaint or FIR was made by or against someone else', value: 'other-person' },
      { id: 'unsure', label: 'I am not sure', value: 'unsure' },
    ],
    showWhen: { match: 'all', conditions: [
      { questionId: 'cd-fir-registered', operator: 'equals', value: true },
    ] },
  },  {
    id: 'cd-fir-details',
    informationGoal:
      'Capture available FIR information such as police station, number, date, and sections if known.',
    clientPrompt: "Please share any details you know about the complaint or FIR.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
    showWhen: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-fir-registered',
          operator: 'equals',
          value: true,
        },
      ],
    },
  },

  {
    id: 'cd-police-station',
    informationGoal:
      'Identify the police station involved in the reported matter.',
    clientPrompt: "Please tell us about police station involved in the matter.",
    responseType: 'short-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 500,
    },
    showWhen: { match: 'all', conditions: [
      { questionId: 'cd-fir-registered', operator: 'equals', value: true },
    ] },
  },

  {
    id: 'cd-arrest-status',
    informationGoal:
      'Determine whether the client or another relevant person has been arrested or is currently in custody.',
    clientPrompt: "Has anyone been arrested or taken into custody?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'not-arrested',
        label: 'Not arrested',
        value: 'not-arrested',
      },
      {
        id: 'arrested',
        label: 'Arrested',
        value: 'arrested',
      },
      {
        id: 'custody',
        label: 'Currently in custody',
        value: 'custody',
      },
      {
        id: 'released',
        label: 'Previously arrested and released',
        value: 'released',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },

  {
    id: 'cd-arrest-details',
    informationGoal:
      'Understand the reported arrest or custody circumstances.',
    clientPrompt: "Please tell us what happened with the arrest or custody.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2500,
    },
    showWhen: {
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
  },

  {
    id: 'cd-bail-status',
    informationGoal:
      'Determine whether bail has already been sought or granted.',
    clientPrompt: "Has bail been requested or granted?",
    responseType: 'single-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'not-applied',
        label: 'Not applied',
        value: 'not-applied',
      },
      {
        id: 'applied',
        label: 'Bail application filed',
        value: 'applied',
      },
      {
        id: 'granted',
        label: 'Bail granted',
        value: 'granted',
      },
      {
        id: 'rejected',
        label: 'Bail rejected',
        value: 'rejected',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },

  {
    id: 'cd-bail-details',
    informationGoal:
      'Capture relevant details of any previous or pending bail proceeding.',
    clientPrompt: "Please tell us about details of any previous or pending bail proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2500,
    },
  },

  {
    id: 'cd-investigation-status',
    informationGoal:
      'Understand the current status of the police investigation or inquiry.',
    clientPrompt: "Please tell us about current status of the police investigation or inquiry.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2500,
    },
  },

  {
    id: 'cd-notice-received',
    informationGoal:
      'Determine whether the client has received a police, court, or legal notice.',
    clientPrompt: "Have you received a police, court, or legal notice?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
  },

  {
    id: 'cd-notice-details',
    informationGoal:
      'Capture the type, date, issuing authority, and relevant contents of the notice.',
    clientPrompt: "What type of notice did you receive, when did you receive it, who sent it, and what does it say?",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
    showWhen: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-notice-received',
          operator: 'equals',
          value: true,
        },
      ],
    },
  },

  {
    id: 'cd-existing-case',
    informationGoal:
      'Determine whether a criminal court proceeding is already pending.',
    clientPrompt: "Is there already a court case or other legal proceeding about this matter?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
  },

  {
    id: 'cd-case-details',
    informationGoal:
      'Capture available information about the existing criminal proceeding.',
    clientPrompt: "Please share any details you know about the case or proceeding.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
    showWhen: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-existing-case',
          operator: 'equals',
          value: true,
        },
      ],
    },
  },

  {
    id: 'cd-court-details',
    informationGoal:
      'Identify the court and available case or proceeding details.',
    clientPrompt: "Please tell us about court and available case or proceeding details.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2000,
    },
  },

  {
    id: 'cd-cyber-details',
    informationGoal:
      'Understand the reported digital or online activity involved in a cyber-related matter.',
    clientPrompt: "Please tell us about digital or online activity involved in a cyber-related matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
  },

  {
    id: 'cd-fraud-details',
    informationGoal:
      'Capture the client-reported circumstances of the alleged fraud or cheating.',
    clientPrompt: "Please tell us about circumstances of the alleged fraud or cheating.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
  },

  {
    id: 'cd-threat-details',
    informationGoal:
      'Understand the reported threats, intimidation, or coercive conduct.',
    clientPrompt: "Please tell us about threats, intimidation, or coercive conduct.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
  },

  {
    id: 'cd-assault-details',
    informationGoal:
      'Understand the reported physical assault or harm and relevant circumstances.',
    clientPrompt: "Please briefly describe the assault or injury.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
  },

  {
    id: 'cd-domestic-violence-details',
    informationGoal:
      'Capture the client-reported circumstances of the domestic-violence-related criminal matter.',
    clientPrompt: "Please tell us about circumstances of the domestic-violence-related criminal matter.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 3000,
    },
  },

  {
    id: 'cd-evidence-available',
    informationGoal:
      'Identify documents, communications, recordings, photographs, medical records, or other evidence available to the client.',
    clientPrompt: "Which documents or evidence do you currently have?",
    responseType: 'multiple-choice',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'fir',
        label: 'FIR / police documents',
        value: 'fir',
      },
      {
        id: 'court',
        label: 'Court documents',
        value: 'court',
      },
      {
        id: 'notice',
        label: 'Notice / summons',
        value: 'notice',
      },
      {
        id: 'messages',
        label: 'Messages / emails',
        value: 'messages',
      },
      {
        id: 'photos',
        label: 'Photos',
        value: 'photos',
      },
      {
        id: 'video',
        label: 'Video',
        value: 'video',
      },
      {
        id: 'audio',
        label: 'Audio recording',
        value: 'audio',
      },
      {
        id: 'medical',
        label: 'Medical records',
        value: 'medical',
      },
      {
        id: 'financial',
        label: 'Financial / transaction records',
        value: 'financial',
      },
      {
        id: 'digital',
        label: 'Digital / electronic records',
        value: 'digital',
      },
      {
        id: 'witness',
        label: 'Witness information',
        value: 'witness',
      },
      {
        id: 'other',
        label: 'Other evidence',
        value: 'other',
      },
    ],
  },

  {
    id: 'cd-upcoming-deadline',
    informationGoal:
      'Determine whether there is an upcoming hearing, notice deadline, arrest concern, or other urgent date.',
    clientPrompt: "Do you have an upcoming hearing, deadline, or other important date?",
    responseType: 'boolean',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
  },

  {
    id: 'cd-deadline-details',
    informationGoal:
      'Capture the relevant upcoming date and what action or event is expected.',
    clientPrompt: "Please tell us what is happening and when.",
    responseType: 'long-text',
    required: false,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      maxLength: 2000,
    },
    showWhen: {
      match: 'any',
      conditions: [
        {
          questionId: 'cd-upcoming-deadline',
          operator: 'equals',
          value: true,
        },
      ],
    },
  },

  {
    id: 'cd-immediate-safety',
    informationGoal:
      'Identify any immediate or imminent safety, violence, arrest, detention, or other urgent concern.',
    clientPrompt: "Do you have any safety concerns right now?",
    responseType: 'single-choice',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    options: [
      {
        id: 'no-immediate-risk',
        label: 'No immediate safety concern',
        value: 'no-immediate-risk',
      },
      {
        id: 'safety-concern',
        label: 'There is a safety concern',
        value: 'safety-concern',
      },
      {
        id: 'immediate-danger',
        label: 'Immediate danger',
        value: 'immediate-danger',
      },
      {
        id: 'arrest-risk',
        label: 'Immediate arrest / detention concern',
        value: 'arrest-risk',
      },
      {
        id: 'unknown',
        label: 'Not sure',
        value: 'unknown',
      },
    ],
  },

  {
    id: 'cd-immediate-danger-check', informationGoal: 'Check whether the client is in immediate danger.', clientPrompt: 'Are you in immediate danger right now?',
    responseType: 'single-choice', required: true, sensitive: true, practiceAreaIds: ['criminal-defense'],
    options: [
      { id: 'yes', label: 'Yes', value: 'yes' },
      { id: 'no', label: 'No', value: 'no' },
      { id: 'unsure', label: "I'm not sure", value: 'unsure' },
    ],
    showWhen: { match: 'any', conditions: [
      { questionId: 'cd-immediate-safety', operator: 'equals', value: 'safety-concern' },
      { questionId: 'cd-immediate-safety', operator: 'equals', value: 'immediate-danger' },
      { questionId: 'cd-immediate-safety', operator: 'equals', value: 'arrest-risk' },
    ] },
  },
  {
    id: 'cd-role-clarification', informationGoal: 'Clarify the client’s role when the incident description and selected case role appear inconsistent.',
    clientPrompt: 'I want to make sure I understood correctly. Your description sounds like you were harmed, and you also said you are accused. Are you seeking help as the person harmed, as someone accused, or both?',
    responseType: 'single-choice', required: true, sensitive: true, practiceAreaIds: ['criminal-defense'],
    options: [
      { id: 'harmed', label: 'I was the person harmed', value: 'harmed' },
      { id: 'accused', label: 'I have been named as an accused', value: 'accused' },
      { id: 'both', label: 'Both apply', value: 'both' },
      { id: 'unsure', label: "I'm not sure", value: 'unsure' },
    ],
    showWhen: { match: 'all', conditions: [
      { questionId: 'cd-initial-description', operator: 'contains', value: 'assault' },
      { questionId: 'cd-client-role', operator: 'equals', value: 'accused' },

    ] },
  },
  {
    id: 'cd-client-objective',
    informationGoal:
      'Understand what assistance or outcome the client is seeking from the advocate.',
    clientPrompt: "What would you like help with?",
    responseType: 'long-text',
    required: true,
    sensitive: true,
    practiceAreaIds: ['criminal-defense'],
    validation: {
      minLength: 5,
      maxLength: 2500,
    },
  },
];

export default criminalDefenseQuestions;