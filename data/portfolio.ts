export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: "Web Platforms" | "Payments & Commerce" | "Real-Time Marketplaces" | "AI & Smart Tools";
  year: string;
  featured: boolean;
  clientOrContext: string;
  summary: string;
  impactMetric: string;
  accentFrom: string;
  accentTo: string;
  capabilities: string[];
  highlights: string[];
  outcomes: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export interface AdditionalWorkItem {
  title: string;
  tag: string;
  summary: string;
  linkLabel: string;
  url: string;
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

export interface CapabilityGroup {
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

export interface EngagementPackage {
  name: string;
  badge: string;
  timeline: string;
  idealFor: string;
  featured?: boolean;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CapabilityBar {
  name: string;
  category: string;
  level: number;
  note: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  accentFrom: string;
  accentTo: string;
  excerpt: string;
  tags: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    takeawayTitle?: string;
    takeawayPoints?: string[];
  }>;
}

export const PROFILE = {
  name: "Muhammad Qasim",
  initials: "MQ",
  role: "Software Engineer",
  headline: "Building High-Converting Digital Platforms & Reliable Business Systems.",
  subheadline:
    "Software Engineer at Aadil Digital Apex delivering production client platforms including multi-provider global payment checkouts, live airline booking portals, real-time auctions, browser passport scanning, and AI web applications. Pursuing a BS in Computer Science at Islamia College University, Peshawar (ICP), serving as Team Lead & Featured Skilled Student at SafeX Solution, with a Grade A+ national engineering distinction.",
  location: "Peshawar, Pakistan (Remote)",
  timezone: "PKT (UTC+5)",
  availability: "Available for select 2026 projects & remote roles",
  email: "mrqasimhaleem@gmail.com",
  phone: "+92 303 8843954",
  whatsapp: "https://wa.me/923038843954",
  codeProfile: "https://github.com/qasimhaleem",
  safexProfile: "https://safexsolution.com/skill-students",
  cvUrl: "/Muhammad_Qasim_CV.pdf",
  stats: [
    { label: "Live & Shipped Projects", value: 12, suffix: "+", decimals: 0 },
    { label: "Global Payment & Air Flows", value: 4, suffix: "+", decimals: 0 },
    { label: "National Program Grade", value: 100, suffix: "% A+", decimals: 0 },
    { label: "Search Links Preserved", value: 80, suffix: "+", decimals: 0 },
    { label: "Districts Reached", value: 25, suffix: "+", decimals: 0 },
    { label: "Passport Countries Mapped", value: 60, suffix: "+", decimals: 0 },
  ],
  marqueeItems: [
    "Custom Web Platforms",
    "Software Engineering",
    "Multi-Provider Global Checkout",
    "Live Airline Booking Portals",
    "Real-Time Auction Exchanges",
    "Interactive 3D Showcases",
    "Smart Workflow Automation",
    "Luxury E-Commerce Storefronts",
    "Financial Analytics Dashboards",
    "Search Visibility & Migrations",
    "Fraud & Payment Protection",
    "Global Cloud Delivery",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aerodesk-b2b-travel-portal",
    title: "AeroDesk",
    subtitle: "B2B Travel Agency Flight Booking & Operations Portal",
    category: "Real-Time Marketplaces",
    year: "2026",
    featured: true,
    clientOrContext: "Production B2B Aviation Portal",
    summary:
      "Production B2B travel agency portal supporting multi-cabin and multi-passenger flight search, instant airline reservation & e-ticket issuance, interactive aircraft seat maps with double-booking prevention, live extra baggage add-ons, and a built-in live camera passport scanner.",
    impactMetric: "Live Flight Ticketing · 60+ Country Passport Scanner · 13 Verified Scenarios",
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
    liveUrl: "https://aerodesk.wasmer.app/",
    sourceUrl: "https://github.com/qasimhaleem/AeroDesk",
    capabilities: [
      "Live Flight Search",
      "Instant E-Ticketing",
      "Interactive Seat Maps",
      "Camera Passport Scanner",
      "Multi-Currency FX",
      "30-Day Profit Analytics",
    ],
    highlights: [
      "Multi-cabin and multi-passenger live flight search with instant airline booking references, single-page print e-tickets, extra baggage add-ons, and two-step cancellation quote & refund workflows.",
      "Live Camera Passport Scanner with virtual-camera filtering and international passport parsing mapping 60+ country codes directly into the Traveler CRM.",
      "Real-time multi-provider currency conversion (including PKR) paired with dynamic agency profit markup rules.",
      "Fast 30-day revenue, profit, and carrier share financial analytics dashboards backed by 13 automated booking and refund verification checks.",
    ],
    outcomes: [
      "Eliminated slow manual passport typing and prevented seat selection collisions during live agency ticketing.",
      "Delivered reliable edge performance with printable single-page A4 airline e-tickets ready for travel desks.",
    ],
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
      "Production tour booking and multi-provider payment platform supporting instant Pay Now discounts and Reserve Now, Pay Later card holds across three global payment options, backed by tamper-proof pricing, a 12-module operations panel, and 80+ preserved search links.",
    impactMetric: "3 Global Payment Options · 80+ Preserved Search Links · 12-Module Console",
    accentFrom: "#1E63D6",
    accentTo: "#8B5CFF",
    liveUrl: "https://atvroatan.com/",
    capabilities: [
      "3-Provider Checkout",
      "Tamper-Proof Pricing",
      "Reserve Now, Pay Later",
      "Digital Gift Cards",
      "12-Module Operations",
      "80+ Link Migration",
    ],
    highlights: [
      "Unified multi-provider checkout supporting instant Pay Now discounts and Reserve Now, Pay Later card holds across three international payment gateways.",
      "Server-side pricing protection preventing browser price tampering, cryptographic payment verification, replay and duplicate-charge protection, and atomic digital gift card balance deductions.",
      "Contributed to a 12-module protected operations console featuring tour approval workflows, an 8-hour daily-capacity multi-day itinerary builder, and 5 dual-recipient customer & staff email pipelines.",
      "Shipped 80+ permanent link redirects preserving legacy search engine equity across the platform redesign.",
    ],
    outcomes: [
      "Protected live travel revenue against price manipulation and network retries during peak tourist seasons.",
      "Streamlined multi-day tour scheduling and automated dual-recipient booking confirmations.",
    ],
  },
  {
    slug: "kissanmandi-realtime-auction-exchange",
    title: "KissanMandi",
    subtitle: "Real-Time Agricultural Marketplace & Auction Exchange",
    category: "Real-Time Marketplaces",
    year: "2026",
    featured: true,
    clientOrContext: "Zero-Commission AgriTech Exchange (25+ Districts)",
    summary:
      "Zero-commission agricultural trading exchange across 25+ Pakistani districts featuring timed produce auctions, live real-time bidding rooms, proximity location search, and bilingual English/Urdu support.",
    impactMetric: "25+ Districts · Live Bidding Rooms · 11% Commission Savings",
    accentFrom: "#0AA57A",
    accentTo: "#1FB5FF",
    liveUrl: "https://kissanmandi-tawny.vercel.app/",
    sourceUrl: "https://github.com/qasimhaleem/kissan_mandi",
    capabilities: [
      "Live Bidding Rooms",
      "Location Proximity Search",
      "3-Role Access Control",
      "Phone Verification",
      "11% Savings Calculator",
      "English & Urdu + Regional",
    ],
    highlights: [
      "Zero-commission agricultural exchange across 25+ Pakistani districts with timed produce auctions and instant live bid & win broadcasts.",
      "Location-based proximity discovery helping buyers source fresh regional harvests directly from farmers.",
      "Three distinct roles (Farmer, Buyer, Admin) with secure rotating sessions, verification codes, multi-photo uploads with fallback, and an 11% commission-savings calculator.",
      "Bilingual English and Urdu right-to-left interface with Punjabi and Sindhi regional support.",
    ],
    outcomes: [
      "Empowered farmers to retain up to 11% more margin by trading directly with verified wholesale buyers.",
      "Built for accessible mobile bidding across both rural and urban regions.",
    ],
  },
  {
    slug: "numetrical-uk-property-platform",
    title: "Numetrical Property Services",
    subtitle: "UK Commercial Property Services Platform",
    category: "Web Platforms",
    year: "2026",
    featured: false,
    clientOrContext: "Northern England Commercial Trades Client",
    summary:
      "Production web platform for a Northern England electrical, plumbing, gas, and renovation firm featuring 6 trade service landing pages, 10 pre-built regional case studies, moderated client reviews, and route-aware WhatsApp inquiries.",
    impactMetric: "6 Trade Landing Pages · 10 Regional Case Studies · UK Local Search",
    accentFrom: "#F59E0B",
    accentTo: "#EF4444",
    liveUrl: "https://numetricalpropertyservices.co.uk/",
    sourceUrl: "https://github.com/qasimhaleem/numetrical",
    capabilities: [
      "6 Trade Landing Pages",
      "10 Regional Case Studies",
      "Smart WhatsApp CTAs",
      "Moderated Reviews",
      "Instant Lead Alerts",
      "UK Local Search Setup",
    ],
    highlights: [
      "Delivered 6 trade service landing pages and 10 instant-loading regional case studies covering electrical, plumbing, gas, and commercial renovation across Northern England.",
      "Route-aware WhatsApp conversion buttons pre-filling each visitor's exact service page and location.",
      "Moderated client review approval workflow, instant business email lead notifications, and structured regional business search profiles.",
    ],
    outcomes: [
      "Combined instant mobile loading with friction-free regional inquiry paths to convert local UK commercial leads.",
    ],
  },
  {
    slug: "khadija-boutique-fashion-commerce",
    title: "Khadija Boutique",
    subtitle: "Fashion E-Commerce Storefront & Admin Operations",
    category: "Payments & Commerce",
    year: "2026",
    featured: false,
    clientOrContext: "Aadil Digital Apex Client",
    summary:
      "9-view editorial fashion storefront and operations console localized for Pakistan, including instant product code search, slide-out shopping bag, bank transfer receipt upload/verification, Cash on Delivery, and dynamic shipping rules.",
    impactMetric: "9 Storefront Views · Bank Receipt Verification · Inventory Console",
    accentFrom: "#EC4899",
    accentTo: "#8B5CFF",
    capabilities: [
      "9-View Editorial Store",
      "Product Code Search",
      "Slide-Out Bag",
      "Bank Receipt Verification",
      "Cash on Delivery",
      "Order & Inventory Console",
    ],
    highlights: [
      "Developed a 9-view editorial fashion storefront tailored for Pakistani shoppers with instant product code search, smooth slide-out shopping bag, and dynamic shipping rules.",
      "Localized Meezan Bank transfer receipt upload & staff verification workflow alongside Cash on Delivery checkout.",
      "Built an operations order verification and inventory dashboard with scalable backend foundations for full production rollout.",
    ],
    outcomes: [
      "Aligned checkout directly with local shopper preferences while streamlining manual bank-transfer order confirmation.",
    ],
  },
  {
    slug: "qayam-hostel-discovery-platform",
    title: "Qayam",
    subtitle: "Hostel Discovery & Warden Management Platform",
    category: "Web Platforms",
    year: "2026",
    featured: false,
    clientOrContext: "Peshawar / KPK Zero-Commission Housing Portal",
    summary:
      "Zero-commission hostel finder and warden management portal for Peshawar and KPK featuring area & map exploration, verified owner room management, direct Call/WhatsApp contact, and regional search visibility.",
    impactMetric: "Zero-Commission · Verified Owners · Regional Map Discovery",
    accentFrom: "#06B6D4",
    accentTo: "#3B82F6",
    liveUrl: "https://qayam.site/",
    sourceUrl: "https://github.com/qasimhaleem/Qayam",
    capabilities: [
      "Area & Map Exploration",
      "Verified Owner Portal",
      "Live Room Listings",
      "Direct Call & WhatsApp",
      "Regional Search Visibility",
    ],
    highlights: [
      "Zero-commission hostel discovery across Peshawar and KPK with neighborhood and map exploration.",
      "Owner-verified management portal allowing hostel wardens to update room availability, rent tiers, and photos.",
      "Direct Call and WhatsApp contact actions paired with regional search discovery optimization.",
    ],
    outcomes: [
      "Connected students and professionals directly with verified hostel wardens with zero brokerage fees.",
    ],
  },
  {
    slug: "findit-lost-and-found-platform",
    title: "FINDiT",
    subtitle: "Community Lost & Found Tracking Platform (National Grade A+ Capstone)",
    category: "Web Platforms",
    year: "2026",
    featured: false,
    clientOrContext: "National Capstone Project · Grade A+ Distinction",
    summary:
      "Community lost-and-found tracker featuring direct browser photo uploads, full-text search & filtering, computed user trust scores, portable record exports, WhatsApp finder messaging, and abuse-protected services.",
    impactMetric: "Grade A+ Capstone · Computed Trust Scores · Abuse Protection",
    accentFrom: "#8B5CFF",
    accentTo: "#4F46E5",
    liveUrl: "https://find-it-sandy-one.vercel.app/",
    sourceUrl: "https://github.com/qasimhaleem/FindIt",
    capabilities: [
      "Direct Photo Uploads",
      "Full-Text Search & Filters",
      "Computed Trust Scores",
      "Portable Data Export",
      "WhatsApp Finder Chat",
      "Abuse & Rate Protection",
    ],
    highlights: [
      "Direct browser photo uploads paired with full-text search and multi-criteria filtering for rapid item recovery.",
      "Computed community user trust scores, one-click record export, and instant WhatsApp finder messaging.",
      "Hardened with request rate limits and security safeguards under senior engineering mentorship.",
    ],
    outcomes: [
      "Earned a top Grade A+ distinction in the Government of Pakistan national software engineering program.",
    ],
  },
  {
    slug: "smart-ai-assistant",
    title: "AI Chatbot",
    subtitle: "Context-Aware Generative AI Web Application",
    category: "AI & Smart Tools",
    year: "2026",
    featured: false,
    clientOrContext: "Installable Conversational AI App",
    summary:
      "Real-time conversational AI installable web application featuring context-aware multi-turn replies, secure server-side routing, and resilient cross-device conversation continuity.",
    impactMetric: "Real-Time Context AI · Installable Mobile Feel · Secure Routing",
    accentFrom: "#1FB5FF",
    accentTo: "#10B981",
    liveUrl: "https://ai-chat-bot-eight-xi.vercel.app/",
    capabilities: [
      "Real-Time AI Replies",
      "Context Retention",
      "Installable Web App",
      "Secure Private Routing",
      "Cross-Device Continuity",
    ],
    highlights: [
      "Real-time conversational experience with secure asynchronous backend routing keeping private keys completely protected.",
      "Installable app-like interface with resilient cross-device state handling on desktop and mobile.",
    ],
    outcomes: [
      "Delivered a fast, mobile-friendly conversational AI utility ready for everyday productivity.",
    ],
  },
];

export const ADDITIONAL_WORK: AdditionalWorkItem[] = [
  {
    title: "FlightDesk Admin & Flight Operations Suite",
    tag: "Aviation Operations",
    summary:
      "Dedicated airline operations dashboard supporting live order syncing, passenger flight rescheduling requests, and standalone flight operations management verified with 11 automated tests.",
    linkLabel: "View Project Source",
    url: "https://github.com/qasimhaleem/dashboardUI",
  },
  {
    title: "Developer Portfolio Content Platform",
    tag: "Content Management",
    summary:
      "Authenticated portfolio content management platform built to organize case studies, career timelines, media assets, and published articles cleanly.",
    linkLabel: "View Project Source",
    url: "https://github.com/qasimhaleem/my-portfolio",
  },
  {
    title: "Global COVID-19 Analytics Dashboard",
    tag: "Live Health Data",
    summary:
      "Responsive public health analytics dashboard aggregating live external global pandemic metrics into clear interactive visualizations.",
    linkLabel: "Open Live Demo",
    url: "https://qasimhaleem.github.io/Covid-Web/",
  },
  {
    title: "Media Services, Interactive Cipher Suite & FixFlow Spec",
    tag: "Security & Architecture",
    summary:
      "Secure media management backend, interactive classical encryption web app (Caesar, Playfair 5×5 matrix, Monoalphabetic & Vigenère ciphers), plus a 30-page 4-role architecture specification for FixFlow (tablet repair & B2B platform).",
    linkLabel: "View Project Source",
    url: "https://github.com/qasimhaleem/Backend-Project",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2026 — PRESENT",
    role: "Software Engineer",
    organization: "Aadil Digital Apex",
    location: "Remote",
    badge: "Current Role",
    summary:
      "Architecting, building, and maintaining complete production client platforms end-to-end across web storefronts, multi-provider payment checkouts, operations consoles, and cloud deployments.",
    bullets: [
      "Engineered multi-provider payment checkouts supporting Pay Now discounts and Reserve Now, Pay Later holds with tamper-proof pricing and cryptographic verification for live travel commerce (ATV Roatan).",
      "Built luxury fashion storefronts, staff order verification consoles, localized bank transfer and Cash on Delivery checkouts, and scalable backend foundations (Khadija Boutique).",
      "Delivered search-safe migrations preserving 80+ legacy web links, structured business search profiles, automated confirmation email pipelines, and cloud deployments.",
    ],
  },
  {
    period: "2026 — PRESENT",
    role: "Team Lead (ICP) & Skilled Student",
    organization: "SafeX Solution",
    location: "Peshawar / Remote",
    badge: "Leadership",
    summary:
      "Leading the Islamia College University, Peshawar (ICP) student team at SafeX Solution and recognized on the official SafeX Solution Skill Students directory.",
    bullets: [
      "Lead the ICP student team at SafeX Solution, coordinating collaborative software projects, peer quality reviews, and practical skill-building initiatives.",
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar on safexsolution.com/skill-students.",
    ],
    link: "https://safexsolution.com/skill-students",
  },
  {
    period: "FEB 2026 — MAY 2026",
    role: "Software Engineering Trainee (Grade A+)",
    organization: "EncoderBytes Pvt. Ltd.",
    location: "Peshawar",
    badge: "Grade A+",
    summary:
      "Completed the Government of Pakistan PMYSDP Batch III intensive software engineering program with a Grade A+ distinction, shipping the FINDiT capstone platform under senior mentorship.",
    bullets: [
      "Built secure multi-role user systems, full-text and proximity location search models, and abuse-protected services with rate limiting and rotating sessions.",
      "Applied structured sprint cycles, peer quality reviews, and automated verification to maintain clean architecture and steady delivery.",
    ],
  },
  {
    period: "MAR 2026 — APR 2026",
    role: "Software Developer Intern",
    organization: "Code Alpha",
    location: "Remote",
    summary:
      "Engineered and deployed complete web modules end-to-end pairing clean server business logic with responsive client interfaces.",
    bullets: [
      "Improved runtime responsiveness and load performance through structured state handling, lazy asset loading, and streamlined data queries.",
    ],
  },
];

export const SKILL_GROUPS: CapabilityGroup[] = [
  {
    id: "experience",
    title: "Web Design, Motion & User Experience",
    tagline: "Editorial interfaces, fluid choreography, and accessible experiences on every screen.",
    accent: "#4F46E5",
    items: [
      "Responsive Web Platforms",
      "Editorial Brand Layouts",
      "Interactive Motion Design",
      "Smooth Inertial Scrolling",
      "Interactive 3D Showcases",
      "Dark & Light Mode Craft",
      "Mobile-First Accessibility",
      "Bilingual & Regional Layouts",
    ],
  },
  {
    id: "commerce",
    title: "Payments, Bookings & E-Commerce",
    tagline: "Revenue-ready checkout flows designed to maximize conversion and prevent tampering.",
    accent: "#1FB5FF",
    items: [
      "Multi-Provider Global Checkout",
      "Tamper-Proof Pricing Logic",
      "Reserve Now, Pay Later Flows",
      "Digital Gift Cards & Promos",
      "Bank Transfer Verification",
      "Cash on Delivery Workflows",
      "Live Flight & Tour Reservations",
      "Automated Confirmation Emails",
    ],
  },
  {
    id: "realtime-ai",
    title: "Real-Time Systems, AI & Automation",
    tagline: "Smart tools that engage visitors instantly and save teams hours every week.",
    accent: "#8B5CFF",
    items: [
      "Smart Workflow Automation",
      "Live Bidding & Auction Rooms",
      "Instant Camera Document Scanning",
      "Location-Aware Discovery",
      "Financial Analytics Dashboards",
      "Conversational AI Web Apps",
      "Role-Based Staff Consoles",
      "Custom Third-Party Integrations",
    ],
  },
  {
    id: "reliability",
    title: "Security, Speed & Search Growth",
    tagline: "Fast, protected, search-visible platforms built for long-term business growth.",
    accent: "#10B981",
    items: [
      "Cryptographic Payment Safety",
      "Abuse & Spam Protection",
      "Zero-Loss Search Migrations",
      "Local & Regional Search Visibility",
      "Fast Global Edge Delivery",
      "Automated Quality Testing",
      "Scalable Data Architecture",
      "Zero-Downtime Releases",
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    title: "Custom Web Platforms & Portals",
    description:
      "Fast, tailor-made business websites, client portals, and operations consoles built for visual polish, smooth motion, and measurable growth.",
    deliverables: ["Custom Dashboards & Portals", "Responsive Dark & Light Design", "Multi-Role Staff Access"],
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
  },
  {
    number: "02",
    title: "Global Payments & E-Commerce",
    description:
      "Conversion-optimized storefronts and multi-provider checkout flows with tamper-proof pricing, flexible pay-later holds, and bank/COD support.",
    deliverables: ["Multi-Provider Checkout", "Duplicate-Charge Protection", "Order Verification Consoles"],
    accentFrom: "#8B5CFF",
    accentTo: "#EC4899",
  },
  {
    number: "03",
    title: "Real-Time Apps, AI & 3D Web",
    description:
      "Interactive digital experiences featuring live bidding rooms, smart business automation, browser document scanners, and 3D product showcases.",
    deliverables: ["Live Auctions & Real-Time Updates", "Smart Workflow Automation", "Interactive 3D Showcases"],
    accentFrom: "#1FB5FF",
    accentTo: "#10B981",
  },
  {
    number: "04",
    title: "Search Visibility & Cloud Launch",
    description:
      "Search-safe website migrations that preserve existing Google rankings, rich local visibility, speed optimization, and dependable global hosting.",
    deliverables: ["Zero-Loss Link Migrations", "Local & Global Search Setup", "Verified Fast Load Speeds"],
    accentFrom: "#F59E0B",
    accentTo: "#EF4444",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Idea",
    description: "Tell me your goals, target audience, and timeline through the inquiry form or a quick call.",
    badge: "Same day",
  },
  {
    step: "02",
    title: "Plan & Written Scope",
    description: "Receive a clear project blueprint, timeline milestones, and a transparent written estimate.",
    badge: "Within 24 hours",
  },
  {
    step: "03",
    title: "Design & Foundation",
    description: "Lock in the visual identity, user journeys, security safeguards, and responsive layout.",
    badge: "Days 1–3",
  },
  {
    step: "04",
    title: "Build & Preview Weekly",
    description: "Review live preview links every week with transparent progress and room for refinement.",
    badge: "Weekly previews",
  },
  {
    step: "05",
    title: "Audit, Launch & Handover",
    description: "Complete thorough speed, security, checkout, and search checks before smooth live launch.",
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
      "Selected as Islamia College University, Peshawar (ICP) Team Lead and featured on the SafeX Solution Skill Students directory for leadership and collaborative software delivery.",
    fullText:
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar (ICP) on SafeX Solution's official Skill Students directory (safexsolution.com/skill-students). Leads the ICP student team in collaborative builds, peer quality reviews, and industry skill initiatives.",
    link: "https://safexsolution.com/skill-students",
  },
  {
    id: "national-grade-a",
    badge: "Grade A+ Distinction",
    title: "National Software Engineering Program — Grade A+",
    organization: "Government of Pakistan (PMYSDP Batch III) · EncoderBytes Pvt. Ltd.",
    date: "Feb 2026 — May 2026",
    accent: "#4F46E5",
    summary:
      "Graduated with a top Grade A+ distinction in an intensive national software engineering program, delivering the security-hardened FINDiT capstone platform.",
    fullText:
      "Completed the Government of Pakistan PMYSDP Batch III intensive software engineering program at EncoderBytes Pvt. Ltd. with a top Grade A+ distinction. Delivered the FINDiT community recovery platform featuring instant photo uploads, smart search, computed user trust scores, and comprehensive abuse protection.",
  },
  {
    id: "aadil-digital-apex",
    badge: "Production Delivery",
    title: "Global Commerce & Client Platform Delivery",
    organization: "Aadil Digital Apex",
    date: "2026 — Present",
    accent: "#10B981",
    summary:
      "Trusted to deliver live multi-provider payment checkouts, 80+ search-safe link migrations, luxury retail storefronts, and back-office operations consoles.",
    fullText:
      "Serving as Software Engineer at Aadil Digital Apex (Remote), delivering end-to-end production platforms including ATV Roatan (3-provider tamper-proof travel checkout + 12-module operations panel + 80+ preserved search links) and Khadija Boutique (localized luxury storefront and order verification console).",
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
    details: "Pre-engineering studies in mathematics, physics, and analytical problem-solving.",
  },
  {
    degree: "Matriculation",
    institution: "Falcon Model School, Darsamand, Hangu",
    period: "Apr 2010 — Apr 2021",
    details: "Foundational secondary education with distinction in science and mathematics.",
  },
];

export const CERTIFICATIONS = [
  { title: "National Software Engineering Certificate — Grade A+", issuer: "PMYSDP Batch III · EncoderBytes Pvt. Ltd.", year: "Feb – May 2026" },
  { title: "Featured Skilled Student & Team Lead (ICP)", issuer: "SafeX Solution · safexsolution.com/skill-students", year: "2026" },
  { title: "Meta Front-End Developer Certificate", issuer: "Coursera", year: "Certified" },
  { title: "Web Developer Certificate", issuer: "SMIT", year: "Certified" },
  { title: "Software Developer Internship Certificate", issuer: "Code Alpha", year: "Apr 2026" },
  { title: "Diploma in Information Technology (DIT)", issuer: "TTB Kohat", year: "2021 – 2022" },
];

export const ENGAGEMENT_PACKAGES: EngagementPackage[] = [
  {
    name: "Launch-Ready Brand Platform",
    badge: "Fast Delivery",
    timeline: "1 – 2 Weeks",
    idealFor: "Startups, agencies, and businesses needing a high-converting website with refined motion and strong search visibility.",
    deliverables: [
      "Bespoke responsive brand design (Dark + Light modes)",
      "Fluid scroll choreography & interactive visual moments",
      "Search visibility setup, clean sitemaps & rich social previews",
      "Spam-protected inquiry & call booking forms with email alerts",
      "Fast global hosting launch with built-in security safeguards",
    ],
  },
  {
    name: "Complete Commerce & Business Portal",
    badge: "Most Requested",
    timeline: "3 – 6 Weeks",
    idealFor: "Businesses launching revenue-generating booking portals, e-commerce stores, or real-time customer marketplaces.",
    featured: true,
    deliverables: [
      "Complete customer-facing platform + secure backend architecture",
      "Multi-provider global checkout, bank verification & Cash on Delivery",
      "Tamper-proof pricing, fraud verification & multi-role access control",
      "Staff operations console, financial analytics & automated quality checks",
      "Search-safe link migration & complete ownership handover",
    ],
  },
  {
    name: "Dedicated Engineering Partner",
    badge: "Monthly / Remote Role",
    timeline: "Ongoing Collaboration",
    idealFor: "Growing companies seeking a dependable remote engineer to ship features, integrations, and performance gains weekly.",
    deliverables: [
      "Direct sprint collaboration, quality reviews & architecture guidance",
      "Custom booking, payment, AI automation & live real-time integrations",
      "Speed optimization, reliability hardening & automated verification",
      "Transparent weekly demos & direct remote communication",
    ],
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: "How quickly can we start, and how do estimates work?",
    answer:
      "After you share your goals or book a 30-minute discovery call, I reply within one working day with a clear written scope, milestone schedule, and transparent price range before any work begins.",
  },
  {
    question: "Can you integrate multiple international and local payment options securely?",
    answer:
      "Yes. I have delivered live checkouts combining multiple international card and wallet providers alongside local bank transfer verification and Cash on Delivery — all backed by tamper-proof server-side pricing and duplicate-charge protection.",
  },
  {
    question: "Do you handle both visual design/motion and complete backend systems?",
    answer:
      "Yes — end to end. From bespoke visual interfaces, smooth animations, and interactive 3D showcases to secure databases, payment logic, email automation, and global launch.",
  },
  {
    question: "How do you protect existing Google rankings during a website redesign?",
    answer:
      "I map every existing indexed page to permanent redirects (preserving 80+ legacy links on a recent live travel commerce migration), verify page metadata, and structure business search profiles so zero organic traffic is lost.",
  },
  {
    question: "Will I own 100% of my website, content, and hosting accounts?",
    answer:
      "Always. Every milestone is delivered transparently with clear documentation and complete ownership of your source files, domain, and hosting accounts.",
  },
  {
    question: "Are you available for remote full-time roles as well as client projects?",
    answer:
      "Yes! I work remotely from Pakistan (PKT, UTC+5) with comfortable overlap for UK, EU, US, and Middle East teams, and I welcome both client projects and high-impact remote engineering roles.",
  },
];

export const SKILL_PROFICIENCIES: CapabilityBar[] = [
  { name: "Custom Web Platforms & Editorial UI", category: "Experience", level: 96, note: "Responsive layouts, speed & visual polish" },
  { name: "Interactive Motion & 3D Web Experiences", category: "Motion", level: 93, note: "Smooth scrolling, particles & live 3D showcases" },
  { name: "Multi-Gateway Checkout & E-Commerce", category: "Commerce", level: 95, note: "Tamper-proof pricing, cards, wallets & COD" },
  { name: "Real-Time Marketplaces & Booking Portals", category: "Systems", level: 93, note: "Live bidding, seat maps & instant ticketing" },
  { name: "AI & Smart Automation", category: "AI", level: 90, note: "Automated workflows & camera document scanning" },
  { name: "Security, Fraud Prevention & Quality Assurance", category: "Security", level: 94, note: "Verified payments, access control & testing" },
  { name: "Search Visibility & Zero-Loss Migrations", category: "Growth", level: 92, note: "Regional rankings, speed & link preservation" },
  { name: "Remote Leadership & End-to-End Delivery", category: "Delivery", level: 95, note: "Weekly demos, clear scope & reliable launches" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "tamper-proof-multi-gateway-payments",
    title: "Designing Tamper-Proof Multi-Provider Checkouts Without Lost Orders",
    category: "Payments & Security",
    date: "March 2026",
    readTime: "5 min read",
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
    excerpt:
      "Practical lessons from unifying three global payment providers in a live travel commerce platform while preventing price tampering, fraud, and duplicate bookings.",
    tags: ["Global Checkout", "Fraud Safety", "Travel Commerce", "Reliability"],
    sections: [
      {
        heading: "Why Browser-Calculated Totals Put Revenue at Risk",
        paragraphs: [
          "In live travel and retail businesses, trusting checkout totals sent from a visitor's browser opens the door to silent price manipulation. Every discount, add-on, tax rule, and gift card deduction must be calculated and verified strictly on the business side.",
          "While building ATV Roatan's multi-provider booking platform, moving every pricing rule — including Pay Now savings and Reserve Now, Pay Later holds — into one unified verification engine completely eliminated checkout mismatches.",
        ],
      },
      {
        heading: "Cryptographic Verification & Duplicate-Charge Protection",
        paragraphs: [
          "Payment providers frequently resend confirmation notices when internet connections flicker. Without unique transaction tracking, a single customer payment can accidentally trigger duplicate bookings or double emails.",
          "Pairing strict cryptographic proof verification with single-use transaction records guarantees every valid order is confirmed once, accurately, and automatically — even during peak booking hours.",
        ],
        takeawayTitle: "Core Revenue-Protection Principles",
        takeawayPoints: [
          "Calculate all final prices, discounts, and gift-card balances exclusively on protected business servers.",
          "Verify every payment confirmation cryptographically before issuing tickets or order receipts.",
          "Track each payment reference uniquely so retries never create duplicate bookings.",
        ],
      },
    ],
  },
  {
    slug: "instant-browser-passport-scanning",
    title: "Eliminating Manual Data Entry with Instant Camera Passport Scanning",
    category: "AI & Smart Automation",
    date: "April 2026",
    readTime: "4 min read",
    accentFrom: "#10B981",
    accentTo: "#1FB5FF",
    excerpt:
      "How AeroDesk lets travel agents scan international passports right inside their browser to auto-fill traveler profiles across 60+ countries — without uploading passport photos.",
    tags: ["Travel Operations", "Smart Scanning", "Privacy First", "Automation"],
    sections: [
      {
        heading: "The Daily Bottleneck at Busy Travel Desks",
        paragraphs: [
          "Travel agents issuing international flight tickets spend valuable minutes manually typing passenger names, passport numbers, nationality codes, and expiry dates — where a single mistyped letter can cause boarding issues.",
          "For AeroDesk, we built a live camera scanner that reads standard international passport zones directly on the agent's device, keeping sensitive traveler identity images completely private.",
        ],
      },
      {
        heading: "Automatic Error Checking Across 60+ Countries",
        paragraphs: [
          "By guiding the camera toward the structured bottom lines of a passport and validating built-in mathematical check digits automatically, the system catches misread characters immediately and fills the traveler profile cleanly in seconds.",
        ],
        takeawayTitle: "Measured Business Impact",
        takeawayPoints: [
          "Cuts passenger profile entry from minutes down to a few seconds.",
          "Zero passport photos ever leave the agent's browser, preserving strict traveler privacy.",
          "Built-in digit validation eliminates costly airline name and passport typos.",
        ],
      },
    ],
  },
  {
    slug: "zero-loss-website-redesign-migrations",
    title: "Upgrading a Live Website Without Losing Hard-Earned Google Rankings",
    category: "Growth & Search Visibility",
    date: "May 2026",
    readTime: "4 min read",
    accentFrom: "#8B5CFF",
    accentTo: "#EC4899",
    excerpt:
      "A practical business checklist from preserving 80+ legacy web links and boosting local search visibility during production redesigns.",
    tags: ["Search Visibility", "Website Redesign", "Performance", "Local Growth"],
    sections: [
      {
        heading: "Why Beautiful Redesigns Sometimes Lose Traffic Overnight",
        paragraphs: [
          "Many businesses launch a sleek new website only to watch organic visitors drop weeks later because older web addresses suddenly lead to broken pages.",
          "Before launching a redesign — such as preserving 80+ legacy links for a live travel site or building regional service pages for a UK property firm — every existing indexed address should be mapped cleanly to its new destination.",
        ],
      },
      {
        heading: "Speed, Structure & Local Clarity",
        paragraphs: [
          "Combining permanent link forwarding with ultra-fast pre-rendered pages, clear regional case studies, and structured business profile details tells search engines exactly what you offer and where you serve — turning a redesign into an immediate growth catalyst.",
        ],
        takeawayTitle: "Pre-Launch Search Safety Checklist",
        takeawayPoints: [
          "Audit and permanently forward every existing indexed link before switching domains.",
          "Create dedicated pages for each core service and target region.",
          "Keep page loads snappy on mobile devices to maximize visitor retention and inquiries.",
        ],
      },
    ],
  },
];
