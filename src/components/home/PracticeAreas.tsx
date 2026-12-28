// 'use client';

// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import { Users, Shield, Landmark, Scale, ArrowRight } from 'lucide-react';

// const practices = [
//   {
//     num: '01',
//     icon: Users,
//     title: 'Family & Matrimonial Law',
//     sub: 'Divorce, Custody & Alimony',
//     desc: 'Navigating complex family disputes with dignity, strategy, and utmost confidentiality. We prioritize amicable resolutions while preparing for aggressive trial advocacy if needed.',
//   },
//   {
//     num: '02',
//     icon: Shield,
//     title: 'Women & Child Rights',
//     sub: 'Domestic Violence & Protection',
//     desc: 'Fierce advocacy for the vulnerable. From PWDVA cases to child welfare, we ensure your voice is heard, your safety is prioritized, and your legal rights are secured.',
//   },
//   {
//     num: '03',
//     icon: Landmark,
//     title: 'Civil & Property Disputes',
//     sub: 'Succession, Wills & Real Estate',
//     desc: 'Protecting your assets and investments. Expert navigation of title disputes, succession certificates, injunctions, and consumer protection matters across jurisdictions.',
//   },
//   {
//     num: '04',
//     icon: Scale,
//     title: 'Criminal Defense',
//     sub: 'Bail, Trials & NI Act',
//     desc: 'Proactive and aggressive defense at every stage of investigation. We handle anticipatory bails, FIR quashing, cheque bounce cases, and white-collar defense.',
//   },
// ];

// export default function PracticeAreas() {
//   return (
//     <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-primary relative overflow-hidden">
//       {/* Subtle Background Texture */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-secondary)_0%,_transparent_40%)] opacity-5 pointer-events-none" />

//       <div className="max-w-7xl mx-auto">
//         {/* Section Header */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="max-w-2xl"
//           >
//             <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
//               Core Specializations
//             </div>
//             <h2 className="font-serif text-[clamp(32px,4vw,54px)] font-light leading-[1.1] text-background">
//               Areas of <em className="italic text-secondary font-medium">Expertise</em>
//             </h2>
//           </motion.div>
          
//           <motion.div 
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//           >
//             <Link 
//               href="/practices" 
//               className="group flex items-center gap-3 text-[11px] uppercase tracking-widest font-bold text-background hover:text-secondary transition-colors"
//             >
//               View All Services
//               <span className="w-8 h-[1px] bg-secondary group-hover:w-12 transition-all duration-300" />
//             </Link>
//           </motion.div>
//         </div>

//         {/* Practice Areas Grid */}
//         <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
//           {practices.map((practice, index) => {
//             const Icon = practice.icon;
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//               >
//                 <Link 
//                   href="/practices" 
//                   className="group block relative p-8 md:p-10 lg:p-12 bg-white/5 border border-white/10 hover:border-secondary/50 transition-colors duration-500 overflow-hidden h-full"
//                 >
//                   {/* Hover Gradient Effect */}
//                   <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
//                   <div className="relative z-10">
//                     <div className="flex items-start justify-between mb-8">
//                       <Icon size={32} strokeWidth={1.5} className="text-secondary" />
//                       <span className="font-serif text-3xl font-light text-white/20 group-hover:text-secondary/40 transition-colors">
//                         {practice.num}
//                       </span>
//                     </div>
                    
//                     <h3 className="font-serif text-2xl md:text-3xl text-background mb-3 group-hover:text-secondary transition-colors">
//                       {practice.title}
//                     </h3>
//                     <h4 className="text-[10px] tracking-[0.15em] uppercase font-semibold text-secondary mb-6">
//                       {practice.sub}
//                     </h4>
                    
//                     <p className="text-sm md:text-[15px] leading-relaxed text-background/70 mb-8 font-sans">
//                       {practice.desc}
//                     </p>
                    
//                     <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-background/50 group-hover:text-secondary transition-colors">
//                       Learn More <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
//                     </div>
//                   </div>
//                 </Link>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

const practices = [
  {
    id: 'women-child',
    num: '01',
    title: 'Women & Child Rights',
    sub: 'Domestic Violence & Protection',
    desc: 'Fierce advocacy for the vulnerable. From PWDVA cases to child welfare, we ensure your voice is heard, your safety is prioritized, and your legal rights are secured.',
    img: '/images/Women%20and%20Child%20Rights%20Advocacy.png',
  },
  {
    id: 'civil',
    num: '02',
    title: 'Civil & Property Disputes',
    sub: 'Succession, Wills & Real Estate',
    desc: 'Protecting your assets and investments. Expert navigation of title disputes, succession certificates, injunctions, and consumer protection matters across jurisdictions.',
    img: '/images/Civil%20Litigation_%20Rights%20in%20Focus.png',
  },
  {
    id: 'criminal',
    num: '03',
    title: 'Criminal Defense',
    sub: 'Bail, Trials & NI Act',
    desc: 'Proactive and aggressive defense at every stage of investigation. We handle anticipatory bails, FIR quashing, cheque bounce cases, and white-collar defense.',
    img: '/images/Criminal%20Defense%20Legal%20Banner.png',
  },
  {
    id: 'divorce',
    num: '04',
    title: 'Divorce & Matrimonial Disputes',
    sub: 'Matrimonial Law',
    desc: 'Legal support for divorce and other matrimonial matters.',
    img: '/images/Matrimonial%20Law.png',
  },
  {
    id: 'custody',
    num: '05',
    title: 'Child Custody & Family Matters',
    sub: 'Family Law',
    desc: 'Guidance for family matters involving children and custody.',
    img: '/images/Family%20Law.png',
  },
  {
    id: 'property',
    num: '06',
    title: 'Property, Landlord & Tenant',
    sub: 'Property Law',
    desc: 'Legal support for property, landlord and tenant matters.',
    img: '/images/Property%20Law_%20Landlord%20%26%20Tenant%20Support.png',
  },
  {
    id: 'corporate',
    num: '07',
    title: 'Corporate & Commercial Law',
    sub: 'Corporate Law',
    desc: 'Legal guidance for business and commercial matters.',
    img: '/images/Corporate%20Law%20in%20the%20City.png',
  },
  {
    id: 'tribunal',
    num: '08',
    title: 'Tribunal & Regulatory Matters',
    sub: 'Tribunal Representation',
    desc: 'Legal support for tribunal and regulatory proceedings.',
    img: '/images/Tribunal%20%26%20Regulatory%20Legal%20Office.png',
  },
  {
    id: 'documentation',
    num: '09',
    title: 'Will Drafting & Documentation',
    sub: 'Legal Documentation',
    desc: 'Support with wills and other legal documents.',
    img: '/images/Will%20%26%20Documentation%20Desk%20Scene.png',
  },
];

export default function PracticeAreas() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-[5vw] bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* ── SECTION HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary mb-4">
              Areas of Practice
            </div>
            <h2 className="font-serif text-[clamp(32px,4vw,54px)] font-light leading-[1.1] text-primary">
              Our Core <em className="italic text-secondary font-medium">Expertise</em>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              href="/practices" 
              className="group flex items-center gap-3 text-[11px] uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors"
            >
              View All Services
              <span className="w-8 h-[2px] bg-secondary group-hover:w-12 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* ── PRACTICE AREAS GRID ── */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {practices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link 
                href={`/practices#${practice.id}`} 
                className="group block bg-white border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden rounded-sm"
              >
                {/* IMAGE WRAPPER */}
                <div className="relative w-full aspect-[16/9] md:aspect-[3/2] overflow-hidden bg-primary">
                  <OptimizedImage
                    src={practice.img} 
                    alt={practice.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                    fallback="article"
                    previewWhileLoading
                    className="object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out opacity-90 group-hover:opacity-100"
                  />
                  
                  {/* Subtle Dark Overlay for premium feel */}
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                  
                  {/* Animated Gold Line at the bottom of the image */}
                  <div className="absolute bottom-0 left-0 h-[4px] bg-secondary w-full scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 z-20" />
                  
                  {/* Floating Number Badge */}
                  <div className="absolute top-4 left-4 bg-primary/90 text-secondary font-serif text-xl px-4 py-1.5 z-20 shadow-md">
                    {practice.num}
                  </div>
                </div>

                {/* CONTENT WRAPPER */}
                <div className="p-8 md:p-10">
                  <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3 text-primary group-hover:text-secondary transition-colors">
                    {practice.title}
                  </h3>
                  <h4 className="text-[10px] tracking-[0.15em] uppercase text-foreground/50 font-bold mb-6">
                    {practice.sub}
                  </h4>
                  <p className="text-[14px] md:text-[15px] leading-relaxed text-foreground/80 mb-8 font-sans">
                    {practice.desc}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-secondary group-hover:translate-x-2 transition-transform duration-300">
                    Explore Practice <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
