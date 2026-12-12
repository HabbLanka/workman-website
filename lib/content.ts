
import {
  Droplets,
  Hammer,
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
    title: "Home Repairs & Handyman",
    short: "Repairs",
    description:
      "Small fix-ups, bracket mounting, lock replacements, wall drilling, waterproofing and everyday home maintenance.",
    image: "/images/services/handyman-icon.jpg",
    tint: "bg-sky",
    icon: Wrench,
  },
  {
    id: "carpentry",
    title: "Carpentry",
    short: "Carpentry",
    description:
      "Furniture repairs, cabinetry, structural fitting, wood restoration and joinery.",
    image: "/images/services/carpentry.jpg",
    tint: "bg-peach",
    icon: Hammer,
  },
  {
    id: "electrical",
    title: "Electrical Services",
    short: "Electrical",
    description:
      "Wiring, breaker inspections, light and fan fittings, and appliance circuits.",
    image: "/images/services/electrical.jpg",
    tint: "bg-butter",
    icon: Zap,
  },
  {
    id: "plumbing",
    title: "Plumbing",
    short: "Plumbing",
    description:
      "Leak detection, pipe repairs, water fittings and sanitary installation.",
    image: "/images/services/plumbing.jpg",
    tint: "bg-sky",
    icon: Droplets,
  },
  {
    id: "painting",
    title: "Painting",
    short: "Painting",
    description:
      "Interior walls, weather-resistant exteriors, surface preparation and trim.",
    image: "/images/services/painting.jpg",
    tint: "bg-peach",
    icon: Paintbrush,
  },
  {
    id: "cleaning",
    title: "Cleaning & Maintenance",
    short: "Cleaning",
    description:
      "Deep cleaning, move-in and post-construction tidy-ups, and upholstery care.",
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

/** Opens the contact form with the topic already chosen. */
export const inquiryHref = (topic: string) =>
  `/contact?service=${encodeURIComponent(topic)}#inquiry`;

export const PROVIDER_TOPIC = "Become a service provider";

export const inquiryTopics = [
  "General inquiry",
  ...services.map((service) => service.title),
  PROVIDER_TOPIC,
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
