export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Payments & Commerce" | "Real-Time & SaaS" | "AI & Utilities";
  year: string;
  featured: boolean;
  clientOrContext: string;
  summary: string;
  impactMetric: string;
  accentFrom: string;
  accentTo: string;
  stack: string[];
  highlights: string[];
  architecture: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  badge?: string;
  summary: string;
  bullets: string[];
  link?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  tagline: string;
  accent: string;
  items: string[];
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  accentFrom: string;
  accentTo: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  badge: string;
}

export interface RecognitionItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  date: string;
  accent: string;
  summary: string;
  fullText: string;
  link?: string;
}

export const PROFILE = {
  name: "Muhammad Qasim",
  initials: "MQ",
  role: "Full-Stack Software Engineer",
  headline: "Architecting Resilient Full-Stack Platforms & Expressive Interfaces.",
  subheadline:
    "Full-Stack Software Engineer at Aadil Digital Apex specializing in Next.js (App Router), React 19, TypeScript, Node.js/Express, and Laravel 13 — shipping multi-gateway payment systems, live airline booking APIs, real-time WebSocket auctions, and AI web applications.",
  location: "Peshawar, Pakistan (Remote Worldwide)",
  timezone: "PKT (UTC+5)",
  availability: "Available for select 2026 projects & remote roles",
  email: "mrqasimhaleem@gmail.com",
  phone: "+92 303 8843954",
  whatsapp: "https://wa.me/923038843954",
  github: "https://github.com/qasimhaleem",
  safexProfile: "https://safexsolutions.com/skilled-students",
  cvUrl: "/Muhammad_Qasim_CV.pdf",
  stats: [
    { label: "Production Platforms", value: 12, suffix: "+", decimals: 0 },
    { label: "Payment & Air APIs", value: 4, suffix: "+", decimals: 0 },
    { label: "NAVTTC MERN Grade", value: 100, suffix: "% A+", decimals: 0 },
    { label: "SEO 301 Redirects Shipped", value: 80, suffix: "+", decimals: 0 },
    { label: "Countries / Markets Served", value: 3, suffix: "+", decimals: 0 },
    { label: "Core Stack Technologies", value: 25, suffix: "+", decimals: 0 },
  ],
  marqueeItems: [
    "Next.js 16 (App Router)",
    "React 19",
    "TypeScript",
    "Laravel 13 & PHP 8.3+",
    "Node.js & Express",
    "Multi-Gateway Payments",
    "Stripe · PayPal · PixelPay",
    "Duffel Air API v2",
    "Socket.io Real-Time",
    "MongoDB & PostgreSQL",
    "TiDB Cloud & Prisma",
    "Google Gemini & OpenAI",
    "WebRTC & Tesseract OCR",
    "GSAP · Lenis · Three.js",
    "Technical SEO & JSON-LD",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aerodesk-b2b-travel-portal",
    title: "AeroDesk",
    subtitle: "B2B Travel Agency Flight Booking & Operations Portal",
    category: "Real-Time & SaaS",
    year: "2026",
    featured: true,
    clientOrContext: "Production B2B Aviation SaaS",
    summary:
      "End-to-end B2B travel agency portal integrated directly with Duffel Air API v2, featuring live multi-cabin flight search, instant airline PNR & e-ticket issuance, interactive aircraft seat maps, and a WebRTC Live Camera Passport MRZ OCR scanner.",
    impactMetric: "Live GDS API · 13 Pest Tests · Wasmer Edge WASI",
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
    stack: [
      "Laravel 13",
      "PHP 8.3/8.5",
      "Duffel Air API v2",
      "TiDB Cloud MySQL",
      "Wasmer WASI",
      "Tailwind CSS v4",
      "Alpine.js",
      "Chart.js",
      "Tesseract.js OCR",
      "Pest",
    ],
    highlights: [
      "Multi-cabin & multi-passenger live flight search with instant airline PNR & single-page A4 print e-ticket issuance.",
      "Interactive aircraft seat maps with server-side collision prevention, extra baggage ancillaries, and two-step cancellation quote & refund workflows.",
      "Live Camera Passport MRZ OCR Scanner using WebRTC getUserMedia, client-side Tesseract.js v5, and a custom ICAO TD3 parser mapping 60+ country codes into the Traveler CRM.",
      "Real-time multi-provider FX engine (PKR conversion), dynamic agency markup rules, and single-query SQL conditional aggregation analytics dashboards.",
    ],
    architecture: [
      "Deployed on Wasmer Edge (WASI) connected over TLS to TiDB Cloud MySQL with composite database indexes and query caching.",
      "Verified with 13 automated Pest feature tests mocking GDS/airline edge cases, seat holds, and refund calculations.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
  {
    slug: "atv-roatan-multi-gateway-commerce",
    title: "ATV Roatan",
    subtitle: "Tour Booking & Multi-Gateway Payment Platform",
    category: "Payments & Commerce",
    year: "2026",
    featured: true,
    clientOrContext: "Aadil Digital Apex · Live Travel Commerce",
    summary:
      "High-conversion tour booking and travel commerce engine supporting PixelPay (SDK + 3DS Hosted Checkout), PayPal Orders v2, and Stripe PaymentIntents with timing-safe cryptographic HMAC-SHA256/512 verification.",
    impactMetric: "3 Payment Gateways · 80+ 301 SEO Redirects · 12-Module CMS",
    accentFrom: "#1E63D6",
    accentTo: "#8B5CFF",
    stack: [
      "Next.js 16",
      "React 19",
      "Node.js",
      "MongoDB",
      "PixelPay 3DS",
      "PayPal Orders v2",
      "Stripe PaymentIntents",
      "HMAC-SHA256/512",
      "Cloudinary",
      "Nodemailer",
    ],
    highlights: [
      "Engineered multi-gateway checkout supporting Pay Now discounts and Reserve Now, Pay Later card holds across PixelPay, PayPal v2, and Stripe.",
      "Unified server-side pricing engine preventing client price tampering, timing-safe HMAC-SHA256/512 verification, replay protection, and atomic digital gift card deductions.",
      "Contributed to a 12-module Edge-protected Admin CMS with tour approval workflows, 8-hour daily-capacity itinerary builder, and 5 dual-recipient HTML email pipelines.",
      "Delivered 80+ permanent 301 redirects preserving legacy search rankings during platform migration.",
    ],
    architecture: [
      "Idempotent webhook and redirect reconciliation prevents duplicate bookings or double-charging on network retries.",
      "Server-verified pricing totals guarantee frontend payloads can never manipulate booking amounts or promo codes.",
    ],
  },
  {
    slug: "kissanmandi-realtime-auction-exchange",
    title: "KissanMandi",
    subtitle: "Real-Time Agricultural Marketplace & Auction Exchange",
    category: "Real-Time & SaaS",
    year: "2026",
    featured: true,
    clientOrContext: "Zero-Commission AgriTech Platform (25+ Districts)",
    summary:
      "Real-time agricultural trading exchange connecting farmers and buyers across 25+ Pakistani districts with timed produce auctions, live Socket.io bidding rooms, geospatial search, and bilingual English/Urdu RTL support.",
    impactMetric: "25+ Districts · Real-Time Socket.io · Urdu RTL i18n",
    accentFrom: "#0AA57A",
    accentTo: "#1FB5FF",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express.js",
      "MongoDB Atlas",
      "Socket.io",
      "2dsphere Geo",
      "Cloudinary",
      "i18n / Urdu RTL",
    ],
    highlights: [
      "Live Socket.io bidding rooms broadcasting instant newBid and auctionWon events for timed agricultural produce auctions.",
      "MongoDB 2dsphere geospatial proximity search helping buyers discover nearby harvests across 25+ districts.",
      "3-role RBAC (Farmer, Buyer, Admin) with dual-token JWT rotation, OTP verification, Cloudinary multi-image uploads with local fallback, and an 11% commission-savings calculator.",
      "Bilingual English/Urdu RTL internationalization with Punjabi and Sindhi regional support.",
    ],
    architecture: [
      "Event-driven WebSocket rooms paired with MongoDB geospatial indexes for low-latency regional matching.",
      "Dual-token JWT rotation and role middleware protect auction creation, bidding, and administrative moderation.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
  {
    slug: "numetrical-uk-property-platform",
    title: "Numetrical Property Services",
    subtitle: "UK Commercial Property Services & Local SEO Platform",
    category: "Full-Stack",
    year: "2026",
    featured: false,
    clientOrContext: "Northern England Commercial Trades Client",
    summary:
      "Production Next.js 16 web platform for a Northern England electrical, plumbing, gas, and renovation firm featuring statically generated regional case studies, moderated client reviews, and UK LocalBusiness JSON-LD SEO.",
    impactMetric: "6 Trade Landing Pages · 10 SSG Regional Case Studies",
    accentFrom: "#F59E0B",
    accentTo: "#EF4444",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "MongoDB",
      "Server Actions",
      "Office 365 SMTP",
      "JSON-LD SEO",
    ],
    highlights: [
      "6 trade-specific service landing pages and 10 statically generated (generateStaticParams) regional case studies.",
      "Route-aware WhatsApp conversion CTAs dynamically pre-filling the user's requested trade and service region.",
      "Moderated MongoDB client review workflow via Next.js Server Actions and Office 365 SMTP transactional lead notifications.",
      "Structured Schema.org JSON-LD graphs (LocalBusiness, Service, BreadcrumbList) built for regional UK search rankings.",
    ],
    architecture: [
      "Hybrid static generation + Server Actions keeps TTFB ultra-low while supporting live review moderation and lead intake.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
  {
    slug: "khadija-boutique-fashion-commerce",
    title: "Khadija Boutique",
    subtitle: "Editorial Fashion E-Commerce Storefront & Admin Operations",
    category: "Payments & Commerce",
    year: "2026",
    featured: false,
    clientOrContext: "Aadil Digital Apex Client",
    summary:
      "9-view editorial fashion storefront and operations console localized for Pakistan with SKU search, slide-out cart, Meezan Bank IBFT receipt verification, Cash on Delivery, and Laravel 13 backend scaffolding.",
    impactMetric: "9 Storefront Views · IBFT Receipt Verification · Laravel 13",
    accentFrom: "#EC4899",
    accentTo: "#8B5CFF",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Framer Motion",
      "Laravel 13",
      "PHP 8.3+",
      "SQLite",
    ],
    highlights: [
      "Editorial fashion storefront with instant SKU search, animated slide-out bag, and dynamic shipping rules.",
      "Localized Pakistani checkout supporting Meezan Bank IBFT transfer receipt upload/verification and Cash on Delivery.",
      "Admin order verification & inventory management console backed by Laravel 13 API scaffolding.",
    ],
    architecture: [
      "Decoupled React 19 + Framer Motion frontend paired with Laravel 13 REST scaffolding for scalable production rollout.",
    ],
  },
  {
    slug: "qayam-hostel-discovery-platform",
    title: "Qayam",
    subtitle: "Hostel Discovery & Warden Management Platform",
    category: "Full-Stack",
    year: "2026",
    featured: false,
    clientOrContext: "Peshawar / KPK Zero-Commission Housing Portal",
    summary:
      "Zero-commission hostel discovery and warden management platform for Peshawar/KPK featuring area & map exploration, owner-verified JWT CRUD REST APIs, direct Call/WhatsApp contact, and local geo SEO.",
    impactMetric: "Zero-Commission · Owner-Verified JWT CRUD · PK-KP Geo SEO",
    accentFrom: "#06B6D4",
    accentTo: "#3B82F6",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Express 5",
      "MongoDB",
      "JWT",
      "Vercel",
      "Render",
    ],
    highlights: [
      "Interactive area & map hostel discovery tailored for students and professionals in Peshawar/KPK.",
      "Owner-verified JWT REST APIs enabling hostel wardens to manage room availability, rent tiers, and photos.",
      "Technical SEO with JSON-LD structured data, XML sitemap, and PK-KP regional geo metadata.",
    ],
    architecture: [
      "Frontend deployed on Vercel communicating with a stateless Express 5 + MongoDB Atlas backend on Render.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
  {
    slug: "findit-lost-and-found-platform",
    title: "FINDiT",
    subtitle: "Community Lost & Found Tracking Platform (NAVTTC Grade A+ Capstone)",
    category: "Full-Stack",
    year: "2026",
    featured: false,
    clientOrContext: "Government of Pakistan NAVTTC Capstone (Grade A+)",
    summary:
      "Full-stack lost-and-found tracker with direct browser Cloudinary photo uploads, full-text MongoDB search, computed user trust scores, JSON data export, WhatsApp finder messaging, and hardened rate-limited Express APIs.",
    impactMetric: "NAVTTC Grade A+ Capstone · Trust Scoring · Hardened API",
    accentFrom: "#8B5CFF",
    accentTo: "#4F46E5",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Express 5",
      "MongoDB Atlas",
      "Cloudinary",
      "Helmet",
      "Render",
      "Vercel",
    ],
    highlights: [
      "Direct browser Cloudinary photo uploads with full-text MongoDB search and category/location filtering.",
      "Computed user trust score algorithm, one-click JSON data export, and direct WhatsApp finder contact.",
      "Production security hardening with Helmet headers, Express rate limiting, and JWT authentication.",
    ],
    architecture: [
      "Shipped under senior engineering mentorship as the final capstone earning a Grade A+ in NAVTTC PMYSDP Batch III.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
  {
    slug: "context-aware-gemini-ai-chatbot",
    title: "AI Chatbot PWA",
    subtitle: "Context-Aware Generative AI Progressive Web Application",
    category: "AI & Utilities",
    year: "2026",
    featured: false,
    clientOrContext: "Generative AI Progressive Web App",
    summary:
      "Real-time conversational AI Progressive Web App integrating Google AI Studio Gemini API with secure asynchronous backend routing, context retention, and resilient cross-device state handling.",
    impactMetric: "Google Gemini API · Installable PWA · Context Retention",
    accentFrom: "#1FB5FF",
    accentTo: "#10B981",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "PWA",
    ],
    highlights: [
      "Secure backend proxy routing keeping Gemini API keys strictly server-side with resilient error recovery.",
      "Installable Progressive Web App with smooth mobile responsiveness and persistent conversation state.",
    ],
    architecture: [
      "Asynchronous Express proxy forwarding structured multi-turn conversation history to Google Gemini API.",
    ],
    githubUrl: "https://github.com/qasimhaleem",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2026 — PRESENT",
    role: "Full-Stack Software Engineer",
    organization: "Aadil Digital Apex",
    location: "Remote",
    badge: "Current Role",
    summary:
      "Architecting and shipping production client platforms end-to-end across Next.js 16, React 19, TypeScript, Node.js/Express, Laravel 13, MongoDB, and MySQL/PostgreSQL.",
    bullets: [
      "Engineered multi-gateway payment workflows (PixelPay SDK & 3DS Hosted Checkout, PayPal Orders v2, Stripe PaymentIntents) with timing-safe HMAC-SHA256/512 verification and idempotent webhooks for ATV Roatan.",
      "Built localized fashion e-commerce storefronts, admin verification consoles, Meezan Bank IBFT and COD checkout flows, and Laravel 13 backends (Khadija Boutique).",
      "Delivered technical SEO migrations (80+ permanent 301 redirects, Schema.org JSON-LD graphs, dynamic sitemaps) and cloud/VPS deployments.",
    ],
  },
  {
    period: "2026 — PRESENT",
    role: "Team Lead (ICP) & Skilled Student",
    organization: "SafeX Solution",
    location: "Peshawar / Remote",
    badge: "Leadership",
    summary:
      "Leading the Islamia College University, Peshawar (ICP) student engineering team at SafeX Solution and featured on the SafeX Skilled Students directory.",
    bullets: [
      "Coordinate collaborative full-stack development sprints, peer code reviews, and technical skill-building initiatives for ICP developers.",
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar on safexsolutions.com.",
    ],
    link: "https://safexsolutions.com/skilled-students",
  },
  {
    period: "FEB 2026 — MAY 2026",
    role: "NAVTTC JavaScript Full-Stack Trainee (MERN, Grade A+)",
    organization: "EncoderBytes Pvt. Ltd.",
    location: "Peshawar",
    badge: "Grade A+",
    summary:
      "Completed the Government of Pakistan NAVTTC (PMYSDP Batch III) JavaScript Full-Stack (MERN/MEAN) program with an A+ grade, shipping the FINDiT capstone platform.",
    bullets: [
      "Built RESTful APIs, RBAC authentication workflows, and optimized MongoDB (text & geospatial) and SQL (PostgreSQL/MySQL) schemas with Helmet, rate limiting, and JWT rotation.",
      "Applied Agile sprint cycles, structured code reviews, and automated verification under senior engineering mentorship.",
    ],
  },
  {
    period: "MAR 2026 — APR 2026",
    role: "Full-Stack Developer Intern",
    organization: "Code Alpha",
    location: "Remote",
    summary:
      "Engineered and deployed full-stack web modules end-to-end with server-side business logic and responsive client-side interfaces.",
    bullets: [
      "Improved runtime responsiveness and load performance through structured state management, lazy loading, and optimized database queries.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend, UI & Motion",
    tagline: "Editorial interfaces, high-FPS choreography, and accessible design systems.",
    accent: "#4F46E5",
    items: [
      "React 19",
      "Next.js 16 (App Router)",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "GSAP + ScrollTrigger",
      "Lenis Smooth Scroll",
      "Three.js / WebGL",
      "Framer Motion",
      "Alpine.js",
      "Chart.js",
      "PWA & i18n / RTL",
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Security",
    tagline: "Cryptographic payment proofs, WebSockets, and multi-role access control.",
    accent: "#1FB5FF",
    items: [
      "Node.js",
      "Express.js (v4/v5)",
      "Laravel 13 (PHP 8.3/8.5)",
      "RESTful APIs",
      "Socket.io (WebSockets)",
      "Prisma & Eloquent ORM",
      "JWT Rotation & RBAC",
      "Webhooks & Idempotency",
      "HMAC-SHA256/512",
      "Helmet & Rate Limiting",
    ],
  },
  {
    id: "payments-ai",
    title: "Payments, GDS & AI Integrations",
    tagline: "Real-world revenue pipelines, aviation APIs, OCR, and generative AI.",
    accent: "#8B5CFF",
    items: [
      "Stripe PaymentIntents",
      "PayPal Orders v2",
      "PixelPay SDK & 3DS",
      "Duffel Air API v2",
      "Google Gemini API",
      "OpenAI API",
      "Tesseract.js OCR",
      "WebRTC & Web Speech API",
      "Nodemailer / Office 365 SMTP",
    ],
  },
  {
    id: "data-cloud",
    title: "Databases, Cloud & Technical SEO",
    tagline: "Edge deployment, geospatial queries, automated tests, and Schema.org SEO.",
    accent: "#10B981",
    items: [
      "MongoDB Atlas & 2dsphere Geo",
      "MySQL / TiDB Cloud (TLS)",
      "PostgreSQL & SQLite",
      "Cloudinary",
      "Vercel & Render",
      "Wasmer Edge (WASI)",
      "DigitalOcean & Coolify VPS",
      "Pest & PHPUnit",
      "JSON-LD Schema & Sitemaps",
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    title: "Full-Stack Web Apps & SaaS",
    description:
      "Production Next.js 16, React 19, and Laravel 13 platforms architected for speed, clean maintainability, and measurable business growth.",
    deliverables: ["Custom Dashboards & Portals", "Server Actions & REST APIs", "RBAC & Multi-Tenant Architecture"],
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
  },
  {
    number: "02",
    title: "Multi-Gateway Payments & Commerce",
    description:
      "Tamper-proof server-side checkout pipelines across Stripe, PayPal, PixelPay 3DS, and localized bank/COD workflows with cryptographic HMAC verification.",
    deliverables: ["Idempotent Webhook Handling", "3D Secure & Card Holds", "Admin Order Verification"],
    accentFrom: "#8B5CFF",
    accentTo: "#EC4899",
  },
  {
    number: "03",
    title: "Real-Time Systems, AI & 3D Web",
    description:
      "Interactive experiences powered by Socket.io live rooms, Google Gemini AI assistants, WebRTC/OCR scanners, and GSAP + Three.js motion design.",
    deliverables: ["Live Auctions & WebSockets", "AI Chat & Voice Assistants", "Interactive 3D Showcases"],
    accentFrom: "#1FB5FF",
    accentTo: "#10B981",
  },
  {
    number: "04",
    title: "Technical SEO & Cloud Deployment",
    description:
      "Zero-equity-loss site migrations, Schema.org JSON-LD graphs, edge deployments on Vercel/Wasmer/VPS, and automated Pest/PHPUnit test suites.",
    deliverables: ["301 Redirect Migrations", "JSON-LD & Dynamic Sitemaps", "90+ Lighthouse Performance"],
    accentFrom: "#F59E0B",
    accentTo: "#EF4444",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Idea",
    description: "Tell me your goals, target users, and timeline through the contact form or a quick discovery call.",
    badge: "Same day",
  },
  {
    step: "02",
    title: "Architecture & Scope",
    description: "Receive a clear technical blueprint, tech stack recommendation, milestones, and fixed estimate.",
    badge: "Within 24 hours",
  },
  {
    step: "03",
    title: "Design & Foundation",
    description: "Lock in the design system, data models, security rules, and responsive component architecture.",
    badge: "Days 1–3",
  },
  {
    step: "04",
    title: "Build & Ship Weekly",
    description: "Follow live preview deployments with clean Git commits, automated tests, and transparent updates.",
    badge: "Weekly previews",
  },
  {
    step: "05",
    title: "Audit, Launch & Handover",
    description: "Run security headers, Lighthouse, SEO schema, and payment checks before smooth production handover.",
    badge: "Production ready",
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: "safex-lead",
    badge: "Featured Leader · 2026",
    title: "Team Lead (ICP) & Featured Skilled Student",
    organization: "SafeX Solution",
    date: "2026 — Present",
    accent: "#1FB5FF",
    summary:
      "Selected as Islamia College University, Peshawar (ICP) Team Lead and featured on the SafeX Skilled Students directory for collaborative full-stack leadership and peer code reviews.",
    fullText:
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar (ICP) on SafeX Solution's official Skilled Students directory. Leads the ICP student engineering team in collaborative full-stack builds, structured peer code reviews, and industry-ready technical skill development.",
    link: "https://safexsolutions.com/skilled-students",
  },
  {
    id: "navttc-grade-a",
    badge: "Grade A+ Distinction",
    title: "NAVTTC JavaScript Full-Stack (MERN/MEAN)",
    organization: "Government of Pakistan PMYSDP · EncoderBytes Pvt. Ltd.",
    date: "Feb 2026 — May 2026",
    accent: "#4F46E5",
    summary:
      "Graduated with Grade A+ in the intensive MERN/MEAN full-stack engineering program, shipping the production-hardened FINDiT capstone platform under senior mentorship.",
    fullText:
      "Completed the Government of Pakistan NAVTTC (PMYSDP Batch III) JavaScript Full-Stack (MERN/MEAN) program at EncoderBytes Pvt. Ltd. with a top Grade A+ distinction. Engineered the FINDiT capstone featuring Cloudinary uploads, full-text MongoDB indexing, computed trust scores, Helmet hardening, rate limiting, and JWT rotation.",
  },
  {
    id: "aadil-digital-apex",
    badge: "Production Delivery",
    title: "Multi-Gateway Commerce & Enterprise Delivery",
    organization: "Aadil Digital Apex",
    date: "2026 — Present",
    accent: "#10B981",
    summary:
      "Trusted to architect high-stakes payment checkouts (PixelPay 3DS, PayPal v2, Stripe) with cryptographic HMAC verification, 80+ SEO redirects, and Laravel 13 storefronts.",
    fullText:
      "Serving as Full-Stack Software Engineer at Aadil Digital Apex (Remote), delivering end-to-end production platforms including ATV Roatan (3-gateway HMAC-verified travel booking + 12-module CMS) and Khadija Boutique (localized e-commerce storefront, IBFT receipt verification, and Laravel 13 backend).",
  },
];

export const EDUCATION = [
  {
    degree: "BS in Computer Science",
    institution: "Islamia College University, Peshawar (ICP)",
    period: "Expected 2027",
    details:
      "Relevant Coursework: Object-Oriented Programming, Software Engineering, Database Systems, Data Structures & Algorithms, Software Quality Assurance, Computer Networks, Compiler Construction, Assembly Language.",
  },
  {
    degree: "FSc Pre-Engineering",
    institution: "Muslim Model School & College, Thall, Hangu",
    period: "Jun 2021 — Jun 2023",
    details: "Foundational mathematics, physics, and analytical problem-solving.",
  },
  {
    degree: "Diploma in Information Technology (DIT)",
    institution: "TTB Kohat",
    period: "2021 — 2022",
    details: "Core computing, networking, database fundamentals, and web technologies.",
  },
];

export const CERTIFICATIONS = [
  { title: "JavaScript Full-Stack (MERN/MEAN) — Grade A+", issuer: "NAVTTC · EncoderBytes Pvt. Ltd.", year: "2026" },
  { title: "Featured Skilled Student & Team Lead (ICP)", issuer: "SafeX Solution", year: "2026" },
  { title: "Meta Front-End Developer Certificate", issuer: "Coursera", year: "Completed" },
  { title: "Web Developer Certificate", issuer: "SMIT", year: "Completed" },
  { title: "Full-Stack Developer Internship Certificate", issuer: "Code Alpha", year: "Apr 2026" },
  { title: "Diploma in Information Technology (DIT)", issuer: "TTB Kohat", year: "2021 — 2022" },
];
