'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, Zap, Scale, Plus } from 'lucide-react';
import { siteConfig } from '@/config/site';

const faqs = [
  {
    q: 'Need help with urgent legal issues?',
    a: 'We offer immediate legal assistance for bail, domestic violence complaints, and urgent legal notices across Delhi courts.',
  },
  {
    q: 'Are my legal consultations confidential?',
    a: 'Please share only the information needed for an initial enquiry. Confidentiality and representation terms are discussed directly with the firm.',
  },
  {
    q: 'Do you handle Saket Court matters?',
    a: "Please contact Vidhik Law Associates to confirm office location and court availability for your matter.",
  },
  {
    q: 'How can I pay for legal fees?',
    a: 'We offer flexible payment options for consultations and case representation. You can pay via secure UPI, bank transfer, or card during formal engagement.',
  },
  {
    q: 'Are you available for urgent calls?',
    a: 'For registered clients or urgent legal assistance matters, our helpline is available during working hours for strategic legal guidance.',
  },
];

const badges = [
  { icon: Lock, label: 'Private Consultation', value: '100%' },
  { icon: ShieldCheck, label: 'Legal Support', value: 'By enquiry' },
  { icon: Zap, label: 'Legal Assistance', value: 'Prompt' },
  { icon: Scale, label: 'Legal Advisory', value: 'Authoritative' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        
        {/* ── LEFT: FAQ LIST (Same as image layout) ── */}
        <div className="space-y-4">
          <h2 className="font-sans text-xl md:text-2xl text-foreground font-semibold mb-8">
            Got Questions? We Have Answers.
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`bg-[#F9FAFB] border transition-all duration-300 ${isOpen ? 'border-secondary' : 'border-black/5'} rounded-xl`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      <Scale size={16} className={`flex-shrink-0 ${isOpen ? 'text-secondary' : 'text-primary/70'}`} />
                      <span className={`font-sans text-base md:text-lg transition-colors ${isOpen ? 'text-foreground' : 'text-foreground/90'}`}>
                        {faq.q}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-4 flex-shrink-0"
                    >
                      <Plus size={20} className={isOpen ? 'text-secondary' : 'text-foreground/50'} />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-0 text-foreground/80 font-sans leading-relaxed text-[15px]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT: STICKY CONTACT CARD (Same as image layout) ── */}
        <div className="md:sticky md:top-28">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary p-8 md:p-10 rounded-[20px] shadow-lg relative"
          >
            <div className="absolute top-4 right-4 py-1 px-3 text-[10px] uppercase font-sans tracking-widest font-semibold text-secondary bg-background/5">
              Secure
            </div>

            <h3 className="font-serif text-2xl md:text-3xl text-background font-medium mb-8">
              Immediate Legal <br /> Help Needed?
            </h3>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <div 
                    key={index} 
                    className="flex flex-col items-start justify-center p-4 bg-[#F3F4F6]/5 border border-background/10 rounded-xl"
                  >
                    <Icon size={18} className="text-secondary mb-3" />
                    <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-background/60 mb-1">{badge.label}</span>
                    <span className="text-[13px] font-sans font-medium text-background">{badge.value}</span>
                  </div>
                );
              })}
            </div>

            <a 
              href={`tel:${siteConfig.phones[0].replace(/\s/g, '')}`} 
              className="w-full flex items-center justify-center gap-3 py-4 bg-background text-primary font-sans font-semibold uppercase tracking-widest text-xs rounded-xl hover:opacity-90 transition-colors mb-6 shadow"
            >
              Request Quick Consultation
            </a>

            <div className="text-center font-sans">
              <p className="text-[10px] text-background/60 leading-relaxed max-w-sm mx-auto">
                As per Bar Council rules, information on this website is for general understanding of our Delhi law firm and its activities. We do not advertise or solicit work.
              </p>
              <a href="#" className="text-secondary text-xs mt-3 block">Terms and Conditions Apply</a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
