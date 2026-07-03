import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import IconRenderer from './IconRenderer';

interface LangItem {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  greeting: string;
  tagline: string;
}

const LANGUAGES: LangItem[] = [
  {
    id: 'en',
    name: 'English',
    nativeName: 'Standard English',
    flag: '🇺🇸',
    greeting: 'Welcome! How can we make your home or business sparkle today?',
    tagline: 'Get transparent communication and exact custom quotes with the highest standards.'
  },
  {
    id: 'es',
    name: 'Español',
    nativeName: 'Spanish / Castellano',
    flag: '🇪🇸',
    greeting: '¡Bienvenido! ¿Cómo podemos hacer que su hogar o empresa brille hoy?',
    tagline: 'Disfrute de una atención cercana y presupuestos detallados en su propio idioma.'
  },
  {
    id: 'pt',
    name: 'Português',
    nativeName: 'Portuguese / Brasileiro',
    flag: '🇧🇷',
    greeting: 'Bem-vindo! Como podemos tornar sua casa ou empresa impecável hoje?',
    tagline: 'Conte com transparência total e processos detalhados focados em sua comodidade.'
  }
];

export default function LanguagesBadges() {
  const [activeLang, setActiveLang] = useState<LangItem>(LANGUAGES[0]);

  return (
    <div className="w-full flex flex-col gap-6 items-center">
      
      {/* Languages selector chips */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-xl">
        {LANGUAGES.map((lang) => {
          const isActive = lang.id === activeLang.id;
          return (
            <button
              id={`lang-btn-${lang.id}`}
              key={lang.id}
              onClick={() => setActiveLang(lang)}
              className={`flex-1 p-4 rounded-2xl border-2 text-left transition-all duration-300 focus:outline-none flex items-center justify-between ${
                isActive 
                  ? 'border-brand-green bg-brand-navy-light text-white shadow-lg scale-105'
                  : 'border-slate-800 bg-brand-navy hover:border-slate-600 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl filter drop-shadow hover:scale-110 duration-200">
                  {lang.flag}
                </span>
                <div>
                  <h4 className="text-xs font-bold font-display">{lang.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{lang.nativeName}</p>
                </div>
              </div>
              <div className={`p-1 rounded-full ${isActive ? 'bg-brand-green text-brand-navy' : 'bg-transparent text-transparent'}`}>
                <IconRenderer name="Check" size={12} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic speech bubble rendering translation */}
      <div className="w-full max-w-xl bg-brand-navy-light/60 p-6 rounded-3xl border border-blue-900/40 relative">
        <div className="absolute top-0 left-12 transform -translate-y-1/2 rotate-45 w-4 h-4 bg-blue-900/40 border-l border-t border-blue-900/40 hidden" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLang.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-2 text-center sm:text-left"
          >
            <p className="text-brand-lime font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 justify-center sm:justify-start">
              <IconRenderer name="MessageCircle" size={13} />
              {activeLang.name} Greeting:
            </p>
            <p className="text-white text-base font-semibold leading-relaxed">
              "{activeLang.greeting}"
            </p>
            <div className="h-0.5 w-10 bg-brand-blue rounded-full my-3 mx-auto sm:mx-0" />
            <p className="text-slate-300 text-xs leading-relaxed">
              {activeLang.tagline}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="text-[11px] text-slate-400 max-w-md text-center">
        💡 <strong>Did you know?</strong> Our staff can discuss specific checklists and instructions directly on location in English, Spanish, or Portuguese or via WhatsApp message templates effortlessly!
      </p>
    </div>
  );
}
