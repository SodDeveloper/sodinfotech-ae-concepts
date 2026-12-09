/**
 * Copy and facts from sodinfotech.com, erp.sodraqam.com, and SOD directors
 * (Anas / Ragesh). Nothing invented: stats and addresses as published.
 * The three SOD products are SOD Raqam, Expert Medico, and SOD EduPlus.
 *
 * Ragesh (Dec 2026): do not feature Meydan Free Zone; do not describe any
 * firm as a sister company or present separately registered companies as
 * one group; proof is sectors served, not client names or logos.
 */

export const brand = {
  name: "SOD Infotech",
  uaeName: "SOD Infotech UAE",
  domain: "sodinfotech.ae",
  liveSite: "https://sodinfotech.com",
  email: "info@sodinfotech.com",
  logo: {
    mark: "/brand/sod-mark.png",
    wordmark: "/brand/sod-wordmark.png",
    blue: "#00ADEF",
    steel: "#6B6E71",
  },
} as const;

/** Regions SOD operates in, with partners — not a group structure. */
export const regions = ["UAE", "Qatar", "India", "GCC"] as const;

export const regionsLine =
  "SOD operates across the UAE, Qatar, India and the wider GCC, together with its partners.";

export const clientNote = "Client references available on request.";

export const offices = [
  { city: "Dubai", country: "UAE" },
  { city: "Doha", country: "Qatar" },
  { city: "Kochi", country: "India" },
] as const;

export const stats = [
  { value: "10+", label: "Years in the work", source: "sodinfotech.com/about" },
  { value: "500+", label: "Implementations shipped", source: "sodinfotech.com/odoo-development" },
  { value: "97%", label: "Client retention", source: "sodinfotech.com/odoo-development" },
  { value: "4.9/5", label: "Average client rating", source: "sodinfotech.com/odoo-development" },
  { value: "24/7", label: "Support coverage", source: "sodinfotech.com" },
  { value: "50+", label: "Certified experts", source: "sodinfotech.com/odoo-development" },
  { value: "300+", label: "Cloud migrations", source: "sodinfotech.com/odoo-development" },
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
    body: "Business process automation, RPA, predictive analytics, and AI features inside the systems people already use.",
  },
  {
    id: "infra",
    title: "IT infrastructure & cloud",
    body: "Network, cloud (public / private / hybrid), IT portfolio assessment, and 24/7 support.",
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
    body: "Paper to a controlled archive — so the filing room is not the system of record.",
  },
] as const;

export const products = [
  {
    id: "raqam",
    name: "SOD Raqam",
    kicker: "Cloud ERP · SOD product · v1.0.0",
    summary:
      "SOD’s own PHP/Laravel cloud ERP, named by the directors in October 2026. Dashboards, master data, and multi-business-domain support so one system can run different industries. Public login at erp.sodraqam.com. An Employee Self Service app, Raqam Go, is in design.",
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

/**
 * Sectors named on sodinfotech.com and the Dubai Odoo page.
 * No client names or logos.
 */
export const industries = [
  {
    name: "Education",
    note: "SOD EduPlus: admissions, academics, fees, HR, parent/staff app.",
    image: "/stills/education.jpg",
  },
  {
    name: "Healthcare",
    note: "Expert Medico plus Odoo for the clinic back office.",
    image: "/stills/healthcare.jpg",
  },
  {
    name: "Manufacturing & trading",
    note: "Production, barcode stock, supplier portals. Trading & distribution on the Dubai Odoo page.",
    image: "/stills/manufacturing.jpg",
  },
  {
    name: "Construction & projects",
    note: "Job cost vs budget, labour, progress billing.",
    image: "/stills/logistics.jpg",
  },
  {
    name: "Real estate & property",
    note: "Lease tracking, commissions, RERA / DLD reporting.",
    image: "/media/dubai-skyline.jpg",
  },
  {
    name: "Retail & e-commerce",
    note: "POS, inventory, storefront on one ledger.",
    image: "/stills/retail.jpg",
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

export const partners = [
  { name: "AWS", src: null },
  { name: "Microsoft Azure", src: null },
  { name: "Google Cloud", src: null },
  { name: "Microsoft 365", src: null },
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
    hasWebm: true,
    family: "core",
  },
  {
    href: "/concept-2",
    n: "02",
    slug: "desert-futurism",
    title: "Desert Futurism",
    lede: "Dunes, Burj Khalifa, copper type. Scroll writes the UAE story over real Gulf footage.",
    video: "/media/dubai-downtown",
    poster: "/media/dubai-downtown.jpg",
    hasWebm: true,
    family: "desert",
  },
  {
    href: "/concept-2b",
    n: "02b",
    slug: "desert-night",
    title: "Night Copper",
    lede: "Same family, after dark: neon-copper data lines traced over a live Dubai skyline.",
    video: "/media/dubai-downtown",
    poster: "/media/dubai-downtown.jpg",
    hasWebm: true,
    family: "desert",
  },
  {
    href: "/concept-2c",
    n: "02c",
    slug: "desert-dawn",
    title: "Dawn Dune",
    lede: "Same family, at first light: a shader dune and kinetic Arabic/English type.",
    video: "/media/dunes",
    poster: "/media/dunes.jpg",
    hasWebm: true,
    family: "desert",
  },
  {
    href: "/concept-3",
    n: "03",
    slug: "kinetic-minimal",
    title: "Kinetic Minimal",
    lede: "Paper, ink, and pinned product frames. SOD Raqam, Expert Medico, SOD EduPlus — no chrome for chrome’s sake.",
    video: "/media/office",
    poster: "/media/office.jpg",
    hasWebm: false,
    family: "paper",
  },
] as const;

export const heroCopy = {
  landing: {
    kicker: "sodinfotech.ae · not live yet",
    title: "Homepage directions for the UAE firm.",
    body: "Desert Futurism is the lead — with two more takes in the same family — plus Digital Core and Kinetic Minimal. SOD Raqam, Expert Medico, SOD EduPlus. Written from sodinfotech.com and erp.sodraqam.com, not from a slogan generator.",
  },
  c1: {
    kicker: "UAE · Qatar · India · GCC",
    title: "Quote, stock, VAT and cash on one thread.",
    body: "SOD Infotech ships three of its own products: SOD Raqam (cloud ERP), Expert Medico (clinics), and SOD EduPlus (school ERP on Odoo). Odoo partner work sits beside that when a UAE firm wants the standard stack.",
  },
  c2: {
    kicker: "من دبي إلى الدوحة",
    title: "Built for how the Gulf actually closes the month.",
    body: "FTA filings, DLD contracts, bilingual ledgers. SOD Raqam, Expert Medico, SOD EduPlus. SOD operates across the UAE, Qatar, India and the wider GCC, together with its partners.",
  },
  c2b: {
    kicker: "دبي بعد الغروب",
    title: "The city stays on. The books have to as well.",
    body: "Night copper over a real Dubai aerial. Ledger lines, not neon for neon’s sake. SOD Raqam, Expert Medico, SOD EduPlus — run across the UAE, Qatar, India and the wider GCC, with partners.",
  },
  c2c: {
    kicker: "من الرمال إلى الدفاتر",
    title: "From the sand to the ledger.",
    body: "Dawn on a real dune mesh, type in Arabic and English. SOD operates across the UAE, Qatar, India and the wider GCC, together with its partners.",
  },
  c3: {
    kicker: "Products in production",
    title: "Raqam. Medico. EduPlus.",
    body: "Three SOD products: SOD Raqam, the house cloud ERP (v1.0.0); Expert Medico for clinics; SOD EduPlus, the school ERP on Odoo, including a parent/staff app and a kindergarten edition in progress.",
  },
} as const;
