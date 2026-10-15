import type { LegalIntentDefinition } from '@/types/legal-intake';

export const criminalDefenseIntents: LegalIntentDefinition[] = [
  {
    id: 'criminal-complaint',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Complaint',
    description:
      'Client reports a criminal complaint, allegation, or complaint-related concern.',
  },
  {
    id: 'fir-related',
    practiceAreaId: 'criminal-defense',
    name: 'FIR Related Matter',
    description:
      'Client reports an FIR has been registered or is concerned about an FIR.',
  },
  {
    id: 'anticipatory-bail',
    practiceAreaId: 'criminal-defense',
    name: 'Anticipatory Bail',
    description:
      'Client reports concern about possible arrest and seeks assistance concerning anticipatory bail.',
  },
  {
    id: 'regular-bail',
    practiceAreaId: 'criminal-defense',
    name: 'Regular Bail',
    description:
      'Client reports an arrest or custody-related matter and seeks assistance concerning regular bail.',
  },
  {
    id: 'arrest-custody',
    practiceAreaId: 'criminal-defense',
    name: 'Arrest or Custody',
    description:
      'Client reports an arrest, detention, custody, or immediate criminal-process concern.',
  },
  {
    id: 'criminal-investigation',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Investigation',
    description:
      'Client reports an ongoing police investigation, inquiry, questioning, or evidence-related concern.',
  },
  {
    id: 'criminal-trial',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Trial',
    description:
      'Client reports an ongoing criminal court proceeding or trial.',
  },
  {
    id: 'criminal-appeal',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Appeal',
    description:
      'Client reports a need concerning an appeal or challenge to an existing criminal court order or judgment.',
  },
  {
    id: 'quashing-proceeding',
    practiceAreaId: 'criminal-defense',
    name: 'Quashing or Criminal Proceeding Challenge',
    description:
      'Client seeks assistance concerning a challenge to a criminal complaint, FIR, or related proceeding.',
  },
  {
    id: 'cyber-crime',
    practiceAreaId: 'criminal-defense',
    name: 'Cyber Crime Matter',
    description:
      'Client reports a criminal matter involving online activity, digital communications, accounts, or electronic transactions.',
  },
  {
    id: 'fraud-cheating',
    practiceAreaId: 'criminal-defense',
    name: 'Fraud or Cheating Allegation',
    description:
      'Client reports an allegation involving fraud, cheating, deception, or related conduct.',
  },
  {
    id: 'criminal-threats',
    practiceAreaId: 'criminal-defense',
    name: 'Threats or Intimidation',
    description:
      'Client reports threats, intimidation, coercion, or related criminal concerns.',
  },
  {
    id: 'criminal-assault',
    practiceAreaId: 'criminal-defense',
    name: 'Assault or Physical Harm',
    description:
      'Client reports an allegation or incident involving physical assault or harm.',
  },
  {
    id: 'criminal-domestic-violence',
    practiceAreaId: 'criminal-defense',
    name: 'Domestic Violence Related Criminal Matter',
    description:
      'Client reports a criminal matter involving alleged domestic violence or related conduct.',
  },
  {
    id: 'criminal-documentation',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Documentation or Notice',
    description:
      'Client reports receiving or sending a police notice, summons, legal notice, or other criminal-process document.',
  },
  {
    id: 'existing-criminal-proceeding',
    practiceAreaId: 'criminal-defense',
    name: 'Existing Criminal Proceeding',
    description:
      'Client reports an existing criminal court, police, or investigation proceeding.',
  },
  {
    id: 'immediate-safety-risk',
    practiceAreaId: 'criminal-defense',
    name: 'Immediate Safety or Arrest Risk',
    description:
      'Client reports an immediate or imminent safety, arrest, detention, or violence-related concern.',
  },
  {
    id: 'criminal-deadline',
    practiceAreaId: 'criminal-defense',
    name: 'Criminal Deadline or Urgent Hearing',
    description:
      'Client reports an upcoming criminal hearing, filing deadline, notice deadline, or other time-sensitive event.',
  },
];

export default criminalDefenseIntents;