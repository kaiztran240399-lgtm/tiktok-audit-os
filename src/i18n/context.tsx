import { createContext, useContext, useState } from 'react';
import { uiTranslations } from './translations/ui';

export type Lang = 'vi' | 'zh' | 'en';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('vi');

  const t = (key: string): string => {
    const keys = key.split('.');
    let node: any = uiTranslations;
    for (const k of keys) {
      if (!node || typeof node !== 'object') return key;
      node = node[k];
    }
    if (!node || typeof node !== 'object') return key;
    return (node[lang] as string) ?? (node['en'] as string) ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
