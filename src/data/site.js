// Single source of truth for public-facing portfolio content.
const whatsappNumber = "919011713499";
export const generalMessage = "Hi Kaven Web Studio, I saw your portfolio and would like a free homepage mockup for my business.";
export const whatsappUrl = (message = generalMessage) => `https://wa.me/${site.meta.whatsapp}?text=${encodeURIComponent(message)}`;
export const instagramUrl = () => "https://instagram.com/kaven.web.studio_/";

export const site = {
  name: "Kaven Web Studio",
  founder: "Neev",
  brandLine: "Kaven Web Studio · Websites for local businesses",
  siteUrl: "https://kaven-web-studio.vercel.app",
  city: "Mumbai, India",
  meta: {
    title: "Kaven Web Studio – Websites for Cafés, Gyms & Startups",
    description: "Get a free homepage mockup in 48 hours. Fast, mobile-first websites for cafes, gyms and startups, with clear pricing and delivery timelines.",
    url: "https://kaven-web-studio.vercel.app",
    ogImage: "/og-image.png",
    location: "Mumbai, India",
    phone: `+91 ${whatsappNumber.slice(2, 7)} ${whatsappNumber.slice(7)}`,
    whatsapp: whatsappNumber,
    email: "kaven5712@gmail.com",
    instagram: "@kaven.web.studio_",
    plausibleDomain: "kaven-web-studio.vercel.app",
    clarityId: "YOUR_CLARITY_ID_HERE",
  },
  hero: {
    headline: "Websites that bring local customers to your door.",
    subhead: "I build clear, mobile-first websites for cafes, gyms and local businesses, so customers can see what you offer and get in touch.",
    ctaPrimary: { label: "Get a Free Homepage Mockup", href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(generalMessage)}` },
    ctaSecondary: { label: "See Live Demos", href: "#demos" },
    trustBadge: "Free homepage mockup in 48 hours · mobile-first · clear pricing",
  },
  demos: [
    {
      id: "cafe",
      kind: "cafe",
      label: "Brew & Bliss Cafe",
    category: "Hospitality",
    tagline: "Menu + Location + WhatsApp Contact",
      screenshot: "/work/cafe-mobile.webp",
      desktop: "/work/cafe-desktop.webp",
      mobile: "/work/cafe-mobile.webp",
      alt: "Brew & Bliss cafe concept website shown on a phone",
      link: "https://brew-and-bliss-cafe-tau.vercel.app/",
      features: ["Menu", "Location and hours", "WhatsApp contact"],
      description: "A warm, mobile-first cafe concept with a menu, location and clear ways to get in touch.",
    },
    {
      id: "gym",
      kind: "gym",
      label: "IronPeak Gym",
    category: "Fitness & Wellness",
    tagline: "Plans + Classes + Enquiry Contact",
      screenshot: "/work/gym-mobile.webp",
      desktop: "/work/gym-desktop.webp",
      mobile: "/work/gym-mobile.webp",
      alt: "IronPeak Gym concept website shown on a phone",
      link: "https://ironpeak-gym-demo.vercel.app/",
      features: ["Plans and classes", "Gym details", "Enquiry contact"],
      description: "A focused gym concept to introduce the space, plans and next step for new members.",
    },
  ],
  benefits: [
    "Menu or plans page",
    "Maps and opening hours",
    "WhatsApp and Call buttons",
    "Mobile-friendly design",
    "Basic SEO setup",
    "Fast hosting setup",
  ],
  proof: [
    {
      vertical: "CAFE",
      name: "Brew & Bliss Cafe",
      type: "Concept demo",
      whatThisShows: "Menu with prices, location with Google Maps, and direct WhatsApp contact.",
      link: "https://brew-and-bliss-cafe-tau.vercel.app/",
    },
    {
      vertical: "GYM",
      name: "IronPeak Gym",
      type: "Concept demo",
      whatThisShows: "Membership plans, weekly class schedule, and one-tap WhatsApp enquiry.",
      link: "https://ironpeak-gym-demo.vercel.app/",
    },
  ],
  process: [
    { step: 1, title: "Free Mockup", desc: "Tell me about your business and I’ll share a homepage mockup within 48 hours." },
    { step: 2, title: "Approve and Pay 50%", desc: "Once you approve the mockup and project details, you pay the first half and I get started." },
    { step: 3, title: "Build and Preview", desc: "I build your site and share a preview so you can review the included edit rounds." },
    { step: 4, title: "Final 50% and Launch", desc: "After the final payment, your website goes live on your domain." },
  ],
  pricing: {
    note: "All prices in ₹. Domain and hosting are paid separately.",
    launchOffer: {
      label: "20% OFF FIRST 2 CLIENTS",
      description: "20% off for the first 2 clients, in exchange for a short testimonial.",
      prices: { starter: 6000, standard: 12000, premium: 20000 },
    },
    promo: { percent: 20, clients: 2, condition: "in exchange for a short testimonial" },
    tiers: [
      {
        id: "starter", name: "Starter", price: 7500, launchPrice: 6000, period: "one-time", pages: "1 page", time: "3-5 days",
        deliverables: ["Menu highlights, map and hours", "Call button", "Basic SEO", "2 revision rounds", "7 days support"],
        cta: "Get a Free Mockup",
      },
      {
        id: "standard", name: "Standard", price: 15000, launchPrice: 12000, period: "one-time", pages: "Up to 5 pages", time: "7-10 days", popular: true,
        deliverables: ["Full menu by category", "Photo gallery", "Enquiry button and social links", "2 revision rounds", "15 days support"],
        cta: "Get a Free Mockup",
      },
      {
        id: "premium", name: "Premium", price: 25000, launchPrice: 20000, period: "one-time", pages: "Up to 7 pages", time: "10-14 days",
        deliverables: ["Everything in Standard", "QR table menu and order buttons", "Google Business Profile help", "3 revision rounds", "1 month care"],
        cta: "Get a Free Mockup",
      },
    ],
    addOns: [
      { name: "Extra page", price: 800, period: "", desc: "Per page" },
      { name: "Menu update", price: 300, period: "", desc: "Per change" },
      { name: "Extra edit round", price: 300, period: "", desc: "Per round" },
      { name: "Domain setup", price: 500, period: "", desc: "Domain fee paid separately" },
      { name: "Social media pack", price: 800, period: "", desc: "5 posts" },
      { name: "Monthly care plan", price: 800, period: "/month", desc: "Small updates and upkeep" },
    ],
  },
  faqs: [
    ["How long does a website take?", "Starter takes 3-5 days, Standard takes 7-10 days, and Premium takes 10-14 days."],
    ["How does payment work?", "You pay 50% after approving the mockup and project details, then the remaining 50% before launch."],
    ["Who pays for the domain and hosting?", "They are separate costs unless a package explicitly includes hosting. I can help you set them up in your name."],
    ["How many edits are included?", "Starter and Standard include 2 edit rounds. Premium includes 3. Additional rounds are ₹300 each."],
    ["Can you update the site later?", "Yes. You can request individual updates or choose the monthly care plan."],
  ],
  footer: {
    instagram: "@kaven.web.studio_",
    email: "kaven5712@gmail.com",
    portfolio: "https://kaven-web-studio.vercel.app",
    copyright: "© Kaven Web Studio · Made by Neev",
  },
};

export const isPlaceholder = (value) => typeof value === "string" && /^\[[^\]]+\]$/.test(value.trim());
