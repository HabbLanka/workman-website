/**
 * Company-level settings. Empty strings mean "not supplied yet": the UI then
 * renders a non-clickable item instead of inventing a URL or address.
 */
export const site = {
  name: "WorkMan",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "WorkMan – Sri Lanka's On-Demand Skilled Services Platform",
  description:
    "Find trusted local skills and connect with verified service professionals across Sri Lanka with WorkMan.",
  tagline:
    "Engineered with hospitality and dignity for Sri Lankan craftspeople.",
  legalName: "Workman Services Lanka (Pvt) Ltd",
  address:
    "Workman Services Lanka (Pvt) Ltd, Level 14, West Tower, World Trade Center, Echelon Square, Colombo 01, Sri Lanka.",
  copyrightYear: 2025,
  contactEmail: "",
  contactPhone: "",
  stores: { googlePlay: "", appStore: "" },
  socials: {
    facebook: "",
    youtube: "",
    instagram: "",
    linkedin: "",
    x: "",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "Services", href: "/services" },
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/our-team#leadership" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
      { label: "Inquiries", href: "/contact#inquiry" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-of-service" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Safety Code", href: "/safety-code" },
    ],
  },
];

/** Published policy pages, also listed in the sitemap. */
export const legalLinks = ["/privacy-policy", "/terms-of-service", "/refund-policy"];
