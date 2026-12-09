/**
 * Copy and facts from sodinfotech.com, 3pro.cloud, erp.sodraqam.com, and
 * SOD directors (Anas / Ragesh). Nothing invented: stats, addresses, and
 * client names are as published. The three SOD products are SOD Raqam,
 * Expert Medico, and SOD EduPlus. Raqam W.L.L. on the clients page is a
 * different organisation and is omitted from the client strip.
 */

export const brand = {
  name: "SOD Infotech",
  uaeName: "SOD Infotech UAE",
  domain: "sodinfotech.ae",
  liveSite: "https://sodinfotech.com",
  email: "info@sodinfotech.com",
  threePro: {
    name: "3PRO Technologies",
    legal: "Three Pro Technologies W.L.L.",
    url: "https://3pro.cloud",
    email: "info@3pro.cloud",
    tagline: "Clear thinking makes a bright future.",
  },
  logo: {
    mark: "/brand/sod-mark.png",
    wordmark: "/brand/sod-wordmark.png",
    blue: "#00ADEF",
    steel: "#6B6E71",
  },
} as const;

export const offices = [
  {
    city: "Dubai",
    country: "UAE",
    address: "Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, UAE",
  },
  {
    city: "Doha",
    country: "Qatar",
    address: "Building No 43, Street 46, Zone 46, Doha, Qatar",
    note: "3PRO office listing on 3pro.cloud also reads Zone 56.",
  },
  {
    city: "Kochi",
    country: "India",
    address:
      "Jigsaw, Kandamkulathy Towers, MG Road, Ernakulam, Near Maharajas Metro Station, 682011",
  },
] as const;

export const stats = [
  { value: "10+", label: "Years in the work", source: "sodinfotech.com/about" },
  { value: "500+", label: "Implementations shipped", source: "sodinfotech.com/odoo-development" },
  { value: "97%", label: "Client retention", source: "sodinfotech.com/odoo-development" },
  { value: "4.9/5", label: "Average client rating", source: "sodinfotech.com/odoo-development" },
  { value: "24/7", label: "Support coverage", source: "sodinfotech.com" },
  { value: "50+", label: "Certified experts", source: "sodinfotech.com/odoo-development" },
  { value: "300+", label: "Cloud migrations", source: "sodinfotech.com/odoo-development" },
  { value: "2,500+", label: "Users on 3PRO monthly support", source: "3pro.cloud" },
] as const;

export const services = [
  {
    id: "odoo",
    title: "Odoo ERP, UAE-ready",
    body: "Official Odoo partner work: implementation, custom modules, migration, hosting, and training. Manufacturing, sales, inventory, accounting, HR. FTA VAT, DLD and Dubai Trade connectors are on the Dubai practice page.",
  },
  {
    id: "custom-erp",
    title: "Custom ERP",
    body: "Finance, inventory, HR and supply chain in one system when the shelf product is the wrong shape. Modules for finance, warehouse, HCM, CRM, supply chain, BI and mobile ERP.",
  },
  {
    id: "custom-software",
    title: "Custom software & SaaS",
    body: "Web, mobile and enterprise applications. SaaS, cloud-native on AWS / Azure / GCP, API integration, and modernisation of systems that still run the month on spreadsheets.",
  },
  {
    id: "ai",
    title: "AI, RPA and automation",
    body: "Business process automation, RPA, predictive analytics, and AI features inside the systems people already use. 3PRO in Doha runs the same automation brief for Qatar.",
  },
  {
    id: "infra",
    title: "IT infrastructure & cloud",
    body: "Network, cloud (public / private / hybrid), IT portfolio assessment, and 24/7 support. 3PRO’s managed desk covers 2,500+ users a month from Doha.",
  },
  {
    id: "security",
    title: "Cybersecurity",
    body: "Risk assessments, penetration testing, threat detection and compliance work, as listed on sodinfotech.com.",
  },
  {
    id: "apps",
    title: "Web & mobile apps",
    body: "iOS, Android, Flutter and React Native. Enterprise apps with CRM hooks, analytics and role-based access.",
  },
  {
    id: "digitisation",
    title: "Digitisation",
    body: "Paper to a controlled archive. 3PRO’s digitisation desk is built for Doha offices still drowning in filing rooms.",
  },
] as const;

export const products = [
  {
    id: "raqam",
    name: "SOD Raqam",
    kicker: "Cloud ERP · SOD product · v1.0.0",
    summary:
      "SOD’s own PHP/Laravel cloud ERP, named by the directors in October 2026. Dashboards, master data, and multi-business-domain support so one system can run different industries. Live for clients in Qatar, including a 3PRO instance. Public login at erp.sodraqam.com. An Employee Self Service app, Raqam Go, is in design.",
    modules: [
      "Dashboards and master data",
      "Multi-business-domain (industry-agnostic)",
      "Live at erp.sodraqam.com",
      "Raqam Go — ESS app, in design",
    ],
    image: "/stills/sod-raqam-login.jpg",
    logo: "/stills/sod-raqam-logo.png",
    href: "https://erp.sodraqam.com",
    fit: "cover" as const,
  },
  {
    id: "expert-medico",
    name: "Expert Medico",
    kicker: "Healthcare · SOD product",
    summary:
      "Designed and built by SOD Infotech. A configurable clinic and hospital platform: EM-Clinic, EM-HIMS, EM-Lab, EM-Pharma, telemedicine and EMR. Cloud or on-premise.",
    modules: [
      "EM-Clinic — scheduling, SOAP, billing, DICOM",
      "EM-HIMS — multi-location, multi-tenant",
      "EM-Lab — LIMS from order to result",
      "EM-Pharma — dispense, stock, interaction checks",
    ],
    image: "/stills/expert-medico.jpg",
    quote:
      "Expert Medico is not just software. It’s a fully configurable healthcare ecosystem designed to grow with your organization.",
    quoteSource: "sodinfotech.com, Expert Medico article",
  },
  {
    id: "eduplus",
    name: "SOD EduPlus",
    kicker: "Education · SOD product · on Odoo",
    summary:
      "SOD’s school ERP, built on Odoo, for schools with more than one campus: admissions, academics, fees and finance, HR and payroll, plus a parent and staff app. A kindergarten edition is in progress.",
    modules: [
      "Admissions and academics",
      "Fees and finance",
      "HR and payroll, multi-campus",
      "Parent / staff app · kindergarten edition in progress",
    ],
    image: "/stills/education.jpg",
  },
] as const;

export const industries = [
  {
    name: "Real estate & property",
    note: "Lease tracking, commissions, RERA / DLD reporting.",
    image: "/media/dubai-skyline.jpg",
  },
  {
    name: "Healthcare & clinics",
    note: "Expert Medico plus Odoo for the back office.",
    image: "/stills/healthcare.jpg",
  },
  {
    name: "Education",
    note: "SOD EduPlus for admissions, academics, fees, HR.",
    image: "/stills/education.jpg",
  },
  {
    name: "Manufacturing & trading",
    note: "Production, barcode stock, supplier portals.",
    image: "/stills/manufacturing.jpg",
  },
  {
    name: "Retail & e-commerce",
    note: "POS, inventory, storefront on one ledger.",
    image: "/stills/retail.jpg",
  },
  {
    name: "Construction & contracting",
    note: "Job cost vs budget, labour, progress billing.",
    image: "/stills/logistics.jpg",
  },
  {
    name: "Banking & finance",
    note: "Secure infrastructure, fraud detection, analytics.",
    image: "/stills/banking.jpg",
  },
  {
    name: "Logistics",
    note: "Tracking, inventory, warehouse flow.",
    image: "/stills/logistics.jpg",
  },
] as const;

export const process = [
  {
    n: "01",
    title: "Discovery",
    body: "Goals, constraints, the messy spreadsheet that actually runs the month.",
  },
  {
    n: "02",
    title: "Planning",
    body: "Roadmap, milestones, budget. What goes live first, what waits.",
  },
  {
    n: "03",
    title: "Design & build",
    body: "Stand up SOD Raqam, configure SOD EduPlus on Odoo, or shape Expert Medico to the clinic.",
  },
  {
    n: "04",
    title: "Test",
    body: "Performance, security, the paths staff will actually click on day one.",
  },
  {
    n: "05",
    title: "Go-live",
    body: "Cutover with training. Dubai page lists 6–8 weeks for a standard Odoo deploy.",
  },
  {
    n: "06",
    title: "Stay on it",
    body: "24/7 support, updates, and the next improvement. The relationship does not end at deployment.",
  },
] as const;

/** Client names taken from image filenames on sodinfotech.com/clients. */
export const clients = [
  "Gulf Crown, Qatar",
  "Niceenergy, Qatar",
  "Qatar Equestrian Club",
  "Q-span",
  "Metro Cargo",
  "Yamco Autotech",
  "Fohmics",
  "Marina Sail and Style",
  "Bluesprings Dental Clinic, Kerala",
  "Grewal & Partners Inc",
  "Punjabi Chaap Corner, Canada",
  "Abhishek Realtor, Canada",
  "Chris Lamanil, Canada",
  "Samson Antony Realtor",
] as const;

export const partners = [
  { name: "AWS", src: null },
  { name: "Microsoft Azure", src: null },
  { name: "Google Cloud", src: null },
  { name: "Microsoft 365", src: null },
] as const;

export const threeProServices = [
  {
    title: "IT infrastructure services and support",
    body: "Advice, assessment, implementation and support. Desktop, server, networking. 2,500+ users on monthly support.",
  },
  {
    title: "Business process automation",
    body: "Accuracy, visibility, compliance. CRM, ERP and industry software, chosen and wired in — not dropped on a share drive.",
  },
  {
    title: "Digital media & marketing",
    body: "Campaigns, social, SEO. Listed on 3pro.cloud as a core line.",
  },
  {
    title: "Cloud strategy & IT portfolio",
    body: "Virtualisation, mobility, disaster readiness, and an honest look at what the current stack is actually costing.",
  },
] as const;

export const concepts = [
  {
    href: "/concept-1",
    n: "01",
    slug: "digital-core",
    title: "Digital Core",
    lede: "A warehouse-lit lattice of ERP blocks and a real circuit board. Dark, industrial, no glow.",
    video: "/media/server-room",
    poster: "/media/server-room.jpg",
  },
  {
    href: "/concept-2",
    n: "02",
    slug: "desert-futurism",
    title: "Desert Futurism",
    lede: "Dunes, Burj Khalifa, copper type. Scroll writes the UAE story over real Gulf footage.",
    video: "/media/dubai-downtown",
    poster: "/media/dubai-downtown.jpg",
  },
  {
    href: "/concept-3",
    n: "03",
    slug: "kinetic-minimal",
    title: "Kinetic Minimal",
    lede: "Paper, ink, and pinned product frames. SOD Raqam, Expert Medico, SOD EduPlus — no chrome for chrome’s sake.",
    video: "/media/office",
    poster: "/media/office.jpg",
  },
] as const;

export const heroCopy = {
  landing: {
    kicker: "sodinfotech.ae · not live yet",
    title: "Three homepages for the UAE firm.",
    body: "SOD Infotech already works from Meydan Grandstand, Doha and Kochi. These are three directions for the .ae site — SOD Raqam, Expert Medico, SOD EduPlus — written from the live sodinfotech.com, erp.sodraqam.com and 3pro.cloud pages, not from a slogan generator.",
  },
  c1: {
    kicker: "Meydan Grandstand · 6th floor",
    title: "Quote, stock, VAT and cash on one thread.",
    body: "SOD Infotech ships three of its own products: SOD Raqam (cloud ERP), Expert Medico (clinics), and SOD EduPlus (school ERP on Odoo). Odoo partner work sits beside that when a UAE firm wants the standard stack.",
  },
  c2: {
    kicker: "من دبي إلى الدوحة",
    title: "Built for how the Gulf actually closes the month.",
    body: "FTA filings, DLD contracts, bilingual ledgers. SOD Raqam in Qatar, Expert Medico in clinics, SOD EduPlus in schools. A Dubai desk at Meydan, a Qatar sister company on 3pro.cloud.",
  },
  c3: {
    kicker: "Products in production",
    title: "Raqam. Medico. EduPlus.",
    body: "Three SOD products: SOD Raqam, the house cloud ERP (v1.0.0, live in Qatar); Expert Medico for clinics; SOD EduPlus, the school ERP on Odoo, including a parent/staff app and a kindergarten edition in progress.",
  },
} as const;
