'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { translateText } from '@/i18n/translations';

export type SiteLanguage = 'en' | 'hi';

type LanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function SiteLanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguage>('en');
  const originalText = useRef(new WeakMap<Text, string>());
  const originalAttributes = useRef(new WeakMap<Element, Map<string, string>>());

  useEffect(() => {
    const saved = window.localStorage.getItem('vidhik-site-language');
    if (saved === 'en' || saved === 'hi') setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    window.localStorage.setItem('vidhik-site-language', language);

    const savedText = originalText.current;
    const savedAttributes = originalAttributes.current;
    const textAttributes = ['placeholder', 'aria-label', 'title', 'alt'];

    const translateNode = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const textNode = node as Text;
        const parent = textNode.parentElement;
        if (!parent || parent.closest('script, style, noscript, .notranslate, [data-no-translate]')) return;
        if (!savedText.has(textNode)) savedText.set(textNode, textNode.nodeValue ?? '');
        const translated = translateText(savedText.get(textNode) ?? '', language);
        if (textNode.nodeValue !== translated) textNode.nodeValue = translated;
        return;
      }

      if (node instanceof Element) {
        if (node.closest('.notranslate, [data-no-translate]')) return;
        let saved = savedAttributes.get(node);
        if (!saved) {
          saved = new Map<string, string>();
          savedAttributes.set(node, saved);
        }
        for (const name of textAttributes) {
          const current = node.getAttribute(name);
          if (current === null) continue;
          if (!saved.has(name)) saved.set(name, current);
          const translated = translateText(saved.get(name) ?? current, language);
          if (current !== translated) node.setAttribute(name, translated);
        }
      }

      node.childNodes.forEach(translateNode);
    };

    translateNode(document.body);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData' && record.target.nodeType === Node.TEXT_NODE) {
          const target = record.target as Text;
          if (!/[\u0900-\u097F]/.test(target.nodeValue ?? '')) savedText.set(target, target.nodeValue ?? '');
          translateNode(target);
        }
        if (record.type === 'attributes' && record.target instanceof Element) {
          const saved = savedAttributes.get(record.target);
          const value = record.target.getAttribute(record.attributeName ?? '');
          if (saved && value && !/[\u0900-\u097F]/.test(value)) saved.set(record.attributeName ?? '', value);
          translateNode(record.target);
        }
        record.addedNodes.forEach(translateNode);
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: textAttributes,
    });
    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage(current => current === 'en' ? 'hi' : 'en'),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useSiteLanguage must be used inside SiteLanguageProvider');
  return context;
}
