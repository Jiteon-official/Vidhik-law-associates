// src/app/practices/layout.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Practice Areas | Women & Child Specialist, Family & Criminal Defense',
  description: 'Expert legal representation in Delhi for Matrimonial Disputes, Women & Child Rights, Civil Litigation, Criminal Defense, and Corporate Tribunal matters (DRT, CAT, NGT).',
  keywords: [
    'Women & Child Specialist', 'Contested divorce litigation', 'Child support litigation', 
    'Traffic ticket litigation', 'Civil rights litigation', 'DRT CAT NGT lawyer Delhi'
  ],
  alternates: {
    canonical: '/practices',
  },
};

export default function PracticesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}