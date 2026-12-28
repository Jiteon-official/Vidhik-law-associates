'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Scale, ArrowRight } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

export default function Hero() {
  // Custom easing for buttery smooth Apple-like animations (TypeScript Error Fixed)
  const customEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="relative min-h-[100svh] flex items-center px-6 md:px-12 lg:px-[5vw] overflow-hidden bg-primary">
      
      {/* ── ULTRA-PREMIUM BACKGROUND EFFECTS ── */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
      <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-20 w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-[120px] lg:pt-[140px] pb-24 lg:pb-0">
        
        {/* ── LEFT: EDITORIAL TYPOGRAPHY & YOUR ORIGINAL TEXT ── */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: customEase }}
            className="flex items-center gap-4 text-secondary text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-semibold mb-8"
          >
            <span className="w-12 h-[1px] bg-secondary/60" />
            Vidhik Law Associates
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: customEase }}
            className="font-serif text-[clamp(36px,8vw,85px)] font-light leading-[1.05] tracking-tight text-background mb-8"
          >
            Protecting Your Rights.<br />
            Securing Your <span className="italic text-secondary relative inline-block">
              Future.
              {/* Elegant underline */}
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 1, ease: customEase }}
                className="absolute -bottom-2 left-0 w-full h-[1px] bg-secondary origin-left" 
              />
            </span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: customEase }}
            className="space-y-4 text-[14px] md:text-[15px] leading-[1.8] text-background/80 max-w-xl mb-10 font-sans font-light"
          >
            <p>
              Explore our legal practice areas and contact Vidhik Law Associates to discuss your enquiry and request a consultation.
            </p>
            <p>
              Our team can help you understand the next steps for your matter. Call or WhatsApp us to ask about consultation options.
            </p>
          </motion.div>

          {/* ── MINIMALIST CTA ── */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: customEase }}
            className="flex flex-wrap items-center gap-6"
          >
            <Link 
              href="/contact" 
              className="group relative px-8 py-4 bg-secondary text-primary font-bold uppercase tracking-widest text-xs overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Consult Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </Link>
            
            <Link 
              href="/practices" 
              className="text-[11px] uppercase tracking-[0.2em] font-semibold text-background/60 hover:text-secondary transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-secondary after:transition-all hover:after:w-full"
            >
              Explore Expertise
            </Link>
          </motion.div>
        </div>

        {/* ── RIGHT: EDITORIAL IMAGE WITH FLOATING BADGE ── */}
        <div className="lg:col-span-5 relative mt-10 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.4, ease: customEase }}
            className="relative w-full aspect-[4/5] lg:aspect-[3/4] z-10"
          >
            <OptimizedImage
              src="/images/advocates/Rupma.png"
              alt="Rupma at her law office" 
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 42vw"
              fallback="advocate"
              className="object-cover shadow-2xl"
            />
            {/* Dark gradient for blending */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent mix-blend-multiply" />
            
            {/* Offset Gold Line (Minimalist Border) */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
              className="absolute -top-6 -right-6 w-full h-full border border-secondary/30 -z-10 hidden md:block" 
            />
          </motion.div>

          {/* ── FROSTED GLASS FLOATING BADGE (With your Tags) ── */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.2, ease: customEase }}
            className="absolute left-2 md:-left-12 -bottom-6 md:bottom-12 z-30 bg-primary/80 md:bg-primary/40 backdrop-blur-md border border-white/10 p-4 md:p-5 shadow-2xl w-[260px] md:w-[280px]">
            <div className="flex items-start gap-4">
              <Scale size={24} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1.5">
                  Core Practice Areas
                </p>
                <p className="text-[11px] text-background/80 leading-relaxed font-sans uppercase tracking-wider font-semibold">
                  Women & Child Rights <br/> Divorce & Family Law <br/> Civil & Criminal Lit.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* ── VERTICAL SCROLL INDICATOR ── */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-6 md:left-12 lg:left-[5vw] flex flex-col items-center gap-4 z-20 hidden md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-background/40 rotate-180" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-background/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-secondary"
          />
        </div>
      </motion.div>

    </section>
  );
}
