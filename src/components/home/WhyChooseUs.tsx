'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Video, Scale, Target } from 'lucide-react';
import { siteConfig } from '@/config/site';

const features = [
  {
    icon: ShieldCheck,
    title: 'Absolute Confidentiality',
    desc: 'Your privacy is our utmost priority. All online consultations, document sharing, and case discussions are conducted through secure channels with strict attorney-client privilege.',
  },
  {
    icon: Video,
    title: 'Seamless Virtual Advisory',
    desc: 'Get elite legal counsel from the comfort of your home. We offer high-quality video and telephonic consultations for clients across Delhi NCR and India without the need for travel.',
  },
  {
    icon: Target,
    title: 'Specialized Authority',
    desc: 'Vidhik Law Associates provides focused legal support for the matters covered in our practice areas.',
  },
  {
    icon: Scale,
    title: 'Transparent Strategy & Fees',
    desc: 'No false promises. We provide realistic case assessments, clear legal roadmaps, and a completely transparent fee structure right from the first online meeting.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-[#f8fafc] relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        
        {/* ── LEFT: STICKY HEADING ── */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
              The Elite Difference
            </div>
            <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-light leading-[1.1] text-primary mb-6">
              Why Choose <br />
              <strong className="font-medium">{siteConfig.shortName}?</strong>
            </h2>
            <p className="text-[15px] leading-relaxed text-foreground/70 mb-8 font-sans">
              Expert legal advice should not be bound by geography. We bring decades of courtroom experience directly to your screen, offering strategic, confidential, and empathetic online legal consultations.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {/* Fake user avatars for social proof (Optional, gives a premium startup vibe) */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-[#f8fafc] bg-primary/10 flex items-center justify-center text-primary/40 text-xs font-serif font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm font-sans font-medium text-primary">
                Trusted by 500+ <br/><span className="text-foreground/60 font-normal">Online Clients</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── RIGHT: FEATURES GRID ── */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white p-8 md:p-10 shadow-sm border border-black/5 hover:border-secondary/30 hover:shadow-xl transition-all duration-300 rounded-2xl group"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary/10 transition-colors">
                  <Icon size={26} className="text-primary group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="font-serif text-xl text-primary font-medium mb-4">
                  {feature.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-foreground/70 font-sans">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
