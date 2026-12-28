'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, Shield, Landmark, Gavel, Building, 
  Phone, ArrowRight, CheckCircle2, ChevronDown, 
  Users, Home, Briefcase, FileText, ArrowLeft
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import Link from 'next/link';
import { useSiteLanguage } from '@/i18n/LanguageProvider';
import OptimizedImage from '@/components/OptimizedImage';

// Same Data Structure
const practiceData = [
  {
    id: 'women-child',
    icon: Shield,
    image: '/images/Women%20and%20Child%20Rights%20Advocacy.png',
    title: { en: 'Women & Child Rights Law', hi: 'Women & Child Rights Law' },
    overview: {
      en: "Protecting the rights, safety, and future of women and children through compassionate yet effective legal representation.",
      hi: "Mahilao aur bacchon ke adhikaar, suraksha aur bhavishya ko kanooni dhaal dena. Hum poori sahanubhuti aur mazboot kanooni karwai ke sath aapke haq ke liye khade hain."
    },
    approach: {
      en: "Our approach combines legal expertise, meticulous preparation, and client-focused advocacy to help clients navigate complex legal challenges with confidence.",
      hi: "Humara tareeka kanooni visheshagyata, gehri tayari aur client-focused advocacy par aadharit hai, taaki aap mushkil cases mein bhi confidence ke sath aage badh sakein."
    },
    services: [
      { en: 'Domestic Violence Matters: Urgent legal protection and restraining orders against abuse.', hi: 'Domestic Violence Matters: Gharelu hinsa ke khilaf turant kanooni suraksha aur orders.' },
      { en: 'Child Protection Cases: Ensuring the absolute safety and well-being of minors.', hi: 'Child Protection Cases: Bacchon ki suraksha aur bhalai ke liye kanooni kadam.' },
      { en: 'Maintenance & Financial Support Claims: Securing your rightful financial independence.', hi: 'Maintenance & Financial Support Claims: Aapka kanooni gujara bhatta aur financial support dilwana.' },
      { en: 'Women\'s Rights Litigation: Fighting workplace harassment, dowry cases, and discrimination.', hi: 'Women\'s Rights Litigation: Dahej, harassment aur bhedbhav ke khilaf ladai.' },
      { en: 'Guardianship Proceedings & Child Welfare: Legal processes for minor care and adoption.', hi: 'Guardianship Proceedings: Bacchon ki dekhbhal aur legal custody ke cases.' },
      { en: 'Protection Orders & Legal Remedies: Immediate court interventions for your safety.', hi: 'Protection Orders & Legal Remedies: Aapki suraksha ke liye turant court orders.' }
    ],
    faqs: [
      { q: { en: "How quickly can I get a protection order?", hi: "Mujhe protection order kitni jaldi mil sakta hai?" }, a: { en: "In cases of imminent threat, we can approach the Magistrate for an ex-parte interim protection order almost immediately.", hi: "Agar khatra zyada hai, toh hum Magistrate se turant (ex-parte) interim protection order laa sakte hain." } },
      { q: { en: "Is it mandatory to go to the police first?", hi: "Kya pehle police ke paas jana zaroori hai?" }, a: { en: "Not always. For domestic violence, you can directly file a complaint before the Magistrate through an advocate.", hi: "Hamesha nahi. Domestic violence ke liye aap lawyer ke through direct court mein complaint file kar sakti hain." } },
      { q: { en: "Can I claim maintenance if I live separately?", hi: "Agar main alag rehti hu toh kya maintenance maang sakti hu?" }, a: { en: "Yes, under various laws, a wife has the right to claim maintenance even if she is living separately due to reasonable causes.", hi: "Haan, agar alag rehne ka valid karaan hai, toh aap gujara bhatta maang sakti hain." } }
    ]
  },
  {
    id: 'divorce',
    icon: Scale,
    image: '/images/Matrimonial%20Law.png',
    title: { en: 'Divorce & Matrimonial Disputes', hi: 'Divorce & Matrimonial Disputes' },
    overview: {
      en: "Guiding clients through sensitive family matters with discretion, clarity, and strong legal advocacy.",
      hi: "Pariwarik aur shadi-shuda zindagi ke vivadon mein hum aapko sahi kanooni raah dikhate hain, taaki aapka case discreet aur clear rahe."
    },
    approach: {
      en: "We focus on protecting your dignity and financial assets, preferring mutual settlements where possible, but ready to fight aggressively in contested matters.",
      hi: "Humari koshish aapsi samjhauta (mutual settlement) karwane ki hoti hai, par agar zaroorat pade toh hum court mein poori takat se aapka paksh rakhte hain."
    },
    services: [
      { en: 'Mutual Consent Divorce: Fast-track, peaceful separation with clear terms.', hi: 'Mutual Consent Divorce: Aapsi sehmati se jaldi aur shanti se divorce.' },
      { en: 'Contested Divorce: Aggressive representation when fighting for your rights is necessary.', hi: 'Contested Divorce: Jab doosri party na maane, toh court mein apne haq ke liye ladai.' },
      { en: 'Judicial Separation: A legal pause to the marriage without complete dissolution.', hi: 'Judicial Separation: Shadi khatam kiye bina kanooni taur par alag rehna.' },
      { en: 'Alimony & Maintenance: Securing your financial future post-separation.', hi: 'Alimony & Maintenance: Alag hone ke baad aapke gujara bhatta aur alimony ka prabandh.' },
      { en: 'Property Settlement: Fair division of joint assets and investments.', hi: 'Property Settlement: Joint property aur bank accounts ka sahi batwara.' },
      { en: 'Marriage Annulment Cases: Declaring a void or voidable marriage legally null.', hi: 'Marriage Annulment Cases: Kuch khaas paristhitiyon mein shadi ko kanooni roop se radd karwana.' }
    ],
    faqs: [
      { q: { en: "What is the cooling-off period in mutual divorce?", hi: "Mutual divorce mein cooling-off period kya hota hai?" }, a: { en: "It is a statutory 6-month wait period after the first motion, though the Supreme Court allows it to be waived in certain cases.", hi: "Ye 6 mahine ka waqt hota hai jo court deta hai, par kuch cases mein ise maaf bhi karwaya ja sakta hai." } },
      { q: { en: "What are grounds for contested divorce?", hi: "Contested divorce kin aadhar par liya ja sakta hai?" }, a: { en: "Cruelty, adultery, desertion, conversion, and mental illness are common statutory grounds in India.", hi: "Maar-peet, dhoka (adultery), bina bataye chhod dena (desertion) jaise aadhar par case hota hai." } },
      { q: { en: "Is Alimony fixed?", hi: "Kya Alimony ki amount fix hoti hai?" }, a: { en: "No, it depends on the income, lifestyle, and liabilities of both parties.", hi: "Nahi, ye dono pati-patni ki aamdani, kharche aur lifestyle par depend karta hai." } }
    ]
  },
  {
    id: 'custody',
    icon: Users,
    image: '/images/Family%20Law.png',
    title: { en: 'Child Custody & Family Matters', hi: 'Child Custody & Family Matters' },
    overview: {
      en: "Protecting parental rights while prioritizing the best interests of the child.",
      hi: "Mata-pita ke adhikaaron ki suraksha karna, jabki bacche ki bhalai aur bhavishya ko sabse upar rakhna."
    },
    approach: {
      en: "Child custody battles are highly emotional. We ensure that the child's environment remains stable and both parents get fair visitation or custody rights.",
      hi: "Custody cases bahut emotional hote hain. Hum ensure karte hain ki bacche par bura asar na pade aur dono parents ko milne ka sahi haq mile."
    },
    services: [
      { en: 'Child Custody Litigation: Fighting for physical and legal custody in family courts.', hi: 'Child Custody Litigation: Family court mein bacche ki custody ke liye ladai.' },
      { en: 'Visitation Rights: Securing meeting schedules for the non-custodial parent.', hi: 'Visitation Rights: Bacche se milne (visitation) ke legal adhikaar tay karwana.' },
      { en: 'Child Support Claims: Ensuring the child\'s education and daily needs are funded.', hi: 'Child Support Claims: Bacche ki padhai aur kharche ke liye support maangna.' },
      { en: 'Fathers\' Rights Representation: Protecting fathers against alienation from their children.', hi: 'Fathers\' Rights Representation: Ek pita ko uske bacche se milne aur judne ka haq dilwana.' },
      { en: 'Family Mediation & Parenting Agreements: Out-of-court scheduling for co-parenting.', hi: 'Family Mediation & Parenting Agreements: Court ke bahar bacche ki parvarish ka agreement banana.' }
    ],
    faqs: [
      { q: { en: "Does the mother always get custody?", hi: "Kya hamesha maa ko hi custody milti hai?" }, a: { en: "No, the court decides based solely on the 'welfare of the child', regardless of the parent's gender.", hi: "Nahi, court sirf ye dekhti hai ki bacche ki bhalai aur achi parvarish kahan hogi." } },
      { q: { en: "What if the other parent stops me from meeting my child?", hi: "Agar doosra parent mujhe bacche se na milne de toh?" }, a: { en: "We can file an urgent application in court to enforce your visitation rights.", hi: "Hum court mein turant application daal kar aapke milne ka haq enforce karwa sakte hain." } }
    ]
  },
  {
    id: 'civil',
    icon: Landmark,
    image: '/images/Civil%20Litigation_%20Rights%20in%20Focus.png',
    title: { en: 'Civil Litigation', hi: 'Civil Litigation' },
    overview: {
      en: "Representing individuals and businesses in a wide range of civil disputes before courts and tribunals.",
      hi: "Courts aur tribunals mein aam logo aur businesses ke civil disputes (diwani mamle) ka samadhan karna."
    },
    approach: {
      en: "We aim for quick interim relief (like injunctions) to protect your assets while preparing a watertight case for the final trial.",
      hi: "Humari pehli koshish turant 'Stay Order' laane ki hoti hai taaki aapka nuksan na ho, aur phir final case mazbooti se ladte hain."
    },
    services: [
      { en: 'Civil Rights Litigation: Protecting your constitutional and statutory rights.', hi: 'Civil Rights Litigation: Aapke kanooni aur samvidhanik adhikaaron ki suraksha.' },
      { en: 'Recovery Suits: Legal action to recover stuck money or unpaid dues.', hi: 'Recovery Suits: Fasa hua paisa ya udhaar wapas nikalwane ke liye court case.' },
      { en: 'Contractual Disputes: Resolving breaches of business or personal agreements.', hi: 'Contractual Disputes: Business ya personal contracts tootne par kanooni karwai.' },
      { en: 'Injunction Matters: Securing stay orders to stop illegal activities against you.', hi: 'Injunction Matters: Aapke khilaf ho rahe galat kaamo ko rokne ke liye Stay Order.' },
      { en: 'Partition Suits: Legally dividing ancestral or jointly owned properties.', hi: 'Partition Suits: Pustaini (ancestral) property ka kanooni batwara.' },
      { en: 'Consumer Disputes: Holding companies accountable for deficient services or faulty goods.', hi: 'Consumer Disputes: Kharab service ya product ke khilaf consumer court mein case.' }
    ],
    faqs: [
      { q: { en: "How do I recover money from a defaulter?", hi: "Kisi se fasa hua paisa kaise nikalwaye?" }, a: { en: "We start with a legal notice, followed by filing a Civil Recovery Suit or an MSME claim if applicable.", hi: "Pehle legal notice bheja jata hai, uske baad court mein Recovery Suit file kiya jata hai." } },
      { q: { en: "What is an Injunction?", hi: "Injunction (Stay Order) kya hota hai?" }, a: { en: "It is a court order directing a person to stop doing a specific action, like stopping illegal construction.", hi: "Ye court ka aadesh hota hai jo kisi ko galat kaam (jaise illegal construction) karne se rokta hai." } }
    ]
  },
  {
    id: 'criminal',
    icon: Gavel,
    image: '/images/Criminal%20Defense%20Legal%20Banner.png',
    title: { en: 'Criminal Defense & Litigation', hi: 'Criminal Defense & Litigation' },
    overview: {
      en: "Strong legal defense and representation across criminal proceedings.",
      hi: "Criminal (faujdari) cases mein ek mazboot aur nidar kanooni defense aur representation."
    },
    approach: {
      en: "We aggressively cross-examine evidence, secure bails, and protect our clients from undue police harassment from day one.",
      hi: "Hum saboothon ki gehri jaanch karte hain, jald se jald bail dilwate hain aur aapko police harassment se bachate hain."
    },
    services: [
      { en: 'Bail Applications: Anticipatory, regular, and default bail processing.', hi: 'Bail Applications: Arrest se pehle (Anticipatory) ya baad mein (Regular) bail dilwana.' },
      { en: 'Criminal Trials: Complete end-to-end representation in District and Sessions Courts.', hi: 'Criminal Trials: Trial court mein shuru se ant tak aapka case ladna.' },
      { en: 'FIR Related Matters: Quashing false FIRs in the High Court.', hi: 'FIR Related Matters: Jhoothi FIR ko High Court se radd (quash) karwana.' },
      { en: 'White-Collar Offenses: Handling corporate fraud, embezzlement, and economic offenses.', hi: 'White-Collar Offenses: Corporate fraud aur aarthik apradho (economic offenses) ke cases.' },
      { en: 'Cheating & Fraud Cases: Defending or prosecuting under IPC 420 / BNS equivalents.', hi: 'Cheating & Fraud Cases: Dhokhadhadi aur fraud ke cases mein kanooni madad.' },
      { en: 'Criminal Appeals & Complaint Cases: Challenging unfair orders in higher courts.', hi: 'Criminal Appeals: Neechli aadalat ke faisle ke khilaf upari court mein appeal.' }
    ],
    faqs: [
      { q: { en: "Can a false FIR be cancelled?", hi: "Kya jhoothi FIR cancel ho sakti hai?" }, a: { en: "Yes, we can file a petition in the High Court under Section 482 CrPC to quash a false FIR.", hi: "Haan, High Court mein petition daal kar jhoothi FIR radd (quash) karwayi ja sakti hai." } },
      { q: { en: "What is the difference between Anticipatory and Regular bail?", hi: "Anticipatory aur Regular bail mein kya farq hai?" }, a: { en: "Anticipatory is sought before arrest, while Regular bail is applied for after a person is already in custody.", hi: "Anticipatory bail arrest hone se pehle li jati hai, aur Regular bail arrest hone ke baad milti hai." } }
    ]
  },
  {
    id: 'property',
    icon: Home,
    image: '/images/Property%20Law_%20Landlord%20%26%20Tenant%20Support.png',
    title: { en: 'Property, Landlord & Tenant', hi: 'Property, Landlord & Tenant' },
    overview: {
      en: "Practical legal solutions for property owners, landlords, tenants, and investors.",
      hi: "Makaan maalik, kirayedar aur property investors ke disputes ka practical kanooni samadhan."
    },
    approach: {
      en: "Property disputes take time, so we focus on immediate legal notices and possession orders to safeguard your real estate investments.",
      hi: "Property disputes lambe chalte hain, isliye humara focus turant legal notice aur kabze (possession) ke orders par hota hai."
    },
    services: [
      { en: 'Eviction Proceedings: Legally removing non-paying or stubborn tenants.', hi: 'Eviction Proceedings: Pareshan karne wale kirayedaro ko kanooni taur par nikalwana.' },
      { en: 'Landlord-Tenant Disputes: Resolving rent control and lease violations.', hi: 'Landlord-Tenant Disputes: Kiraye aur lease agreement tootne ke mamle.' },
      { en: 'Property Documentation: Drafting foolproof sale deeds, leases, and agreements.', hi: 'Property Documentation: Registry, lease aur agreements sahi tareeke se banwana.' },
      { en: 'Possession & Recovery Matters: Reclaiming your illegally occupied property.', hi: 'Possession & Recovery Matters: Illegal kabze se apni property wapas lena.' }
    ],
    faqs: [
      { q: { en: "How can I evict a tenant without a lease agreement?", hi: "Bina agreement ke kirayedar ko kaise nikalwaye?" }, a: { en: "Even without a written lease, a tenancy exists. We send a 15-day legal notice terminating the tenancy before filing an eviction suit.", hi: "Kanooni notice bhej kar hum unhe nikalne ka aadesh de sakte hain, aur fir court mein case file hota hai." } }
    ]
  },
  {
    id: 'corporate',
    icon: Briefcase,
    image: '/images/Corporate%20Law%20in%20the%20City.png',
    title: { en: 'Corporate & Commercial Law', hi: 'Corporate & Commercial Law' },
    overview: {
      en: "Providing businesses with reliable legal guidance and dispute resolution support.",
      hi: "Businesses aur companies ko bharosemand kanooni salah aur dispute resolution support dena."
    },
    approach: {
      en: "We protect your business interests by drafting airtight contracts and aggressively pursuing commercial litigation when necessary.",
      hi: "Hum mazboot contracts banakar aapke business ko bachate hain aur zaroorat padne par commercial litigation me takat se ladte hain."
    },
    services: [
      { en: 'Corporate Advisory & Compliance: Navigating complex business laws.', hi: 'Corporate Advisory: Business laws aur legal compliance me salah.' },
      { en: 'Contract Drafting & Review: Creating secure NDAs, vendor, and employment agreements.', hi: 'Contract Drafting: Safe aur secure business contracts aur agreements banwana.' },
      { en: 'Commercial Disputes & Litigation: Resolving conflicts between businesses or partners.', hi: 'Commercial Disputes: Business partners ya doosri companies ke sath vivad.' },
      { en: 'Legal Notices & Recovery: Sending authoritative notices for unpaid corporate dues.', hi: 'Legal Notices: Business ka fasa hua paisa nikalwane ke liye kade legal notices.' }
    ],
    faqs: [
      { q: { en: "Why is contract review important?", hi: "Business contracts review karna kyu zaroori hai?" }, a: { en: "A minor loophole can cost millions. We ensure all clauses protect you from future liabilities.", hi: "Ek choti si galti ka bada nuksan ho sakta hai. Hum check karte hain ki contract aapke fayde me ho." } }
    ]
  },
  {
    id: 'tribunal',
    icon: Building,
    image: '/images/Tribunal%20%26%20Regulatory%20Legal%20Consultation.png',
    title: { en: 'Tribunal & Regulatory Matters', hi: 'Tribunal & Regulatory Matters' },
    overview: {
      en: "Experienced representation before specialized tribunals and regulatory forums.",
      hi: "Specialized tribunals aur regulatory forums ke saamne anubhavi representation."
    },
    approach: {
      en: "Tribunals have specific, fast-paced rules. We leverage our procedural knowledge to resolve debt, service, and environmental cases efficiently.",
      hi: "Tribunals ke rules alag aur fast hote hain. Hum apni expertise se yahan cases jaldi solve karwate hain."
    },
    services: [
      { en: 'DRT (Debt Recovery Tribunal): Handling bank loans, SARFAESI notices, and property auctions.', hi: 'DRT (Debt Recovery Tribunal): Bank loan, SARFAESI notice aur property auction ke cases.' },
      { en: 'CAT (Central Administrative Tribunal): Resolving central govt employee disputes like transfers or pensions.', hi: 'CAT (Central Administrative Tribunal): Sarkari karmchariyon ke transfer aur pension ke disputes.' },
      { en: 'NGT (National Green Tribunal): Defending businesses against environmental notices and penalties.', hi: 'NGT (National Green Tribunal): Pollution control aur environment related notices handle karna.' },
      { en: 'Appellate Authorities & Regulatory Proceedings: Filing appeals against tribunal orders.', hi: 'Appellate Authorities: Tribunals ke orders ke khilaf appeals file karna.' }
    ],
    faqs: [
      { q: { en: "Can I stop a bank from auctioning my property?", hi: "Kya main bank ko property auction karne se rok sakta hu?" }, a: { en: "Yes, by filing an urgent Securitization Application (SA) in the DRT before the auction date.", hi: "Haan, auction ki date se pehle DRT mein application laga kar ise roka ja sakta hai." } }
    ]
  },
  {
    id: 'documentation',
    icon: FileText,
    image: '/images/Will%20%26%20Documentation%20Desk%20Scene.png',
    title: { en: 'Will Drafting & Documentation', hi: 'Will Drafting & Documentation' },
    overview: {
      en: "Helping individuals secure their assets and legal interests through professionally drafted legal documents.",
      hi: "Professionally drafted documents ke zariye logo ki property aur assets ko future ke liye kanooni taur par surakshit karna."
    },
    approach: {
      en: "We believe prevention is better than litigation. A well-drafted document prevents years of family or business disputes.",
      hi: "Sahi draft kiya hua ek document saalo ke disputes aur court cases se bacha sakta hai."
    },
    services: [
      { en: 'Will Drafting & Registration: Ensuring your wealth goes to your chosen heirs without conflict.', hi: 'Will Drafting: Aapki wasiyat banwana taaki baad me pariwar me jhagda na ho.' },
      { en: 'Legal Notices & Affidavits: Formalizing your legal stance on record.', hi: 'Legal Notices & Affidavits: Aapka kanooni paksh formal tareeke se record par lana.' },
      { en: 'Agreements & Contracts: Drafting MoUs, partnership deeds, and family settlement deeds.', hi: 'Agreements & Contracts: MoU aur pariwarik samjhoute ke papers taiyar karna.' },
      { en: 'Declarations & Property Documentation: Correcting and securing title records.', hi: 'Declarations: Property records aur title ko kanooni roop se theek karwana.' }
    ],
    faqs: [
      { q: { en: "Is it necessary to register a Will?", hi: "Kya Wasiyat (Will) ko register karna zaroori hai?" }, a: { en: "Though not legally mandatory, a registered Will holds much higher evidentiary value and prevents future challenges.", hi: "Kanooni taur par zaroori nahi hai, par register karwane se baad me ise koi challenge nahi kar pata." } }
    ]
  }
];

export default function PracticeAreasPage() {
  // If activeTab is null, we show the Grid. If it has an ID, we show the Detail page.
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const { language, setLanguage } = useSiteLanguage();
  const isHinglish = language === 'hi';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null); 

  useEffect(() => {
    // Check URL Hash on load
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && practiceData.some(p => p.id === hash)) {
        setActiveTab(hash);
        setOpenFaqIndex(null);
      } else {
        setActiveTab(null);
        setOpenFaqIndex(null);
      }
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeContent = practiceData.find(p => p.id === activeTab);
  const lang = isHinglish ? 'hi' : 'en';

  return (
    <main className="min-h-screen bg-background pt-32 pb-16 px-6 md:px-[5vw]">
      
      {/* ── HEADER & LANGUAGE TOGGLE ── */}
      <div className="max-w-6xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-primary/10 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-[1px] bg-secondary" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-secondary">
              Areas of Expertise
            </span>
          </div>
          <h1 className="font-serif text-[clamp(36px,5vw,56px)] font-light leading-[1.1] text-primary">
            Our Legal <em className="italic text-secondary font-medium">Practices</em>
          </h1>
        </div>

        {/* Elegant Language Toggle */}
        <div className="flex items-center bg-primary/5 p-1 rounded-sm border border-primary/10 w-fit">
          <button 
            onClick={() => setLanguage('en')} 
            className={`px-6 py-2.5 text-[11px] font-bold tracking-widest uppercase transition-all duration-300 ${!isHinglish ? 'bg-primary text-secondary shadow-md' : 'text-primary/60 hover:text-primary'}`}
          >
            English
          </button>
          <button 
            onClick={() => setLanguage('hi')} 
            className={`px-6 py-2.5 text-[11px] font-bold tracking-widest uppercase transition-all duration-300 ${isHinglish ? 'bg-primary text-secondary shadow-md' : 'text-primary/60 hover:text-primary'}`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* =========================================
              VIEW 1: THE GRID DIRECTORY (Default)
          ============================================= */}
          {!activeTab && (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {practiceData.map((practice) => (
                <button
                  key={practice.id}
                  onClick={() => {
                    window.location.hash = practice.id; // Updates URL and triggers view change
                  }}
                  className="group bg-white border border-primary/10 rounded-sm shadow-sm hover:shadow-xl hover:border-secondary/50 transition-all duration-300 text-left flex flex-col items-start h-full overflow-hidden"
                >
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-primary">
                    <OptimizedImage src={practice.image} alt={practice.title[lang]} fill sizes="(max-width: 768px) 100vw, 33vw" fallback="article" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-8 flex flex-col items-start flex-grow">
                    <div className="w-14 h-14 bg-primary/5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 flex items-center justify-center rounded-sm mb-6">
                      <practice.icon size={26} className="text-secondary" />
                    </div>
                    <h3 className="font-serif text-xl text-primary mb-3 leading-tight group-hover:text-secondary transition-colors">
                      {practice.title[lang]}
                    </h3>
                    <p className="text-[13.5px] font-sans text-primary/70 line-clamp-3 mb-6 flex-grow">
                      {practice.overview[lang]}
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2 mt-auto">
                      Explore Area <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {/* =========================================
              VIEW 2: THE DEDICATED DETAIL PAGE
          ============================================= */}
          {activeTab && activeContent && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              className="bg-white p-6 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-primary/5 rounded-sm"
            >
              <div className="relative -mx-6 -mt-6 md:-mx-12 md:-mt-12 mb-8 aspect-[16/7] min-h-48 overflow-hidden bg-primary">
                <OptimizedImage src={activeContent.image} alt={activeContent.title[lang]} fill sizes="100vw" fallback="article" className="object-cover" preload />
              </div>
              
              {/* Back Button */}
              <button 
                onClick={() => {
                  window.history.pushState(null, '', window.location.pathname); // Clear hash
                  setActiveTab(null);
        setOpenFaqIndex(null);
                }}
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary/60 hover:text-secondary transition-colors mb-10"
              >
                <ArrowLeft size={16} /> Back to All Practices
              </button>

              {/* Header Title */}
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10 pb-8 border-b border-primary/10">
                <div className="w-16 h-16 bg-primary flex items-center justify-center rounded-sm flex-shrink-0 shadow-md">
                  <activeContent.icon size={30} className="text-secondary" />
                </div>
                <div>
                  <h2 className="font-serif text-3xl md:text-5xl text-primary mb-3">
                    {activeContent.title[lang]}
                  </h2>
                  <p className="text-[15px] md:text-lg leading-relaxed text-primary/70 font-sans max-w-4xl">
                    {activeContent.overview[lang]}
                  </p>
                </div>
              </div>

              {/* Approach Quote */}
              <div className="relative pl-6 py-2 mb-12 max-w-4xl">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary rounded-full" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-secondary block mb-3">
                  {isHinglish ? 'Humara Tareeka (Our Approach)' : 'Strategic Approach'}
                </span>
                <p className="text-[16px] md:text-[18px] leading-relaxed text-primary/90 italic font-medium font-serif">
                  &quot;{activeContent.approach[lang]}&quot;
                </p>
              </div>

              {/* Services Grid - Now highly readable and spread out */}
              <div className="mb-14">
                <h3 className="font-serif text-2xl md:text-3xl text-primary mb-8">
                  {isHinglish ? 'Visheshagya (Core Services)' : 'Core Services Provided'}
                </h3>
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                  {activeContent.services.map((serviceObj, i) => (
                    <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 group">
                      <CheckCircle2 size={20} className="text-secondary mt-1 flex-shrink-0" />
                      <span className="text-[14.5px] md:text-[15.5px] font-sans text-primary/80 leading-relaxed">
                        <strong className="text-primary block mb-1 text-base">{serviceObj[lang].split(':')[0]}</strong>
                        {serviceObj[lang].split(':')[1]}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* FAQs Accordion */}
              <div className="pt-12 border-t border-primary/10 mb-12 max-w-4xl">
                <h3 className="font-serif text-2xl md:text-3xl text-primary mb-8">
                  {isHinglish ? 'Aam Sawaal (FAQ)' : 'Frequently Asked Questions'}
                </h3>
                <div className="space-y-4">
                  {activeContent.faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <div key={index} className="border border-primary/10 bg-white rounded-sm">
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                          className="w-full flex items-center justify-between p-5 md:p-6 hover:bg-primary/5 transition-colors text-left"
                        >
                          <span className="font-sans text-[15px] md:text-[16px] font-semibold text-primary pr-6">
                            {faq.q[lang]}
                          </span>
                          <ChevronDown size={20} className={`text-secondary transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="p-5 md:p-6 pt-0 text-[14.5px] md:text-[15px] text-primary/70 leading-relaxed bg-white">
                                {faq.a[lang]}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inline Call To Action */}
              <div className="mt-8 bg-primary p-8 md:p-12 rounded-sm shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-xl">
                  <h4 className="font-serif text-2xl md:text-3xl text-background mb-3">Require urgent legal assistance?</h4>
                  <p className="text-background/70 text-[14px] md:text-[15px] font-sans">Connect directly with Vidhik Law Associates to discuss your matter and request a consultation.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10 flex-shrink-0">
                  <a href={`tel:${siteConfig.phones[0].replace(/\s/g, '')}`} className="px-8 py-4 bg-secondary text-primary font-bold uppercase tracking-widest text-[11px] hover:bg-white transition-colors flex items-center justify-center gap-2">
                    <Phone size={16} /> Call Now
                  </a>
                  <Link href="/contact" className="px-8 py-4 border border-background/20 text-background font-bold uppercase tracking-widest text-[11px] hover:bg-background/10 transition-colors flex items-center justify-center gap-2">
                    Message Us <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
