// Single source of truth for Kaven Web Studio portfolio
const whatsappNumber = "919011713499";

export const generalMessage = "Hi Kaven Web Studio, I saw your portfolio and would like a free homepage mockup for my business.";

export const whatsappUrl = (message = generalMessage) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const instagramUrl = () => "https://instagram.com/kaven.web.studio_/";

// edit prices here
export const LAUNCH_SPOTS_LEFT = 2;

export const bundles = [
  {
    name: "Digital Menu",
    desc: "QR menu + Google Business Profile + WhatsApp setup",
    items: ["QR menu", "Google Business Profile setup", "WhatsApp Business setup"],
    separateTotal: 5200,
    bundlePrice: 4500,
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Digital Menu bundle."
  },
  {
    name: "Cafe Starter",
    desc: "Starter website + QR menu + Google Business Profile",
    items: ["Starter website", "QR menu", "Google Business Profile setup"],
    separateTotal: 11500,
    bundlePrice: 9900,
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Cafe Starter bundle."
  },
  {
    name: "Local Launch",
    desc: "Standard website + QR menu + Google Business Profile + WhatsApp setup + social media pack",
    items: ["Standard website", "QR menu", "Google Business Profile setup", "WhatsApp Business setup", "Social media pack"],
    separateTotal: 21000,
    bundlePrice: 18000,
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Local Launch bundle."
  }
];

export const moreServices = [
  {
    id: "qr-menu",
    name: "QR Menu",
    price: "₹2,500",
    desc: "A mobile-friendly digital menu page for your cafe or restaurant, plus a printable QR code for your tables and counter.",
    inclusions: [
      "One menu page (up to 30 items)",
      "Printable QR code (PNG and PDF)",
      "1 round of edits",
      "7 days support"
    ],
    hasDemo: true,
    demoLink: "/qr-menu-demo",
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the QR Menu service."
  },
  {
    id: "gbp-setup",
    name: "Google Business Profile setup",
    price: "₹1,500",
    desc: "Complete and tidy your Google listing so customers see the right name, hours, photos and contact details.",
    inclusions: [
      "Profile cleanup & correct hours",
      "Category & photos upload",
      "WhatsApp & website links",
      "1 round of edits"
    ],
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Google Business Profile setup service."
  },
  {
    id: "wa-setup",
    name: "WhatsApp Business setup",
    price: "₹1,200",
    desc: "A simple WhatsApp Business setup so customers get a clear first reply.",
    inclusions: [
      "Business profile",
      "Greeting & away messages",
      "Quick replies",
      "Product or service catalogue"
    ],
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the WhatsApp Business setup service."
  },
  {
    id: "qr-games",
    name: "QR Games for customers",
    price: "Custom quote",
    desc: "A simple mini-game or quiz opened from a QR code, such as spin-to-win offers for repeat visits.",
    inclusions: [
      "Scoped & quoted for your business"
    ],
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the QR Games for customers service."
  },
  {
    id: "automations",
    name: "Simple automations",
    price: "Custom quote",
    desc: "Small automations such as sending enquiry forms to a Google Sheet or WhatsApp.",
    inclusions: [
      "Scoped & quoted for your business"
    ],
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Simple automations service."
  }
];

// Compact services config for Task 6
export const compactServices = [
  {
    id: "link-bio",
    name: "Link-in-bio page",
    price: 1200,
    desc: "Custom mobile landing page for Instagram and socials with all your important links in one tap.",
    inclusions: [
      "Custom mobile landing page",
      "WhatsApp & call buttons",
      "Social & menu links",
      "Printable QR code option"
    ],
    icon: "link",
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Link-in-bio page."
  },
  {
    id: "qr-stand",
    name: "QR table stand design",
    price: 1000,
    desc: "Ready-to-print table tent or sticker design with your QR menu link for cafe tables and counters.",
    inclusions: [
      "Ready-to-print PDF design file",
      "Table tent / stand layout",
      "1 round of revisions",
      "Quick delivery"
    ],
    icon: "grid",
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the QR table stand design."
  },
  {
    id: "brand-kit",
    name: "Brand starter kit",
    price: 3000,
    desc: "Simple wordmark logo, brand colours, typography rules, and 3 custom Instagram post templates.",
    inclusions: [
      "Simple text wordmark logo",
      "Brand colour palette & fonts",
      "3 custom Instagram templates",
      "1 round of revisions"
    ],
    icon: "pen-tool",
    waMsg: "Hi Kaven Web Studio, I saw your portfolio and I'm interested in the Brand starter kit."
  }
];

export const site = {
  name: "Kaven Web Studio",
  founder: "Neev Savla",
  brandLine: "Kaven Web Studio · Websites for local businesses",
  city: "Mumbai, India",
  siteUrl: "https://www.kavenwebstudio.cv",

  meta: {
    title: "Kaven Web Studio · Websites for Cafes, Gyms & Local Businesses",
    description: "Get a free homepage mockup in 48 hours. Fast, mobile-first websites and QR menus for cafes, gyms and local businesses with transparent pricing and delivery timelines.",
    url: "https://www.kavenwebstudio.cv",
    ogImage: "/og-image.png",
    location: "Mumbai, India",
    phone: "+91 90117 13499",
    whatsapp: whatsappNumber,
    email: "kaven5712@gmail.com",
    instagram: "@kaven.web.studio_",
  },

  hero: {
    headline: "Free homepage mockup in 48 hours. Full website in 3 to 14 days.",
    subhead: "I build fast, clean, mobile-first websites for cafes, gyms, salons and coaching classes in Mumbai. Customers find your hours, menu, and location in seconds — then message you in one tap.",
    ctaPrimary: {
      label: "Get a Free Mockup on WhatsApp",
      href: whatsappUrl(generalMessage),
    },
    ctaSecondary: {
      label: "See Live Demos",
      href: "#demos",
    },
    trustBadge: "Free mockup in 48 hours · Mumbai",
  },

  services: [
    {
      title: "Mobile-First Design",
      desc: "Built for phones, where most visitors will open your link. Clear layouts, no pinching and no sideways scrolling.",
      icon: "phone",
    },
    {
      title: "WhatsApp & Call Buttons",
      desc: "One-tap buttons so customers can place an order, book a trial, or message you without copying numbers.",
      icon: "chat",
    },
    {
      title: "Google Maps & Live Hours",
      desc: "Clear opening times and an interactive map directions link so visitors never show up when you're closed.",
      icon: "map",
    },
    {
      title: "Basic Local SEO",
      desc: "Page titles, meta descriptions, a sitemap and a Google Maps embed, so Google can understand your business.",
      icon: "search",
    },
    {
      title: "Menu & Service Highlights",
      desc: "Clear menus, price tables, or class schedules designed so visitors can quickly browse what you offer.",
      icon: "menu",
    },
    {
      title: "Launch Help",
      desc: "I help you set up hosting and your domain in your own name. Domain and hosting costs are paid by you.",
      icon: "rocket",
    },
  ],

  demos: [
    {
      id: "cafe",
      kind: "cafe",
      label: "Brew & Bliss Cafe",
      category: "Café & Restaurant Concept",
      desktop: "/work/cafe-desktop.webp",
      mobile: "/work/cafe-mobile.webp",
      alt: "Brew & Bliss cafe concept website preview",
      link: "https://brew-and-bliss-cafe-tau.vercel.app/",
      whatThisShows: "Categorized menu with ₹ prices, Google Maps directions, and one-tap WhatsApp ordering.",
      description: "A warm, mobile-first cafe concept with full menu, hours and direct contact paths.",
      caseSummary: {
        problem: "Customers couldn't find the menu, hours or location quickly.",
        built: "A mobile-first site with a categorised menu, map and one-tap WhatsApp ordering.",
        goal: "Turn Instagram visitors into WhatsApp orders."
      }
    },
    {
      id: "gym",
      kind: "gym",
      label: "IronPeak Gym",
      category: "Fitness & Wellness Concept",
      desktop: "/work/gym-desktop.webp",
      mobile: "/work/gym-mobile.webp",
      alt: "IronPeak Gym concept website preview",
      link: "https://ironpeak-gym-demo.vercel.app/",
      whatThisShows: "Membership tiers, weekly timetable, facility tour, and WhatsApp trial booking.",
      description: "A bold, high-contrast fitness club site built to turn visitors into trial gym members.",
      caseSummary: {
        problem: "Visitors couldn't see plans or timings and didn't know how to book a trial.",
        built: "A bold site with membership tiers, a timetable and WhatsApp trial booking.",
        goal: "Turn visitors into trial members."
      }
    },
  ],

  fitCheck: {
    bestFor: [
      "Cafes and restaurants that need a menu and WhatsApp orders",
      "Gyms and fitness studios that want trial bookings",
      "Salons, coaching classes and local shops",
      "Owners who want fixed prices and a clear timeline"
    ],
    notFor: [
      "Custom web apps or software",
      "Large e-commerce stores with hundreds of products",
      "Projects that need a big team or a long contract",
      "Anyone who wants a full site delivered in 48 hours (the free mockup takes 48 hours, the full website takes 3 to 14 days)"
    ]
  },

  process: {
    prereq: "To start your free mockup I need your business name, 2-3 photos or your Instagram link, and your menu or plan list.",
    steps: [
      { step: 1, title: "Free Mockup", desc: "Share your business details and I'll design a custom homepage mockup within 48 hours." },
      { step: 2, title: "Approve and Pay 50%", desc: "Once you approve the mockup and scope, you pay 50% advance to start the build." },
      { step: 3, title: "Build in 3 to 14 Days", desc: "I build the full site with smooth animations, mobile optimization, and your revision rounds." },
      { step: 4, title: "Final 50% and Launch", desc: "After your final review and remaining payment, your website goes live on your custom domain." },
    ],
    goodToKnow: [
      "Final files and domain setup are handed over upon full payment.",
      "You provide your photos, menu/plan text, and logo.",
      "Domain registration and hosting fees are paid directly in your name.",
    ],
  },

  pricing: {
    note: "All prices in ₹. Domain registration and hosting are paid separately.",
    launchOffer: {
      label: "LAUNCH OFFER · 20% OFF FIRST 2 CLIENTS",
      description: "20% off for the first 2 clients in exchange for a short honest video or text testimonial.",
      prices: { starter: 6000, standard: 12000, premium: 20000 },
    },
    tiers: [
      {
        id: "starter",
        name: "Starter",
        price: 7500,
        launchPrice: 6000,
        period: "one-time",
        pages: "1 Single Page",
        time: "3-5 days delivery",
        popular: false,
        deliverables: [
          "Complete single-page website",
          "Menu highlights, map and hours",
          "One-tap WhatsApp & Call buttons",
          "Mobile-first responsive design",
          "Basic local SEO & metadata setup",
          "2 rounds of revisions included",
          "7 days post-launch support",
        ],
      },
      {
        id: "standard",
        name: "Standard",
        price: 15000,
        launchPrice: 12000,
        period: "one-time",
        pages: "Up to 5 Pages",
        time: "7-10 days delivery",
        popular: true,
        deliverables: [
          "Full multi-page website (up to 5 pages)",
          "Categorized menu or detailed service plans",
          "Photo gallery & customer contact paths",
          "Google Maps directions embed",
          "Google Business Profile guidance",
          "2 rounds of revisions included",
          "15 days post-launch support",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        price: 25000,
        launchPrice: 20000,
        period: "one-time",
        pages: "Up to 7 Pages",
        time: "10-14 days delivery",
        popular: false,
        deliverables: [
          "Everything included in Standard",
          "QR code table menu / quick digital link",
          "Google Business Profile guidance",
          "3 rounds of revisions included",
          "1 full month of care and maintenance",
        ],
      },
    ],
    terms: [
      { term: "Revision round", desc: "One batch of changes sent together. A new round starts when you send the next batch." },
      { term: "Basic SEO", desc: "Page titles, meta descriptions, sitemap, Google Maps embed and mobile-friendly setup." },
      { term: "Support", desc: "Fixing bugs and answering questions about the site delivered. It does not include new pages or features." },
      { term: "Client delays", desc: "If materials are not received within 7 days of the advance, the delivery date moves accordingly." },
      { term: "Cancellation", desc: "The 50% advance is not refundable once building has started." },
      { term: "Hosting and domain", desc: "You own the domain and pay its renewal; I help you set it up." },
    ],
    addOns: [
      { name: "Extra page", price: 800, period: "", desc: "A standard page such as gallery or offers. Custom features are quoted separately." },
      { name: "Menu update", price: 300, period: "", desc: "One request, up to 10 item or price changes." },
      { name: "Extra edit round", price: 300, period: "", desc: "One more batch of changes, beyond the rounds in your package." },
      { name: "Domain setup", price: 500, period: "", desc: "DNS and SSL configuration (domain fee is extra)" },
      { name: "Social media pack", price: 800, period: "", desc: "5 custom promo graphics" },
      { name: "Monthly care plan", price: 800, period: "/mo", desc: "Up to 3 small edits a month (text, prices, photos), done within 2 working days." },
    ],
  },

  about: {
    heading: "About Kaven Web Studio",
    bio: "I'm Neev Savla, a student and front-end developer based in Mumbai. I build fast, clean, and practical websites for local cafes, gyms, salons and coaching centers. No agency overhead, no complicated jargon, and no waiting weeks for a reply. You get a free mockup first, and you only pay after you approve the direction.",
    city: "Mumbai, Maharashtra",
  },

  faqs: [
    {
      q: "How long does a website take to build?",
      a: "A 1-page Starter website takes 3 to 5 days. A multi-page Standard site takes 7 to 10 days. Premium takes 10 to 14 days once I have your photos, menu, and content.",
    },
    {
      q: "How does payment work?",
      a: "You get a free homepage mockup first. If you love it, you pay a 50% advance to start the build, and the remaining 50% after you review the finished site and before it goes live on your domain.",
    },
    {
      q: "Who pays for the domain and hosting?",
      a: "You own your domain (e.g., yourcafe.in) and hosting account directly in your name so you retain 100% control forever. I guide you step-by-step through purchasing them (typically under ₹1,000/year for .in domains).",
    },
    {
      q: "How many edits are included in the build?",
      a: "Starter and Standard packages include 2 rounds of revisions. Premium includes 3 rounds. A round is a full batch of edits you send at one time.",
    },
    {
      q: "Can you update the website later when our prices or menu change?",
      a: "Yes! You can request individual one-off updates whenever you like (₹300 per menu change) or pick the monthly care plan (₹800/month) for regular ongoing edits.",
    },
    {
      q: "Can I just get a QR menu without a full website?",
      a: "Yes. The QR Menu service is a single mobile-friendly page with a printable QR code. You can add a full website later.",
    },
    {
      q: "Do QR games and automations have fixed prices?",
      a: "No. They depend on what you need, so I give you a clear quote after a short chat.",
    },
    {
      q: "How much does a website cost in India for a small business?",
      a: "My fixed prices are Starter ₹7,500, Standard ₹15,000 and Premium ₹25,000. Domain and hosting are paid separately. You get a free homepage mockup before you pay anything.",
    },
    {
      q: "Do I need a website if I already have Instagram?",
      a: "Instagram is great for showing your work, but a website lets people find your menu, hours, prices and location on Google, and message you in one tap.",
    },
    {
      q: "Should I get a full website or just a QR menu?",
      a: "If you only need customers to see your menu, a QR menu (₹2,500) is enough. If you also want Google visibility, multiple pages and direct orders or bookings, choose a website. You can start with the QR menu and add a website later.",
    },
    {
      q: "What do you need from me to start?",
      a: "Your business name, 2 to 3 photos or your Instagram link, and your menu or plan list. That is enough for the free mockup.",
    },
  ],

  contact: {
    eyebrow: "HAVE A BUSINESS IN MIND?",
    heading: "Let's get your next customer closer.",
    subtext: "Message me on WhatsApp with your business name and what you sell. I'll reply with next steps.",
  },

  footer: {
    copyright: "© 2026 Kaven Web Studio",
    tagline: "Designed with care in Mumbai.",
  },
};

