/**
 * Single source of truth for the "About Hasan" narrative — shared by the
 * homepage AboutSection and the dedicated /about entity page.
 */

/**
 * First-person entity description. Feeds the visible /about lead, the
 * `<meta name="description">` on key pages, and the Person / WebSite JSON-LD.
 */
export const PERSON_DESCRIPTION =
  "I'm a Lahore-based Full-Stack Software Engineer with over 3 years of industry experience building web applications, B2B SaaS platforms, and enterprise integrations. I work across frontend, backend, databases, API architecture, and deployment, using technologies including Next.js, React, TypeScript, Node.js, Express, FastAPI, Python, PostgreSQL, MongoDB, and Supabase. My experience spans product engineering, multi-tenant systems, and telecom API integrations using TM Forum Open APIs.";

export const QUICK_FACTS: { k: string; v: string; accent?: boolean }[] = [
  { k: "Role", v: "Full-Stack Software Engineer" },
  { k: "Location", v: "Lahore, Pakistan · UTC+5" },
  { k: "Focus", v: "Multi-tenant B2B SaaS, Product Engineering & Enterprise Integrations" },
  { k: "Experience", v: "3+ years shipping production systems" },
  { k: "Status", v: "Open to work", accent: false },
];

/** Longer-form bio paragraphs for the /about page. */
export const BIO_PARAGRAPHS = [
  "I build software across the full stack, from database architecture and backend services to frontend experiences and production deployments. I enjoy understanding how systems work as a whole, designing reliable architectures, and turning product requirements into maintainable software.",
  "At The Social Nexus (TSN), I worked on three multi-tenant B2B platforms spanning education, freight and delivery, and repair-shop management. My work covered application architecture, authentication, role-based access control, PostgreSQL Row-Level Security, billing workflows, booking systems, and administrative features. Before that, I completed a year-long MERN stack training and development experience at SeeBiz, working within a production codebase.",
  "Currently, at KloudVille, I work on enterprise telecom applications and integrations for Ooredoo Qatar. My responsibilities include implementing server-side JavaScript extensions, mapping internal data models to TM Forum API specifications, developing product order and subscription workflows, and integrating external REST APIs. This has expanded my experience into enterprise application platforms and telecom BSS/OSS integration workflows.",
  "Alongside professional work, I've independently built projects such as Zikron, a personal-knowledge application, and Attrisense, an ML-based attrition-risk tool. These projects reflect my interest in taking ideas from data modelling and implementation through to usable applications."
];

export const MARQUEE_ITEMS = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "FastAPI",
  "Python",
  "MongoDB",
  "PostgreSQL",
  "Supabase",
  "REST APIs",
  "TM Forum APIs",
  "System Design",
  "Tailwind CSS",
  "Docker",
  "AWS",
  "Redis",
];

export const PHILOSOPHY = [
  {
    num: "01",
    title: "Architecture over hacks",
    body: "I prefer systems that remain understandable six months after they are built.",
  },
  {
    num: "02",
    title: "Database design matters",
    body: "A good application starts with a good data model. I pay close attention to relationships, constraints, indexes, transactions, security, and query performance.",
  },
  {
    num: "03",
    title: "Security belongs in the architecture",
    body: "Authentication is only one part of security. Authorization, tenant isolation, validation, database policies, and secure workflows need to be considered together.",
  },
  {
    num: "04",
    title: "Production is part of development",
    body: "Writing code is only one part of shipping software. I care about deployment, infrastructure, monitoring, debugging, and maintaining systems after release.",
  },
  {
    num: "05",
    title: "Use the right tool",
    body: "I'm comfortable across different technologies and choose tools based on requirements, constraints, maintainability, and long-term system needs rather than following a stack for its own sake.",
  },
];

/** Problem domains — surfaced on /about and /skills, and echoed in `knowsAbout`. */
export const WORK_AREAS = [
  "Full-Stack Web Development",
  "Product Engineering",
  "Enterprise Application Development",
  "Backend Architecture",
  "REST API Design",
  "API Integration & Development",
  "TM Forum Open APIs",
  "Telecom Application Integration",
  "Product Order Management",
  "Subscription Management",
  "Database Architecture",
  "Multi-Tenant SaaS",
  "Authentication & Authorization",
  "RBAC & Permission Systems",
  "PostgreSQL Row-Level Security",
  "Server-Side Rendering",
  "Payment Integrations",
  "Real-Time Applications",
  "Performance Optimization",
  "Cloud Infrastructure",
  "CI/CD & Deployment",
  "Production Debugging",
  "AI/ML Application Development",
];

/**
 * How I operate inside an engineering team — the collaboration signal the
 * project pages alone don't carry.
 */
export const HOW_I_WORK = [
  "Translate product requirements into technical plans",
  "Design APIs and database boundaries",
  "Implement backend services and frontend features",
  "Build and maintain API integrations",
  "Work with existing enterprise platforms and codebases",
  "Review and maintain existing codebases",
  "Debug application and integration issues",
  "Test and validate API requests and responses",
  "Deploy and monitor applications",
  "Communicate technical tradeoffs clearly",
];

/** Expanded topic list for Person JSON-LD `knowsAbout`. */
export const KNOWS_ABOUT = [
  "Full-Stack Software Engineering",
  "Product Engineering",
  "Enterprise Application Development",
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "MySQL",
  "Row-Level Security",
  "Multi-tenant SaaS Architecture",
  "REST API Design",
  "API Integration",
  "TM Forum Open APIs",
  "TMF622 Product Ordering",
  "TMF633 Service Catalog",
  "Telecom BSS/OSS Integration",
  "Product Order Management",
  "Subscription Management",
  "System Design",
  "Cloud Infrastructure & Deployment",
  "CI/CD Pipelines",
  "Authentication & Authorization",
  "Role-Based Access Control",
  "Real-Time Web Applications",
  "Payment Integrations",
  "Performance Optimization",
  "Production Debugging",
  "Machine Learning Applications",
];

export const SOCIAL_LINKS = [
  { label: "GitHub", value: "github.com/hasanmunir-dev", href: "https://github.com/hasanmunir-dev" },
  { label: "LinkedIn", value: "linkedin.com/in/hasanmunir-dev", href: "https://www.linkedin.com/in/hasanmunir-dev/" },
  { label: "Email", value: "hasanmunir406@gmail.com", href: "mailto:hasanmunir406@gmail.com" },
  { label: "Resume", value: "Download PDF", href: "/resume/Muhammad Hasan Munir.pdf" },
];
