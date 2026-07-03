import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import IconRenderer from './IconRenderer';

interface InteractiveQuoteFormProps {
  preselectedService?: string;
  preselectedProperty?: string;
}

const CLEANING_TYPES = [
  { id: 'Commercial Cleaning', flexLabel: 'Commercial Cleaning', icon: 'Building2' },
  { id: 'Condominium Cleaning', flexLabel: 'Condominium Cleaning', icon: 'Building' },
  { id: 'Residential Cleaning', flexLabel: 'Residential Cleaning', icon: 'Home' },
  { id: 'Construction Cleaning', flexLabel: 'Construction Cleaning', icon: 'Trash2' },
  { id: 'Window Cleaning', flexLabel: 'Window Cleaning', icon: 'Wind' },
  { id: 'Upholstery Cleaning', flexLabel: 'Upholstery Cleaning', icon: 'Sparkles' }
];

const PROPERTY_TYPES = [
  'Home', 'Apartment', 'Condo', 'Office', 'Commercial Space', 'Community / Condominium', 'Other'
];

const FREQUENCIES = [
  { label: 'One-Time', desc: 'Thorough single deep-clean' },
  { label: 'Weekly', desc: 'Full weekly recurring' },
  { label: 'Bi-Weekly', desc: 'Every two weeks (popular)' },
  { label: 'Monthly', desc: 'Monthly upkeep scheduling' },
  { label: 'Custom Schedule', desc: 'Custom intervals or periodic' }
];

export default function InteractiveQuoteForm({ preselectedService, preselectedProperty }: InteractiveQuoteFormProps) {
  const [step, setStep] = useState(1);
  const [cleaningType, setCleaningType] = useState('Residential Cleaning');
  const [propertyType, setPropertyType] = useState('Home');
  const [frequency, setFrequency] = useState('Bi-Weekly');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    contactMethod: 'Phone',
    message: '',
    consent: false
  });

  const [validationError, setValidationError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Apply preselected parameters dynamically
  useEffect(() => {
    if (preselectedService) {
      setCleaningType(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedProperty) {
      setPropertyType(preselectedProperty);
    }
  }, [preselectedProperty]);

  const validateStep1 = () => {
    if (!cleaningType) {
      setValidationError('Please select a cleaning service type.');
      return false;
    }
    if (!propertyType) {
      setValidationError('Please select a property type.');
      return false;
    }
    if (!frequency) {
      setValidationError('Please choose your preferred schedule frequency.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const validateStep2 = () => {
    if (!formData.fullName.trim()) {
      setValidationError('Please provide your full name.');
      return false;
    }
    if (!formData.phone.trim()) {
      setValidationError('Please provide a contact phone number.');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setValidationError('Please provide a valid email address.');
      return false;
    }
    if (!formData.address.trim()) {
      setValidationError('Please provide the physical service address.');
      return false;
    }
    if (!formData.consent) {
      setValidationError('You must consent to be contacted regarding this quote.');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setValidationError('');
    setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setIsSubmitted(true);
    }
  };

  // Compile formatting preset text dynamically to push to WhatsApp
  const generateWhatsAppHref = () => {
    const textMessage = `Hello JD Services Cleaning! I just submitted a free quote request:
- Service Needed: ${cleaningType}
- Property Structure: ${propertyType}
- Desired Routine: ${frequency}
- Client Name: ${formData.fullName}
- Phone: ${formData.phone}
- Email: ${formData.email}
- Address: ${formData.address}
- Preferred Callback: ${formData.contactMethod}
- Note: ${formData.message || 'None'}`;
    
    return `https://wa.me/17862951749?text=${encodeURIComponent(textMessage)}`;
  };

  return (
    <div className="w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row min-h-[550px]">
      
      {/* Visual brand anchor sidebar */}
      <div className="md:w-1/3 bg-brand-navy p-8 text-white flex flex-col justify-between relative overflow-hidden">
        {/* Background bubbles styling decorations */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-brand-blue/20 blur-xl" />
        <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full bg-brand-lime/10 blur-xl" />
        
        <div className="relative z-10">
          <span className="text-brand-lime font-bold uppercase tracking-wider text-xs bg-brand-lime/10 px-3 py-1 rounded-full border border-brand-lime/20 inline-block mb-4">
            Instant Estimates
          </span>
          <h3 className="text-2xl font-bold font-display leading-tight">
            Let's Personalize Your Plan.
          </h3>
          <p className="text-slate-300 text-xs mt-3 leading-relaxed">
            Specify your dimensions and scheduling. We provide precise, transparent proposals with no surprise fees.
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-4 mt-8 md:mt-0">
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="text-brand-lime">
              <IconRenderer name="Award" size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Trust Assurance</p>
              <p className="text-[10px] text-slate-300">100% Client Satisfaction Guarantee</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="text-brand-blue">
              <IconRenderer name="Globe" size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Bilingual Support</p>
              <p className="text-[10px] text-slate-300">English • Español • Português</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main interactive area */}
      <div className="flex-1 p-6 md:p-10 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                {/* Steps tracker progress meter */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1.5 items-center">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${step === 1 ? 'bg-brand-navy text-white' : 'bg-slate-100 text-slate-500'}`}>
                      Step 1: Details
                    </span>
                    <span className="text-slate-300 text-xs">➔</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${step === 2 ? 'bg-brand-navy text-white' : 'bg-slate-100 text-slate-500'}`}>
                      Step 2: Contact Info
                    </span>
                  </div>
                  <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-blue transition-all duration-300"
                      style={{ width: step === 1 ? '50%' : '100%' }}
                    />
                  </div>
                </div>

                {validationError && (
                  <div className="bg-red-50 text-red-600 text-xs font-semibold p-3.5 rounded-xl border border-red-100 flex items-center gap-2 mb-4">
                    ⚠️ {validationError}
                  </div>
                )}

                {/* STEP 1 CONTROLS */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <label className="block text-brand-navy font-bold text-sm mb-3">
                        1. What service do you need?
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                        {CLEANING_TYPES.map((type) => {
                          const isSel = cleaningType === type.id;
                          return (
                            <button
                              type="button"
                              id={`quote-service-${type.id}`}
                              key={type.id}
                              onClick={() => setCleaningType(type.id)}
                              className={`p-3 rounded-xl border-2 text-left transition-all duration-200 flex flex-col justify-between min-h-[105px] focus:outline-none ${
                                isSel
                                  ? 'border-brand-blue bg-blue-50/50 shadow-sm'
                                  : 'border-slate-100 hover:border-slate-300 bg-white'
                              }`}
                            >
                              <div className={`p-1.5 rounded-lg w-fit ${isSel ? 'bg-brand-blue text-white' : 'bg-slate-50 text-slate-500'}`}>
                                <IconRenderer name={type.icon} size={18} />
                              </div>
                              <span className="text-[11px] font-bold text-brand-navy mt-1.5 break-words line-clamp-2">
                                {type.flexLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-brand-navy font-bold text-sm mb-2">
                        2. Select Property Structure:
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PROPERTY_TYPES.map((prop) => {
                          const isSel = propertyType === prop;
                          return (
                            <button
                              type="button"
                              id={`quote-prop-${prop}`}
                              key={prop}
                              onClick={() => setPropertyType(prop)}
                              className={`px-4 py-2 rounded-full border text-xs font-semibold transition-all focus:outline-none ${
                                isSel
                                  ? 'border-brand-navy bg-brand-navy text-white'
                                  : 'border-slate-200 hover:border-slate-400 bg-white text-slate-600'
                              }`}
                            >
                              {prop}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-brand-navy font-bold text-sm mb-2.5">
                        3. Desired Session Frequency:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {FREQUENCIES.map((freq) => {
                          const isSel = frequency === freq.label;
                          return (
                            <button
                              type="button"
                              id={`quote-freq-${freq.label}`}
                              key={freq.label}
                              onClick={() => setFrequency(freq.label)}
                              className={`p-2.5 rounded-xl border text-left transition-all focus:outline-none ${
                                isSel
                                  ? 'border-brand-green bg-gradient-to-r from-brand-green/10 to-brand-green/5 text-brand-navy font-bold'
                                  : 'border-slate-100 bg-white text-slate-600'
                              }`}
                            >
                              <p className="text-[11px] font-bold">{freq.label}</p>
                              <p className="text-[9px] text-slate-400 font-medium mt-0.5">{freq.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 CONTROLS */}
                {step === 2 && (
                  <form onSubmit={handleSubmit}>
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            placeholder="786-555-0199"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            placeholder="johndoe@gmail.com"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1">
                            Service Address *
                          </label>
                          <input
                            type="text"
                            placeholder="123 Cleary Way, Doral, FL"
                            required
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">
                          How should we contact you?
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {['Phone', 'Text Message', 'Email', 'WhatsApp'].map((method) => {
                            const isSel = formData.contactMethod === method;
                            return (
                              <button
                                type="button"
                                key={method}
                                onClick={() => setFormData({ ...formData, contactMethod: method })}
                                className={`p-2.5 rounded-lg border text-center text-xs font-bold transition focus:outline-none ${
                                  isSel
                                    ? 'border-brand-blue bg-blue-50 text-brand-blue'
                                    : 'border-slate-100 hover:border-slate-200 bg-white text-slate-500'
                                }`}
                              >
                                {method}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1">
                          Message / Specific Needs
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Tell us about special stains, specific key access rules, or extra services needed like back-patios or internal ovens..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-blue resize-none"
                        />
                      </div>

                      <label className="flex items-start gap-2 cursor-pointer mt-1">
                        <input
                          type="checkbox"
                          checked={formData.consent}
                          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                          className="mt-0.5 accent-brand-green"
                        />
                        <span className="text-[10px] text-slate-500 leading-tight">
                          I agree to be contacted by JD Services Cleaning regarding my quote request. We respect your security private credentials.
                        </span>
                      </label>
                    </motion.div>
                  </form>
                )}
              </div>

              {/* ACTION ROW */}
              <div className="flex gap-3 justify-end pt-6 mt-6 border-t border-slate-100">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-2.5 rounded-xl text-slate-500 hover:text-brand-navy text-xs font-bold transition focus:outline-none"
                  >
                    Back
                  </button>
                )}

                {step === 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-3 bg-brand-navy hover:bg-brand-blue text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md hover:scale-105"
                  >
                    Continue
                    <IconRenderer name="ArrowRight" size={13} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="px-6 py-3 bg-brand-green hover:bg-brand-lime text-slate-900 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md hover:scale-105"
                  >
                    Submit Free Quote Request 🚀
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* SUCCESS SUBMITTED CONTAINER */
            <motion.div
              key="submitted"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex-1 flex flex-col justify-center items-center text-center p-4 md:p-8"
            >
              <div className="p-4 bg-brand-navy text-white rounded-full sparkle-glow shadow-xl mb-4 text-brand-green text-3xl">
                ✨
              </div>
              <h4 className="text-2xl font-bold font-display text-brand-navy">
                Quote Request Submitted!
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mt-2 leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. We received your request for <strong>{cleaningType}</strong> at <strong>{propertyType}</strong>.
              </p>

              {/* Layout layout summarizing selections */}
              <div className="bg-slate-50 p-5 rounded-2xl w-full max-w-md border border-dashed border-slate-300 my-5 text-left text-xs text-slate-700 space-y-2">
                <p className="font-bold text-brand-navy uppercase tracking-wider text-[10px] pb-1 border-b border-slate-200">
                  📋 Request Receipt Summary
                </p>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <span className="text-slate-400 font-medium">Desired Service:</span>
                  <span className="font-bold text-right text-brand-navy">{cleaningType}</span>
                  
                  <span className="text-slate-400 font-medium">Property Size:</span>
                  <span className="font-bold text-right text-brand-navy">{propertyType}</span>

                  <span className="text-slate-400 font-medium font-display">Schedule Focus:</span>
                  <span className="font-bold text-right text-brand-navy">{frequency}</span>

                  <span className="text-slate-400 font-medium">Bilingual Callback:</span>
                  <span className="font-bold text-right text-brand-blue">{formData.contactMethod}</span>
                  
                  <span className="text-slate-400 font-medium">Phone Connected:</span>
                  <span className="font-bold text-right text-brand-navy">{formData.phone}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 w-full max-w-xs">
                {/* Immediate WhatsApp Dispatch Action */}
                <a
                  href={generateWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105"
                >
                  <IconRenderer name="MessageCircle" size={16} />
                  Send Instantly with WhatsApp 💬
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      phone: '',
                      email: '',
                      address: '',
                      contactMethod: 'Phone',
                      message: '',
                      consent: false
                    });
                  }}
                  className="px-5 py-2.5 text-slate-500 hover:text-brand-navy text-xs font-semibold hover:underline"
                >
                  Create Another Quote Request
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
