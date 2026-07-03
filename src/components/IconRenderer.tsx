import React from 'react';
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
  Phone,
  Instagram,
  Facebook,
  Mail,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowRight,
  ArrowUp,
  MessageCircle,
  MapPin,
  Star,
  Globe,
  Plus
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Building2, 
  Building, 
  Home, 
  Trash2, 
  Wind, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  CalendarRange, 
  Award, 
  HeartHandshake,
  Phone,
  Instagram,
  Facebook,
  Mail,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowRight,
  ArrowUp,
  MessageCircle,
  MapPin,
  Star,
  Globe,
  Plus
};

interface IconRendererProps {
  name: string;
  className?: string;
  size?: number;
}

export default function IconRenderer({ name, className = '', size = 24 }: IconRendererProps) {
  const IconComponent = iconMap[name];
  if (!IconComponent) {
    // Return a default icon to prevent rendering crashes
    return <Check className={`${className}`} size={size} />;
  }
  return <IconComponent className={`${className}`} size={size} />;
}
