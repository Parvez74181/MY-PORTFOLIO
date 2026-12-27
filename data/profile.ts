import type { TimelineItem } from "@/types";

export const PROFILE = {
  name: "Md Joy Parvez",
  short: "Parvez",
  role: "Full-Stack Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "mdp020479@gmail.com",
  phone: "+880 1580-618924",
  cv: "https://drive.google.com/file/d/1nFcUcuvnRqEHwTcQs8vX-zOWFIMSN7NV/view",
  summary:
    "Full-stack engineer with 3+ years shipping SaaS platforms, internal systems and cross-platform mobile apps with Next.js, Node.js, Expo and PostgreSQL — including LLM features built on Claude and Gemini.",
  socials: [
    { label: "GitHub", href: "https://github.com/Parvez74181" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-joy-parvez-8100a0203" },
    { label: "Facebook", href: "https://www.facebook.com/share/16g32KB4pJ/" },
    { label: "Instagram", href: "https://www.instagram.com/md__.parvez" },
  ],
} as const;

export const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Career", href: "/#career" },
  { label: "Services", href: "/#services" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
] as const;

export const STATS = [
  { value: "3+", label: "Years building" },
  { value: "15", label: "Products shipped" },
  { value: "10k+", label: "Monthly users served" },
] as const;

export const EXPERIENCE: TimelineItem[] = [
  {
    period: "Aug 2026 — Present",
    title: "React Native Developer",
    org: "Vista SysTech Limited",
    badge: "Current",
    points: [
      "Build and maintain multiple cross-platform iOS and Android apps with React Native and Expo.",
      "Lead apps end to end: architecture, development, testing, release and maintenance.",
      "Ship builds, OTA updates and store releases through EAS.",
    ],
  },
  {
    period: "Apr 2026 — Jul 2026",
    title: "Software Engineer",
    org: "Infinity Axis and Technology Limited",
    points: [
      "Led architecture and production deployment of Infinity Exams, a multi-tenant assessment platform.",
      "Built AI-powered document and question extraction on the Gemini API.",
      "Designed PostgreSQL schemas, payment workflows, and owned VPS and domain DevOps.",
    ],
  },
  {
    period: "2023 — 2026",
    title: "Freelance Full-Stack Developer",
    org: "Self-employed",
    points: [
      "Delivered client platforms including LinearEdu, Martege and Evilim.",
      "Built and ran my own products: MobileDokaanBD, 10MBlogs and FurryCareCorner.",
    ],
  },
];

export const EDUCATION: TimelineItem[] = [
  { period: "Expected Dec 2026", title: "B.Sc. in Computer Science", org: "National University" },
  { period: "2021", title: "HSC (Science)", org: "Shaheed Begum Sheikh Fozilatun Nessa Mujib Govt. College" },
  {
    period: "Extracurricular",
    title: "Team Lead, Robotics",
    org: "Team Futurisers",
    points: ["Co-engineered Baymax, an autonomous multi-legged spider robot: gait programming, servo calibration and sensor-based obstacle avoidance."],
  },
];

export const SERVICES = [
  { tag: "Web", title: "SaaS & web apps", body: "Role-based dashboards, multi-tenant platforms and admin tools on Next.js and PostgreSQL.", items: ["Next.js", "RBAC", "Dashboards"] },
  { tag: "Mobile", title: "Cross-platform apps", body: "iOS and Android apps with Expo, from first screen to store release and OTA updates.", items: ["React Native", "Expo", "EAS"] },
  { tag: "Backend", title: "APIs & data", body: "Typed REST APIs, schema design, payments and auth that hold up under real traffic.", items: ["Node.js", "Django", "Drizzle"] },
  { tag: "AI", title: "LLM features", body: "Practical AI inside products: document extraction, question generation and smart workflows.", items: ["Gemini", "OpenAI", "Pipelines"] },
] as const;

export const STACK = [
  { group: "Frontend", items: ["Next.js", "React", "React Native", "Expo", "Astro", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "BullMQ", "Django", "DRF", "REST APIs", "Auth.js", "BetterAuth", "JWT"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "pgvector", "Redis", "Drizzle ORM", "Prisma"] },
  { group: "AI & DevOps", items: ["Claude API", "Gemini API", "OpenAI API", "Docker", "VPS", "Vercel", "Fly.io", "Cloudflare", "EAS"] },
] as const;
