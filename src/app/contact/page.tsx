'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { practiceAreas } from '@/data/legal-intake/registry';
import OptimizedImage from '@/components/OptimizedImage';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24 px-6 md:px-[5vw]">
      <div className="max-w-7xl mx-auto">
        
        {/* ── HEADER ── */}
        <div className="mb-16 flex flex-wrap items-start justify-between gap-5">
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
              Get In Touch
            </div>
            <h1 className="font-serif text-[clamp(40px,5vw,64px)] font-light text-primary">
              Schedule Your <em className="italic text-secondary font-medium">Consultation</em>
            </h1>
          </div>
          <OptimizedImage
            src="/images/logo-text-vidik.png"
            alt="Vidhik Law Associates"
            width={160}
            height={48}
            fallback="general"
            className="h-10 w-auto object-contain"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* ── LEFT: CONTACT DETAILS ── */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-primary">Vidhik Law Associates</h2>
              <p className="text-foreground/70">Call or WhatsApp to ask about your enquiry and consultation options.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest">
                  <Phone size={16} className="text-secondary" /> Call Us
                </div>
                  <a className="text-foreground/80 hover:text-secondary" href={`tel:${siteConfig.phones[0].replace(/[\s()-]/g, '')}`}>Call now</a>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest">
                  <MessageCircle size={16} className="text-secondary" /> WhatsApp
                </div>
                <a className="text-foreground/80 hover:text-secondary" href={siteConfig.links.whatsapp} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
              </div>
            </div>

          </div>

          {/* ── RIGHT: CONTACT FORM ── */}
          <div className="bg-white p-8 md:p-10 border border-black/5 shadow-xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2">Name</label>
                  <input type="text" className="w-full bg-primary/5 border-none p-4 focus:ring-2 focus:ring-secondary outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2">Phone</label>
                  <input type="tel" className="w-full bg-primary/5 border-none p-4 focus:ring-2 focus:ring-secondary outline-none transition-all" required />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2">Practice Area</label>
                <select required defaultValue="" className="w-full bg-primary/5 border-none p-4 focus:ring-2 focus:ring-secondary outline-none transition-all text-foreground/70">
                  <option value="" disabled>Select a practice area</option>
                  {practiceAreas.map((practiceArea) => (
                    <option key={practiceArea.id} value={practiceArea.id}>{practiceArea.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-primary mb-2">Message</label>
                <textarea rows={4} className="w-full bg-primary/5 border-none p-4 focus:ring-2 focus:ring-secondary outline-none transition-all" required></textarea>
              </div>

              <button className="w-full py-5 bg-primary text-secondary font-bold uppercase tracking-widest text-xs hover:bg-black transition-colors">
                Submit Consultation Request
              </button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}
