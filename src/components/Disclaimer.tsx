'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/site'; // Naye config ko import kar liya
import OptimizedImage from '@/components/OptimizedImage';

export default function Disclaimer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Mark hydration before reading browser-only session state.
    setIsMounted(true);
    // Check karein ki user ne pehle accept kiya hai ya nahi
    const hasAccepted = sessionStorage.getItem('disclaimerAccepted');
    
    if (!hasAccepted) {
      setIsOpen(true);
      document.body.style.overflow = 'hidden'; // Background scroll lock
    }
  }, []);

  const handleAccept = () => {
    sessionStorage.setItem('disclaimerAccepted', 'true');
    setIsOpen(false);
    document.body.style.overflow = 'unset'; // Background scroll unlock
  };

  const handleDecline = () => {
    // Agar accept nahi karta to Google pe redirect kar do
    window.location.href = 'https://www.google.com'; 
  };

  // SSR (Server Side Rendering) mismatch rokne ke liye
  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary/80 backdrop-blur-md p-4 md:p-6"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-background text-foreground max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-10 border-t-4 border-secondary"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <OptimizedImage
                src="/images/logo-Icon.png"
                alt=""
                width={56}
                height={56}
                fallback="general"
                className="h-12 w-12 object-contain"
              />
              <OptimizedImage
                src="/images/logo-text-vidik.png"
                alt={siteConfig.name}
                width={240}
                height={56}
                fallback="general"
                className="h-10 w-auto max-w-[min(60vw,240px)] object-contain"
              />
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold mb-4 border-b border-secondary/20 pb-4">
              Bar Council of India Disclaimer
            </h2>
            
            <div className="space-y-4 text-[13px] md:text-sm text-foreground/80 leading-relaxed mb-8">
              <p>
                The Bar Council of India restricts advocates and law firms from soliciting work or advertising in any manner. By clicking on <strong>&quot;I Agree&quot;</strong>, you acknowledge and confirm that:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>There has been no advertisement, personal communication, solicitation, invitation or inducement of any sort whatsoever from <strong>{siteConfig.name}</strong> or any of its members to solicit any work through this website;</li>
                <li>You wish to gain more information about <strong>{siteConfig.name}</strong> for your own information and use;</li>
                <li>The information about the firm is provided to you on your specific request and any information obtained or materials downloaded from this website is completely at your own volition;</li>
                <li>Any transmission, receipt or use of this site is not intended to, and will not, create any lawyer-client relationship;</li>
                <li>None of the information contained on the website is in the nature of a legal opinion or otherwise amounts to any legal advice.</li>
              </ul>
              <p>
                <strong>{siteConfig.name}</strong> is not liable for any consequence of any action taken by the user relying on material/information provided under this website. In cases where the user has any legal issues, he/she in all cases must seek independent legal advice.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-end border-t border-secondary/20 pt-6">
              <button
                onClick={handleDecline}
                className="px-6 py-3 border border-primary text-primary font-semibold uppercase tracking-[0.1em] text-xs transition-colors hover:bg-primary/5 w-full sm:w-auto"
              >
                I Decline
              </button>
              <button
                onClick={handleAccept}
                className="px-6 py-3 bg-secondary text-primary font-semibold uppercase tracking-[0.1em] text-xs transition-all duration-300 hover:bg-secondary/90 hover:shadow-[0_0_15px_rgba(180,83,9,0.3)] w-full sm:w-auto"
              >
                I Agree & Enter
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
