/**
 * Company-level settings. Empty strings mean "not supplied yet": the UI then
 * renders a non-clickable item instead of inventing a URL or address.
 */
export const site = {
  name: "WorkMan",
  url: "https://workman.lk",
  title: "WorkMan – Sri Lanka's On-Demand Skilled Services Platform",
  description:
    "WorkMan is two mobile apps for Sri Lanka: one for customers who need a verified tradesperson, one for the tradespeople themselves. Coming soon to Google Play and the App Store.",
  tagline:
    "Engineered with hospitality and dignity for Sri Lankan craftspeople.",
  legalName: "Workman Digital Solutions Lanka (Pvt) Ltd",
  address:
    "No. 217, Alankulai Road, Sandilipay, Jaffna 40000, Sri Lanka.",
  contactEmail: "info@workman.lk",
  contactPhone: "",
  /**
   * Web3Forms access keys, one per inbox: each key delivers only to the email
   * it was created with, so the form submits once to every key listed here.
   * Keys are public by design; they can only post messages to that inbox.
   * workman.habb@gmail.com forwards inquiries (subject "WorkMan inquiry")
   * to tharulantharu@gmail.com and habblanka@gmail.com with Gmail filters.
   */
  web3formsKeys: [
    "58c8c1f8-7c34-4602-9211-1b385f6004e8", // workman.habb@gmail.com
  ],
  /**
   * The two mobile apps. Paste a store URL when an app is published: its
   * "Coming soon" label turns into a download badge everywhere on the site.
   */
  apps: {
    customer: {
      name: "WorkMan",
      audience: "For customers",
      stores: { googlePlay: "", appStore: "" },
    },
    provider: {
      name: "WorkMan Provider",
      audience: "For tradespeople",
      stores: { googlePlay: "", appStore: "" },
    },
  },
  socials: {
    facebook: "",
    youtube: "",
    instagram: "",
    linkedin: "",
    x: "",
  },
};

export type AppId = keyof typeof site.apps;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "The apps", href: "/#apps" },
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
