'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, Scale, GraduationCap } from 'lucide-react';
import { siteConfig } from '@/config/site';
import OptimizedImage from '@/components/OptimizedImage';

type TeamMember = {
  id: string;
  name: string;
  role: string;
  image?: string;
  education?: string;
  bio?: string;
};

const teamMembers: TeamMember[] = [
  {
    id: 'associate-1',
    name: 'Adv. Aryan Sharma',
    role: 'Senior Associate - Civil Litigation',
    image: '/images/advocates/Adv.%20Aryan%20Sharma.png',
    education: 'LL.B, Delhi University',
  },
  {
    id: 'associate-2',
    name: 'Adv. Neha Singh',
    role: 'Associate - Family Law',
    image: '/images/advocates/neha.png',
    education: 'LL.M, National Law University',
  },
  {
    id: 'consultant-1',
    name: 'Rajeev Verma',
    role: 'Legal Consultant & Researcher',
    image: '/images/advocates/Rajeev%20Verma.png',
    education: 'BA LL.B (Hons)',
  },
  {
    id: 'associate-amit-singh',
    name: 'Amit Singh',
    role: 'Associate Advocate',
    image: '/images/advocates/Young%20Advocate%20in%20a%20Law%20Office%20(1).png',
    bio: 'Supports legal research, case preparation, and client coordination with a clear and organized approach.',
  },
  {
    id: 'associate-santosh-kumar-dhiraj',
    name: 'Santosh Kumar Dhiraj',
    role: 'Associate Advocate',
    image: '/images/advocates/Professional%20Lawyer%20at%20Desk.png',
    bio: 'Assists with legal documentation, matter preparation, and helping clients understand the next steps.',
  },
  {
    id: 'associate-sajhar-khan',
    name: 'Sajhar Khan',
    role: 'Associate Advocate',
    image: '/images/advocates/Indian%20Lawyer%20Reviewing%20Legal%20Documents.png',
    bio: 'Contributes to legal research and case coordination as part of the Vidhik Law Associates team.',
  },
];

export default function PeoplePage() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24 px-6 md:px-[5vw]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
            Our Legal Minds
          </div>
          <h1 className="font-serif text-[clamp(40px,5vw,64px)] font-light text-primary mb-6">
            Meet Our <em className="italic text-secondary font-medium">Experts</em>
          </h1>
          <p className="text-foreground/70 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            A dedicated team of legal professionals committed to delivering strategic, aggressive, and empathetic representation across all courts in Delhi.
          </p>
        </div>

        <div className="bg-white border border-black/5 shadow-2xl p-8 md:p-12 mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-bl-full pointer-events-none" />
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center relative z-10">
            <div className="md:col-span-5 relative aspect-[3/4] group">
              <OptimizedImage
                src="/images/advocates/Rupma.png"
                alt="Adv. Rumpa Dhibar"
                fill
                sizes="(max-width: 767px) 100vw, 42vw"
                fallback="advocate"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                preload
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-secondary transition-all duration-300 group-hover:-bottom-6 group-hover:-left-6" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-secondary transition-all duration-300 group-hover:-top-6 group-hover:-right-6" />
            </div>

            <div className="md:col-span-7 space-y-6">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-primary mb-2">Adv. Rumpa Dhibar</h2>
                <p className="text-secondary font-bold uppercase tracking-widest text-xs">Founder & Principal Advocate</p>
              </div>
              <div className="w-12 h-[2px] bg-secondary" />
              <p className="text-[15px] leading-relaxed text-foreground/80 font-sans">
                As the leading force behind the firm, Adv. Rumpa Dhibar specializes in Women & Child Rights, Matrimonial disputes, and Trial Advocacy. With a formidable presence in the Saket District Court and specialized tribunals, she brings a combination of fierce courtroom strategy and profound empathy for her clients.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 py-4 border-y border-black/5">
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <Scale size={18} className="text-secondary" /> Enrolled with Bar Council
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/80">
                  <GraduationCap size={18} className="text-secondary" /> Specialist in Family & Criminal Law
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <a href="mailto:info@rumpadhibar.com" className="w-10 h-10 bg-primary/5 flex items-center justify-center rounded-full text-primary hover:bg-secondary hover:text-white transition-colors shadow-sm">
                  <Mail size={18} />
                </a>
                <a href={`tel:${siteConfig.phones[0].replace(/\s/g, '')}`} className="w-10 h-10 bg-primary/5 flex items-center justify-center rounded-full text-primary hover:bg-secondary hover:text-white transition-colors shadow-sm">
                  <Phone size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-10 text-center">
            Associates <span className="italic text-secondary">& Senior Associates</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-black/5 p-6 hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative aspect-square mb-6 bg-primary/5 overflow-hidden">
                  {member.image ? (
                    <OptimizedImage
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      fallback="advocate"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary text-4xl font-serif text-secondary">
                      {member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                    </div>
                  )}
                </div>
                <h4 className="font-serif text-xl text-primary mb-1 group-hover:text-secondary transition-colors">
                  {member.name}
                </h4>
                <p className="text-[11px] font-bold uppercase tracking-widest text-foreground/60 mb-4">
                  {member.role}
                </p>
                {member.bio ? (
                  <p className="text-sm text-foreground/70 leading-relaxed">{member.bio}</p>
                ) : (
                  <p className="text-sm text-foreground/70 flex items-center gap-2">
                    <GraduationCap size={16} className="text-secondary" /> {member.education}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center bg-primary/5 py-12 border border-primary/10">
          <h4 className="font-serif text-2xl text-primary mb-4">Want to speak with our experts?</h4>
          <p className="text-sm text-foreground/70 mb-8 max-w-md mx-auto">
            Our legal team is ready to analyze your case and provide actionable strategic advice.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-secondary text-primary font-bold uppercase tracking-widest text-xs hover:bg-[#c09d2e] transition-colors shadow-lg"
          >
            Consult The Team
          </Link>
        </div>
      </div>
    </main>
  );
}
