'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

// Articles shown in the Knowledge Hub
type InsightArticle = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt?: string;
  featured: boolean;
};

const insightsData: InsightArticle[] = [
  {
    id: 'bns-laws-2024',
    title: 'Understanding the New BNS (Bharatiya Nyaya Sanhita): Key Changes',
    excerpt: 'A guide to the Bharatiya Nyaya Sanhita, 2023, including its key provisions, how it differs from the IPC, and what the transition means.',
    category: 'Criminal Defense',
    date: 'In force since July 1, 2024',
    readTime: '7 min read',
    image: '/images/insights/bns-article.webp',
    featured: true,
  },
  {
    id: 'women-rights-ancestral-property-supreme-court',
    title: "Women's Rights in Ancestral Property: Supreme Court Judgment",
    excerpt: "Understand women's rights in ancestral property under Hindu law, the 2005 amendment and the Supreme Court's landmark Vineeta Sharma judgment.",
    category: 'Civil & Property',
    date: 'May 28, 2026',
    readTime: '7 min read',
    image: '/images/insights/women-property-rights.webp',
    featured: false,
  },
  {
    id: 'mutual-consent-divorce-timelines-strategies',
    title: 'Mutual Consent Divorce in India: Process, Timelines & Strategies',
    excerpt: 'Understand mutual consent divorce in India, including Section 13B, legal procedures, timelines, cooling-off period waiver and important Supreme Court judgments.',
    category: 'Family Law',
    date: 'May 15, 2026',
    readTime: '8 min read',
    image: '/images/insights/mutual-consent-divorce.webp',
    imageAlt: 'Mutual Consent Divorce in India – Legal Process and Timelines',
    featured: false,
  },
  {
    id: 'cheque-bounce-section-138-ni-act-recover-dues',
    title: 'Cheque Bounce Under Section 138 NI Act: How to Recover Your Money',
    excerpt: 'Learn how to recover money after a cheque bounce under Section 138 NI Act. Understand legal notice deadlines, 15-day payment period and court procedure.',
    category: 'Banking & Financial Law',
    date: 'April 30, 2026',
    readTime: '9 min read',
    image: '/images/insights/cheque-bounce-section-138.webp',
    imageAlt: 'Cheque Bounce Under Section 138 NI Act',
    featured: false,
  }
];

export default function InsightsPage() {
  const featuredArticle = insightsData.find(article => article.featured);
  const regularArticles = insightsData.filter(article => !article.featured);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24 px-6 md:px-[5vw]">
      <div className="max-w-7xl mx-auto">
        
        {/* ── HEADER ── */}
        <div className="mb-16 text-center">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4 flex items-center justify-center gap-2">
            <BookOpen size={14} /> Knowledge Hub
          </div>
          <h1 className="font-serif text-[clamp(40px,5vw,64px)] font-light text-primary mb-6">
            Legal Insights & <em className="italic text-secondary font-medium">Updates</em>
          </h1>
          <p className="text-foreground/70 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            In-depth analysis, case studies, and legal commentary on recent judgments and evolving laws in India.
          </p>
        </div>

        {/* ── FEATURED ARTICLE (Hero Post) ── */}
        {featuredArticle && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 bg-white border border-black/5 shadow-xl group overflow-hidden cursor-pointer"
          >
            <div className="grid md:grid-cols-2 h-full">
              {/* 📸 FEATURED IMAGE SECTION */}
              <div className="relative aspect-[16/9] self-center overflow-hidden bg-primary/5">
                <OptimizedImage
                  src={featuredArticle.image} 
                  alt={featuredArticle.title}
                  fill
                  fallback="article"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                  preload
                />
                {/* Dark gradient overlay at the bottom for premium look */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">
                  {featuredArticle.category}
                </div>
                <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6 group-hover:text-secondary transition-colors leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-foreground/80 mb-8 font-sans">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-8 border-t border-black/5">
                  <div className="flex items-center gap-4 text-xs text-foreground/60 font-medium">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {featuredArticle.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} /> {featuredArticle.readTime}</span>
                  </div>
                  <Link href={`/insights/${featuredArticle.id}`} className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary group-hover:text-secondary transition-colors">
                    Read Article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── REGULAR ARTICLES GRID ── */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl text-primary mb-8 border-b border-primary/10 pb-4">Latest Publications</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article, index) => (
              <motion.div 
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-black/5 flex flex-col group cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                {/* 📸 REGULAR ARTICLE IMAGE SECTION */}
                <div className="relative aspect-[16/9] overflow-hidden bg-primary/5">
                  <OptimizedImage
                    src={article.image} 
                    alt={article.imageAlt ?? article.title}
                    fill
                    fallback="article"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                  {/* Subtle Gold line on hover */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-secondary transition-all duration-500 group-hover:w-full z-10" />
                </div>
                
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-3">
                    {article.category}
                  </div>
                  <h4 className="font-serif text-xl text-primary mb-4 group-hover:text-secondary transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/70 mb-6 font-sans line-clamp-3 flex-grow">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/5">
                    <div className="text-xs text-foreground/60 font-medium">
                      {article.date}
                    </div>
                    <Link href={`/insights/${article.id}`} className="text-secondary hover:text-primary transition-colors">
                      <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── NEWSLETTER / CTA ── */}
        <div className="mt-24 bg-primary text-background p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-serif text-3xl mb-4">Subscribe to Legal Updates</h3>
            <p className="text-background/70 mb-8 text-sm leading-relaxed">
              Stay informed about critical changes in Indian law and landmark Supreme Court judgments. No spam, only high-value legal insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow bg-white/10 border border-white/20 px-6 py-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-colors"
                required
              />
              <button className="px-8 py-4 bg-secondary text-primary font-bold uppercase tracking-widest text-xs hover:bg-[#c09d2e] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}