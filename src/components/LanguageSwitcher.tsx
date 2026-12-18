'use client';

import { useLanguage } from '@/lib/languageContext';

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1 text-sm font-bold bg-slate-100 text-[#0B4F8A] px-3 py-1.5 rounded-full hover:bg-slate-200 transition-colors"
    >
      <span className={language === 'en' ? 'opacity-100' : 'opacity-50'}>EN</span>
      <span>|</span>
      <span className={language === 'bn' ? 'opacity-100' : 'opacity-50'}>বাংলা</span>
    </button>
  );
}
