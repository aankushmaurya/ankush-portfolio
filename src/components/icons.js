import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPrisma,
  SiSqlite,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiSemrush,
  SiCanva,
  SiHtml5,
  SiGmail,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuInstagram } from "react-icons/lu";

// Central registry so data files can reference icons by string id.
export const ICONS = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  cpp: SiCplusplus,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  shadcn: SiShadcnui,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  prisma: SiPrisma,
  sqlite: SiSqlite,
  docker: SiDocker,
  aws: FaAws,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  semrush: SiSemrush,
  canva: SiCanva,
  html: SiHtml5,
  linkedin: FaLinkedinIn,
  instagram: LuInstagram,
  gmail: SiGmail,
};

// Tech-stack labels used on project cards → icon + brand colour
export const TECH = {
  "Next.js": { icon: SiNextdotjs, color: "var(--ink)" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  HTML: { icon: SiHtml5, color: "#e34f26" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
};
