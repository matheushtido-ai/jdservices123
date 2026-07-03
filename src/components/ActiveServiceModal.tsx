import { motion, AnimatePresence } from 'motion/react';
import { ServiceItem } from '../types';
import IconRenderer from './IconRenderer';

interface ActiveServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInitiateQuote: () => void;
}

export default function ActiveServiceModal({ service, onClose, onInitiateQuote }: ActiveServiceModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        id="service-modal-root"
      >
        {/* Backdrop overlay */}
        <motion.div
          className="absolute inset-0 bg-brand-navy/60 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        >
          {/* Header image background with close button */}
          <div className="relative h-48 md:h-60 w-full">
            <img 
              src={service.imageUrl} 
              alt={service.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent" />
            
            {/* Close Button */}
            <button 
              id="close-service-modal"
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-md transition-all focus:outline-none"
            >
              <IconRenderer name="X" size={20} />
            </button>

            {/* Float Badge/Icon */}
            <div className="absolute bottom-4 left-6 flex items-center gap-3 text-white">
              <div className="p-3 bg-brand-blue rounded-xl text-white shadow-lg">
                <IconRenderer name={service.iconName} size={28} />
              </div>
              <div>
                <span className="text-brand-lime text-xs font-bold tracking-widest uppercase">
                  Service Category
                </span>
                <h3 className="text-2xl font-bold font-display">{service.title}</h3>
              </div>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 md:p-8 overflow-y-auto flex-1 flex flex-col gap-5">
            <div>
              <p className="text-slate-600 text-base leading-relaxed">
                {service.extendedDescription}
              </p>
            </div>

            {/* Checklist of specific benefits */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-blue-50">
              <h4 className="text-brand-navy text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <IconRenderer name="Award" size={16} className="text-brand-green" />
                Service Standards & Scope Include:
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-slate-700 font-medium">
                    <span className="text-brand-green shrink-0 mt-0.5">
                      <IconRenderer name="Check" size={14} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-navy/5 p-4 rounded-xl text-xs text-slate-500">
              💡 <strong>Our Promise:</strong> Every clean complies with our meticulous quality-checklist overseen by professional bilingual site leads.
            </div>
          </div>

          {/* Modal Footer CTAs */}
          <div className="p-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end bg-slate-50">
            <button
              id="modal-cancel-btn"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-slate-600 hover:text-brand-navy font-semibold text-sm transition focus:outline-none"
            >
              Close
            </button>
            <button
              id="modal-quote-btn"
              onClick={() => {
                onInitiateQuote();
                onClose();
              }}
              className="px-6 py-2.5 bg-brand-navy hover:bg-brand-blue text-white rounded-full font-bold text-sm shadow-md transition-all duration-300 hover:scale-105"
            >
              Get Free Estimate
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
