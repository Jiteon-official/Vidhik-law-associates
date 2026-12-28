import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatAssistant from '@/components/ChatAssistant';// Make sure spelling matches your file
// import FloatingContact from '@/components/FloatingContact';
import Disclaimer from '@/components/Disclaimer'; 

import { siteConfig } from '@/config/site';
import { SiteLanguageProvider } from '@/i18n/LanguageProvider';

// 1. Premium Fonts Loading (Optimized for Next.js)
const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  display: 'swap',
});

// 2. Dynamic SEO Metadata from site.ts
export const metadata: Metadata = {
  metadataBase: new URL('https://vidhiklaw.jiteon.in'),
  title: {
    default: `${siteConfig.shortName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: ["Vidhik Law Associates", "legal consultation", "legal services"],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: 'Vidhik Law Associates | Legal Services & Representation',
    description: siteConfig.description,
    url: 'https://vidhiklaw.jiteon.in/',
    siteName: siteConfig.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vidhik Law Associates homepage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vidhik Law Associates | Legal Services & Representation',
    description: siteConfig.description,
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // FIX: Added scroll-smooth for smooth anchor link scrolling
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      
      {/* FIX: Premium Text Selection Color (Gold bg, White text) */}
      <body className="bg-background text-primary antialiased font-sans min-h-screen flex flex-col selection:bg-secondary selection:text-white">
        <SiteLanguageProvider>
        {/* Entry Modal / Disclaimer */}
        <Disclaimer /> 
        
        {/* Header */}
        <Navbar />
        
        {/* Main Content Area */}
        {/* FIX: Added pt-[100px] so content doesn't hide behind the fixed glass Navbar */}
        <main className="flex-grow flex flex-col pt-[100px]">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />

        {/* ── FLOATING WIDGETS (Bottom Level) ── */}
       {/* FIX: Added missing FloatingContact */}
        <ChatAssistant />
        </SiteLanguageProvider>
      </body>
    </html>
  );
}
