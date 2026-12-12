
import {
  Droplets,
  Hammer,
  House,
  type LucideIcon,
  Paintbrush,
  Sparkles,
  Sprout,
  Wrench,
  Zap,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  /** label for compact pickers */
  short: string;
  description: string;
  image: string;
  /** flat colour behind the illustration */
  tint: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "handyman",
    title: "Handyman Services",
    short: "Handyman",
    description:
      "Small fix-ups, bracket mounting, lock replacement, drilling and everyday repairs.",
    image: "/images/services/handyman-icon.jpg",
    tint: "bg-sky",
    icon: Wrench,
  },
  {
    id: "maintenance",
    title: "Home Maintenance",
    short: "Maintenance",
    description:
      "Routine checks, roof and insulation upkeep, waterproofing and general maintenance.",
    image: "/images/services/home-maintenance-icon.svg",
    tint: "bg-leaf",
    icon: House,
  },
  {
    id: "carpentry",
    title: "Carpentry",
    short: "Carpentry",
    description:
      "Cabinetry, wood restoration, structural fitting and precision joinery.",
    image: "/images/services/carpentry.jpg",
    tint: "bg-peach",
    icon: Hammer,
  },
  {
    id: "electrical",
    title: "Electrical Services",
    short: "Electrical",
    description:
      "Wiring, breaker inspections, surge protection and appliance circuit installation.",
    image: "/images/services/electrical.jpg",
    tint: "bg-butter",
    icon: Zap,
  },
  {
    id: "plumbing",
    title: "Plumbing",
    short: "Plumbing",
    description:
      "Leak detection, pipe repairs, sanitary installation and water-pressure troubleshooting.",
    image: "/images/services/plumbing.jpg",
    tint: "bg-sky",
    icon: Droplets,
  },
  {
    id: "painting",
    title: "Painting",
    short: "Painting",
    description:
      "Interior and weather-resistant exterior finishes, surface prep and trim detailing.",
    image: "/images/services/painting.jpg",
    tint: "bg-peach",
    icon: Paintbrush,
  },
  {
    id: "cleaning",
    title: "Cleaning",
    short: "Cleaning",
    description:
      "Deep home cleaning, move-in cleaning, post-construction clean-ups and upholstery care.",
    image: "/images/services/cleaning.jpg",
    tint: "bg-butter",
    icon: Sparkles,
  },
  {
    id: "gardening",
    title: "Gardening",
    short: "Gardening",
    description:
      "Landscaping, tree pruning, lawn care, composting and seasonal garden work.",
    image: "/images/services/gardening-icon.jpg",
    tint: "bg-leaf",
    icon: Sprout,
  },
];

/** Topics in the contact form. The site takes questions, never job requests. */
export const inquiryTopics = [
  "General inquiry",
  "WorkMan app for customers",
  "WorkMan Provider app for tradespeople",
  "Partnership or media",
];

/** Opens the contact form with the topic already chosen. */
export const inquiryHref = (topic: string) =>
  `/contact?topic=${encodeURIComponent(topic)}#inquiry`;

export const faqs = [
  {
    question: "What is WorkMan?",
    answer:
      "WorkMan is Sri Lanka's skilled-services platform. It connects households and businesses with verified local tradespeople through two mobile apps: WorkMan for customers and WorkMan Provider for tradespeople.",
  },
  {
    question: "When can I download the apps?",
    answer:
      "Both apps are in development and will be released on Google Play and the App Store. The download links will appear on this website as soon as they are live.",
  },
  {
    question: "Can I book a workman on this website?",
    answer:
      "No. This website explains how WorkMan works. Booking will happen in the WorkMan customer app once it is released.",
  },
  {
    question: "I have a trade. How do I join?",
    answer:
      "You will register in the WorkMan Provider app with your trade, experience, service area and documents for verification. Until it is released, send us a message and tell us about your work.",
  },
  {
    question: "Which services will be available?",
    answer:
      "Carpentry, plumbing, electrical, painting, home maintenance, cleaning, gardening and handyman services, depending on your area.",
  },
  {
    question: "Where will WorkMan be available?",
    answer:
      "WorkMan is planned island-wide, opening region by region. Contact us to ask about your area.",
  },
];
