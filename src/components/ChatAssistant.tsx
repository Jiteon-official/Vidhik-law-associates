'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bot, Check, ChevronLeft, MessageCircle, Phone, Send, X } from 'lucide-react';
import type { AnswerMap, AnswerScalar, AnswerValue, PracticeAreaId, QuestionDefinition } from '@/types/legal-intake';
import { siteConfig } from '@/config/site';
import { practiceAreas } from '@/data/legal-intake/registry';
import { createContradictionClarificationQuestion, detectIntakeContradictions, getNextQuestions, getSelectedIntents } from '@/data/legal-intake/engine';
import { buildAdvocateSummary } from '@/data/legal-intake/summary';

type ChatMessage = { id: string; role: 'assistant' | 'user'; text: string };

const initialMessage: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hello. I can help you share the basic details of your legal matter for an initial review by ${siteConfig.name}. Please select the area that best describes your matter.`,
};

const whatsappNumber =
  siteConfig.links.whatsapp.match(/wa\.me\/(\d+)/)?.[1] ??
  siteConfig.phones[0].replace(/\D/g, '');

function displayAnswer(value: AnswerValue, question?: QuestionDefinition): string {
  const values = Array.isArray(value) ? value : [value];
  return values.map((item) => {
    const option = question?.options?.find((candidate) => candidate.value === item);
    return option?.label ?? String(item ?? 'Not provided');
  }).join(', ');
}

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [selectedPracticeArea, setSelectedPracticeArea] = useState<PracticeAreaId | null>(null);
  const [intakeAnswers, setIntakeAnswers] = useState<AnswerMap>({});
  const [answeredQuestionIds, setAnsweredQuestionIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<QuestionDefinition | null>(null);
  const [selectedIntentIds, setSelectedIntentIds] = useState<string[]>([]);
  const [textInput, setTextInput] = useState('');
  const [multipleChoiceDraft, setMultipleChoiceDraft] = useState<AnswerScalar[]>([]);
  const [validationError, setValidationError] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [fallbackDescription, setFallbackDescription] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [contactError, setContactError] = useState('');
  const [showSensitiveReminder, setShowSensitiveReminder] = useState(false);
  const sensitiveReminderShown = useRef(false);
  const answerLock = useRef(false);
  const messageCounter = useRef(0);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addMessage = (role: ChatMessage['role'], text: string) => {
    messageCounter.current += 1;
    const id = globalThis.crypto?.randomUUID?.() ??
      `message-${messageCounter.current}`;
    setMessages((previous) => [
      ...previous,
      { id, role, text },
    ]);
  };

  useEffect(() => () => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
  }, []);

  const scheduleAssistantReply = (reply: () => void) => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    setIsTyping(true);
    const delay = 2000 + Math.random() * 2000;
    replyTimer.current = setTimeout(() => {
      replyTimer.current = null;
      setIsTyping(false);
      reply();
    }, delay);
  };

  const selectPracticeArea = (practiceAreaId: PracticeAreaId) => {
    const practiceArea = practiceAreas.find((item) => item.id === practiceAreaId);
    if (!practiceArea || answerLock.current) return;

    answerLock.current = true;
    const firstQuestion = getNextQuestions(practiceAreaId, {}, [])[0] ?? null;
    setSelectedPracticeArea(practiceAreaId);
    setIntakeAnswers({});
    setAnsweredQuestionIds([]);
    setSelectedIntentIds([]);
    setActiveQuestion(null);
    setIsComplete(false);
    setFallbackDescription('');
    setTextInput('');
    setMultipleChoiceDraft([]);
    addMessage('user', practiceArea.name);

    scheduleAssistantReply(() => {
      addMessage(
        'assistant',
        firstQuestion
          ? `Thank you. I will ask a few relevant questions so the advocate can understand your matter better.\n\n${firstQuestion.clientPrompt}`
          : 'Please describe your matter briefly. I will pass your description to the advocate for review.',
      );
      setActiveQuestion(firstQuestion);
      const showReminder = Boolean(firstQuestion?.sensitive && !sensitiveReminderShown.current);
      setShowSensitiveReminder(showReminder);
      if (showReminder) sensitiveReminderShown.current = true;
      answerLock.current = false;
    });
  };
  const handleAnswer = (value: AnswerValue, displayValue?: string) => {
    if (!activeQuestion || !selectedPracticeArea || answerLock.current) return;
    answerLock.current = true;
    setValidationError('');

    const question = activeQuestion;
    const updatedAnswers: AnswerMap = { ...intakeAnswers, [question.id]: value };
    const updatedAnsweredIds = [...answeredQuestionIds, question.id];

    addMessage('user', displayValue ?? displayAnswer(value, question));
    setIntakeAnswers(updatedAnswers);
    setAnsweredQuestionIds(updatedAnsweredIds);
    setActiveQuestion(null);
    setTextInput('');
    setMultipleChoiceDraft([]);

    const intents = getSelectedIntents(selectedPracticeArea, updatedAnswers);
    setSelectedIntentIds(intents);

    const nextQuestions = getNextQuestions(
      selectedPracticeArea,
      updatedAnswers,
      updatedAnsweredIds,
    );
    const safetyFollowUp = nextQuestions.find((item) => item.id.endsWith('-immediate-danger-check'));
    const reportsSafetyConcern = ['concern', 'immediate-danger', 'safety-concern', 'arrest-risk'].includes(String(value));
    const prioritizedSafetyQuestion = reportsSafetyConcern && question.id.toLowerCase().includes('safety')
      ? safetyFollowUp ?? null
      : null;
    const unresolvedContradiction = detectIntakeContradictions(selectedPracticeArea, updatedAnswers)
      .find((item) => !Object.prototype.hasOwnProperty.call(updatedAnswers, `clarification-${item.id}`));
    const nextQuestion = prioritizedSafetyQuestion
      ?? (unresolvedContradiction
        ? createContradictionClarificationQuestion(selectedPracticeArea, unresolvedContradiction)
        : nextQuestions[0] ?? null);

    scheduleAssistantReply(() => {
      if (question.id.endsWith('-immediate-danger-check') && value === 'yes') {
        addMessage('assistant', 'If you may be in immediate danger, contact your local emergency services or a trusted person now. This chatbot cannot provide emergency protection.');
      }
      if (nextQuestion) {
        addMessage('assistant', nextQuestion.clientPrompt);
        const showReminder = Boolean(nextQuestion.sensitive && !sensitiveReminderShown.current);
        setShowSensitiveReminder(showReminder);
        if (showReminder) sensitiveReminderShown.current = true;
        setActiveQuestion(nextQuestion);
      } else {
        setIsComplete(true);
        addMessage(
          'assistant',
          'Thank you. We have the basic details of your matter. Please enter your name and phone number so you can share this information with the advocate.',
        );
      }
      answerLock.current = false;
    });
  };
  const handleTextSubmit = () => {
    if (!activeQuestion) return;
    const rawValue = textInput.trim();
    if (!rawValue) {
      if (activeQuestion.required) setValidationError('Please enter an answer, or use Skip if this question is optional.');
      return;
    }

    const value: AnswerScalar = activeQuestion.responseType === 'number'
      ? Number(rawValue)
      : rawValue;
    const validation = activeQuestion.validation;

    if (typeof value === 'number' && (!Number.isFinite(value) ||
      (validation?.min !== undefined && value < validation.min) ||
      (validation?.max !== undefined && value > validation.max))) {
      setValidationError('Please enter a valid number.');
      return;
    }
    if (typeof value === 'string' && validation?.minLength && value.length < validation.minLength) {
      setValidationError(`Please enter at least ${validation.minLength} characters.`);
      return;
    }
    if (typeof value === 'string' && validation?.maxLength && value.length > validation.maxLength) {
      setValidationError(`Please enter no more than ${validation.maxLength} characters.`);
      return;
    }
    if (typeof value === 'string' && validation?.pattern && !new RegExp(validation.pattern).test(value)) {
      setValidationError('Please check the format and try again.');
      return;
    }
    if (activeQuestion.responseType === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    handleAnswer(value, String(value));
  };

  const skipQuestion = () => {
    if (!activeQuestion || activeQuestion.required) return;
    handleAnswer(null, 'Skipped');
  };

  const submitFallbackDescription = () => {
    const value = fallbackDescription.trim();
    if (!value) {
      setValidationError('Please enter a short description to continue.');
      return;
    }
    if (answerLock.current) return;

    answerLock.current = true;
    addMessage('user', value);
    setValidationError('');
    scheduleAssistantReply(() => {
      setIsComplete(true);
      addMessage('assistant', 'Thank you. We have the basic details of your matter. Please enter your name and phone number so you can share this information with the advocate.');
      answerLock.current = false;
    });
  };
  const resetChat = () => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = null;
    answerLock.current = false;
    setIsTyping(false);
    setMessages([initialMessage]);
    setSelectedPracticeArea(null);
    setIntakeAnswers({});
    setAnsweredQuestionIds([]);
    setSelectedIntentIds([]);
    setActiveQuestion(null);
    setTextInput('');
    setMultipleChoiceDraft([]);
    setValidationError('');
    setIsComplete(false);
    setFallbackDescription('');
    setClientName('');
    setClientPhone('');
    setContactError('');
    setShowSensitiveReminder(false);
    sensitiveReminderShown.current = false;
  };

  const buildWhatsAppMessage = () => buildAdvocateSummary({
    practiceAreaId: selectedPracticeArea ?? 'civil-litigation',
    answers: intakeAnswers,
    clientName,
    clientPhone,
    selectedIntentIds,
    fallbackDescription,
  });  const openWhatsApp = () => {
    const digits = clientPhone.replace(/\D/g, '');
    if (clientName.trim().length < 2) {
      setContactError('Please enter your name so the advocate can identify your enquiry.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setContactError('Please enter a valid phone number, including the country code if needed.');
      return;
    }
    setContactError('');
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderQuestion = () => {
    if (!activeQuestion) return null;

    if (activeQuestion.responseType === 'single-choice' && activeQuestion.options?.length) {
      return (
        <div className="space-y-2">
          {activeQuestion.options.map((option) => (
            <button key={option.id} type="button" onClick={() => handleAnswer(option.value, option.label)}
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left text-sm text-white transition hover:border-white/20 hover:bg-white/[0.08]">
              {option.label}
            </button>
          ))}
        </div>
      );
    }

    if (activeQuestion.responseType === 'boolean') {
      return (
        <div className="grid grid-cols-3 gap-2">
          <button type="button" onClick={() => handleAnswer(true, 'Yes')} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white transition hover:bg-white/[0.08]">Yes</button>
          <button type="button" onClick={() => handleAnswer(false, 'No')} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white transition hover:bg-white/[0.08]">No</button>
          <button type="button" onClick={() => handleAnswer('unknown', "I'm not sure")} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3 text-xs text-white transition hover:bg-white/[0.08]">{"I'm not sure"}</button>
        </div>
      );
    }

    if (activeQuestion.responseType === 'multiple-choice' && activeQuestion.options?.length) {
      return (
        <div className="space-y-2">
          {activeQuestion.options.map((option) => {
            const selected = multipleChoiceDraft.includes(option.value);
            return (
              <button key={option.id} type="button" aria-pressed={selected}
                onClick={() => setMultipleChoiceDraft((current) => selected
                  ? current.filter((value) => value !== option.value)
                  : [...current, option.value])}
                className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${selected ? 'border-white/40 bg-white/15 text-white' : 'border-white/10 bg-white/[0.04] text-white/80 hover:bg-white/[0.08]'}`}>
                <span className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded border border-white/40 align-middle">{selected ? '✓' : ''}</span>
                {option.label}
              </button>
            );
          })}
          <button type="button" disabled={!multipleChoiceDraft.length}
            onClick={() => handleAnswer(multipleChoiceDraft, displayAnswer(multipleChoiceDraft, activeQuestion))}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-black transition disabled:cursor-not-allowed disabled:opacity-40">
            Continue <ArrowRight size={15} />
          </button>
        </div>
      );
    }

    const inputType = activeQuestion.responseType === 'email' ? 'email'
      : activeQuestion.responseType === 'phone' ? 'tel'
      : activeQuestion.responseType === 'number' ? 'number'
      : activeQuestion.responseType === 'date' ? 'date' : 'text';
    const isLongText = activeQuestion.responseType === 'long-text';
    const inputClass = 'min-w-0 w-full flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/30';

    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          {isLongText ? (
            <textarea value={textInput} onChange={(event) => setTextInput(event.target.value)} rows={3}
              onKeyDown={(event) => { if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) handleTextSubmit(); }}
              placeholder="Type your answer... (Ctrl+Enter to send)" className={inputClass} />
          ) : (
            <input value={textInput} onChange={(event) => setTextInput(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Enter') handleTextSubmit(); }}
              type={inputType} placeholder="Type your answer..." className={inputClass} />
          )}
          <button type="button" onClick={handleTextSubmit} disabled={!textInput.trim()}
            className="shrink-0 rounded-lg bg-white p-3 text-black transition disabled:cursor-not-allowed disabled:opacity-30" aria-label="Send answer">
            <Send size={16} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
            role="dialog" aria-label="Legal client intake" className="fixed bottom-24 right-4 z-50 flex max-h-[calc(100dvh-7rem)] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e13] shadow-2xl sm:right-6">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black"><Bot size={18} /></div>
                <div>
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    Legal Assistant
                    <span className="relative flex h-2.5 w-2.5" aria-label="Online">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                  </p>
                  <p className="text-xs text-white/40">Initial client intake</p>
                </div>
              </div>
              <button type="button" onClick={() => setIsOpen(false)} className="rounded-lg p-2 text-white/50 transition hover:bg-white/5 hover:text-white" aria-label="Close chat"><X size={18} /></button>
            </div>

            <div className="grid grid-cols-2 gap-2 border-b border-white/10 px-4 py-3">
              <a href={`tel:${siteConfig.phones[0].replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 rounded-lg bg-white/[0.08] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-white/[0.14]">
                <Phone size={16} /> Call
              </a>
              <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2.5 text-sm font-medium text-black transition hover:bg-[#20bd5a]">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
              {!selectedPracticeArea && !isComplete && (
                <div className="mb-4">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">Choose a practice area</p>
                  <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                    {practiceAreas.map((practiceArea) => (
                      <button key={practiceArea.id} type="button" onClick={() => selectPracticeArea(practiceArea.id)}
                        className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.025] px-4 py-2.5 text-left transition hover:border-white/20 hover:bg-white/[0.06]">
                        <span className="pr-3 text-sm text-white/80">{practiceArea.name}</span><ArrowRight size={16} className="shrink-0 text-white/30 transition group-hover:translate-x-1 group-hover:text-white" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {messages.filter((message) => message.id !== 'welcome').map((message) => (
                    <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`${message.role === 'user' ? 'notranslate ' : ''}max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'bg-white text-black' : 'bg-white/[0.06] text-white/80'}`}>{message.text}</div>
                  </div>
                ))}
              </div>

              {isTyping && (
                <div className="mt-4 flex items-center gap-2 text-white/50" role="status" aria-label="Assistant is typing">
                  <span className="sr-only">Assistant is typing</span>
                  <div className="flex items-center gap-1 rounded-2xl bg-white/[0.06] px-4 py-3">
                    {[0, 1, 2].map((dot) => (
                      <motion.span key={dot} className="h-1.5 w-1.5 rounded-full bg-white/60"
                        animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: dot * 0.16 }} />
                    ))}
                  </div>
                </div>
              )}
              {selectedPracticeArea && activeQuestion && !isComplete && (
                <div className="mt-5">
                  {activeQuestion.sensitive && showSensitiveReminder && <p className="mb-3 text-xs text-white/40">Share only what you are comfortable sharing. Your response will be shared with the advocate for review.</p>}
                  {renderQuestion()}
                  {validationError && <p className="mt-2 text-xs text-rose-300" role="alert">{validationError}</p>}
                  {!activeQuestion.required && <button type="button" onClick={skipQuestion} className="mt-3 text-xs text-white/50 underline underline-offset-4 hover:text-white">Skip this optional question</button>}
                </div>
              )}

              {selectedPracticeArea && !activeQuestion && !isComplete && !isTyping && (
                <div className="mt-5 space-y-2">
                  <textarea value={fallbackDescription} onChange={(event) => setFallbackDescription(event.target.value)} rows={4}
                    placeholder="Briefly describe your matter..." className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-white/30" />
                  <button type="button" onClick={submitFallbackDescription} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-black">Continue <ArrowRight size={15} /></button>
                  {validationError && <p className="text-xs text-rose-300" role="alert">{validationError}</p>}
                </div>
              )}

              {isComplete && (
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black"><Check size={18} /></div>
                    <div><p className="text-sm font-medium text-white">Intake completed</p><p className="text-xs text-white/40">Add contact details to share the summary.</p></div>
                  </div>
                  <div className="space-y-2">
                    <input value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder="Full name" autoComplete="name" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-white/30" />
                    <input value={clientPhone} onChange={(event) => setClientPhone(event.target.value)} placeholder="Phone / WhatsApp number" type="tel" autoComplete="tel" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none placeholder:text-white/30" />
                    {contactError && <p className="text-xs text-rose-300" role="alert">{contactError}</p>}
                    <button type="button" onClick={openWhatsApp} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-white/90"><MessageCircle size={17} />Send These Details to My Advocate on WhatsApp</button>
                  </div>
                </div>
              )}
            </div>

            {selectedPracticeArea && (
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                <button type="button" onClick={resetChat} className="flex items-center gap-1 text-xs text-white/40 transition hover:text-white"><ChevronLeft size={14} />Start over</button>
                <span className="text-[10px] text-white/30">{isComplete ? 'Ready to share' : `${answeredQuestionIds.length} answered`}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 right-4 z-50 flex items-center gap-3 sm:right-6">
        <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-xl">
          Chat with Assistance
        </span>
        <motion.button type="button" onClick={() => setIsOpen((value) => !value)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl"
          aria-label={isOpen ? 'Close legal assistant' : 'Chat with Assistance'}>
          {isOpen ? <X size={21} /> : <MessageCircle size={21} />}
        </motion.button>
      </div>
    </>
  );
}
