import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS_DATA } from '../types';
import IconRenderer from './IconRenderer';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-3">
      {FAQS_DATA.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={index}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
              isOpen 
                ? 'border-brand-blue/30 bg-blue-50/20 shadow-md' 
                : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm'
            }`}
          >
            {/* Toggle header item */}
            <button
              id={`faq-btn-${index}`}
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm md:text-base text-brand-navy focus:outline-none transition-colors hover:text-brand-blue"
            >
              <span className="pr-4">{faq.question}</span>
              <div className={`p-1.5 rounded-full shrink-0 transition-transform duration-300 ${isOpen ? 'bg-brand-blue text-white rotate-180' : 'bg-slate-50 text-slate-500'}`}>
                <IconRenderer name="ChevronDown" size={16} />
              </div>
            </button>

            {/* Expandable answer */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <div className="p-5 pt-0 border-t border-slate-50 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
