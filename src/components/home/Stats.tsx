'use client';

import { motion } from 'framer-motion';
import { Landmark, Users, ShieldCheck, Scale } from 'lucide-react';

const stats = [
  { icon: Landmark, num: 'Legal', label: 'Consultation Support' },
  { icon: Users, num: 'Client', label: 'Focused Guidance' },
  { icon: ShieldCheck, num: 'Direct', label: 'Phone & WhatsApp' },
  { icon: Scale, num: 'By', label: 'Enquiry' },
];

export default function Stats() {
  return (
    <section className="bg-primary relative border-y border-secondary/20 z-10">
      {/* Subtle gold glow in the center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-secondary)_0%,_transparent_70%)] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-[5vw]">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-secondary/10"
        >
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div 
                key={i} 
                variants={{ 
                  hidden: { opacity: 0, y: 20 }, 
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } 
                }} 
                className="flex flex-col items-center text-center py-12 px-4 group"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-6 border border-secondary/20 group-hover:bg-secondary/20 transition-colors"
                >
                  <Icon size={24} className="text-secondary" />
                </motion.div>
                <span className="font-serif text-4xl md:text-5xl font-light text-background block leading-none mb-3">
                  {s.num}
                </span>
                <span className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-secondary font-semibold">
                  {s.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
