'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Cta() {
  return (
    <>
      <section className="py-32 px-6 md:px-[5vw] bg-primary text-center">
        <motion.blockquote 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="font-serif text-[clamp(24px,3.5vw,42px)] font-light italic text-background max-w-5xl mx-auto leading-[1.4]"
        >
          <span className="text-secondary text-7xl md:text-8xl leading-none align-[-0.2em] opacity-50">&quot;</span>
          The outcome of a legal battle is determined not just in the courtroom, but in the meticulous strategy that precedes it.
          <span className="text-secondary text-7xl md:text-8xl leading-none align-[-0.2em] opacity-50">&quot;</span>
        </motion.blockquote>
      </section>

      <section className="py-24 md:py-32 px-6 text-center bg-background">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">Take the First Step</div>
          <h2 className="font-serif text-[clamp(32px,4vw,52px)] font-light text-primary mb-6">
            Your Defense Begins <em className="italic text-secondary font-medium">Today.</em>
          </h2>
          <p className="text-base text-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Do not face the legal system alone. We bring years of battle-tested courtroom experience to protect what matters most to you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="px-8 py-4 bg-secondary text-primary font-semibold uppercase tracking-widest text-xs hover:bg-secondary/90 transition-all">
              Connect With Us
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}