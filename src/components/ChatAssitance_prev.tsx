'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, MessageSquare, Lock, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: string[];
};

const servicesList = [
  "Women & Child Rights Law",
  "Divorce & Matrimonial Disputes",
  "Child Custody & Family Matters",
  "Civil Litigation",
  "Criminal Defense & Litigation",
  "Property, Landlord & Tenant Matters",
  "Corporate & Commercial Law",
  "Tribunal & Regulatory Matters",
  "Will Drafting & Documentation"
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [questionQueue, setQuestionQueue] = useState<string[]>([]);
  const [qIndex, setQIndex] = useState(0);

  const [userData, setUserData] = useState({
    category: '',
    details: '',
    urgency: '',
    name: '',
    phone: '',
    mode: '',
    time: ''
  });

  const whatsappNumber = siteConfig?.links?.whatsapp?.match(/wa\.me\/(\d+)/)?.[1] || siteConfig?.phones?.[0]?.replace(/[^0-9]/g, '') || "918210163975";
  const phoneNumberText = siteConfig?.phones?.[0] || "+91 98765 43210";
  const phoneNumber = phoneNumberText.replace(/\s/g, '');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-0',
      sender: 'bot',
      text: `Hello 👋 Welcome to ${siteConfig.name}. I am your Digital Intake Assistant.`
    },
    {
      id: 'msg-1',
      sender: 'bot',
      text: "Please select your legal department or briefly explain your situation:",
      options: servicesList
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const botReply = async (texts: string[], options?: string[], nextStep?: number) => {
    setIsTyping(true);
    for (let i = 0; i < texts.length; i++) {
      await new Promise(res => setTimeout(res, 1100));
      setMessages(prev => {
        const isLast = i === texts.length - 1;
        return [...prev, { 
          id: Date.now().toString() + i, 
          sender: 'bot', 
          text: texts[i],
          ...(isLast && options ? { options } : {})
        }];
      });
    }
    setIsTyping(false);
    if (nextStep !== undefined) setStep(nextStep);
  };

  const processInput = async (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text }]);
    setInputValue('');
    setIsTyping(true);

    const lowerText = text.toLowerCase();

    // ── STEP 0: DETECT CATEGORY ──
    if (step === 0) {
      let detectedCategory = "";
      let empathyText = "";
      let questionsToAsk: string[] = [];

      const isGreeting = /^(hi|hello|hey|greetings|good morning|good afternoon|good evening|namaste)$/i.test(lowerText);
      if (isGreeting) {
        await botReply(["Hello! To connect you with the appropriate legal strategy, please select a practice area or describe your issue below."], servicesList, 0);
        return;
      }

      const patterns = {
        womenRights: /(women|harass|domestic|violence|in-laws|beating|cruelty|abuse|pwdva|dowry|498a)/i,
        divorce: /(divorce|matrimonial|marriage|separate|separation|annulment|alimony|spouse|affair)/i,
        custody: /(custody|child|visitation|minor|guardianship|grandparents|parenting)/i,
        civil: /(civil|money|agreement|breach|contract|injunction|recover|due|owe|refund|fraud)/i,
        criminal: /(fir|police|arrest|bail|summon|criminal|false case|anticipatory|trial)/i,
        property: /(property|land|tenant|rent|vacate|possession|ancestral|partition|eviction|landlord)/i,
        corporate: /(corporate|business|company|partner|invoice|legal notice|compliance|nda)/i,
        tribunal: /(consumer|product|service|labour|employer|deficiency|regulatory|drt|ngt)/i,
        documentation: /(will|gift deed|affidavit|draft|document|mou|power of attorney)/i
      };

      if (patterns.womenRights.test(lowerText) || text === servicesList[0]) {
        detectedCategory = servicesList[0];
        empathyText = "I am sorry to hear that. Your safety and legal rights are our priority.";
        questionsToAsk = ["Is the harassment physical, verbal, or financial?", "Are you currently living together with your spouse/in-laws?", "Have you reported the matter to the police yet?"];
      } else if (patterns.divorce.test(lowerText) || text === servicesList[1]) {
        detectedCategory = servicesList[1];
        empathyText = "Matrimonial disputes require extreme confidentiality. We will guide you securely.";
        questionsToAsk = ["Is it a Mutual Divorce or a Contested matter?", "How long have you been married?", "Are there any children involved?"];
      } else if (patterns.custody.test(lowerText) || text === servicesList[2]) {
        detectedCategory = servicesList[2];
        empathyText = "Child custody matters are highly sensitive. The welfare of the child is our absolute focus.";
        questionsToAsk = ["What is the age of the child?", "Are you currently living separately?", "Is there any court visitation order already in place?"];
      } else if (patterns.civil.test(lowerText) || text === servicesList[3]) {
        detectedCategory = servicesList[3];
        empathyText = "Civil recovery and breaches require swift, structured legal notices.";
        questionsToAsk = ["What is the approximate financial amount involved?", "Do you have a signed written agreement?", "Do you have clear payment or transaction proofs?"];
      } else if (patterns.criminal.test(lowerText) || text === servicesList[4]) {
        detectedCategory = servicesList[4];
        empathyText = "Criminal defense demands immediate strategic intervention to safeguard your liberty.";
        questionsToAsk = ["Is there an active FIR registered against you or someone else?", "Do you know the specific sections (IPC/BNS) involved?", "Which Police Station is handling this matter?"];
      } else if (patterns.property.test(lowerText) || text === servicesList[5]) {
        detectedCategory = servicesList[5];
        empathyText = "Real estate and landlord-tenant disputes demand precise title verification and swift action.";
        questionsToAsk = ["Is the property ancestral or self-acquired?", "How many family members or parties are involved?", "Has any partition or legal notice taken place yet?"];
      } else if (patterns.corporate.test(lowerText) || text === servicesList[6]) {
        detectedCategory = servicesList[6];
        empathyText = "Commercial compliance and disputes require absolute corporate asset protection.";
        questionsToAsk = ["What is the nature of your business entity or partnership?", "Are there signed agreements, contracts, or unpaid invoices?", "What is the core issue of the dispute?"];
      } else if (patterns.tribunal.test(lowerText) || text === servicesList[7]) {
        detectedCategory = servicesList[7];
        empathyText = "Tribunal matters operate under distinct, fast-paced procedural timelines.";
        questionsToAsk = ["Who is the service provider or employer involved?", "What is the core deficiency or dispute you are facing?", "Do you have any formal supporting documents or notices?"];
      } else if (patterns.documentation.test(lowerText) || text === servicesList[8]) {
        detectedCategory = servicesList[8];
        empathyText = "Foolproof legal documentation protects your family and business from future litigation.";
        questionsToAsk = ["What specific document needs drafting?", "Who are the key parties involved?", "Are there any special instructions or assets involved?"];
      } else {
        await botReply(["Thank you for your message.", "To ensure you receive the right counsel, could you please click your legal category below or expand a bit more?"], servicesList, 0);
        return;
      }

      setUserData(prev => ({ ...prev, category: detectedCategory, details: `*Initial Issue:* ${text}\n\n` }));
      setQuestionQueue(questionsToAsk);
      setQIndex(1); 
      
      await botReply([empathyText, questionsToAsk[0]], undefined, 1);
    }

    // ── STEP 1: Q&A LOOP ──
    else if (step === 1) {
      const previousQuestion = questionQueue[qIndex - 1];
      setUserData(prev => ({ ...prev, details: prev.details + `*Q:* ${previousQuestion}\n*A:* ${text}\n\n` }));

      if (qIndex < questionQueue.length) {
        await botReply([questionQueue[qIndex]], undefined, 1);
        setQIndex(qIndex + 1);
      } else {
        await botReply(["Thank you for providing these details. I have logged them securely.", "How critical or urgent is this matter currently?"], ["Immediate (Priority 24 Hrs)", "This Week", "General Legal Review"], 2);
      }
    }
    // ── STEP 2: URGENCY ──
    else if (step === 2) {
      setUserData(prev => ({ ...prev, urgency: text }));
      await botReply(["Noted.", `To schedule a direct case evaluation with ${siteConfig.name}, may I have your full name?`], undefined, 3);
    }
    // ── STEP 3: NAME ──
    else if (step === 3) {
      if (text.length < 2 || /^(ok|okay|yes|yep|sure|hi|hello)$/i.test(lowerText)) {
        await botReply(["For proper legal logging, a valid name is required. Could you please type your full name?"], undefined, 3);
        return;
      }
      setUserData(prev => ({ ...prev, name: text }));
      await botReply([`Thank you, ${text}.`, "Please provide your 10-digit mobile number so our coordinator can get in touch."], undefined, 4);
    }
    // ── STEP 4: PHONE ──
    else if (step === 4) {
      const cleanedNumber = text.replace(/[-+()\s]/g, '');
      if (!/^[0-9]{10}$/.test(cleanedNumber)) {
        await botReply(["That format seems incorrect. Please enter a valid 10-digit mobile number to ensure our callback reaches you safely."], undefined, 4);
        return;
      }
      setUserData(prev => ({ ...prev, phone: cleanedNumber }));
      await botReply(["Thank you.", "What is your preferred mode of consultation with the Advocate?"], ["Phone Call", "WhatsApp Call", "Office Visit (Chamber)", "Video Consultation"], 5);
    }
    // ── STEP 5: MODE ──
    else if (step === 5) {
      setUserData(prev => ({ ...prev, mode: text }));
      await botReply(["Understood.", "Select a convenient time slot for our team to calendar your appointment:"], ["Morning (10 AM - 1 PM)", "Afternoon (1 PM - 5 PM)", "Evening (5 PM - 8 PM)"], 6);
    }
    // ── STEP 6: FINISH ──
    else if (step === 6) {
      setUserData(prev => ({ ...prev, time: text }));
      await botReply(["Thank you. Your intake registration is complete.", "Opening secure WhatsApp link to hand over your case file to the legal team..."], undefined, 7);

      const formattedDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      const finalMessage = `*NEW LEGAL ENQUIRY*\n\n*Client Name:* ${userData.name}\n*Mobile Number:* ${userData.phone}\n\n*Practice Area:*\n${userData.category}\n\n*--- CASE DETAILS ---*\n${userData.details.trim()}\n\n*Urgency Level:* ${userData.urgency}\n*Consultation Mode:* ${userData.mode}\n*Preferred Slot:* ${text}\n\n*Lead Source:* Elite Website Chatbot\n*Date:* ${formattedDate}\n*Status:* Consultation Requested`;
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(finalMessage)}`;
      setTimeout(() => window.open(waUrl, '_blank'), 1400);
    }
  };

  return (
    <>
      {/* ── PREMIUM TRIGGER BUTTON ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-[9999] bg-secondary text-[#121620] px-5 py-3.5 rounded-full flex items-center gap-2.5 shadow-[0_10px_40px_rgba(197,168,128,0.4)] hover:scale-105 transition-all duration-300 border border-[#121620]/10"
          >
            <MessageSquare size={20} fill="currentColor" />
            <span className="text-[13px] font-bold uppercase tracking-widest">Chat with us</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── CHAT INTERFACE (DARK PREMIUM) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            /* FIX: max-h-[85vh] aur flex-col ensure karte hain ki mobile par katega nahi */
            className="fixed bottom-6 right-4 sm:right-6 z-[9999] w-[calc(100vw-2rem)] sm:w-[380px] max-h-[85vh] bg-primary border border-secondary/30 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden font-sans flex flex-col"
          >
            {/* ── HEADER ── */}
            <div className="p-4 border-b border-secondary/20 flex justify-between items-center bg-primary flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-secondary flex-shrink-0 relative">
                  <Bot size={22} />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-primary rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-white font-bold text-[13px] uppercase tracking-wider leading-tight">
                    Vidhik Law Associates
                  </h4>
                  <p className="text-secondary text-[10px] uppercase tracking-widest font-bold mt-0.5">
                    Legal Assistant
                  </p>
                </div>
              </div>
              
              {/* Mini CTA & Close Buttons */}
              <div className="flex items-center gap-2">
                <a href={`tel:${phoneNumber}`} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-secondary hover:text-primary transition-colors" title="Call Us">
                  <Phone size={14} />
                </a>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors" title="WhatsApp Us">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                </a>
                <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition-colors ml-1">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* ── CHAT BODY ── */}
            <div className="p-4 flex-1 min-h-[300px] overflow-y-auto space-y-4 custom-scrollbar bg-[#111622]">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} 
                    className={`p-3.5 text-[13.5px] leading-relaxed max-w-[85%] shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-secondary text-[#121620] rounded-2xl rounded-tr-sm font-medium' 
                        : 'bg-white/5 text-white border border-white/10 rounded-2xl rounded-tl-sm'
                    }`}
                  >
                    {msg.text}
                  </motion.div>

                  {/* QUICK BUTTONS */}
                  {msg.options && msg.options.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-2 mt-3 justify-start max-w-[98%]">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => processInput(opt)}
                          disabled={isTyping || step === 7}
                          className="px-4 py-2 border border-secondary/40 text-secondary hover:bg-secondary hover:text-[#121620] text-[11px] uppercase tracking-wider font-bold rounded-full transition-all text-left disabled:opacity-40"
                        >
                          {opt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              {/* LOADER */}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5 shadow-sm">
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* ── INPUT AREA ── */}
            <div className="p-4 bg-primary border-t border-secondary/20 flex flex-col gap-2 flex-shrink-0">
              <div className="flex gap-3 items-center">
                <input 
                  type={step === 4 ? "tel" : "text"} 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && processInput(inputValue)}
                  placeholder={step === 4 ? "Enter mobile number..." : "Type or click an option..."}
                  disabled={step === 7 || isTyping}
                  className="flex-1 bg-white/5 text-white px-4 py-3 rounded-full text-[13px] outline-none border border-white/10 focus:border-secondary transition-colors placeholder:text-white/30 disabled:opacity-50"
                />
                <button 
                  onClick={() => processInput(inputValue)}
                  disabled={step === 7 || !inputValue.trim() || isTyping}
                  className="w-11 h-11 bg-secondary text-[#121620] rounded-full flex items-center justify-center hover:scale-105 transition-all flex-shrink-0 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <Send size={18} className="ml-0.5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 mt-2 opacity-70">
                <Lock size={10} className="text-secondary" />
                <span className="text-[9px] uppercase tracking-widest text-white font-bold">
                  Privileged & 100% Confidential
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
