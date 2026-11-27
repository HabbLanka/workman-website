const icon = (name: string) => `/images/icons/${name}.png`;

export const categories = [
  {
    title: "Carpentry",
    icon: icon("cat-hammer"),
    href: "/services#carpentry",
    description:
      "Bespoke cabinetry, wood restorations, structural fitting, and precision architectural joinery.",
  },
  {
    title: "Plumbing",
    icon: icon("cat-water"),
    href: "/services#plumbing",
    description:
      "Leak detection, pipe retrofitting, sanitary installation, and residential pressure system troubleshooting by certified technicians.",
  },
  {
    title: "Electrical Services",
    icon: icon("cat-plug"),
    href: "/services#electrical",
    description:
      "Complete wiring overhauls, breaker inspections, surge solutions, and appliance circuitry installations meeting safety protocols.",
  },
  {
    title: "Painting",
    icon: icon("cat-paint"),
    href: "/services#painting",
    description:
      "Interior aesthetic coatings, weather-resistant exterior protective finishes, surface prep, and detail trim finishing.",
  },
  {
    title: "Home Maintenance",
    icon: "/images/icons/cat-home.svg",
    href: "/services#handyman",
    description:
      "Routine structural assessments, roof insulation upkeep, waterproofing, and general domestic maintenance solutions.",
  },
  {
    title: "Cleaning",
    icon: "/images/icons/cat-cleaning.svg",
    href: "/services#cleaning",
    description:
      "Deep residential sanitization, move-in restoration, post-construction tidy-ups, and specialized upholstery hygiene.",
  },
  {
    title: "Gardening",
    icon: "/images/icons/cat-garden.svg",
    href: "/contact?service=Gardening#inquiry",
    description:
      "Tropical landscaping, tree pruning, lawn rehabilitation, organic compost treatment, and seasonal garden landscaping.",
  },
  {
    title: "Handyman Services",
    icon: "/images/icons/cat-handyman.svg",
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
  icon: string;
};

export const services: Service[] = [
  {
    id: "handyman",
    title: "Home Repairs & Handyman",
    description: "Everyday home maintenance and repair assistance.",
    tag: "Tier 1 Essential",
    image: "/images/services/handyman.jpg",
    imageAlt: "Handyman beside a board of neatly arranged repair tools",
    icon: icon("handyman"),
  },
  {
    id: "carpentry",
    title: "Carpentry",
    description: "Furniture repairs, installations and woodworking.",
    tag: "Craft & Joinery",
    image: "/images/services/carpentry.jpg",
    imageAlt: "Carpenter planing a timber board in a workshop",
    icon: icon("carpentry"),
  },
  {
    id: "electrical",
    title: "Electrical Services",
    description:
      "Electrical installations, fittings and general electrical assistance.",
    tag: "Certified Safe",
    image: "/images/services/electrical.jpg",
    imageAlt: "Two technicians in hard hats clasping hands on site",
    icon: icon("electrical"),
  },
  {
    id: "plumbing",
    title: "Plumbing",
    description: "Water fittings, pipe repairs and everyday plumbing work.",
    tag: "Utility Grade",
    image: "/images/services/plumbing.jpg",
    imageAlt: "Plumber pressing a pipe fitting on a water manifold",
    icon: icon("plumbing"),
  },
  {
    id: "painting",
    title: "Painting",
    description: "Interior painting, surface finishing and related work.",
    tag: "Surface Finishing",
    image: "/images/services/painting.jpg",
    imageAlt: "Painter rolling a warm colour onto an interior wall",
    icon: icon("painting"),
  },
  {
    id: "cleaning",
    title: "Cleaning & Maintenance",
    description: "Cleaning assistance and general property maintenance.",
    tag: "Sanitation Care",
    image: "/images/services/cleaning.jpg",
    imageAlt: "Technician servicing a wall-mounted air conditioner",
    icon: icon("cleaning"),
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
