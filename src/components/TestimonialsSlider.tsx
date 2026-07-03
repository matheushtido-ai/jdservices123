import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_DATA } from '../types';
import IconRenderer from './IconRenderer';

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        nextReview();
      }, 5000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered]);

  const activeReview = TESTIMONIALS_DATA[currentIndex];

  return (
    <div 
      className="relative w-full max-w-4xl mx-auto flex flex-col items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Upper double quotes decoration visual anchors */}
      <div className="text-[120px] leading-none text-slate-100 font-display select-none absolute -top-16 -left-4 md:-left-12 z-0 font-bold opacity-70">
        “
      </div>
      
      {/* Dynamic Animated Slider Container */}
      <div className="relative w-full z-10 bg-white rounded-3xl p-6 md:p-12 shadow-xl border border-slate-100 min-h-[300px] flex flex-col justify-between overflow-hidden">
        
        {/* Subtle sliding light blue decorative background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-full pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="flex-1 flex flex-col justify-between"
          >
            {/* Top info and gold rating */}
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400">
                    <IconRenderer name="Star" size={18} className="fill-amber-400 text-amber-500" />
                  </span>
                ))}
              </div>

              {/* Verified Badge */}
              <div className="flex items-center gap-1 bg-blue-50 text-brand-blue text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full w-fit mb-4">
                <IconRenderer name="ShieldCheck" size={10} />
                Verified Client Review
              </div>

              <blockquote className="text-brand-navy font-display text-lg md:text-xl font-medium leading-relaxed italic pr-4">
                "{activeReview.comment}"
              </blockquote>
            </div>

            {/* Client Signature metadata */}
            <div className="flex justify-between items-end border-t border-slate-100 pt-6 mt-6">
              <div>
                <h5 className="font-bold text-brand-navy text-sm md:text-base">
                  {activeReview.name}
                </h5>
                <p className="text-xs text-rose-600/70 text-slate-500 font-medium">
                  {activeReview.role}
                </p>
              </div>

              <div className="text-slate-400 text-xs font-semibold font-mono">
                {activeReview.date}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Control Actions & Dot index Indicators */}
      <div className="flex items-center gap-6 mt-6 z-20">
        {/* Left Arrow */}
        <button
          id="prev-testimonial-btn"
          onClick={prevReview}
          className="p-3 bg-white hover:bg-brand-navy text-brand-navy hover:text-white rounded-full shadow-md border border-slate-100 transition-all focus:outline-none hover:scale-105"
          aria-label="Previous review"
        >
          <IconRenderer name="ChevronLeft" size={18} />
        </button>

        {/* Dots list indicator */}
        <div className="flex gap-2">
          {TESTIMONIALS_DATA.map((_, index) => (
            <button
              id={`dot-testimonial-${index}`}
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all focus:outline-none ${
                index === currentIndex ? 'w-6 bg-brand-blue' : 'w-2.5 bg-slate-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          id="next-testimonial-btn"
          onClick={nextReview}
          className="p-3 bg-white hover:bg-brand-navy text-brand-navy hover:text-white rounded-full shadow-md border border-slate-100 transition-all focus:outline-none hover:scale-105"
          aria-label="Next review"
        >
          <IconRenderer name="ChevronRight" size={18} />
        </button>
      </div>
    </div>
  );
}
