'use client';

import { Award, Target, HeartHandshake, Download } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* ── HEADER ── */}
        <div className="mb-20 text-center">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
            Advocating Excellence
          </div>
          <h1 className="font-serif text-[clamp(40px,5vw,64px)] font-light text-primary mb-6">
            The Vision Behind <br /> 
            <span className="italic">Vidhik Law Associates</span>
          </h1>
          <a
            href="/downloads/vidhik-law-associates-brochure.pdf"
            download
            className="inline-flex items-center gap-2 border border-secondary px-5 py-3 text-[11px] uppercase tracking-widest font-bold text-primary hover:bg-primary hover:text-white transition-colors"
          >
            <Download size={15} /> Download Firm Brochure (PDF)
          </a>
        </div>

        {/* ── FOUNDER'S PHILOSOPHY & IMAGE ── */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          
          {/* 📸 IMAGE SECTION (Fixed & Optimized) */}
        <div className="relative aspect-[4/5] bg-white shadow-lg group">
            <OptimizedImage
              src="/images/Vidhik%20Law%20Associates%20Logo.png"
              alt="Vidhik Law Associates logo"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              fallback="general"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* Premium Gold Frame Overlay */}
            <div className="absolute inset-3 border border-secondary/50 z-10 pointer-events-none transition-all duration-700 group-hover:inset-4 group-hover:border-secondary" />
          </div>

          {/* TEXT SECTION */}
          <div>
            <h2 className="font-serif text-3xl text-primary mb-6">Empathetic Advocacy, Strategic Results.</h2>
            <p className="text-[15px] leading-relaxed text-foreground/80 font-sans mb-6">
              Vidhik Law Associates helps people understand their legal options and connect with the right support for their matter.
            </p>
            <p className="text-[15px] leading-relaxed text-foreground/80 font-sans">
              Explore our practice areas or contact the firm to discuss your enquiry and the next steps that may be available.
            </p>
          </div>
        </div>

        {/* ── CORE PILLARS ── */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Award, title: 'Niche Expertise', desc: 'Specialized focus on Women & Child protection, navigating sensitive cases with absolute discretion.' },
            { icon: Target, title: 'Aggressive Strategy', desc: 'From Saket Court to Tribunals like DRT & NGT, we build cases designed to secure early relief.' },
            { icon: HeartHandshake, title: 'Client-Centric', desc: 'We believe in clear communication—no jargon, just honest assessments and roadmaps.' }
          ].map((pillar, i) => (
            <div key={i} className="p-8 border border-black/5 bg-primary/5 hover:border-secondary transition-colors duration-300">
              <pillar.icon size={32} className="text-secondary mb-6" />
              <h3 className="font-serif text-xl text-primary mb-3">{pillar.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* ── THE COMMITMENT ── */}
        <div className="bg-primary text-background p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
          
          <h3 className="font-serif text-3xl mb-8 relative z-10">Our Commitment to You</h3>
          <p className="text-lg font-light leading-relaxed max-w-3xl mx-auto italic relative z-10">
            &quot;Your legal battle is mine. I represent not just the law, but the person behind the case, ensuring that your rights are not just defended, but upheld with the highest standards of professional integrity.&quot;
          </p>
          <div className="mt-8 font-serif text-secondary text-lg relative z-10">— Vidhik Law Associates</div>
        </div>

      </div>
    </main>
  );
}
