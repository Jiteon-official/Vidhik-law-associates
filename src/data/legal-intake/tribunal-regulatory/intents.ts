import type { LegalIntentDefinition } from '@/types/legal-intake';

export const tribunalRegulatoryIntents: LegalIntentDefinition[] = [
  {
    id: 'tribunal-proceeding',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Tribunal Proceeding',
    description:
      'Client seeks assistance concerning a matter pending before or intended to be filed before a tribunal.',
  },
  {
    id: 'regulatory-notice',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Notice',
    description:
      'Client has received or is responding to a notice, communication, or direction from a regulatory or government authority.',
  },
  {
    id: 'government-notice',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Government Notice',
    description:
      'Client has received a notice or communication from a government department or public authority.',
  },
  {
    id: 'administrative-order',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Administrative Order',
    description:
      'Client seeks assistance concerning an administrative order, decision, direction, or action by a public authority.',
  },
  {
    id: 'regulatory-compliance',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Compliance',
    description:
      'Client seeks assistance understanding or responding to regulatory or statutory compliance requirements.',
  },
  {
    id: 'regulatory-appeal',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Appeal',
    description:
      'Client seeks assistance challenging or responding to an order or decision through an available appeal or review process.',
  },
  {
    id: 'regulatory-review',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Review',
    description:
      'Client seeks assistance concerning review, reconsideration, or challenge of a regulatory or administrative decision.',
  },
  {
    id: 'licensing-permit',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Licensing / Permit Matter',
    description:
      'Client seeks assistance concerning a license, permit, registration, renewal, suspension, cancellation, or related authority action.',
  },
  {
    id: 'tax-regulatory',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Tax / Revenue Regulatory Matter',
    description:
      'Client seeks assistance concerning a tax, assessment, revenue, demand, recovery, or related regulatory proceeding.',
  },
  {
    id: 'employment-tribunal',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Employment Tribunal Matter',
    description:
      'Client seeks assistance concerning an employment-related dispute or proceeding before a tribunal or authority.',
  },
  {
    id: 'consumer-tribunal',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Consumer Tribunal Matter',
    description:
      'Client seeks assistance concerning a consumer dispute before an appropriate forum, commission, or authority.',
  },
  {
    id: 'company-regulatory',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Company Regulatory Matter',
    description:
      'Client seeks assistance concerning corporate regulatory filings, orders, proceedings, or authority actions.',
  },
  {
    id: 'environmental-regulatory',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Environmental Regulatory Matter',
    description:
      'Client seeks assistance concerning environmental notices, permissions, compliance, or regulatory proceedings.',
  },
  {
    id: 'professional-regulatory',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Professional Regulatory Matter',
    description:
      'Client seeks assistance concerning proceedings, notices, disciplinary actions, or regulatory requirements affecting a professional.',
  },
  {
    id: 'government-decision-challenge',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Government Decision Challenge',
    description:
      'Client seeks assistance concerning a challenge to a decision or action taken by a government or public authority.',
  },
  {
    id: 'existing-tribunal-proceeding',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Existing Tribunal / Regulatory Proceeding',
    description:
      'Client already has a pending proceeding before a tribunal, commission, authority, or regulatory body.',
  },
  {
    id: 'regulatory-documentation',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Documentation',
    description:
      'Client seeks assistance preparing, reviewing, or responding to regulatory or administrative documents.',
  },
  {
    id: 'regulatory-deadline',
    practiceAreaId: 'tribunal-regulatory',
    name: 'Regulatory Deadline / Urgent Matter',
    description:
      'Client reports an upcoming tribunal, regulatory, government, filing, notice, or compliance deadline.',
  },
];

export default tribunalRegulatoryIntents;