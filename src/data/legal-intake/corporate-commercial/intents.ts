import type { LegalIntentDefinition } from '@/types/legal-intake';

export const corporateCommercialIntents: LegalIntentDefinition[] = [
  {
    id: 'commercial-contract',
    practiceAreaId: 'corporate-commercial',
    name: 'Commercial Contract',
    description:
      'Client seeks assistance concerning preparation, review, interpretation, performance, or enforcement of a commercial contract.',
  },
  {
    id: 'contract-drafting',
    practiceAreaId: 'corporate-commercial',
    name: 'Contract Drafting',
    description:
      'Client seeks assistance with drafting a business or commercial agreement.',
  },
  {
    id: 'contract-review',
    practiceAreaId: 'corporate-commercial',
    name: 'Contract Review',
    description:
      'Client seeks assistance reviewing contractual terms, obligations, risks, or proposed amendments.',
  },
  {
    id: 'breach-of-contract',
    practiceAreaId: 'corporate-commercial',
    name: 'Breach of Contract',
    description:
      'Client reports that another party allegedly failed to perform contractual obligations.',
  },
  {
    id: 'commercial-dispute',
    practiceAreaId: 'corporate-commercial',
    name: 'Commercial Dispute',
    description:
      'Client reports a business or commercial dispute with another person or entity.',
  },
  {
    id: 'money-recovery-business',
    practiceAreaId: 'corporate-commercial',
    name: 'Business Money Recovery',
    description:
      'Client seeks assistance concerning recovery of money allegedly due in a business or commercial transaction.',
  },
  {
    id: 'partnership-dispute',
    practiceAreaId: 'corporate-commercial',
    name: 'Partnership Dispute',
    description:
      'Client reports a dispute involving business partners, partnership rights, obligations, accounts, or dissolution.',
  },
  {
    id: 'shareholder-dispute',
    practiceAreaId: 'corporate-commercial',
    name: 'Shareholder Dispute',
    description:
      'Client reports a dispute involving shareholders, ownership interests, management, voting, or company affairs.',
  },
  {
    id: 'company-management',
    practiceAreaId: 'corporate-commercial',
    name: 'Company Management Matter',
    description:
      'Client seeks assistance concerning corporate management, governance, resolutions, or internal company matters.',
  },
  {
    id: 'business-formation',
    practiceAreaId: 'corporate-commercial',
    name: 'Business Formation',
    description:
      'Client seeks assistance concerning establishment or structuring of a business or commercial entity.',
  },
  {
    id: 'business-restructuring',
    practiceAreaId: 'corporate-commercial',
    name: 'Business Restructuring',
    description:
      'Client seeks assistance concerning restructuring, reorganization, ownership changes, or related business arrangements.',
  },
  {
    id: 'employment-commercial',
    practiceAreaId: 'corporate-commercial',
    name: 'Employment / Business Employment Matter',
    description:
      'Client reports a legal matter concerning employees, employment agreements, workplace obligations, or business employment documentation.',
  },
  {
    id: 'vendor-supplier-dispute',
    practiceAreaId: 'corporate-commercial',
    name: 'Vendor or Supplier Dispute',
    description:
      'Client reports a dispute involving a vendor, supplier, service provider, or commercial partner.',
  },
  {
    id: 'customer-commercial-dispute',
    practiceAreaId: 'corporate-commercial',
    name: 'Customer Commercial Dispute',
    description:
      'Client reports a dispute with a customer or client concerning goods, services, payments, or contractual obligations.',
  },
  {
    id: 'intellectual-property-business',
    practiceAreaId: 'corporate-commercial',
    name: 'Business Intellectual Property Matter',
    description:
      'Client seeks assistance concerning intellectual property used or affected in a business context.',
  },
  {
    id: 'business-notice',
    practiceAreaId: 'corporate-commercial',
    name: 'Commercial Legal Notice',
    description:
      'Client has sent or received a legal notice concerning a business or commercial matter.',
  },
  {
    id: 'business-litigation',
    practiceAreaId: 'corporate-commercial',
    name: 'Commercial Litigation',
    description:
      'Client reports an existing or anticipated court proceeding arising from a business or commercial matter.',
  },
  {
    id: 'regulatory-compliance',
    practiceAreaId: 'corporate-commercial',
    name: 'Regulatory Compliance',
    description:
      'Client seeks assistance concerning business-related regulatory obligations, compliance requirements, or notices.',
  },
  {
    id: 'business-documentation',
    practiceAreaId: 'corporate-commercial',
    name: 'Business Documentation',
    description:
      'Client seeks assistance preparing or reviewing business documents, agreements, declarations, or related records.',
  },
  {
    id: 'commercial-deadline',
    practiceAreaId: 'corporate-commercial',
    name: 'Commercial Deadline or Urgent Matter',
    description:
      'Client reports an upcoming contractual, regulatory, court, notice, payment, or other business deadline.',
  },
];

export default corporateCommercialIntents;