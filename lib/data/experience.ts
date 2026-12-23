/**
 * Work history — shared by the homepage ExperienceSection and the /experience page.
 */

export interface Experience {
  index: string;
  acronym: string;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate?: string;
  type: string;
  location: string;
  url: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCES: Experience[] = [
  {
  index: "01",
  acronym: "KV",
  company: "Kloudville",
  role: "Application Developer",
  period: "Oct 26 - Present",
  startDate: "2026-10",
  type: "Full-time",
  location: "Remote",
  url: "https://kloudville.com",
  highlights: [
    "Developing and extending enterprise telecom application workflows for Ooredoo Qatar, working with KloudVille's enterprise platform and TM Forum Open APIs.",
    "Implementing server-side JavaScript extensions and request/response mappings to integrate internal platform models with standardized TM Forum API structures.",
    "Working on product order management workflows, including order creation, cancellation, product updates, and license quantity modifications using TMF622.",
    "Implementing subscription management logic, including subscription lookup, product-offering matching, cancellation workflows, and business-rule validations.",
    "Integrating and testing telecom REST APIs, including TMF622 (Product Ordering) and TMF633 (Service Catalog), using Postman.",
    "Configuring external API authentication and token management, including Basic Authentication and Bearer token-based authorization.",
    "Working with platform configurations, service bindings, implementation mappings, SVN version control, and technical documentation."
  ],
  stack: [
    "REST APIs",
    "TM Forum APIs",
    "TMF622",
    "TMF633",
    "Postman",
    "JSON",
    "API Integration",
    "SVN",
    "Enterprise Applications",
  ],
},
  {
    index: "02",
    acronym: "TSN",
    company: "The Social Nexus",
    role: "Full-Stack Software Engineer",
    period: "1+ Years",
    startDate: "2025-07",
    endDate: "2026-10",
    type: "Full-time",
    location: "Remote",
    url: "https://thesocialnexus.co",
    highlights: [
      "Lead full-stack developer on three multi-tenant B2B SaaS platforms (a school management system, a freight & delivery operations platform, and a repair-shop POS), all on a shared Next.js / React / TypeScript + Express + Supabase stack",
      "Designed multi-tenant, campus- and branch-scoped data models with authorization enforced at the database through PostgreSQL Row-Level Security instead of application code",
      "Built server-side PDF pipelines with Puppeteer for report cards, certificates, ID cards, and fee receipts, driven by visual template designers",
      "Implemented an append-only, trigger-enforced shipment event log so the delivery timeline is a tamper-proof audit record, with live tracking on a Mapbox GL map",
      "Modeled money-handling flows (split tender, partial refunds, trade-ins, deposits) as PostgreSQL RPC functions so cash-drawer and P&L stay correct across every payment path",
      "Integrated Stripe billing (tiered plans, per-tenant module entitlements, webhooks) and dynamic RBAC encoded into the JWT so every route and control renders against the current permission set",
      "Covered 100+ REST resource groups across academics, finance, HR, scheduling, inventory, and inspections, backed by ~215 versioned SQL migrations on the POS alone",
    ],
    stack: ["Next.js", "React", "Python", "TypeScript", "Express", "FastAPI", "Supabase", "MongoDB", "PostgreSQL RLS", "Stripe"],
  },
  {
    index: "03",
    acronym: "SB",
    company: "SeeBiz",
    role: "Full-Stack Developer",
    period: "1 Year", 
    startDate: "2024-08",
    endDate: "2025-07",
    type: "Apprenticeship",
    location: "Onsite",
    url: "https://see.biz",
    highlights: [
      "One-year full-stack software engineering apprenticeship inside a live production MERN codebase",
      "Built and shipped core React UI components used across the main product interface",
      "Translated Figma mockups into responsive, cross-browser layouts",
      "Worked in agile sprints with daily standups, shipping multiple features per week",
      "Grew from fundamentals to end-to-end feature ownership across the Node.js / Express / MongoDB / React stack",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
];
