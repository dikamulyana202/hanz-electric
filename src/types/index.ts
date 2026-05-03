export interface Service {
  id: string;
  title: string;
  description: string;
  slug: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: "rumah" | "kantor" | "lainnya";
  location: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  company?: string;
  companyLogo?: string;
  rating: number;
  quote: string;
  avatar: string;
  name: string;
  role: string;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  slug: string;
  featured?: boolean;
}

export interface ContactInfo {
  icon: string;
  title: string;
  value: string;
}

export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}
