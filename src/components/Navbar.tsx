'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, Phone, MessageCircle, Download } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useSiteLanguage } from '@/i18n/LanguageProvider';
import OptimizedImage from '@/components/OptimizedImage';


const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'The Firm' },
  { 
    href: '/practices', 
    label: 'Practices',
    subLinks: [
      { href: '/practices#women-child', label: 'Women & Child Rights' },
      { href: '/practices#divorce', label: 'Divorce & Matrimonial' },
      { href: '/practices#custody', label: 'Child Custody & Family' },
      { href: '/practices#civil', label: 'Civil Litigation' },
      { href: '/practices#criminal', label: 'Criminal Defense' },
      { href: '/practices#property', label: 'Property, Landlord & Tenant' },
      { href: '/practices#corporate', label: 'Corporate & Commercial' },
      { href: '/practices#tribunal', label: 'Tribunal & Regulatory' },
      { href: '/practices#documentation', label: 'Will & Documentation' },
    ]
  },
  { href: '/people', label: 'Our People' },
  { href: '/insights', label: 'Insights' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useSiteLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobilePracticesOpen, setMobilePracticesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        // ── TRUE LIGHT GLASSMORPHISM EFFECT ──
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ease-in-out px-3 sm:px-6 md:px-12 lg:px-[5vw] flex items-center justify-between gap-2 ${
          scrolled
            ? 'h-[76px] bg-white/80 backdrop-blur-xl border-b border-primary/5 shadow-[0_4px_30px_rgba(0,0,0,0.03)]'
            : 'h-[100px] bg-white/40 backdrop-blur-md border-b border-white/20'
        }`}
      >
        {/* ── ELITE BRANDING WITH LOGO ── */}
        <Link href="/" className="flex shrink-0 items-center gap-1.5 sm:gap-3 md:gap-4 group no-underline z-[101]">
          <div className="relative h-8 w-8 flex-shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 md:h-14 md:w-14">
            <OptimizedImage
              src="/images/logo-Icon.png"
              alt="Vidhik Law Associates emblem"
              fill
              sizes="(max-width: 639px) 32px, (max-width: 767px) 48px, 56px"
              fallback="general"
              className="object-contain"
            />
          </div>

          <div className="relative h-6 w-[82px] flex-shrink-0 sm:h-8 sm:w-[150px] md:h-10 md:w-[220px]">
            <OptimizedImage
              src="/images/logo-text-vidik.png"
              alt="Vidhik Law Associates"
              fill
              sizes="(max-width: 639px) 82px, (max-width: 767px) 150px, 220px"
              fallback="general"
              className="object-contain object-left"
            />
          </div>
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:hidden">
          <a
            href={`tel:${siteConfig.phones[0].replace(/[\s()-]/g, '')}`}
            aria-label="Call Vidhik Law Associates"
            title="Call"
            className="inline-flex h-7 w-7 items-center justify-center border border-secondary/60 text-primary transition-colors hover:bg-primary hover:text-white sm:h-9 sm:w-9"
          >
            <Phone size={15} />
          </a>
          <a
            href={siteConfig.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Vidhik Law Associates"
            title="WhatsApp"
            className="inline-flex h-7 w-7 items-center justify-center border border-[#25D366]/60 text-[#138C4A] transition-colors hover:bg-[#25D366] hover:text-white sm:h-9 sm:w-9"
          >
            <MessageCircle size={16} />
          </a>
          <a
            href="/downloads/vidhik-law-associates-brochure.pdf"
            download
            aria-label="Download firm brochure PDF"
            title="Download brochure"
            className="inline-flex h-7 w-7 items-center justify-center border border-secondary/60 text-primary transition-colors hover:bg-primary hover:text-white sm:h-9 sm:w-9"
          >
            <Download size={15} />
          </a>
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Switch website to Hindi' : 'Switch website to English'}
            className="notranslate inline-flex h-7 min-w-8 items-center justify-center border border-secondary/60 px-1 text-[9px] font-bold text-primary transition-colors hover:bg-primary hover:text-white sm:h-9 sm:min-w-10 sm:text-[10px]"
          >
            {language === 'en' ? 'हिंदी' : 'EN'}
          </button>
        </div>

        {/* ── DESKTOP NAVIGATION ── */}
        <ul className="hidden lg:flex items-center gap-9 m-0 p-0 list-none h-full">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.subLinks && pathname.startsWith(link.href));
            
            return (
              <li key={link.href} className="relative group flex items-center h-full py-6">
                <Link
                  href={link.href}
                  className={`relative text-[11px] tracking-[0.15em] uppercase font-bold transition-colors duration-300 flex items-center gap-1.5 no-underline ${
                    isActive ? 'text-secondary' : 'text-primary/70 hover:text-secondary'
                  }`}
                >
                  {link.label}
                  {link.subLinks && <ChevronDown size={12} className="opacity-50 group-hover:rotate-180 transition-transform duration-300" />}
                  
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-secondary"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>

                {/* ── LIGHT GLASS DROPDOWN CARD ── */}
                {link.subLinks && (
                  <>
                    <div className="absolute top-full left-0 w-full h-6 bg-transparent" />
                    
                    <div 
                      className="absolute top-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2 w-[300px] bg-white/95 backdrop-blur-2xl border border-primary/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] opacity-0 pointer-events-none translate-y-4 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col py-2 rounded-sm z-50 overflow-hidden"
                    >
                      {/* Premium Gold Top Line */}
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50" />

                      {link.subLinks.map(sub => (
                        <a 
                          key={sub.href} 
                          href={sub.href} 
                          className="px-6 py-4 text-[10.5px] uppercase tracking-widest text-primary/70 hover:text-secondary hover:bg-primary/5 transition-all duration-300 no-underline border-b border-primary/5 last:border-0 font-bold flex items-center justify-between group/item"
                        >
                          {sub.label}
                          <ArrowRight size={13} className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 text-secondary" />
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        {/* ── DESKTOP CTA ── */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Switch website to Hindi' : 'Switch website to English'}
            className="notranslate inline-flex items-center justify-center border border-secondary/60 px-3 py-2.5 text-[10px] font-bold tracking-wide text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
          <Link 
            href="/contact" 
            className="text-[10px] px-7 py-3.5 tracking-[0.15em] uppercase font-bold border border-secondary text-secondary transition-all duration-300 hover:bg-secondary hover:text-white hover:shadow-[0_4px_20px_rgba(212,175,55,0.2)] no-underline"
          >
            {language === 'hi' ? 'परामर्श का अनुरोध करें' : 'Request Consultation'}
          </Link>
        </div>

        {/* ── MOBILE MENU TOGGLE ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-primary focus:outline-none z-[101] bg-transparent border-0 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>

      </motion.nav>

      {/* ── FULL-SCREEN MOBILE MENU (Light Mode Glass) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[998] flex flex-col pt-[110px] px-8 bg-white/95 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <div 
              className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{ 
                backgroundImage: 'radial-gradient(circle at center, var(--color-primary, #000) 1px, transparent 1px)', 
                backgroundSize: '32px 32px' 
              }} 
            />

            <div className="relative flex flex-col gap-5 mt-6 z-10 pb-16">
              {links.map((link, i) => {
                const isPracticesMenu = link.label === 'Practices';
                
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4, ease: 'easeOut' }}
                    className="border-b border-primary/10 pb-3"
                  >
                    {isPracticesMenu ? (
                      <div>
                        <button
                          onClick={() => setMobilePracticesOpen(!mobilePracticesOpen)}
                          className="flex items-center justify-between w-full text-left font-serif text-2xl tracking-wide text-primary bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <span className={pathname.startsWith('/practices') ? 'text-secondary italic' : ''}>
                            {link.label}
                          </span>
                          <ChevronDown size={20} className={`text-secondary transition-transform duration-300 ${mobilePracticesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {mobilePracticesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                              className="overflow-hidden flex flex-col gap-3 pl-4 border-l border-secondary/30"
                            >
                              {link.subLinks?.map(sub => (
                                <a
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setIsOpen(false)}
                                  className="text-xs uppercase tracking-widest font-bold no-underline py-2 transition-colors text-primary/60 hover:text-secondary"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`block font-serif text-2xl tracking-wide no-underline transition-colors ${
                          pathname === link.href ? 'text-secondary italic' : 'text-primary/90 hover:text-secondary'
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-6"
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center py-4 w-full bg-secondary text-white uppercase tracking-[0.15em] text-xs font-bold no-underline rounded-sm shadow-md hover:bg-secondary/90"
                >
                  Request Consultation
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
