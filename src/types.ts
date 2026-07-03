import { 
  Building2, 
  Home, 
  Building, 
  Sparkles, 
  Wind, 
  Trash2, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  Clock, 
  Award, 
  Wrench, 
  HeartHandshake, 
  CalendarRange,
  LucideIcon
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  extendedDescription: string;
  benefits: string[];
  imageUrl: string;
  iconName: string; // Used to select icons
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ReviewItem {
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

// Structured constant data for cleaner code separation
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    description: 'Professional cleaning for offices, businesses, and workspaces. We help keep your environment organized, fresh, and ready to impress clients and employees.',
    extendedDescription: 'Our commercial service covers all workplace scale requirements. We provide a pristine presentation so you can focus entirely on your business operations.',
    benefits: [
      'Flexible customizable scheduling (daily, weekly, after-hours)',
      'Thorough sanitation of high-touch surfaces, desks, and keyboards',
      'Restroom, breakroom, and kitchen disinfection',
      'Professional team accustomed to office privacy standards'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop',
    iconName: 'Building2'
  },
  {
    id: 'condominium',
    title: 'Condominium Cleaning',
    description: 'Reliable cleaning for common areas, lobbies, hallways, shared spaces, and community environments. Impeccable care that protects and enhances your property.',
    extendedDescription: 'Maintaining a premium standard for common living spaces increases resident retention and property beauty. We focus on details that property managers care about.',
    benefits: [
      'Lobbies, elevators, and main hallway vacuuming & washing',
      'Gymnasium, clubhouse, and community room detailing',
      'Periodic exterior entry and walkway maintenance',
      'Cohesive plans matching property managers budgets'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop',
    iconName: 'Building'
  },
  {
    id: 'residential',
    title: 'Residential Cleaning',
    description: 'Complete care for your home with attention and dedication. We clean living areas, kitchens, bathrooms, bedrooms, and surfaces so your family feels comfortable.',
    extendedDescription: 'We provide you with the luxury of free time and a stress-free environment. Each home is treated with the highest degree of safety and personalization.',
    benefits: [
      'Detailed dusting, floor vacuuming, and mop treatment',
      'Spotless kitchen appliance external detailing and counters',
      'Deep bathroom disinfection and tub/tile scrubbing',
      'Comfort-focused bedroom tidying and linens straightening'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop',
    iconName: 'Home'
  },
  {
    id: 'construction',
    title: 'Construction Cleaning',
    description: 'Detailed post-construction cleaning designed to remove dust, debris, and residue after renovations or new projects, leaving your space move-in ready.',
    extendedDescription: 'Renovating is stressful, and the leftover fine dust can be challenging. We perform an exhaustive multi-phase cleanup so you can enjoy your new space immediately.',
    benefits: [
      'Full micro-dust removal from high walls, fixtures, and moldings',
      'Scraping paint spots, plaster residue, and adhesives off window panels',
      'Drawer and closet interior wet-wipes and sanitization',
      'HEPA-insulated vacuuming to eliminate chemical construction dust'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop',
    iconName: 'Trash2'
  },
  {
    id: 'window',
    title: 'Window Cleaning',
    description: 'Crystal-clear results that brighten your environment and improve the appearance of your home or business.',
    extendedDescription: 'Make a stunning impression inside and out. Our window technicians use pure water treatments and professional tools to avoid streaking and residue accumulation.',
    benefits: [
      'Streak-free interior and exterior pane cleaning',
      'Thorough frame, track, and insect screen vacuuming/washing',
      'Removal of hard water stains, bird droppings, and tree sap',
      'Safe high-reach methods for residential & multi-story spaces'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=600&auto=format&fit=crop',
    iconName: 'Wind'
  },
  {
    id: 'upholstery',
    title: 'Upholstery Cleaning',
    description: 'Professional care for sofas, chairs, and upholstered furniture. We help refresh, preserve, and improve the comfort of your furniture.',
    extendedDescription: 'Over time, fabrics harbor dust, body oils, pet dander, and odors. Our specialized hot-water extraction extraction methods revive fabric colors and fibers.',
    benefits: [
      'Powerful extraction of deep-seated dirt, mold, and particles',
      'Gentle fiber-safe cleansers for wool, linen, velvet, or synths',
      'Sanitizing pet deodorizer and accidental stain neutralizer',
      'Faster drying periods through high-airflow extraction equipment'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop',
    iconName: 'Sparkles'
  }
];

export const WHY_CHOOSE_DATA: WhyChooseItem[] = [
  {
    title: 'Safety and Trust',
    description: 'Your property is treated with utmost care, respect, and responsibility. We are fully bonded and secured.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Trained and Experienced Team',
    description: 'Our team is carefully selected and prepared to deliver professional, reliable, and consistent results.',
    iconName: 'Users'
  },
  {
    title: 'High-Performance Products',
    description: 'We use premium, highly effective cleaning products and progressive modern sanitation equipment.',
    iconName: 'Wrench'
  },
  {
    title: 'Commitment to Quality',
    description: 'Every detail matters. We double check corners, crevices, and dust-prone spaces to exceed your expectations.',
    iconName: 'CheckCircle2'
  },
  {
    title: 'Punctuality & Responsibility',
    description: 'We value your time. We arrive promptly according to agreed schedules and deliver fully dependable routines.',
    iconName: 'Clock'
  },
  {
    title: 'Personalized Service',
    description: 'Every space has specialized demands. We adapt cleaning plans to match your lifestyle and operating schedules.',
    iconName: 'CalendarRange'
  },
  {
    title: '100% Satisfaction Guarantee',
    description: 'Your ultimate peace of mind is our priority database. If something is not fully perfect, we will make it right.',
    iconName: 'Award'
  },
  {
    title: 'We Care for Your Environment',
    description: 'We treat every home and business workplace with the identical pride and care as if they were our own.',
    iconName: 'HeartHandshake'
  }
];

export const TESTIMONIALS_DATA: ReviewItem[] = [
  {
    name: 'Sarah Mendonça',
    role: 'Homeowner in Doral',
    rating: 5,
    comment: 'JD Services Cleaning did an amazing job! The team was highly professional, punctual, and very detailed in our guest bathrooms and kitchen. Highly recommend them for family homes.',
    date: 'March 2026'
  },
  {
    name: 'Alejandro G.',
    role: 'Properties Director, Brickell',
    rating: 5,
    comment: 'Excellent commercial cleaning service from start to finish. They keep our 4,000 sq ft office showroom spotless. Great communication, bilingual team, and premium results every single time.',
    date: 'April 2026'
  },
  {
    name: 'Melissa Vance',
    role: 'Condominium HOA Chair',
    rating: 5,
    comment: 'Our condominium common lobbies and elevators look completely transformed. Very friendly, reliable staff who understand high-traffic needs. A true property partner!',
    date: 'May 2026'
  },
  {
    name: 'Rodrigo Costa',
    role: 'Upholstery Client, Kendall',
    rating: 5,
    comment: 'I thought our off-white sectional was ruined by pet stains. JD Services Cleaning extracted everything. It looks brand new and smells wonderfully fresh. Excellent value!',
    date: 'May 2026'
  }
];

export const AREAS_SERVED_DATA = [
  'Miami',
  'Doral',
  'Hialeah',
  'Kendall',
  'Coral Gables',
  'Homestead',
  'Aventura',
  'Hollywood',
  'Fort Lauderdale',
  'Surrounding Areas'
];

export const PROCESS_STEPS_DATA: ProcessStep[] = [
  {
    step: '01',
    title: 'Request a Quote',
    description: 'Tell us about your space and preferred services using our simple interactive digital form or instant call.'
  },
  {
    step: '02',
    title: 'Customize Your Service',
    description: 'We consult your individual priorities, space dimensions, specific checklists, and convenient frequency schedules.'
  },
  {
    step: '03',
    title: 'Professional Cleaning',
    description: 'Our certified, highly detailed specialists arrive fully equipped on time and execute the exact plan flawlessly.'
  },
  {
    step: '04',
    title: 'Enjoy Your Results',
    description: 'Breathe beautifully in a fresh, pristine, safe environment knowing JD Services cares for every single corner.'
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    question: 'What types of cleaning services do you offer?',
    answer: 'We provide full complete coverage: Commercial Cleaning, Condominium Cleaning, Residential Cleaning, Post-Construction Detailing, Streak-Free Window Cleaning, and Hot-Water Extraction Upholstery Cleaning.'
  },
  {
    question: 'Do you offer recurring cleaning?',
    answer: 'Yes! We specialize in tailored recurring structures. We offer flexible weekly, bi-weekly, monthly, or customized schedule intervals with pricing advantages for recurring clients.'
  },
  {
    question: 'Do you clean offices and commercial spaces?',
    answer: 'Absolutely. We detail corporate workspaces, retail offices, showrooms, medical clinics, and shared corporate rooms. We adapt around your shifts to avoid business downtime.'
  },
  {
    question: 'Do you provide post-construction cleaning?',
    answer: 'Yes, we specialize in high-detail new construction or remodeling cleaning. We remove drywall dust, paint residues, window labels, joint paste, tile grit, and prepare the dwelling for immediate move-in.'
  },
  {
    question: 'Do you provide window cleaning services?',
    answer: 'Yes. We wash both interior and exterior window panes, wipe tracks, deep-clean the surrounding screens, and remove hard-water scale or construction spot adhesives.'
  },
  {
    question: 'Do you clean upholstery and furniture?',
    answer: 'Yes, we use professional hot-water commercial extraction extractors that deeply sanitize fabric sofas, armchairs, office chairs, and stools—lifting out deep allergens, pet dander, stains, and odors.'
  },
  {
    question: 'Do I need to provide cleaning supplies and equipment?',
    answer: 'No, we arrive fully prepared with premium-tier commercial solutions, microfibers, extensions, and high-performance vacuums. However, if you would prefer we use special customized products you supply, we are extremely happy to accommodate!'
  },
  {
    question: 'How can I request a quote quickly?',
    answer: 'You can instantly fill out our website Step-by-Step interactive Quote Form, call us directly at 786-295-1749, send an email to contact@jdcleaning-services.net, connect via Instagram or Facebook, or send a quick message to our WhatsApp.'
  },
  {
    question: 'What languages does your staff speak?',
    answer: 'We speak English, Español (Spanish), and Português (Portuguese) fluently to ensure flawless communication, absolute comfort, and highly tailored support.'
  },
  {
    question: 'Why should I choose JD Services Cleaning?',
    answer: 'Because of our absolute triad framework: Professionalism, Quality, and Trust. We combine trained detailers, punctual routines, top-grade supplies, and a 100% Satisfaction Guarantee to make renting or owning your space a dream.'
  }
];
