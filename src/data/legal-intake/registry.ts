import type {
  PracticeAreaDefinition,
  PracticeAreaId,
} from '@/types/legal-intake';

export const practiceAreas: PracticeAreaDefinition[] = [
  {
    id: 'women-child-rights',
    name: 'Women & Child Rights Law',
    description:
      'Legal matters involving women’s rights, domestic abuse, child protection, harassment, maintenance, and related family safety concerns.',
  },
  {
    id: 'divorce-matrimonial',
    name: 'Divorce & Matrimonial Disputes',
    description:
      'Matrimonial matters including divorce, separation, maintenance, marital disputes, cruelty, and related proceedings.',
  },
  {
    id: 'child-custody-family',
    name: 'Child Custody & Family Matters',
    description:
      'Family matters involving child custody, guardianship, visitation, parenting disputes, and related family proceedings.',
  },
  {
    id: 'civil-litigation',
    name: 'Civil Litigation',
    description:
      'Civil disputes involving money recovery, contracts, injunctions, declarations, partition, possession, and related litigation.',
  },
  {
    id: 'criminal-defense',
    name: 'Criminal Defense & Litigation',
    description:
      'Criminal matters involving complaints, FIRs, arrest concerns, bail, investigation, trial, and criminal proceedings.',
  },
  {
    id: 'property-landlord-tenant',
    name: 'Property, Landlord & Tenant Matters',
    description:
      'Property and tenancy matters involving ownership, possession, partition, encroachment, rent, eviction, and related disputes.',
  },
  {
    id: 'corporate-commercial',
    name: 'Corporate & Commercial Law',
    description:
      'Business and commercial matters involving contracts, commercial disputes, partnerships, payments, employment, and business documentation.',
  },
  {
    id: 'tribunal-regulatory',
    name: 'Tribunal & Regulatory Matters',
    description:
      'Matters involving tribunals, regulatory authorities, government departments, notices, orders, and administrative proceedings.',
  },
  {
    id: 'will-documentation',
    name: 'Will Drafting & Documentation',
    description:
      'Legal documentation matters involving wills, agreements, affidavits, powers of attorney, family settlements, and related documents.',
  },
];

export const practiceAreaRegistry: Record<
  PracticeAreaId,
  PracticeAreaDefinition
> = practiceAreas.reduce(
  (registry, practiceArea) => {
    registry[practiceArea.id] = practiceArea;
    return registry;
  },
  {} as Record<PracticeAreaId, PracticeAreaDefinition>
);

export function getPracticeAreaDefinition(
  id: PracticeAreaId
): PracticeAreaDefinition {
  return practiceAreaRegistry[id];
}