/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import type { ProjectDate } from "@/lib/dates";
import type { WorkKey } from "@/lib/experience";
import type { Translation } from "@/lib/translations";
import type { ProjectArt } from "@/components/painted-cover/presets";

export type { ProjectArt };

export type ProjectI18nKey = keyof Translation["projects"]["list"];

/** The Experience work entry a project was built in: one that has its
 *  strings in projects.role. */
export type ProjectRole = WorkKey & keyof Translation["projects"]["role"];

/** Which tab of the projects page a project belongs to. */
export type ProjectOrigin = "personal" | "work";

/** Its overview is page copy: projects.list.<key>.overview in the dictionaries. */
export interface ProjectDeepDiveMeta {
  mdxPath?: string;
  demo?: string;
}

export interface ProjectMeta {
  id: string;
  i18nKey: ProjectI18nKey;
  link?: string;
  github?: string;
  /** The repository exists but is private: the UI shows a disabled source
   *  button with a tooltip instead of a link that would 404. */
  sourcePrivate?: boolean;
  /** The live app exists but is not public: a disabled visit button with a
   *  tooltip instead of a link. */
  linkPrivate?: boolean;
  technologies: string[];
  date: ProjectDate;
  priority: number;
  /** Painted cover art: a named preset plus a seed that rotates its flow field. */
  art: ProjectArt;
  /** Built in this role; a personal project has none. */
  role?: ProjectRole;
  /** present = project has a deep-dive page at /projects/<slug> */
  slug?: string;
  /** Long-form page content lives in src/content/projects/<mdxPath>.mdx */
  deepDive?: ProjectDeepDiveMeta;
}

type Built = Pick<ProjectMeta, "role">;

export const projectOrigin = ({ role }: Built): ProjectOrigin =>
  role ? "work" : "personal";

/** "Personal project", or where it was built. */
export const projectTypeLabel = ({ role }: Built, t: Translation): string =>
  role ? t.projects.role[role].label : t.projects.personalProject;

/** Why a private repository is private. */
export const sourcePrivateReason = ({ role }: Built, t: Translation): string =>
  role ? t.projects.role[role].sourcePrivate : t.common.sourcePrivate;

export const PROJECTS: ProjectMeta[] = [
  {
    id: "magi",
    i18nKey: "magi",
    link: "https://magi.ysz.life",
    github: "https://github.com/lyfe691/magi",
    technologies: [
      "Rust",
      "tokio",
      "Async",
      "CLI",
      "TCP/UDP",
      "Networking",
      "cargo-dist",
      "GitHub Actions",
    ],
    date: {
      start: "2026-06",
    },
    priority: 7,
    art: { preset: "irises", seed: 0 },
    slug: "magi",
    deepDive: {},
  },
  {
    id: "kinoa",
    i18nKey: "kinoa",
    link: "https://kinoa.to",
    technologies: [
      "Next.js App Router",
      "React Server Components",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Motion",
      "Base UI",
      "shadcn/ui",
      "i18n",
      "Vercel",
      "GitHub Actions",
    ],
    date: {
      start: "2025-11",
      end: "present",
    },
    priority: 1,
    art: { preset: "caramel", seed: 0 },
    sourcePrivate: true,
    slug: "kinoa",
    deepDive: {},
  },
  {
    id: "sola",
    i18nKey: "sola",
    link: "https://sola.ysz.life",
    github: "https://github.com/lyfe691/sola",
    technologies: [
      "React (Vite)",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
      "Three.js",
      "React Query",
      "i18n",
      "ESLint",
      "SEO",
      "Base UI",
      "MDX",
      "Vitest",
      "Vercel",
      "Bun",
      "GitHub Actions",
    ],
    date: {
      start: "2025-02",
      end: "present",
    },
    priority: 2,
    art: { preset: "night", seed: 0 },
    slug: "sola",
    deepDive: {},
  },
  {
    id: "luma",
    i18nKey: "luma",
    link: "https://luma.ysz.life",
    github: "https://github.com/lyfe691/luma",
    technologies: [
      "Next.js App Router",
      "TypeScript",
      "Vercel AI SDK",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Motion",
      "Shiki",
      "Base UI",
      "shadcn/ui",
      "Three.js",
    ],
    date: {
      start: "2026-02",
      end: "2026-03",
    },
    priority: 8,
    art: { preset: "almond", seed: 0 },
    slug: "luma",
    deepDive: {},
  },
  {
    id: "applicare",
    i18nKey: "applicare",
    link: "https://applicare.app",
    github: "https://github.com/lyfe691/AppliCare",
    technologies: [
      "React (Vite)",
      "Spring Boot",
      "Ant Design",
      "MongoDB",
      "Java",
      "JavaScript",
      "Docker",
      "SEO",
    ],
    date: {
      start: "2024-12",
      end: "2025-02",
    },
    priority: 9,
    art: { preset: "cobalt", seed: 0 },
    slug: "applicare",
    deepDive: {},
  },
  {
    id: "self",
    i18nKey: "self",
    github: "https://github.com/lyfe691/self",
    technologies: [
      "Python",
      "Windows API",
      "ASCII Art",
      "System Information",
      "Command Line Interface",
      "Package Management",
      "PowerShell",
    ],
    date: {
      start: "2025-05",
    },
    priority: 10,
    art: { preset: "midnight", seed: 3 },
    slug: "self",
    deepDive: {},
  },
  {
    id: "code-extractor",
    i18nKey: "codeExtractor",
    link: "https://chromewebstore.google.com/detail/website-code-extractor/foppgeakfpkdghmmmflmblcidoofpohm",
    github: "https://github.com/lyfe691/Website-Code-Extractor",
    technologies: ["Chrome Extension", "JSZip", "HTML", "CSS", "JavaScript"],
    date: { start: "2024-08" },
    priority: 12,
    art: { preset: "wheat", seed: 1 },
    slug: "code-extractor",
    deepDive: {},
  },
  {
    id: "thoughts",
    i18nKey: "thoughts",
    link: "https://thoughts.ysz.life",
    github: "https://github.com/lyfe691/thoughts",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MDX",
      "PostgreSQL",
      "Vercel",
    ],
    date: {
      start: "2025-08",
    },
    priority: 13,
    art: { preset: "almond", seed: 5 },
    slug: "thoughts",
    deepDive: {},
  },
  {
    id: "taco",
    i18nKey: "taco",
    link: "https://takitwo.vercel.app",
    github: "https://github.com/lyfe691/taco",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "i18n",
      "shadcn/ui",
      "Radix UI",
      "Vercel",
    ],
    date: {
      start: "2025-04",
    },
    priority: 14,
    art: { preset: "moss", seed: 0 },
    slug: "taco",
    deepDive: {},
  },
  {
    id: "osint",
    i18nKey: "osint",
    link: "https://osint.ysz.life",
    github: "https://github.com/lyfe691/osint-ysz-life",
    technologies: [
      "React (Vite)",
      "shadcn/ui",
      "JavaScript",
      "Tailwind CSS",
      "Radix UI",
      "Motion",
      "React Query",
      "Zod",
      "OSINT",
    ],
    date: {
      start: "2024-11",
      end: "2024-12",
    },
    priority: 19,
    art: { preset: "slate", seed: 5 },
  },
  {
    id: "chatapp",
    i18nKey: "chatapp",
    github: "https://github.com/lyfe691/chatapp",
    technologies: [
      "Spring Boot",
      "Thymeleaf",
      "MongoDB",
      "Java",
      "JavaScript",
      "WebSocket",
    ],
    date: {
      start: "2024-09",
      end: "2024-10",
    },
    priority: 20,
    art: { preset: "irises", seed: 1 },
  },
  {
    id: "vm-detector",
    i18nKey: "vmDetector",
    github: "https://github.com/lyfe691/Virtual-Machine-Detector",
    technologies: ["Java", "Virtual Machine", "Detection"],
    date: {
      start: "2024-08",
    },
    priority: 21,
    art: { preset: "slate", seed: 1 },
  },
  {
    id: "view-counter",
    i18nKey: "viewCounter",
    github: "https://github.com/lyfe691/View_Counter",
    technologies: ["Spring Boot", "Redis", "Java"],
    date: {
      start: "2024-08",
    },
    priority: 22,
    art: { preset: "starry", seed: 0 },
  },
  {
    id: "docker-service",
    i18nKey: "dockerService",
    github: "https://github.com/lyfe691/m169-347",
    technologies: ["Docker", "Teamwork", "Documentation", "MySQL"],
    date: {
      start: "2024-06",
      end: "2024-07",
    },
    priority: 23,
    art: { preset: "irises", seed: 6 },
  },
  {
    id: "phishing",
    i18nKey: "phishing",
    github: "https://github.com/lyfe691/phishing-website-tutorial",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Tutorial"],
    date: {
      start: "2024-03",
      end: "2024-04",
    },
    priority: 24,
    art: { preset: "poison", seed: 0 },
  },
  {
    id: "otw",
    i18nKey: "otw",
    github: "https://github.com/lyfe691/OverTheWire-bandit",
    technologies: [
      "Kali Linux",
      "OverTheWire",
      "Linux",
      "Tutorial",
      "Ethical Hacking",
    ],
    date: {
      start: "2024-04",
    },
    priority: 25,
    art: { preset: "slate", seed: 2 },
  },
  {
    id: "perspectas",
    i18nKey: "perspectas",
    link: "https://www.perspectas.ch",
    technologies: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
      "Sanity",
      "SEO",
      "Base UI",
    ],
    date: { start: "2026-09", end: "2026-11" },
    priority: 5,
    art: { preset: "wheat", seed: 3 },
    role: "freelance",
    sourcePrivate: true,
    slug: "perspectas",
    deepDive: {},
  },
  {
    id: "ura",
    i18nKey: "ura",
    link: "https://ura-app.com",
    technologies: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Next.js App Router",
      "Supabase",
      "Capacitor",
      "MapLibre",
      "Base UI",
      "shadcn/ui",
      "Motion",
      "Vite",
      "Zod",
      "Vitest",
      "GitHub Actions",
    ],
    date: { start: "2026-08", end: "2026-10" },
    priority: 4,
    art: { preset: "night", seed: 2 },
    role: "nadlo",
    sourcePrivate: true,
    slug: "ura",
    deepDive: {},
  },
  {
    id: "montu",
    i18nKey: "montu",
    link: "https://montu.ch",
    technologies: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Sanity",
      "Mapbox",
      "Motion",
      "Vercel",
      "Base UI",
      "Radix UI",
    ],
    date: { start: "2026-03", end: "2026-04" },
    priority: 6,
    art: { preset: "moss", seed: 2 },
    role: "freelance",
    sourcePrivate: true,
    slug: "montu",
    deepDive: {},
  },
  {
    id: "qr",
    i18nKey: "qr",
    link: "https://qr.ysz.life",
    github: "https://github.com/lyfe691/qr",
    technologies: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "qr-code-styling",
      "qr-scanner",
      "Radix UI",
    ],
    date: { start: "2026-04" },
    priority: 11,
    art: { preset: "slate", seed: 3 },
    slug: "qr",
    deepDive: {},
  },
  {
    id: "vault",
    i18nKey: "vault",
    github: "https://github.com/lyfe691/vault",
    technologies: [
      "Keycloak",
      "FastAPI",
      "Python",
      "Docker",
      "Terraform",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Radix UI",
      "Tailwind CSS",
    ],
    date: { start: "2025-05" },
    priority: 15,
    art: { preset: "midnight", seed: 1 },
    slug: "vault",
    deepDive: {},
  },
  {
    id: "fleetmap",
    i18nKey: "fleetmap",
    technologies: [
      "Next.js App Router",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "MapLibre",
      "OSRM",
      "Docker",
      "Tailwind CSS",
      "Base UI",
      "shadcn/ui",
      "Motion",
      "Three.js",
      "Vitest",
      "Bash",
    ],
    date: { start: "2026-06", end: "2026-09" },
    priority: 3,
    art: { preset: "almond", seed: 7 },
    role: "nadlo",
    sourcePrivate: true,
    linkPrivate: true,
    slug: "fleetmap",
    deepDive: {},
  },
  {
    id: "ship-it",
    i18nKey: "shipIt",
    link: "https://shipit.nadlo.ch",
    technologies: [
      "Next.js App Router",
      "Three.js",
      "Supabase",
      "TypeScript",
      "React",
      "React Three Fiber",
      "PostgreSQL",
      "Zod",
      "Base UI",
      "Docker",
      "AWS",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "i18n",
    ],
    date: { start: "2026-10", end: "present" },
    priority: 16,
    art: { preset: "almond", seed: 2 },
    role: "nadlo",
    sourcePrivate: true,
    slug: "ship-it",
    deepDive: {},
  },
  {
    id: "game-server",
    i18nKey: "gameServer",
    technologies: [
      "Nakama",
      "Lua",
      "CockroachDB",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "React (Vite)",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Base UI",
      "Three.js",
      "Vitest",
      "i18n",
    ],
    date: { start: "2026-05", end: "2026-06" },
    priority: 17,
    art: { preset: "irises", seed: 3 },
    role: "nadlo",
    sourcePrivate: true,
    slug: "game-server",
    deepDive: {},
  },
  {
    id: "worklifesparring",
    i18nKey: "worklifesparring",
    link: "https://www.worklifesparring.ch",
    technologies: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
      "Sanity",
      "SEO",
      "Base UI",
    ],
    date: { start: "2026-09", end: "2026-11" },
    priority: 18,
    art: { preset: "caramel", seed: 2 },
    role: "freelance",
    sourcePrivate: true,
    slug: "worklifesparring",
    deepDive: {},
  },
];
