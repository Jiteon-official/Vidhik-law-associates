'use client';

import Link from 'next/link';
import { siteConfig } from '@/config/site';
import OptimizedImage from '@/components/OptimizedImage';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-secondary/20 pt-20 pb-8 px-6 md:px-12 lg:px-[5vw]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-background/10">
        
        {/* ── BRAND COLUMN ── */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="mb-6 inline-flex items-center gap-3 rounded-sm bg-white px-4 py-3">
            <div className="relative h-12 w-12 shrink-0">
              <OptimizedImage src="/images/logo-Icon.png" alt="" fill sizes="48px" fallback="general" className="object-contain" />
            </div>
            <div className="relative h-10 w-[190px]">
              <OptimizedImage src="/images/logo-text-vidik.png" alt="Vidhik Law Associates" fill sizes="190px" fallback="general" className="object-contain object-left" />
            </div>
          </div>
          <div className="text-[10px] tracking-[0.2em] uppercase text-background/40 mb-6 font-semibold">
            {siteConfig.tagline}
          </div>
          <p className="text-[14px] text-background/60 leading-relaxed max-w-sm mb-8">
            {siteConfig.description}
          </p>
          <div className="flex flex-col gap-3">
            {siteConfig.phones.map((phone) => (
              <a 
                key={phone}
                href={`tel:${phone.replace(/[\s()-]/g, '')}`}
                aria-label={`Call ${siteConfig.name}`}
                className="text-[14px] text-background/80 hover:text-secondary transition-colors duration-300 w-fit"
              >
                Call us
              </a>
            ))}
            
            {/* Dynamic Emails */}
            {siteConfig.emails.map((email, index) => (
              <a 
                key={index}
                href={`mailto:${email}`} 
                className="text-[14px] text-secondary hover:opacity-80 transition-opacity duration-300 w-fit"
              >
                {email}
              </a>
            ))}
          </div>
        </div>

        {/* ── SPACER FOR LARGE SCREENS ── */}
        <div className="hidden lg:block lg:col-span-2"></div>

        {/* ── QUICK LINKS ── */}
        <div className="md:col-span-3 lg:col-span-3">
          <div className="text-[11px] tracking-[0.18em] uppercase text-secondary font-semibold mb-6">
            Navigation
          </div>
          <ul className="flex flex-col gap-3">
            {[
              ['/', 'Home'], 
              ['/about', 'The Firm'], 
              ['/practices', 'Practice Areas'], 
              ['/people', 'Our Team'], 
              ['/insights', 'Legal Insights'], 
              ['/contact', 'Contact Us']
            ].map(([href, label]) => (
              <li key={href}>
                <Link 
                  href={href} 
                  className="text-[14px] text-background/60 hover:text-secondary hover:translate-x-1 transition-all duration-300 block w-fit"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── PRACTICE AREAS ── */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="text-[11px] tracking-[0.18em] uppercase text-secondary font-semibold mb-6">
            Core Expertise
          </div>
          <ul className="flex flex-col gap-3">
            {[
              'Family & Matrimonial Law', 
              'Women & Child Rights', 
              'Civil & Property Disputes', 
              'Criminal Defense Strategy',
              'Tribunal Representation'
            ].map((practice) => (
              <li key={practice}>
                <Link 
                  href="/practices" 
                  className="text-[14px] text-background/60 hover:text-secondary hover:translate-x-1 transition-all duration-300 block w-fit"
                >
                  {practice}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── BOTTOM BAR (Compliance & Copyright) ── */}
      <div className="pt-8 flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="max-w-3xl">
          <div className="text-[11px] text-background/40 mb-2">
            © {currentYear} {siteConfig.name}. All Rights Reserved.
          </div>
          <div className="text-[11px] text-background/30 leading-relaxed">
            {siteConfig.name}
            <span className="mt-2 block">
              Disclaimer: As per the Bar Council of India rules, we are not permitted to solicit work or advertise. Information on this website is solely for the purpose of general understanding of our firm and its activities.
            </span>
          </div>
          <p className="mt-4 mb-0 text-[11px] text-background/40">
            Developed and maintained by{' '}
            <a href="https://jiteon.in" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Jiteon.in</a>
          </p>
        </div>
        
        {/* Legal Links */}
        <div className="flex flex-col items-start gap-5 mt-2 lg:mt-0 lg:items-end">
          <div className="flex flex-wrap items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((term) => (
              <Link
                href="#"
                key={term}
                className="text-[11px] text-background/40 hover:text-secondary transition-colors duration-300"
              >
                {term}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="/" aria-label="Instagram" title="Instagram" className="text-background/50 hover:text-secondary transition-colors">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>
            </a>
            <a href="https://www.linkedin.com/company/jiteon-ai/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="text-background/50 hover:text-secondary transition-colors">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5h3.7v11H3.4v-11Zm5.9 0h3.5V11h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v5.9h-3.7v-5.2c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v5.3H9.3v-11Z" /></svg>
            </a>
            <a href="/" aria-label="Facebook" title="Facebook" className="text-background/50 hover:text-secondary transition-colors">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
