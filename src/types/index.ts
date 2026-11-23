export interface Program {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  tag: string;
}

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  experience: string;
  social: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface MembershipPlan {
  id: number;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  duration: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  span?: 'wide' | 'tall' | 'normal';
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
