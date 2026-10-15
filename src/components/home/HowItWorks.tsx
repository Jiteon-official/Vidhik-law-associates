'use client';

import { motion } from 'framer-motion';
import { PhoneCall, UserCheck, Map, FileSignature, Gavel } from 'lucide-react';

const steps = [
  {
    icon: PhoneCall,
    title: 'Initial Inquiry',
    desc: 'Reach out via our helpline or email. Our team will understand the basic nature of your dispute and schedule a confidential meeting.',
  },
  {
    icon: UserCheck,
    title: 'Confidential Consultation',
    desc: 'A detailed, one-on-one consultation with the Vidhik Law Associates team to understand your matter and discuss possible next steps.',
  },
  {
    icon: Map,
    title: 'Strategy Formulation',
    desc: "We don't just file cases; we build roadmaps. We will present you with clear legal options, timelines, and potential outcomes.",
  },
  {
    icon: FileSignature,
    title: 'Formal Engagement',
    desc: 'Transparent discussion on legal fees and signing the engagement letter. No hidden charges, pure professional transparency.',
  },
  {
    icon: Gavel,
    title: 'Vigorous Representation',
    desc: 'From drafting petitions to aggressive courtroom advocacy, we stand by your side until justice is served.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-primary relative overflow-hidden">
      {/* Background Subtle Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">The Process</div>
          <h2 className="font-serif text-[clamp(32px,4vw,54px)] font-light leading-[1.1] text-background">
            How We <em className="italic text-secondary font-medium">Work</em>
          </h2>
          <p className="text-[15px] leading-relaxed text-background/70 mt-6 max-w-2xl mx-auto">
            A structured, confidential, and strategic approach to resolving your legal matters efficiently.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-[50%] top-0 bottom-0 w-[2px] bg-secondary/20 -translate-x-[1px]" />

          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-20 last:mb-0 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-6 md:left-[50%] w-10 h-10 rounded-full bg-primary border-4 border-secondary flex items-center justify-center -translate-x-5 shadow-[0_0_15px_rgba(212,175,55,0.3)] z-10 mt-1 md:mt-0">
                  <Icon size={16} className="text-secondary" />
                </div>

                {/* Content Box */}
                <div className={`w-full pl-16 md:pl-0 md:w-[45%] ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                  <h3 className="font-serif text-xl md:text-2xl text-secondary mb-3">{step.title}</h3>
                  <p className="text-sm md:text-base text-background/80 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
