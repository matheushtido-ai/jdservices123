import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SERVICES_DATA, 
  WHY_CHOOSE_DATA, 
  AREAS_SERVED_DATA, 
  PROCESS_STEPS_DATA, 
  ServiceItem 
} from './types';
import IconRenderer from './components/IconRenderer';
import AboutCollage from './components/AboutCollage';
import ActiveServiceModal from './components/ActiveServiceModal';
import InteractiveQuoteForm from './components/InteractiveQuoteForm';
import LanguagesBadges from './components/LanguagesBadges';
import TestimonialsSlider from './components/TestimonialsSlider';
import FaqSection from './components/FaqSection';
import JDLogo from './components/JDLogo';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  
  // High-fidelity state tracking for presetting Quote Form values when taking section action
  const [quoteServicePreset, setQuoteServicePreset] = useState('Residential Cleaning');
  const [quotePropertyPreset, setQuotePropertyPreset] = useState('Home');

  // Back-to-Top trigger indicator
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor screen positions for background shadows & back-to-top buttons
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (window.scrollY > 600) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Preset values and scroll directly to Form block
  const triggerQuotePreset = (service: string, property: string) => {
    setQuoteServicePreset(service);
    setQuotePropertyPreset(property);
    
    const targetElement = document.getElementById('contact');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden bg-[#F3F8FF] selection:bg-brand-blue selection:text-white">
      
      {/* 1. STICKY NAVIGATION BAR */}
      <header 
        id="navbar-header"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' 
            : 'bg-white py-4 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-2 group" id="header-logo-brand">
            <JDLogo className="h-11 md:h-14 w-auto drop-shadow-sm transition-transform group-hover:scale-105 duration-300" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" id="desktop-menu">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About Us', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Why Choose Us', href: '#why-choose-us' },
              { label: 'Areas', href: '#areas' },
              { label: 'Reviews', href: '#reviews' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Contact', href: '#contact' }
            ].map((link) => (
              <a
                id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                key={link.label}
                href={link.href}
                className="text-xs font-bold text-brand-navy hover:text-brand-blue transition-all relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-lime hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:7862951749"
              id="header-phone-link"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-all border border-slate-100"
            >
              <div className="p-1.5 bg-brand-blue/10 rounded-full text-brand-blue">
                <IconRenderer name="Phone" size={14} />
              </div>
              <span className="text-xs font-bold text-brand-navy">786 295-1749</span>
            </a>

            <button
              id="header-quote-action"
              onClick={() => {
                const quoteSec = document.getElementById('contact');
                quoteSec?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2 rounded-full bg-brand-blue text-white hover:bg-brand-navy font-bold text-xs transition duration-300 shadow-md hover:scale-105"
            >
              Get a Free Quote
            </button>
          </div>

          {/* Hamburger Menu Controls */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-brand-navy hover:text-brand-blue font-bold focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <IconRenderer name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>

        </div>
      </header>

      {/* Mobile Menu Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[60px] inset-x-0 z-30 bg-white/95 backdrop-blur-md shadow-2xl p-6 lg:hidden flex flex-col gap-4 border-b border-slate-100"
          >
            <div className="flex flex-col gap-3 font-display">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Why Choose Us', href: '#why-choose-us' },
                { label: 'Areas We Serve', href: '#areas' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact Us', href: '#contact' }
              ].map((link) => (
                <a
                  id={`mob-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-brand-navy hover:text-brand-blue hover:pl-2 transition-all py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="h-px bg-slate-100 my-2" />

            <div className="flex flex-col gap-3 items-center">
              <a 
                href="tel:7862951749"
                className="w-full text-center flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-2xl border font-bold text-xs text-brand-navy"
              >
                <IconRenderer name="Phone" size={14} className="text-brand-blue" />
                Call 786 295-1749
              </a>
              <button
                id="mob-quote-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  const quoteSec = document.getElementById('contact');
                  quoteSec?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full text-center py-3 bg-brand-blue text-white rounded-2xl font-bold text-xs shadow-md transition"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <main className="flex-1 pt-[72px]" id="main-content">
        
        {/* 2. HERO SECTION */}
        <section 
          id="home"
          className="relative min-h-[85vh] lg:min-h-[90vh] bg-brand-navy text-white flex items-center overflow-hidden py-14"
        >
          {/* Cover background visual anchor */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop" 
              alt="Spotless Interior Room" 
              className="w-full h-full object-cover opacity-20 transform scale-105 pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient mapping shapes */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy-light/60" />
            <div className="absolute -bottom-1 left-0 right-0 h-24 bg-gradient-to-t from-[#F3F8FF] to-transparent pointer-events-none" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side text blocks */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
              <span className="text-brand-lime font-extrabold uppercase tracking-widest text-xs md:text-sm bg-brand-lime/10 px-4 py-1.5 rounded-full border border-brand-lime/20 inline-block w-fit mx-auto lg:mx-0">
                ✨ Professional Cleaning Services
              </span>
              
              <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight leading-none text-white">
                Clean Spaces.<br/>
                <span className="text-brand-blue">Better Places.</span><br/>
                <span className="text-brand-lime">Every Time.</span>
              </h1>

              <p className="text-sm md:text-lg text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
                Complete cleaning solutions for businesses, communities, and homes — delivered with absolute professionalism, quality, and trust.
              </p>

              {/* Action Rows */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start items-center">
                <button
                  id="hero-get-quote"
                  onClick={() => {
                    const quoteSec = document.getElementById('contact');
                    quoteSec?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-brand-blue hover:bg-brand-blue/80 text-white font-extrabold rounded-full text-sm shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-brand-blue/20"
                >
                  Get a Free Quote
                </button>
                <a
                  href="tel:7862951749"
                  className="px-8 py-3.5 bg-white text-brand-navy hover:bg-slate-100 font-extrabold rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 border-brand-lime flex items-center justify-center gap-2"
                >
                  <IconRenderer name="Phone" size={16} className="text-brand-blue animate-bounce" />
                  Call Now: 786-295-1749
                </a>
              </div>

              {/* Trust Badge Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 border-t border-white/10 pt-6 max-w-xl mx-auto lg:mx-0">
                {[
                  { title: 'Licensed & Reliable', badge: '🛡️' },
                  { title: 'Trained Team', badge: '👥' },
                  { title: 'Personalized Service', badge: '🎨' },
                  { title: '100% Satisfaction Guarantee', badge: '🏅' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
                    <span className="text-lg">{item.badge}</span>
                    <span className="text-[10px] font-bold text-slate-350 tracking-wider text-slate-300 leading-tight">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* Right side floating image and geometric curves */}
            <div className="lg:col-span-5 hidden lg:block relative h-[500px] w-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-lime to-brand-blue rounded-full filter blur-3xl opacity-25 animate-pulse-subtle" />
              
              {/* Circular Main Image Container */}
              <div className="absolute top-[40px] left-[40px] h-[400px] w-[400px] rounded-full overflow-hidden border-8 border-white/20 shadow-2xl animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=700&auto=format&fit=crop" 
                  alt="Clear Bright Interior Window washing" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Sparkle decorative overlays */}
              <div className="absolute top-10 left-12 p-3 bg-brand-navy-light text-brand-lime rounded-full shadow-lg border border-brand-lime text-xl sparkle-glow">
                ✨
              </div>
              <div className="absolute bottom-16 right-16 p-2 bg-brand-navy-light text-brand-blue rounded-full shadow-lg border border-brand-blue text-sm">
                🧼
              </div>
            </div>

          </div>
        </section>

        {/* 3. QUICK SERVICES HANGER BAR */}
        <section 
          id="quick-bar"
          className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 -mt-8 md:-mt-12"
        >
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-between text-center">
            {[
              { name: 'Commercial Cleaning', id: 'commercial', icon: 'Building2', desc: 'Workplace & office focus' },
              { name: 'Condominium Cleaning', id: 'condominium', icon: 'Building', desc: 'Common lobbying areas' },
              { name: 'Residential Cleaning', id: 'residential', icon: 'Home', desc: 'Living areas & kitchen upkeep' },
              { name: 'Construction Cleaning', id: 'construction', icon: 'Trash2', desc: 'Fine micro-dust detailing' },
              { name: 'Window Cleaning', id: 'window', icon: 'Wind', desc: 'Polished crystal finishes' },
              { name: 'Upholstery Cleaning', id: 'upholstery', icon: 'Sparkles', desc: 'Deep sectional extraction' }
            ].map((q) => (
              <a
                id={`quick-item-${q.id}`}
                key={q.id}
                href="#services"
                className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-slate-50 transition"
              >
                <div className="p-3 bg-brand-navy text-brand-lime rounded-xl group-hover:bg-brand-blue group-hover:text-white transition duration-300 shadow-md">
                  <IconRenderer name={q.icon} size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-brand-navy group-hover:text-brand-blue leading-tight mb-1">
                    {q.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {q.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 4. ABOUT SECTION */}
        <section 
          id="about" 
          className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Text Block */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
                ABOUT JD SERVICES CLEANING
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none mt-1">
                Excellence in Every Detail.
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                At <strong>JD Services Cleaning</strong>, every space receives the pristine care it deserves. We provide complete cleaning solutions for homes, businesses, condominiums, and communities, focusing on quality, reliability, and attention to detail.
              </p>
              <p>
                Our specialized team is professionally trained, fully prepared, and deeply committed to delivering clean, organized, and healthier breathing environments. Whether you need recurring scheduled cleaning, deep sanitation, office cleaning, post-construction drywall dust removal, crystal exterior windows, or upholstery steaming, we are ready to help.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="about-quote-cta"
                onClick={() => {
                  const quoteSec = document.getElementById('contact');
                  quoteSec?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-brand-navy hover:bg-brand-blue text-white rounded-full font-bold text-xs text-center shadow-lg transition duration-300 hover:scale-105"
              >
                Request Your Cleaning Estimate
              </button>
              
              <div className="flex items-center gap-3">
                <div className="text-2xl">🌎</div>
                <div className="text-xs text-slate-500 font-medium">Spoken Fluently:<br/><strong>English • Español • Português</strong></div>
              </div>
            </div>
          </div>

          {/* Right Interactive Image Gallery */}
          <div className="lg:col-span-6">
            <AboutCollage />
          </div>
        </section>

        {/* 5. SERVICES SECTION */}
        <section 
          id="services"
          className="bg-gradient-to-b from-blue-50/50 to-white py-16 md:py-24 border-y border-slate-100"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            
            {/* Header titles */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
              <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
                OUR SERVICES
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none">
                Complete Cleaning Solutions.
              </h2>
              <div className="h-1.5 w-16 bg-brand-green rounded-full mx-auto mt-2" />
              <p className="text-slate-500 text-xs md:text-sm mt-3">
                Select your service category to review custom specs and targeted checklists. Tap any item to inspect our high-standard guarantees.
              </p>
            </div>

            {/* Services Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service) => (
                <div
                  id={`service-card-${service.id}`}
                  key={service.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 hover:border-brand-blue/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card background photo with overlay icon */}
                    <div className="relative h-44 w-full overflow-hidden">
                      <img 
                        src={service.imageUrl} 
                        alt={service.title} 
                        className="w-full h-full object-cover group-hover:scale-115 transition duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-navy/30 group-hover:bg-brand-navy/10 transition duration-300" />
                      
                      {/* Floating Service Icon */}
                      <div className="absolute bottom-4 left-4 p-2.5 bg-brand-navy group-hover:bg-brand-blue text-brand-lime group-hover:text-white rounded-xl transition duration-300 shadow-lg">
                        <IconRenderer name={service.iconName} size={20} />
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg md:text-xl font-bold font-display text-brand-navy group-hover:text-brand-blue transition duration-300">
                        {service.title}
                      </h3>
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-2 line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      id={`learn-more-${service.id}`}
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-extrabold text-brand-blue group-hover:text-brand-navy hover:underline flex items-center gap-1 transition focus:outline-none"
                    >
                      Learn More <IconRenderer name="ArrowRight" size={12} className="group-hover:translate-x-1 duration-200" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 6. WHY CHOOSE US SECTION */}
        <section 
          id="why-choose-us"
          className="bg-brand-navy text-white py-16 md:py-24 relative overflow-hidden"
        >
          {/* Circular vector grids */}
          <div className="absolute -top-16 -right-16 w-60 h-60 rounded-full bg-brand-blue/10 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-brand-green/10 blur-2xl" />

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            
            {/* Header title */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
              <span className="text-brand-lime text-xs font-black uppercase tracking-widest">
                WHY CHOOSE JD SERVICES CLEANING?
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white leading-none">
                Professionalism, Quality, & Trust.
              </h2>
              <p className="text-slate-300 text-xs md:text-sm mt-3">
                We combine industry-leading equipment, multilingual coordinators, and absolute respect for your private property structures.
              </p>
            </div>

            {/* Reason grid items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_DATA.map((reason, idx) => (
                <div
                  id={`why-item-${idx}`}
                  key={idx}
                  className="bg-brand-navy-light/60 p-6 rounded-2xl border border-blue-900/40 relative hover:border-brand-green/35 transition duration-300 flex flex-col justify-between"
                >
                  <div className="absolute top-4 right-4 text-brand-lime opacity-45">
                    ✨
                  </div>
                  <div>
                    {/* Visual icon badge */}
                    <div className="p-3 bg-brand-blue/10 text-brand-lime rounded-xl w-fit mb-4 border border-brand-blue/20">
                      <IconRenderer name={reason.iconName} size={22} />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-white font-display mb-1.5">
                      {reason.title}
                    </h3>
                    <p className="text-[11px] md:text-xs text-slate-300 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 7. LANGUAGES SECTION */}
        <section 
          id="languages"
          className="bg-brand-navy-light border-t border-blue-900/30 py-16 text-white text-center relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col gap-6 items-center">
            <div className="max-w-xl">
              <span className="text-brand-lime text-xs font-black uppercase tracking-widest bg-brand-lime/10 px-3.5 py-1 rounded-full border border-brand-lime/20 inline-block mb-3">
                WE SPEAK 3 LANGUAGES
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-display leading-none">
                Easy Communication. Better Service.
              </h2>
              <p className="text-xs md:text-sm text-slate-300 mt-2">
                Our clean coordinators speak English, Spanish, and Portuguese fluently, facilitating exact requests.
              </p>
            </div>

            {/* Flags module */}
            <LanguagesBadges />
          </div>
        </section>

        {/* 8. RESIDENTIAL CLEANING HOOK */}
        <section 
          id="residential-cleaning"
          className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Visual element on left */}
          <div className="lg:col-span-5 h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-xl relative order-last lg:order-first">
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=700&auto=format&fit=crop" 
              alt="Sparkling residential kitchen workspace" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent" />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-3 shadow-md">
              <span className="text-2xl">🏡</span>
              <div>
                <p className="text-xs font-bold text-brand-navy">Comfort First</p>
                <p className="text-[10px] text-slate-500">A clean home is a peaceful environment.</p>
              </div>
            </div>
          </div>

          {/* Content info on right */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <span className="text-brand-blue text-xs font-black uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 w-fit inline-block">
                FOR HOMES
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none mt-1">
                A Cleaner Home, A Better Routine.
              </h2>
            </div>

            <p className="text-slate-650 text-xs md:text-sm text-slate-650 text-slate-600 leading-relaxed">
              Your home should feel peaceful, fresh, and cared for. JD Services Cleaning helps busy families and homeowners enjoy a cleaner, healthier, and far more comfortable living space without the stress.
            </p>

            <div className="bg-[#F3F8FF]/50 p-6 rounded-2xl border border-[#009CEB]/15 flex flex-col gap-3">
              <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                Residential Standard Points Include:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm text-slate-700">
                {[
                  'Weekly / bi-weekly scheduled options',
                  'Exhaustive deep cleaning services',
                  'Detailing kitchens, tiles, bathrooms & bedrooms',
                  'Personalized cleaning checklists',
                  'Reliable and respectful team leads'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-brand-green shrink-0">
                      <IconRenderer name="Check" size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              id="schedule-residential-action"
              onClick={() => triggerQuotePreset('Residential Cleaning', 'Home')}
              className="px-6 py-3 bg-brand-navy hover:bg-brand-blue text-white rounded-full font-bold text-xs text-center shadow-lg transition duration-300 w-fit hover:scale-105"
            >
              Schedule Residential Cleaning
            </button>
          </div>
        </section>

        {/* 9. COMMERCIAL CLEANING HOOK */}
        <section 
          id="commercial-cleaning"
          className="bg-white py-16 md:py-24 border-y border-[#009CEB]/10"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Content info on left */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="text-brand-blue text-xs font-black uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200/55 w-fit inline-block">
                  FOR BUSINESSES
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none mt-1">
                  Keep Your Business Clean, Professional, & Client-Ready.
                </h2>
              </div>

              <p className="text-slate-650 text-xs md:text-sm text-slate-600 leading-relaxed">
                A pristine, crisp workspace creates an outstanding brand-defining impression for clients, employees, and visitors. JD Services Cleaning provides fully prepared corporate cleaning solutions for offices, boutique showrooms, condominiums, and shared public property spaces.
              </p>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 flex flex-col gap-3">
                <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-1">
                  Commercial Business Standards:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm text-slate-700">
                  {[
                    'Office routine dusting & floor washes',
                    'Common area, lobbies & shared rooms maintenance',
                    'Flexible recurring scheduling hours',
                    'Intense disinfection of high-traffic zones',
                    'Professional crisp company presentation',
                    'Adaptable transparent service agreements'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-brand-blue shrink-0">
                        <IconRenderer name="Check" size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id="schedule-commercial-action"
                onClick={() => triggerQuotePreset('Commercial Cleaning', 'Office')}
                className="px-6 py-3 bg-brand-blue hover:bg-brand-navy text-white rounded-full font-bold text-xs text-center shadow-lg transition duration-300 w-fit hover:scale-105"
              >
                Get a Commercial Cleaning Quote
              </button>
            </div>

            {/* Image on right */}
            <div className="lg:col-span-5 h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-xl relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=700&auto=format&fit=crop" 
                alt="Polished crisp modern office space" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
              <div className="absolute bottom-6 right-6 bg-brand-navy/90 text-white p-4 rounded-2xl flex items-center gap-3 shadow-md border border-white/10">
                <span className="text-2xl">🏢</span>
                <div>
                  <p className="text-xs font-bold text-white">Client-Ready Always</p>
                  <p className="text-[10px] text-slate-350">Boost productivity with clean air.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 10. HOW IT WORKS / PROCESS SECTION */}
        <section 
          id="process"
          className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-slate-100"
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
            <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none">
              Simple, Fast, & Professional.
            </h2>
            <div className="h-1.5 w-16 bg-brand-green rounded-full mx-auto mt-2" />
          </div>

          {/* Process steps layout with line dividers */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Background connecting lines for desktops */}
            <div className="absolute top-[50px] left-[15%] right-[15%] h-1 bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue rounded-full latent hidden lg:block z-0" />

            {PROCESS_STEPS_DATA.map((step, idx) => (
              <div 
                id={`step-item-${step.step}`}
                key={idx}
                className="relative z-10 flex flex-col items-center text-center p-4"
              >
                {/* Numbered circle avatar */}
                <div className="h-16 w-16 rounded-full bg-white hover:bg-brand-navy text-brand-blue hover:text-brand-lime flex items-center justify-center font-display font-black text-xl border-4 border-brand-blue/20 hover:border-brand-navy shadow-lg transition-all duration-300 hover:scale-110 mb-4 cursor-default">
                  {step.step}
                </div>
                
                <h3 className="font-bold text-sm md:text-base text-brand-navy font-display mb-1.5 flex items-center gap-1.5">
                  {step.title}
                  <span className="text-brand-lime">✔</span>
                </h3>
                <p className="text-[11px] md:text-xs text-slate-500 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. CLIENT TESTIMONIALS */}
        <section 
          id="reviews"
          className="bg-gradient-to-b from-white to-blue-50/40 py-16 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            
            {/* Header reviews */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
              <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
                CLIENT REVIEWS
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none">
                Trusted by Homes, Businesses, & Communities.
              </h2>
              <div className="h-1.5 w-16 bg-brand-green rounded-full mx-auto mt-2" />
              
              {/* Star Rating Overview indicator */}
              <div className="flex justify-center items-center gap-1 mt-3 bg-white p-2.5 rounded-full shadow-sm w-fit mx-auto border border-slate-150">
                <div className="flex gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400">
                      <IconRenderer name="Star" size={14} className="fill-amber-400 text-amber-500" />
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-bold text-brand-navy font-mono">4.9 / 5.0 Google Average Rating</span>
              </div>
            </div>

            {/* Testimonial slider overlay */}
            <TestimonialsSlider />

          </div>
        </section>

        {/* 12. AREAS WE SERVE SECTION */}
        <section 
          id="areas"
          className="bg-brand-navy text-white py-16 md:py-24 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-blue/15 blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text blocks */}
            <div className="lg:col-span-7 flex flex-col gap-5 text-center lg:text-left">
              <span className="text-brand-lime text-xs font-black uppercase tracking-widest">
                AREAS WE SERVE
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display leading-none mt-1">
                Florida Service Coverage.
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                JD Services Cleaning proudly serves local private homes, businesses, condominiums, and housing communities in Miami and surrounding counties. We work around key transfer lockboxes and guard-gates efficiently.
              </p>
              
              <div className="bg-brand-navy-light p-4 rounded-xl text-brand-lime text-xs font-bold flex items-center justify-center lg:justify-start gap-2 border border-blue-900/40 w-fit mx-auto lg:mx-0">
                📍 <span>Quick Booking dispatch available in these exact municipalities below:</span>
              </div>
            </div>

            {/* Right side checkmarks grid */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue mb-4">
                Service Locations Included:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {AREAS_SERVED_DATA.map((city, idx) => (
                  <div 
                    id={`area-item-${city.toLowerCase().replace(' ', '-')}`}
                    key={idx} 
                    className="flex items-center gap-2"
                  >
                    <span className="text-brand-lime p-1 bg-brand-lime/10 rounded-full border border-brand-lime/10">
                      <IconRenderer name="Check" size={12} className="stroke-[3]" />
                    </span>
                    <span className="text-slate-200 text-xs md:text-sm font-semibold">{city}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 13. QUOTE FORM / GET IN TOUCH */}
        <section 
          id="contact"
          className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
            <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none">
              Request Your Free Cleaning Quote.
            </h2>
            <div className="h-1.5 w-16 bg-brand-green rounded-full mx-auto mt-2" />
            <p className="text-slate-500 text-xs md:text-sm mt-3">
              Fill out this dynamic free estimator wizard. Our bilingual operations director will trace back of a customized proposal shortly.
            </p>
          </div>

          <InteractiveQuoteForm 
            preselectedService={quoteServicePreset}
            preselectedProperty={quotePropertyPreset}
          />
        </section>

        {/* 14. FAQ SECTION */}
        <section 
          id="faq"
          className="bg-brand-blue/5 py-16 md:py-24 border-t border-slate-100"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            
            {/* Header titles */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-2">
              <span className="text-brand-blue text-xs font-black uppercase tracking-widest">
                FAQ
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-display text-brand-navy leading-none">
                Frequently Asked Questions.
              </h2>
              <div className="h-1.5 w-16 bg-brand-green rounded-full mx-auto mt-2" />
            </div>

            {/* Accordion List Component */}
            <FaqSection />

          </div>
        </section>

      </main>

      {/* 15. BRAND FOOTER */}
      <footer 
        id="footer-main"
        className="bg-brand-navy text-white pt-16 pb-8 border-t border-slate-900 overflow-hidden relative"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 text-sm">
          
          {/* Column 1: Logo & brand representation */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2" id="footer-logo-brand">
              <JDLogo className="h-12 w-auto drop-shadow" />
            </div>

            <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
              Clean Spaces. Better Places. Every Time. Complete premium cleaning solutions for businesses, communities, and homes.
            </p>

            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.instagram.com/jdservicescleaning?igsh=MTVtcGVpdGRnZ2k0Zw%3D%3D&utm_source=qr" 
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-instagram-link"
                  className="p-2.5 bg-brand-navy-light hover:bg-brand-blue text-brand-lime hover:text-white rounded-full transition duration-300 border border-blue-900/35 flex items-center justify-center"
                  aria-label="Instagram handle link"
                >
                  <IconRenderer name="Instagram" size={18} />
                </a>
                <a 
                  href="https://www.facebook.com/share/1F8sLygyX9/?mibextid=wwXIfr" 
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-facebook-link"
                  className="p-2.5 bg-brand-navy-light hover:bg-brand-blue text-brand-lime hover:text-white rounded-full transition duration-300 border border-blue-900/35 flex items-center justify-center"
                  aria-label="Facebook page link"
                >
                  <IconRenderer name="Facebook" size={18} />
                </a>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                Follow us on Instagram & Facebook
              </p>
            </div>
          </div>

          {/* Column 2: Navigation site references */}
          <div className="lg:col-span-2.5 flex flex-col gap-3">
            <h4 className="font-bold relative pb-2 border-b border-white/10 font-display text-sm tracking-widest text-[#009CEB] uppercase">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2 text-xs text-slate-300">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Us', href: '#about' },
                { name: 'Services', href: '#services' },
                { name: 'Why Choose Us', href: '#why-choose-us' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  id={`foot-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  key={link.name} 
                  href={link.href} 
                  className="hover:text-brand-lime hover:translate-x-0.5 duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Service references */}
          <div className="lg:col-span-2.5 flex flex-col gap-3">
            <h4 className="font-bold relative pb-2 border-b border-white/10 font-display text-sm tracking-widest text-[#009CEB] uppercase">
              Services
            </h4>
            <div className="flex flex-col gap-2 text-xs text-slate-300">
              {[
                'Commercial Cleaning',
                'Condominium Cleaning',
                'Residential Cleaning',
                'Construction Cleaning',
                'Window Cleaning',
                'Upholstery Cleaning'
              ].map((serv, idx) => (
                <a 
                  id={`foot-service-ref-${idx}`}
                  key={idx} 
                  href="#services" 
                  className="hover:text-brand-lime hover:translate-x-0.5 duration-200"
                >
                  {serv}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact metrics */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-bold relative pb-2 border-b border-white/10 font-display text-sm tracking-widest text-[#009CEB] uppercase">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-slate-300">
              <a 
                href="tel:7862951749"
                className="flex items-center gap-2 group hover:text-brand-lime"
              >
                <div className="p-1.5 bg-brand-navy-light rounded-lg border border-blue-900/40 text-brand-lime group-hover:bg-brand-blue group-hover:text-white">
                  <IconRenderer name="Phone" size={13} />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono">CALL US DIRECTLY:</span>
                  <span className="font-bold">786-295-1749</span>
                </div>
              </a>

              <a 
                href="mailto:contact@jdcleaning-services.net"
                className="flex items-center gap-2 group hover:text-brand-lime"
              >
                <div className="p-1.5 bg-brand-navy-light rounded-lg border border-blue-900/40 text-brand-lime group-hover:bg-brand-blue group-hover:text-white">
                  <IconRenderer name="Mail" size={13} />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono">EMAIL ADDRESS:</span>
                  <span className="font-bold break-all">contact@jdcleaning-services.net</span>
                </div>
              </a>

              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand-navy-light rounded-lg border border-blue-900/40 text-brand-blue">
                  <span className="text-[13px]">🌎</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono">BILINGUAL SERVICES:</span>
                  <span className="font-bold">English | Español | Português</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="h-px bg-white/10 max-w-7xl mx-auto my-10 px-4" />

        {/* Bottom copyright brand alignment */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <p>© 2026 JD Services Cleaning. All Rights Reserved.</p>
          <p className="font-display font-medium tracking-wide flex items-center gap-1.5">
            <span className="text-brand-blue">Professionalism</span>
            <span>•</span>
            <span className="text-brand-lime">Quality</span>
            <span>•</span>
            <span className="text-brand-blue">Trust</span>
          </p>
        </div>

        {/* Back to top floating indicator button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              id="back-to-top"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-6 right-6 p-3 bg-brand-blue text-white hover:bg-brand-navy rounded-full shadow-2xl z-40 cursor-pointer border border-white/20 transition-all hover:scale-110 active:scale-95"
              aria-label="Back to top"
            >
              <IconRenderer name="ArrowUp" size={18} />
            </motion.button>
          )}
        </AnimatePresence>

      </footer>

      {/* 16. POPUP SERVICE MODAL CONTROL PORTAL */}
      <ActiveServiceModal 
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInitiateQuote={() => {
          if (selectedService) {
            triggerQuotePreset(selectedService.title, selectedService.id === 'commercial' ? 'Office' : 'Home');
          }
        }}
      />

    </div>
  );
}
