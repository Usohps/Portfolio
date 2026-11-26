// Screenshots are pre-cropped to 16:9 WebP at two widths (see src/assets/web).
const shots = import.meta.glob("../assets/web/*.webp", {
  eager: true,
  import: "default",
});

const shot = (name) => ({
  src: shots[`../assets/web/${name}-640.webp`],
  large: shots[`../assets/web/${name}-1280.webp`],
  srcSet: `${shots[`../assets/web/${name}-640.webp`]} 640w, ${
    shots[`../assets/web/${name}-1280.webp`]
  } 1280w`,
});

/*
 * Each project powers a card, a row in the work list and a case study page
 * at /work/<id>.
 *
 * Usage numbers are the strongest signal on the page: the first metric is
 * shown large on the card, the work list and the case study header.
 *   metrics  – real, verifiable figures, e.g. { value: "10,000+", label: "users" }
 *   users    – the same user count as a plain number; feeds the
 *              "users across products" total on the home page. Set it on one
 *              entry per product only (VistaPay web carries it, not mobile).
 *   source   – where the figures come from, so you can defend them in an interview
 *   live     – false hides the "Visit live site" button (site is down)
 *
 * TO FILL IN (each renders automatically once it has a value, and stays
 * hidden while empty):
 *   role     – your role, e.g. "Frontend developer" or "Lead frontend engineer"
 *   year     – when you worked on it, e.g. "2024" or "2023 – 2024"
 *
 * `highlights` are drafted from each project's own description. Rewrite them
 * in the first person ("I built…") so they say exactly what you did.
 */
export const projects = [
  {
    id: "myaza",
    title: "Myaza Finance",
    category: "Fintech",
    domain: "fintech",
    summary:
      "Multi-currency wallets, fast cross-border transfers and virtual cards with stablecoin support.",
    description:
      "Myaza is a next-gen fintech providing multi-currency wallets, fast cross-border transfers, virtual cards and secure conversion tools, ensuring seamless digital payments with ReactJs frontend and modern API integration powered by stablecoin support and secure authentication flows.",
    highlights: [
      "Multi-currency wallets with cross-border transfers and currency conversion",
      "Virtual cards for online and international spending",
      "Stablecoin-backed payments behind a React frontend",
      "Secure authentication flows wired to modern APIs",
    ],
    tags: ["React", "API integration", "Auth flows"],
    image: shot("myaza"),
    url: "https://myaza.co/",
    type: "web",
    featured: true,
    role: "",
    year: "",
    users: 10000,
    metrics: [
      { value: "10,000+", label: "Users" },
      { value: "20+", label: "African countries" },
    ],
    source: "myaza.co home page, checked 26 Nov 2026",
  },
  {
    id: "vistapay-web",
    title: "VistaPay",
    category: "Payments",
    domain: "fintech",
    summary:
      "A payment gateway and dashboard for utility bills, airtime, top-ups and referral rewards.",
    description:
      "VistaPay is a versatile payment app and gateway that lets users settle utility bills, airtime and digital services quickly, offering an intuitive dashboard for managing payments, top-ups and referral rewards with a smooth React + mobile payment stack.",
    highlights: [
      "Utility bills, airtime and digital services paid from one dashboard",
      "Wallet top-ups and payment management",
      "Referral rewards built into the account experience",
    ],
    tags: ["React", "Payments", "Dashboard"],
    image: shot("vistapay"),
    url: "https://vistapay.com/",
    type: "web",
    featured: true,
    live: false,
    role: "",
    year: "",
    users: 500000,
    metrics: [
      { value: "500k+", label: "Active users" },
      { value: "300k", label: "Daily transactions" },
    ],
    source: "VistaPay landing page (screenshot in src/assets/vistapay.png); vistapay.com does not resolve as of 26 Nov 2026",
  },
  {
    id: "verifrica",
    title: "Verifrica",
    category: "Financial data",
    domain: "fintech",
    summary:
      "Bank account connectivity with real-time balance and transaction APIs for financial apps.",
    description:
      "Verifrica enables easy bank account connectivity, real-time balance and transaction APIs for financial apps, with secure authentication and data tools to empower budgeting, payment initiation and insights across user accounts via developer-friendly APIs.",
    highlights: [
      "Bank account connectivity for financial apps",
      "Real-time balance and transaction APIs",
      "Secure authentication and payment initiation",
      "Developer-friendly tools for budgeting and account insights",
    ],
    tags: ["Fintech", "APIs", "Secure auth"],
    image: shot("verifrica"),
    url: "https://verifrica.com/",
    type: "web",
    featured: true,
    // verifrica.com fails with a certificate error as of 26 Nov 2026
    live: false,
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "healthbook-web",
    title: "Healthbook",
    category: "Health analytics",
    domain: "health",
    summary:
      "A modern analytics dashboard with dynamic charting and clear, user-friendly data views.",
    description:
      "Healthbook provides a modern analytics dashboard with dynamic charting, user-friendly data views and clean UI built to visualize performance metrics effectively using modern web tech like React and tailored components for data analysis.",
    highlights: [
      "Analytics dashboard with dynamic charts",
      "Data views designed for quick reading of performance metrics",
      "Tailored React components for data analysis",
    ],
    tags: ["React", "Charts", "Dashboard"],
    image: shot("healthbook-web"),
    url: "https://www.healthbookapp.com/",
    type: "web",
    featured: true,
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "vistapay-mobile",
    title: "VistaPay Mobile",
    category: "Payments",
    domain: "fintech",
    summary:
      "Unified bill payments, airtime and subscriptions with reliable checkout flows on handheld devices.",
    description:
      "The VistaPay mobile experience delivers fast, unified bill payments, airtime and subscription services with reliable checkout flows, intuitive UI and secure data handling for everyday financial tasks on devices.",
    highlights: [
      "Bill payments, airtime and subscriptions in one app",
      "Checkout flows built to be reliable on everyday devices",
      "Secure handling of payment data",
    ],
    tags: ["Mobile", "Payments", "Checkout"],
    image: shot("vistapay"),
    url: "https://vistapay.com/",
    type: "mobile",
    live: false,
    role: "",
    year: "",
    metrics: [
      { value: "298k+", label: "Downloads" },
      { value: "500k+", label: "Active users" },
    ],
    source: "VistaPay landing page (screenshot in src/assets/vistapay.png)",
  },
  {
    id: "turbomedics",
    title: "Turbomedics",
    category: "Corporate site",
    domain: "health",
    summary:
      "A fully responsive corporate site showcasing medical equipment with a clean, accessible layout.",
    description:
      "A fully responsive corporate site for Turbomedics showcasing medical equipment offerings with a clean layout and accessible data, built with VueJs for frontend interactivity and Tailwind CSS for modern design and cross-device responsiveness.",
    highlights: [
      "Vue.js frontend styled with Tailwind CSS",
      "Medical equipment catalogue with a clean, accessible layout",
      "Fully responsive across phone, tablet and desktop",
    ],
    tags: ["Vue.js", "Tailwind CSS", "Responsive"],
    image: shot("turbomedics"),
    url: "https://turbomedics.com/",
    type: "web",
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "ourhaven",
    title: "OurHaven",
    category: "Community platform",
    domain: "community",
    summary:
      "A community blog platform with user auth, image uploads and post interactions on the MERN stack.",
    description:
      "OurHaven is a community-oriented blog platform with user auth, image uploads, post interactions and state management built using the MERN stack (MongoDB, Express, React, Node), delivering a scalable content publishing experience.",
    highlights: [
      "Full MERN stack: MongoDB, Express, React and Node.js",
      "User authentication and image uploads",
      "Post interactions backed by managed application state",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js"],
    image: shot("ourhaven"),
    url: "https://ourhaven.app/",
    type: "web",
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "cozy-bookshop",
    title: "Cozy Bookshop",
    category: "E-commerce",
    domain: "commerce",
    summary:
      "Book discovery with recommendations, cart and secure checkout in a responsive storefront.",
    description:
      "Cozy Bookshop is a web app that offers secure checkout, recommendations, and shop browsing powered by modern frontend tech, delivering book discovery and seamless user interaction for shoppers with responsive UI and cart functionality.",
    highlights: [
      "Book discovery with browsing and recommendations",
      "Cart and secure checkout",
      "Responsive storefront interface",
    ],
    tags: ["React", "Cart", "Checkout"],
    image: shot("cozy-bookshop"),
    url: "https://cozy-bookshop.vercel.app/",
    type: "web",
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "children-ngo",
    title: "Children NGO Site",
    category: "Nonprofit",
    domain: "nonprofit",
    summary:
      "A responsive nonprofit site that highlights a children's NGO's mission, programs and impact.",
    description:
      "A responsive nonprofit site for a children’s NGO that highlights their mission, programs and impact, built with accessible layouts and clear informational architecture to engage visitors and support outreach goals.",
    highlights: [
      "Mission, programs and impact presented with clear information architecture",
      "Accessible, responsive layouts",
      "Built to support outreach and visitor engagement",
    ],
    tags: ["Responsive", "Accessibility"],
    image: shot("children-ngo"),
    url: "http://children-global.org/",
    type: "web",
    role: "",
    year: "",
    metrics: [],
  },
  {
    id: "healthbook-mobile",
    title: "Healthbook Mobile App",
    category: "Health",
    domain: "health",
    summary:
      "A polished mobile landing experience showcasing Healthbook's core features.",
    description:
      "A polished mobile landing experience that showcases Healthbook’s core features with refined layout precision and performance-focused UI, crafted using HTML, CSS and JavaScript for a clean presentation on handheld devices.",
    highlights: [
      "Mobile landing experience for Healthbook's core features",
      "Hand-built with HTML, CSS and JavaScript",
      "Performance-focused layout for handheld devices",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    image: shot("healthbook-app"),
    url: "https://www.healthbookapp.com/",
    type: "mobile",
    role: "",
    year: "",
    metrics: [],
  },
];

export const projectById = (id) => projects.find((p) => p.id === id);
