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
  role: "Digital Product & Software Engineer",
  headline: "Building High-Converting Digital Platforms & Reliable Business Systems.",
  subheadline:
    "Software Engineer at Aadil Digital Apex crafting complete production websites, multi-gateway checkout systems, live travel booking portals, real-time marketplaces, and intelligent customer experiences for businesses worldwide.",
  location: "Peshawar, Pakistan (Remote Worldwide)",
  timezone: "PKT (UTC+5)",
  availability: "Available for select 2026 projects & remote roles",
  email: "mrqasimhaleem@gmail.com",
  phone: "+92 303 8843954",
  whatsapp: "https://wa.me/923038843954",
  safexProfile: "https://safexsolutions.com/skilled-students",
  cvUrl: "/Muhammad_Qasim_CV.pdf",
  stats: [
    { label: "Production Platforms", value: 12, suffix: "+", decimals: 0 },
    { label: "Payment & Booking Flows", value: 4, suffix: "+", decimals: 0 },
    { label: "National Program Grade", value: 100, suffix: "% A+", decimals: 0 },
    { label: "Search Links Preserved", value: 80, suffix: "+", decimals: 0 },
    { label: "Global Markets Served", value: 3, suffix: "+", decimals: 0 },
    { label: "Core Solution Areas", value: 16, suffix: "+", decimals: 0 },
  ],
  marqueeItems: [
    "Custom Web Platforms",
    "Software Engineering",
    "Multi-Gateway Checkout",
    "Travel & Aviation Portals",
    "Real-Time Marketplaces",
    "Interactive 3D Experiences",
    "AI Assistants & Automation",
    "E-Commerce Storefronts",
    "Operations Dashboards",
    "Search Visibility & Growth",
    "Security & Fraud Prevention",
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
    clientOrContext: "Production B2B Aviation Platform",
    summary:
      "End-to-end B2B travel agency portal enabling live multi-cabin flight search, instant airline ticket issuance, interactive aircraft seat selection, live baggage add-ons, and a built-in live camera passport scanner.",
    impactMetric: "Live Flight Ticketing · Instant Passport Scanning · Financial Analytics",
    accentFrom: "#4F46E5",
    accentTo: "#1FB5FF",
    capabilities: [
      "Live Flight Search",
      "Instant E-Ticketing",
      "Interactive Seat Maps",
      "Camera Passport Scanner",
      "Currency Conversion",
      "Profit Analytics",
    ],
    highlights: [
      "Multi-cabin and multi-passenger live flight search with instant reservation codes and print-ready e-tickets.",
      "Interactive aircraft seat maps with double-booking prevention, extra baggage add-ons, and transparent cancellation quote & refund workflows.",
      "Instant live-camera passport scanning directly inside the browser supporting 60+ countries to auto-fill traveler profiles in seconds.",
      "Real-time multi-currency conversion, customizable agency profit markups, and 30-day revenue & carrier analytics dashboards.",
    ],
    outcomes: [
      "Eliminated slow manual passport typing and reduced booking errors for busy travel desk agents.",
      "Verified across real-world booking, seat hold, and refund scenarios for dependable daily agency operations.",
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
      "High-conversion tour booking and travel commerce platform uniting three global payment providers with tamper-proof pricing, flexible Pay-Now or Reserve-Later options, a 12-module operations panel, and zero-loss search migration.",
    impactMetric: "3 Payment Options · 80+ Preserved Search Links · 12-Module Operations",
    accentFrom: "#1E63D6",
    accentTo: "#8B5CFF",
    capabilities: [
      "Multi-Gateway Checkout",
      "Tamper-Proof Pricing",
      "Reserve Now, Pay Later",
      "Digital Gift Cards",
      "Operations Console",
      "Search Migration",
    ],
    highlights: [
      "Unified checkout supporting instant Pay Now discounts and Reserve Now, Pay Later bookings across three major international payment providers.",
      "Tamper-proof pricing calculation, cryptographic payment verification, duplicate-charge protection, and instant digital gift card redemptions.",
      "12-module operations console covering tour approvals, daily-capacity multi-day itinerary planning, and automated dual-recipient confirmation emails.",
      "Preserved 80+ legacy web links during redesign so existing Google search rankings stayed intact.",
    ],
    outcomes: [
      "Protected revenue against price manipulation and network retries during peak tourist booking seasons.",
      "Streamlined back-office tour scheduling and automated customer + operator email confirmations.",
    ],
  },
  {
    slug: "kissanmandi-realtime-auction-exchange",
    title: "KissanMandi",
    subtitle: "Real-Time Agricultural Marketplace & Auction Exchange",
    category: "Real-Time Marketplaces",
    year: "2026",
    featured: true,
    clientOrContext: "Zero-Commission AgriTech Platform (25+ Districts)",
    summary:
      "Real-time agricultural trading marketplace connecting farmers and buyers directly across 25+ Pakistani districts with timed live produce auctions, location-based discovery, and bilingual English/Urdu support.",
    impactMetric: "25+ Districts · Live Bidding Rooms · Bilingual English & Urdu",
    accentFrom: "#0AA57A",
    accentTo: "#1FB5FF",
    capabilities: [
      "Live Produce Auctions",
      "Location Discovery",
      "Farmer & Buyer Portals",
      "Verification & Safety",
      "Savings Calculator",
      "English & Urdu Support",
    ],
    highlights: [
      "Live timed produce auctions broadcasting real-time bids and instant auction wins across active trading rooms.",
      "Location-aware search helping wholesale buyers discover fresh nearby harvests across more than 25 districts.",
      "Dedicated experiences for Farmers, Buyers, and Administrators with phone verification, multi-photo listings, and an 11% commission-savings calculator.",
      "Full bilingual English and Urdu right-to-left interface with regional language support for wider farmer accessibility.",
    ],
    outcomes: [
      "Removed middleman commissions so farmers retain higher margins while buyers source directly from verified growers.",
      "Designed for low-friction use across mobile devices in rural and urban markets alike.",
    ],
  },
  {
    slug: "numetrical-uk-property-platform",
    title: "Numetrical Property Services",
    subtitle: "UK Commercial Property Services & Local Growth Platform",
    category: "Web Platforms",
    year: "2026",
    featured: false,
    clientOrContext: "Northern England Commercial Trades Client",
    summary:
      "Fast, conversion-focused web platform for a Northern England electrical, plumbing, gas, and renovation firm featuring dedicated trade landing pages, 10 regional case studies, moderated client reviews, and local search optimization.",
    impactMetric: "6 Trade Pages · 10 Regional Case Studies · Local Search Growth",
    accentFrom: "#F59E0B",
    accentTo: "#EF4444",
    capabilities: [
      "Service Landing Pages",
      "Regional Case Studies",
      "WhatsApp Lead Routing",
      "Moderated Reviews",
      "Email Lead Alerts",
      "Local Search Visibility",
    ],
    highlights: [
      "6 dedicated trade landing pages and 10 regional case studies tailored to Northern England commercial property clients.",
      "Smart WhatsApp conversion buttons that automatically pre-fill the visitor's requested trade and service area.",
      "Moderated client testimonial workflow and instant business email notifications for incoming customer inquiries.",
      "Rich local business metadata engineered to strengthen regional search presence.",
    ],
    outcomes: [
      "Instant page loads paired with clear, friction-free inquiry paths increased qualified local commercial leads.",
    ],
  },
  {
    slug: "khadija-boutique-fashion-commerce",
    title: "Khadija Boutique",
    subtitle: "Editorial Fashion Storefront & Operations Console",
    category: "Payments & Commerce",
    year: "2026",
    featured: false,
    clientOrContext: "Aadil Digital Apex Client",
    summary:
      "9-view luxury editorial fashion storefront and operations console tailored for Pakistan, featuring instant product code search, slide-out shopping bag, bank transfer receipt verification, and Cash on Delivery.",
    impactMetric: "9 Storefront Views · Bank Receipt Verification · Inventory Console",
    accentFrom: "#EC4899",
    accentTo: "#8B5CFF",
    capabilities: [
      "Editorial Storefront",
      "Product Code Search",
      "Slide-Out Cart",
      "Bank Receipt Verification",
      "Cash on Delivery",
      "Order & Stock Console",
    ],
    highlights: [
      "Refined 9-view editorial shopping experience with instant product lookup, smooth slide-out bag, and flexible shipping rules.",
      "Localized checkout supporting bank transfer receipt uploads with staff verification alongside Cash on Delivery.",
      "Dedicated operations dashboard for verifying incoming orders and tracking live boutique inventory.",
    ],
    outcomes: [
      "Matched how local shoppers prefer to pay while giving boutique staff clean order verification tools.",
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
      "Zero-commission hostel discovery and warden management portal for Peshawar and KPK featuring neighborhood & map browsing, verified owner room management, direct Call/WhatsApp contact, and regional search visibility.",
    impactMetric: "Zero-Commission · Verified Owners · Direct Call & WhatsApp",
    accentFrom: "#06B6D4",
    accentTo: "#3B82F6",
    capabilities: [
      "Area & Map Discovery",
      "Verified Warden Portal",
      "Live Room Availability",
      "Direct Call & WhatsApp",
      "Regional Search Visibility",
    ],
    highlights: [
      "Interactive neighborhood and map browsing designed for university students and working professionals across Peshawar.",
      "Verified owner portal enabling hostel wardens to update room availability, monthly rent tiers, and property photos.",
      "Zero-commission direct Call and WhatsApp contact buttons paired with regional search optimization.",
    ],
    outcomes: [
      "Helped students find verified hostels quickly without paying broker fees.",
    ],
  },
  {
    slug: "findit-lost-and-found-platform",
    title: "FINDiT",
    subtitle: "Community Lost & Found Tracking Platform",
    category: "Web Platforms",
    year: "2026",
    featured: false,
    clientOrContext: "National Capstone Project (Grade A+ Distinction)",
    summary:
      "Community lost-and-found recovery platform with instant photo uploads, smart keyword & category search, automated user trust scores, portable data exports, and direct finder messaging.",
    impactMetric: "Grade A+ Distinction · Automated Trust Scores · Abuse Protection",
    accentFrom: "#8B5CFF",
    accentTo: "#4F46E5",
    capabilities: [
      "Instant Photo Uploads",
      "Smart Search & Filters",
      "User Trust Scoring",
      "Direct Finder Messaging",
      "Abuse & Spam Protection",
    ],
    highlights: [
      "Fast photo posting with full-text search and category/location filters to reunite lost items with owners.",
      "Automated user trust scoring, one-click record export, and direct WhatsApp finder contact.",
      "Built-in request throttling and security hardening to keep community listings safe and reliable.",
    ],
    outcomes: [
      "Delivered under senior engineering mentorship as a flagship capstone earning a top Grade A+ distinction.",
    ],
  },
  {
    slug: "smart-ai-assistant",
    title: "Smart AI Assistant",
    subtitle: "Context-Aware Conversational AI Web Application",
    category: "AI & Smart Tools",
    year: "2026",
    featured: false,
    clientOrContext: "Installable Conversational AI Experience",
    summary:
      "Real-time conversational AI web application that remembers conversation context, works smoothly across desktop and mobile like a native app, and routes every request securely.",
    impactMetric: "Context Retention · App-Like Mobile Experience · Secure Routing",
    accentFrom: "#1FB5FF",
    accentTo: "#10B981",
    capabilities: [
      "Natural Conversations",
      "Context Memory",
      "Installable Mobile Feel",
      "Secure Private Routing",
      "Cross-Device Sync",
    ],
    highlights: [
      "Protected server-side routing keeping private credentials hidden while delivering crisp real-time replies.",
      "Installable mobile-first interface with smooth responsiveness and dependable conversation continuity.",
    ],
    outcomes: [
      "Demonstrated practical, business-ready conversational AI tailored for customer support and lead qualification.",
    ],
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
      "Designing, building, and maintaining complete client web platforms, secure multi-provider checkout systems, e-commerce storefronts, and operations consoles for international and local businesses.",
    bullets: [
      "Delivered multi-provider payment checkouts with tamper-proof pricing, fraud verification, and flexible Pay-Now or Reserve-Later options for live travel commerce (ATV Roatan).",
      "Built luxury e-commerce storefronts, staff verification consoles, localized bank transfer and Cash on Delivery checkout flows (Khadija Boutique).",
      "Executed search-safe website migrations preserving 80+ legacy links, automated customer email pipelines, and reliable cloud deployments.",
    ],
  },
  {
    period: "2026 — PRESENT",
    role: "Team Lead (ICP) & Skilled Student",
    organization: "SafeX Solution",
    location: "Peshawar / Remote",
    badge: "Leadership",
    summary:
      "Leading the Islamia College University, Peshawar (ICP) student team at SafeX Solution and featured on the official SafeX Skilled Students directory.",
    bullets: [
      "Coordinate collaborative software builds, peer quality reviews, and practical skill-building workshops for university developers.",
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar on SafeX Solution's official directory.",
    ],
    link: "https://safexsolutions.com/skilled-students",
  },
  {
    period: "FEB 2026 — MAY 2026",
    role: "Software Engineering Trainee (Grade A+)",
    organization: "EncoderBytes Pvt. Ltd.",
    location: "Peshawar",
    badge: "Grade A+",
    summary:
      "Completed an intensive Government of Pakistan national software engineering program with a top Grade A+ distinction, shipping the FINDiT capstone platform.",
    bullets: [
      "Built secure multi-role user systems, high-speed search experiences, and abuse-protected backend services under senior mentorship.",
      "Practiced disciplined sprint cycles, structured peer reviews, and automated verification to maintain clean, dependable delivery.",
    ],
  },
  {
    period: "MAR 2026 — APR 2026",
    role: "Web Development Intern",
    organization: "Code Alpha",
    location: "Remote",
    summary:
      "Built and launched end-to-end web modules pairing clean server logic with responsive, smooth user interfaces.",
    bullets: [
      "Boosted responsiveness and page speed through streamlined data loading and clean architecture in remote team workflows.",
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
    tagline: "Revenue-ready checkout flows designed to maximize conversion and stop tampering.",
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
      "AI Chat & Voice Assistants",
      "Live Bidding & Auction Rooms",
      "Instant Camera Document Scanning",
      "Location-Aware Discovery",
      "Interactive Analytics Dashboards",
      "Automated Lead Qualification",
      "Role-Based Staff Consoles",
      "Custom Workflow Integrations",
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
      "Interactive digital experiences featuring live bidding rooms, conversational AI voice assistants, browser document scanners, and 3D product showcases.",
    deliverables: ["Live Auctions & Real-Time Updates", "AI Chat & Voice Assistants", "Interactive 3D Showcases"],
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
      "Selected as Islamia College University, Peshawar (ICP) Team Lead and featured on the SafeX Skilled Students directory for team leadership and collaborative software delivery.",
    fullText:
      "Recognized and featured as a Skilled Student representing Islamia College University, Peshawar (ICP) on SafeX Solution's official Skilled Students directory. Leads the ICP student engineering team in collaborative builds, structured quality reviews, and practical industry skill development.",
    link: "https://safexsolutions.com/skilled-students",
  },
  {
    id: "navttc-grade-a",
    badge: "Grade A+ Distinction",
    title: "National Software Engineering Distinction",
    organization: "Government of Pakistan Program · EncoderBytes Pvt. Ltd.",
    date: "Feb 2026 — May 2026",
    accent: "#4F46E5",
    summary:
      "Graduated with a top Grade A+ distinction in an intensive national software engineering program, delivering the security-hardened FINDiT capstone platform.",
    fullText:
      "Completed an intensive Government of Pakistan national software engineering program at EncoderBytes Pvt. Ltd. with a top Grade A+ distinction. Delivered the FINDiT community recovery platform featuring instant photo uploads, smart search, automated user trust scores, and comprehensive abuse protection.",
  },
  {
    id: "aadil-digital-apex",
    badge: "Production Delivery",
    title: "Global Commerce & Client Platform Delivery",
    organization: "Aadil Digital Apex",
    date: "2026 — Present",
    accent: "#10B981",
    summary:
      "Trusted to lead high-stakes multi-provider payment checkouts, 80+ search-safe link migrations, luxury retail storefronts, and back-office operations consoles.",
    fullText:
      "Serving as Software Engineer at Aadil Digital Apex (Remote), delivering complete production platforms including ATV Roatan (3-provider tamper-proof travel checkout + 12-module operations panel) and Khadija Boutique (localized luxury storefront and order verification console).",
  },
];

export const EDUCATION = [
  {
    degree: "BS in Computer Science",
    institution: "Islamia College University, Peshawar (ICP)",
    period: "Expected 2027",
    details:
      "Core focus in Software Engineering, Systems Design, Database Architecture, Algorithms, Software Quality Assurance, and Computer Networks.",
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
    details: "Core computing, networking, information management, and web foundations.",
  },
];

export const CERTIFICATIONS = [
  { title: "National Software Engineering Program — Grade A+", issuer: "Government of Pakistan · EncoderBytes Pvt. Ltd.", year: "2026" },
  { title: "Featured Skilled Student & Team Lead (ICP)", issuer: "SafeX Solution", year: "2026" },
  { title: "Front-End Development Professional Certificate", issuer: "Coursera", year: "Completed" },
  { title: "Web Development Certificate", issuer: "SMIT", year: "Completed" },
  { title: "Software Engineering Internship Certificate", issuer: "Code Alpha", year: "Apr 2026" },
  { title: "Diploma in Information Technology (DIT)", issuer: "TTB Kohat", year: "2021 — 2022" },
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
      "Custom booking, payment, AI assistant & live real-time integrations",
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
  { name: "AI Assistants & Smart Automation", category: "AI", level: 90, note: "Chat/voice agents & camera document scanning" },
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
