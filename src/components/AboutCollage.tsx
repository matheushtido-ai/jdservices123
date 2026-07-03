import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CollagePhoto {
  url: string;
  title: string;
  description: string;
}

const PHOTOS: CollagePhoto[] = [
  {
    url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop',
    title: 'Spotless Residences',
    description: 'We care for bathrooms, kitchens, and living rooms, leaving them completely refreshed.'
  },
  {
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    title: 'Pristine Commercial Workspaces',
    description: 'Crisp offices and common areas that project quality and trust for your clients.'
  },
  {
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
    title: 'Polished Details',
    description: 'We focus on micro-details: cabinet handles, deep mirrors, and polished surfaces.'
  },
  {
    url: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=800&auto=format&fit=crop',
    title: 'Sparkling Windows',
    description: 'Clear, dirt-free panes that allow ambient natural sunlight to saturate your rooms.'
  }
];

export default function AboutCollage() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Main image preview */}
      <div className="relative h-[320px] md:h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={PHOTOS[activeIndex].url}
            alt={PHOTOS[activeIndex].title}
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Navy gradient label */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/50 to-transparent p-6 text-white flex flex-col justify-end">
          <span className="text-brand-lime text-xs font-bold tracking-widest uppercase mb-1">
            JD Quality Showcase
          </span>
          <h4 className="text-xl font-bold font-display">{PHOTOS[activeIndex].title}</h4>
          <p className="text-sm text-slate-200 mt-1 max-w-md">{PHOTOS[activeIndex].description}</p>
        </div>

        {/* Sparkling star detail helper */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md text-brand-green animate-bounce">
          ✨
        </div>
      </div>

      {/* Mini preview strips */}
      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {PHOTOS.map((photo, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              id={`photo-thumb-${index}`}
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative h-16 md:h-24 rounded-2xl overflow-hidden block transition-all duration-300 focus:outline-none ${
                isActive 
                  ? 'ring-4 ring-brand-green scale-95 shadow-md' 
                  : 'hover:scale-105 opacity-70 hover:opacity-100'
              }`}
            >
              <img 
                src={photo.url} 
                alt={photo.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-brand-navy/10 ${isActive ? 'bg-transparent' : ''}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
