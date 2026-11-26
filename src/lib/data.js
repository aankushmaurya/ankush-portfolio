// Single source of truth for all portfolio content.
// Edit here — every section reads from this file.

export const profile = {
  name: "Ankush Maurya",
  firstName: "Ankush",
  handle: "@a.mauryaankush",
  role: "Full-Stack Developer",
  location: "Lucknow, India",
  available: true,
  photo: "/me.jpeg",
  logo: "/Mylogo.png",
  cvUrl:
    "https://drive.google.com/file/d/1MSETqrPwIyjJw6GE5CzWCppR-AdYPwjY/view?usp=sharing",
  emails: ["a.mauryaankush@gmail.com", "ankushmaurya406@gmail.com"],
  phone: { display: "+91 63934 50671", raw: "+916393450671" },
  whatsapp: "https://wa.me/916393450671",
};

export const socials = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/mauryaankush" },
  { id: "github", label: "GitHub", href: "https://github.com/aankushmaurya" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mr.unstopable0/" },
  {
    id: "gmail",
    label: "Gmail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=a.mauryaankush@gmail.com",
  },
];

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: "3+", label: "Live projects" },
  { value: "20+", label: "Technologies" },
  { value: "MERN", label: "Core stack" },
];

// Icon ids map to components in src/components/icons.js
export const skillGroups = [
  {
    title: "Languages",
    blurb: "What I think in.",
    items: [
      { name: "JavaScript", icon: "javascript", color: "#f7df1e" },
      { name: "TypeScript", icon: "typescript", color: "#3178c6" },
      { name: "Python", icon: "python", color: "#4b8bbe" },
      { name: "C++", icon: "cpp", color: "#659ad2" },
    ],
  },
  {
    title: "Frontend",
    blurb: "Interfaces that feel fast.",
    items: [
      { name: "React", icon: "react", color: "#61dafb" },
      { name: "Next.js", icon: "nextjs", color: "var(--ink)" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#38bdf8" },
      { name: "shadcn/ui", icon: "shadcn", color: "var(--ink)" },
    ],
  },
  {
    title: "Backend & Data",
    blurb: "Where I'm most at home.",
    items: [
      { name: "Node.js", icon: "node", color: "#5fa04e" },
      { name: "Express.js", icon: "express", color: "var(--muted)" },
      { name: "MongoDB", icon: "mongodb", color: "#47a248" },
      { name: "Prisma", icon: "prisma", color: "#c4b5fd" },
      { name: "SQLite", icon: "sqlite", color: "#5b9bd5" },
    ],
  },
  {
    title: "Tools & Cloud",
    blurb: "Shipping & everything around it.",
    items: [
      { name: "Docker", icon: "docker", color: "#2496ed" },
      { name: "AWS", icon: "aws", color: "#ff9900" },
      { name: "Git", icon: "git", color: "#f05032" },
      { name: "GitHub", icon: "github", color: "var(--ink)" },
      { name: "Postman", icon: "postman", color: "#ff6c37" },
      { name: "SEMrush", icon: "semrush", color: "#ff642d" },
      { name: "Canva", icon: "canva", color: "#00c4cc" },
    ],
  },
];

export const education = {
  school: "BN College of Engineering & Technology",
  place: "Lucknow — 226201",
  degree: "B.Tech, Computer Science & Engineering",
  period: "Nov 2022 — Sep 2026",
  logo: "/clg.jpeg",
};

export const projects = [
  {
    id: "01",
    title: "Healthcare Platform",
    tag: "Live client project",
    description:
      "A full-featured hospital booking website for a live client. Patients browse doctors and book consultations online — no phone calls — on a fast, fully responsive UI.",
    image: "/p1.png",
    alt: "Healthcare Platform – hospital booking website built with Next.js, Tailwind CSS and MongoDB",
    liveLink: "https://www.shivamakshayvat.in/",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB"],
  },
  {
    id: "02",
    title: "ResumeIQ",
    tag: "AI · Career tool",
    description:
      "An AI-powered ATS resume analyzer that parses resumes, matches them against job descriptions and generates topic-wise interview questions to close skill gaps.",
    image: "/p3.png",
    alt: "ResumeIQ – AI-powered ATS resume analyzer built with HTML and JavaScript",
    liveLink: "https://resume-iq-one-xi.vercel.app/",
    techStack: ["HTML", "JavaScript"],
  },
  {
    id: "03",
    title: "TryOnAI",
    tag: "AI · Fashion tech",
    description:
      "Generates realistic fashion models from product images so clothing brands can visualise outfits without expensive photoshoots — accelerating product listings.",
    image: "/p2.png",
    alt: "TryOnAI – AI fashion model generator built with Next.js, Tailwind CSS and MongoDB",
    liveLink: "https://ai-cloth-model.vercel.app/",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB"],
  },
];

export const aboutOutput = `Hey, this is Ankush 👋

Location : Lucknow, India
Role     : Full-Stack Developer

I enjoy building scalable backend systems
and crafting smooth, responsive frontends.

I believe clean architecture, performance
and reliability define great software.

Status   : Open to exciting opportunities ✓`;

// ─────────────────────────────────────────────────────────────
// Extended content for the richer page layouts.
// ✏️  Copy below was written from your existing bio/skills — review & tweak.
// Icon names refer to lucide-react icons mapped in src/components/blocks.jsx
// ─────────────────────────────────────────────────────────────

export const services = [
  {
    icon: "server",
    title: "Backend & APIs",
    text: "REST APIs, auth and data models on Node.js, Express and MongoDB — designed to stay fast and maintainable as usage grows.",
    tags: ["Node.js", "Express", "MongoDB", "Prisma"],
  },
  {
    icon: "layout",
    title: "Frontend & UI",
    text: "Clean, responsive interfaces in React and Next.js with Tailwind — accessible, quick to load and pleasant to use on any screen.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    icon: "layers",
    title: "Full-stack products",
    text: "From idea to a live product: database, API, UI and deployment — like the hospital booking platform I built for a live client.",
    tags: ["MERN", "Docker", "AWS"],
  },
];

export const process = [
  {
    title: "Understand",
    text: "Clarify the goal, the users and what success looks like before writing any code.",
  },
  {
    title: "Design the system",
    text: "Plan the data model, API and page structure so the foundation is clean from day one.",
  },
  {
    title: "Build & iterate",
    text: "Ship working pieces early, test with Postman and real devices, and refine based on feedback.",
  },
  {
    title: "Launch & support",
    text: "Deploy, make it search-friendly and fast, and stay around for fixes and improvements.",
  },
];

export const values = [
  {
    icon: "boxes",
    title: "Clean architecture",
    text: "Code that's easy to read, change and hand over — clear structure beats clever tricks.",
  },
  {
    icon: "gauge",
    title: "Performance",
    text: "Fast APIs and fast pages. Users feel speed long before they notice design.",
  },
  {
    icon: "shield",
    title: "Reliability",
    text: "Software should keep working when it matters — predictable, tested and well-behaved.",
  },
];

export const quickFacts = [
  { label: "Based in", value: "Lucknow, India" },
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Focus", value: "Scalable backend systems" },
  { label: "Core stack", value: "MERN + Next.js" },
  { label: "Education", value: "B.Tech, Computer Science" },
  { label: "Status", value: "Open to opportunities" },
];

// Skills grouped by where they fit in the delivery workflow
export const workflow = [
  { step: "Build", icon: "code", items: ["React", "Next.js", "Node.js", "Express.js", "TypeScript"] },
  { step: "Store", icon: "database", items: ["MongoDB", "Prisma", "SQLite"] },
  { step: "Test", icon: "flask", items: ["Postman", "Git", "GitHub"] },
  { step: "Ship", icon: "cloud", items: ["Docker", "AWS"] },
  { step: "Grow", icon: "trending", items: ["SEMrush", "Canva"] },
];

export const projectPromises = [
  { icon: "layout", title: "Responsive by default", text: "Every screen size, from phones to wide desktops." },
  { icon: "gauge", title: "Built for speed", text: "Optimised images, lean bundles and quick APIs." },
  { icon: "search", title: "Search-friendly", text: "Semantic markup, metadata and sitemaps from the start." },
  { icon: "rocket", title: "Shipped, not just built", text: "Deployed and live — real products real people use." },
];

export const faqs = [
  {
    q: "What kind of work are you open to?",
    a: "Freelance web projects as well as full-time and internship roles — especially where I can work on backend systems or full-stack products.",
  },
  {
    q: "What does a typical project look like?",
    a: "Anything from a business or hospital website with online booking, to a custom web app with its own API, database and admin features.",
  },
  {
    q: "Which tech stack do you use?",
    a: "Mostly the MERN stack with Next.js and Tailwind CSS. I pick tools to fit the problem, and I'm comfortable with Docker, AWS, Prisma and SQL databases too.",
  },
  {
    q: "How do we get started?",
    a: "Send me an email or a WhatsApp message with a short description of what you need. We'll set up a quick call to talk through scope and timeline.",
  },
];
