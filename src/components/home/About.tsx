'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { siteConfig } from '@/config/site';
import OptimizedImage from '@/components/OptimizedImage';

export default function About() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-background text-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* ── LEFT: IMAGE & BADGE ── */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          {/* Main Portrait Frame */}
          <div className="relative w-full aspect-[4/5] bg-white rounded-t-full overflow-hidden border-4 border-background shadow-2xl">
            <OptimizedImage
              src="/images/Vidhik%20Law%20Associates%20Logo.png"
              alt="Vidhik Law Associates logo" 
              fill
              sizes="(max-width: 1023px) 100vw, 42vw"
              fallback="general"
              className="object-contain p-6 transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>

          {/* Firm badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-8 -right-4 md:-right-12 bg-white p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-l-4 border-secondary max-w-[240px]"
          >
            <div className="flex items-start gap-3">
              <ArrowRight className="text-secondary mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-primary mb-1">Contact</p>
                <p className="text-sm font-medium text-foreground leading-snug">
                  <a href={`tel:${siteConfig.phones[0].replace(/[\s()-]/g, '')}`} className="hover:text-secondary">Call now</a>
                  <br />
                  <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-secondary">WhatsApp</a>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* ── RIGHT: EDITORIAL CONTENT ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 lg:pl-8"
        >
          <div className="flex items-center gap-4 text-secondary text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">
            <span className="w-12 h-[2px] bg-secondary" />
            The Firm
          </div>
          
          <h2 className="font-serif text-[clamp(36px,4vw,56px)] font-light leading-[1.1] text-primary mb-8">
            Aggressive Advocacy.<br />
            <em className="italic text-secondary font-medium">Empathetic Counsel.</em>
          </h2>
          
          <div className="space-y-6 text-[15px] md:text-base leading-relaxed text-foreground/80 font-sans">
            <p>
              <strong>Vidhik Law Associates</strong> helps clients understand legal processes and explore practical next steps for their matters.
            </p>
            <p>
              Our practice areas cover a range of legal matters. Contact the firm to confirm whether we can assist with your specific enquiry.
            </p>
            <blockquote className="border-l-2 border-secondary pl-6 py-2 my-8 italic font-serif text-xl text-primary/90">
              &quot;Clear information and thoughtful guidance for your next legal step.&quot;
            </blockquote>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link 
              href="/about" 
              className="flex items-center gap-3 text-[11px] uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors group"
            >
              Read Full Profile
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <a
              href="/downloads/vidhik-law-associates-brochure.pdf"
              download
              className="inline-flex items-center gap-2 border border-secondary px-4 py-3 text-[11px] uppercase tracking-widest font-bold text-primary hover:bg-primary hover:text-white transition-colors"
            >
              <Download size={15} /> Download Brochure
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
