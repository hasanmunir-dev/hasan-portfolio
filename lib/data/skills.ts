/**
 * Skill matrix — shared by the homepage SkillsSection and the /skills page.
 */

export interface Skill {
  name: string;
  level: number;
  cat: SkillCategory;
}

export const CATS = ["All", "Frontend", "Backend", "Database", "DevOps"] as const;
export type Cat = (typeof CATS)[number];
export type SkillCategory = Exclude<Cat, "All">;

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React",        level: 95, cat: "Frontend" },
  { name: "Next.js",      level: 92, cat: "Frontend" },
  { name: "TypeScript",   level: 90, cat: "Frontend" },
  { name: "JavaScript",   level: 95, cat: "Frontend" },
  { name: "Tailwind CSS", level: 88, cat: "Frontend" },

  // Backend
  { name: "Node.js",        level: 92, cat: "Backend" },
  { name: "Express.js",     level: 90, cat: "Backend" },
  { name: "FastAPI",        level: 85, cat: "Backend" },
  { name: "Python",         level: 85, cat: "Backend" },
  { name: "Django",         level: 75, cat: "Backend" },
  { name: "REST APIs",      level: 92, cat: "Backend" },
  { name: "API Integration", level: 90, cat: "Backend" },
  { name: "TM Forum APIs",  level: 78, cat: "Backend" },

  // Database
  { name: "MongoDB",    level: 88, cat: "Database" },
  { name: "PostgreSQL", level: 85, cat: "Database" },
  { name: "MySQL",      level: 80, cat: "Database" },
  { name: "Supabase",   level: 85, cat: "Database" },

  // DevOps & Tools
  { name: "VPS Deployment",            level: 82, cat: "DevOps" },
  { name: "Environment Configuration", level: 85, cat: "DevOps" },
  { name: "Nginx",                     level: 75, cat: "DevOps" },
  { name: "CI/CD Pipelines",           level: 72, cat: "DevOps" },
  { name: "SVN",                       level: 75, cat: "DevOps" },
  { name: "Git & GitHub",              level: 90, cat: "DevOps" },
  { name: "Postman",                   level: 90, cat: "DevOps" },
];
