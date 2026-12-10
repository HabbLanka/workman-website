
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

export const categories = [
  {
    title: "Carpentry",
    icon: Hammer,
    image: "/images/services/carpentry.jpg",
    href: "/services#carpentry",
    description:
      "Bespoke cabinetry, wood restorations, structural fitting, and precision architectural joinery.",
  },
  {
    title: "Plumbing",
    icon: Droplets,
    image: "/images/services/plumbing.jpg",
    href: "/services#plumbing",
    description:
      "Leak detection, pipe retrofitting, sanitary installation, and residential pressure system troubleshooting by certified technicians.",
  },
  {
    title: "Electrical Services",
    icon: Zap,
    image: "/images/services/electrical.jpg",
    href: "/services#electrical",
    description:
      "Complete wiring overhauls, breaker inspections, surge solutions, and appliance circuitry installations meeting safety protocols.",
  },
  {
    title: "Painting",
    icon: Paintbrush,
    image: "/images/services/painting.jpg",
    href: "/services#painting",
    description:
      "Interior aesthetic coatings, weather-resistant exterior protective finishes, surface prep, and detail trim finishing.",
  },
  {
    title: "Home Maintenance",
    icon: House,
    image: "/images/services/home-maintenance-icon.svg",
    href: "/services#handyman",
    description:
      "Routine structural assessments, roof insulation upkeep, waterproofing, and general domestic maintenance solutions.",
  },
  {
    title: "Cleaning",
    icon: Sparkles,
    image: "/images/services/cleaning.jpg",
    href: "/services#cleaning",
    description:
      "Deep residential sanitization, move-in restoration, post-construction tidy-ups, and specialized upholstery hygiene.",
  },
  {
    title: "Gardening",
    icon: Sprout,
    image: "/images/services/gardening-icon.jpg",
    href: "/contact?service=Gardening#inquiry",
    description:
      "Tropical landscaping, tree pruning, lawn rehabilitation, organic compost treatment, and seasonal garden landscaping.",
  },
  {
    title: "Handyman Services",
    icon: Wrench,
    image: "/images/services/handyman-icon.jpg",
    href: "/services#handyman",
    description:
      "Versatile small fix-ups, bracket mounting, lock replacements, wall drillings, and versatile day-to-day utility repairs.",
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "handyman",
    title: "Home Repairs & Handyman",
    description: "Everyday home maintenance and repair assistance.",
    tag: "Tier 1 Essential",
    image: "/images/services/handyman.jpg",
    imageAlt: "Handyman beside a board of neatly arranged repair tools",
    icon: Wrench,
  },
  {
    id: "carpentry",
    title: "Carpentry",
    description: "Furniture repairs, installations and woodworking.",
    tag: "Craft & Joinery",
    image: "/images/services/carpentry.jpg",
    imageAlt: "Carpenter planing a timber board in a workshop",
    icon: Hammer,
  },
  {
    id: "electrical",
    title: "Electrical Services",
    description:
      "Electrical installations, fittings and general electrical assistance.",
    tag: "Certified Safe",
    image: "/images/services/electrical.jpg",
    imageAlt: "Electrical plug with a lightning symbol",
    icon: Zap,
  },
  {
    id: "plumbing",
    title: "Plumbing",
    description: "Water fittings, pipe repairs and everyday plumbing work.",
    tag: "Utility Grade",
    image: "/images/services/plumbing.jpg",
    imageAlt: "Plumber working with water pipe fittings",
    icon: Droplets,
  },
  {
    id: "painting",
    title: "Painting",
    description: "Interior painting, surface finishing and related work.",
    tag: "Surface Finishing",
    image: "/images/services/painting.jpg",
    imageAlt: "Painter rolling paint onto an interior wall",
    icon: Paintbrush,
  },
  {
    id: "cleaning",
    title: "Cleaning & Maintenance",
    description: "Cleaning assistance and general property maintenance.",
    tag: "Sanitation Care",
    image: "/images/services/cleaning.jpg",
    imageAlt: "Cleaning service illustration",
    icon: Sparkles,
  },
];

export const inquiryTopics = [
  "General inquiry",
  ...services.map((service) => service.title),
  "Gardening",
  "Become a service provider",
];

export const faqs = [
  {
    question: "What is Workman?",
    answer:
      "Workman is Sri Lanka’s premier skilled-services ecosystem and digital directory designed to bridge the gap between households or enterprises requiring trade expertise and the accredited local tradespeople equipped to fulfill those requirements.",
  },
  {
    question: "How does Workman work?",
    answer:
      "It takes three steps. Discover the trade you need, connect with a qualified specialist to coordinate the work, and get it done with safety and transparency.",
  },
  {
    question: "Who can use Workman?",
    answer:
      "Households and businesses that need skilled help, and local tradespeople who want to offer their skills and find new opportunities.",
  },
  {
    question: "What services are available?",
    answer:
      "Service categories include carpentry, plumbing, electrical work, painting, home maintenance, cleaning, gardening and handyman services. Availability depends on the confirmed service scope and regional rollout.",
  },
  {
    question: "How can I become a service provider?",
    answer:
      "Get in touch through the Contact page and tell us your trade, your experience and the area you serve.",
  },
  {
    question: "Where is Workman available?",
    answer:
      "Workman is being built as an island-wide platform for Sri Lanka, with a localized regional rollout. Contact us to ask about your area.",
  },
];
