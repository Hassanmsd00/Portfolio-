import type { IconType } from "react-icons";
import {
  FaBootstrap,
  FaCss3Alt,
  FaFacebook,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaInstagram,
  FaJs,
  FaLinkedin,
  FaNodeJs,
  FaReact,
  FaTiktok,
} from "react-icons/fa6";
import { SiTailwindcss } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  LuArrowLeftRight,
  LuCode,
  LuDatabase,
  LuGauge,
  LuLayers,
  LuPalette,
  LuServer,
  LuShoppingCart,
  LuSmartphone,
  LuWrench,
} from "react-icons/lu";

/* ───────────── Identity (from your original index.html) ───────────── */

export const profile = {
  name: "Hassan Abid",
  logo: "HN.",
  roles: [
    "Frontend Developer",
    "React Developer",
    "UI/UX Developer",
    "Web Developer",
  ],
  bio: "I'm Hassan Abid, a Front-End Developer who likes creating modern, responsive, and visually engaging websites. I specialize in React, JavaScript, Tailwind CSS, and modern web technologies to build fast, user-friendly experiences. I transform creative ideas into functional digital products while focusing on performance, clean code, and solving real-world business problems.",
  email: "hassanmehsud956@gmail.com",
  // Put your PDF in /public with exactly this name (the original file wasn't uploaded).
  cv: "/Hassan-Mehsud-Front-End-Developer-Resume.pdf",
  github: "https://github.com/Hassanmsd00",
} as const;

export const socials: { label: string; href: string; icon: IconType }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100091815220150",
    icon: FaFacebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gemsby__hassan?utm_source=qr",
    icon: FaInstagram,
  },
  // The original link was missing "https://", which made it a broken relative URL.
  { label: "TikTok", href: "https://www.tiktok.com/@orktechs.llc", icon: FaTiktok },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hassan-mehsud-618185426",
    icon: FaLinkedin,
  },
  { label: "GitHub", href: "https://github.com/Hassanmsd00", icon: FaGithub },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

/* ───────────── Services ───────────── */

export const services: { title: string; text: string; icon: IconType }[] = [
  {
    title: "Web Developer",
    text: "I create fast, responsive, and modern websites that help businesses grow and build a strong online presence.",
    icon: LuCode,
  },
  {
    title: "UI/UX Designer",
    text: "I design clean and user-friendly interfaces that provide better experiences and keep users engaged.",
    icon: LuPalette,
  },
  {
    title: "Backend Developer",
    text: "I build secure and scalable backend systems with APIs and databases to power modern applications.",
    icon: LuServer,
  },
  {
    title: "Full Stack Developer",
    text: "I develop complete web applications with modern frontend and backend technologies.",
    icon: LuLayers,
  },
  {
    title: "E-Commerce Development",
    text: "I create professional online stores with smooth shopping experiences.",
    icon: LuShoppingCart,
  },
  {
    title: "API Development",
    text: "I build powerful APIs that connect applications and manage data efficiently.",
    icon: LuArrowLeftRight,
  },
  {
    title: "Responsive Design",
    text: "I design websites that work perfectly on every device and screen size.",
    icon: LuSmartphone,
  },
  {
    title: "Website Optimization",
    text: "I improve website speed, performance, and overall user experience.",
    icon: LuGauge,
  },
  {
    title: "Website Maintenance",
    text: "I provide updates, fixes, and support to keep websites running smoothly.",
    icon: LuWrench,
  },
];

export const whyHireMe =
  "I create modern, scalable, and high-performance web experiences that help businesses grow online with clean code, responsive designs, and user-focused solutions.";

/* ───────────── Resume ───────────── */

// NOTE: the two experience entries below are copied exactly from your original
// file. "abc corp" and "Google Inc." look like template placeholders — replace
// them with your real roles before you publish.
export const experience = [
  {
    period: "2025 - Present",
    place: "Remote",
    title: "Senior Frontend Architect",
    org: "abc corp",
    text: "Spearheaded the development of a next-generation SaaS dashboard system layout. Optimized performance metrics and built scalable UI asset libraries using custom Tailwind architectures.",
  },
  {
    period: "2024 - 2025",
    place: "Tech Hub",
    title: "Full Stack Engineer",
    org: "Google Inc.",
    text: "Maintained core interactive feature profiles, constructed microservices APIs, and managed seamless deployment flows across secure hybrid server runtimes.",
  },
];

// "University Name" is also a placeholder from the original.
export const education = [
  {
    period: "2017 - 2019",
    title: "Intermediate",
    org: "Kin Intellectual Model School",
    text: "Completed intermediate education with a strong foundation in mathematics, problem-solving, and analytical skills.",
  },
  {
    period: "2021 - 2023",
    title: "FSc (Pre-Engineering)",
    org: "Government Superior Science College",
    text: "Studied mathematics, physics, and analytical concepts that improved my technical thinking and problem-solving abilities.",
  },
  {
    period: "2023 - Present",
    title: "Front-End Development",
    org: "Self Learning / Online Training",
    text: "Developed skills in HTML, CSS, JavaScript, React, Tailwind CSS, Git, and modern web development practices through real-world projects.",
  },
  {
    period: "2019 - 2023",
    title: "Bachelor of Computer Science",
    org: "University Name",
    text: "Studied programming, software development, databases, and computer science fundamentals.",
  },
];

export const skills: { name: string; icon: IconType }[] = [
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "JavaScript", icon: FaJs },
  { name: "React.JS", icon: FaReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Bootstrap", icon: FaBootstrap },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Database", icon: LuDatabase },
  { name: "Figma", icon: FaFigma },
  { name: "VS Code", icon: VscVscode },
];

export const about: [string, string][] = [
  ["Name", "Hassan Abid"],
  ["Age", "21 Years Old"],
  ["Location", "Pakistan"],
  ["Nationality", "Pakistan"],
  ["Profession", "Front-End Developer"],
  ["Experience", "Web Development Projects"],
  ["Skills", "React, JavaScript, Tailwind CSS, WordPress"],
  ["Freelance", "Available"],
  ["Services", "Websites & Web Applications"],
  ["Email", "hassanmehsud956@gmail.com"],
  ["Availability", "Open for Remote Work"],
  ["Languages", "English, Pashto, Urdu"],
];

/* ───────────── Home-page projects ───────────── */

// Titles/descriptions are your originals. Cards 4–6 shared one placeholder
// title in the original file, so the live address is shown to tell them apart.
export const projects = [
  {
    id: "p1",
    title: "Frontend Project Layout",
    short: "Interactive responsive presentation interface screen.",
    long: "A modern responsive dashboard layout built with clean architectural patterns, high performance, and smooth CSS animations.",
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    url: "https://orktechs.com/",
  },
  {
    id: "p2",
    title: "E-Commerce App",
    short: "Full-stack store interface with cart & checkout workflow.",
    long: "Full-stack store interface with cart & checkout workflow.",
    tags: [],
    url: "https://www.sunnahlegal.nl/",
  },
  {
    id: "p3",
    title: "Mobile Dashboard",
    short: "Analytics viewer optimized for tablet and mobile viewports.",
    long: "Analytics viewer optimized for tablet and mobile viewports.",
    tags: [],
    url: "https://app.edulanza.com/login",
  },
  {
    id: "p4",
    title: "SaaS Web Application",
    short: "Subscription management UI with dynamic data tables.",
    long: "Subscription management UI with dynamic data tables.",
    tags: [],
    url: "https://code-with-hassan-2.netlify.app/",
  },
  {
    id: "p5",
    title: "SaaS Web Application",
    short: "Subscription management UI with dynamic data tables.",
    long: "Subscription management UI with dynamic data tables.",
    tags: [],
    url: "https://remarkable-speculoos-c9e9c0.netlify.app/",
  },
  {
    id: "p6",
    title: "SaaS Web Application",
    short: "Subscription management UI with dynamic data tables.",
    long: "Subscription management UI with dynamic data tables.",
    tags: [],
    url: "https://switzerlanddiaries.com/",
  },
];

/* ───────────── /frontend and /fullstack pages (from your two HTML files) ───────────── */

export type ShowcaseItem = {
  title: string;
  description: string;
  badge: string;
  kind?: string;
  icon: "layout" | "bag" | "mobile" | "server" | "data";
  tags: string[];
  meta?: { label: string; value: string }[];
  live?: string;
  repo?: string;
};

export const frontendItems: ShowcaseItem[] = [
  {
    title: "Interactive SaaS Dashboard Layout",
    description:
      "High-performance responsive dashboard with dark mode support, animated sidebar toggles, and data tables.",
    badge: "UI Component",
    icon: "layout",
    tags: ["Tailwind CSS", "JavaScript", "Chart.js"],
  },
  {
    title: "Modern E-Commerce Storefront",
    description:
      "Sleek product showcase with dynamic cart preview drawer, filtering modals, and interactive gallery.",
    badge: "E-Commerce",
    icon: "bag",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Fintech Mobile Web Interface",
    description:
      "Touch-optimized banking application UI focused on micro-interactions, swipe navigation, and clear analytics.",
    badge: "Mobile Web",
    icon: "mobile",
    tags: ["HTML5 / CSS3", "Vanilla JS"],
  },
];

export const fullstackItems: ShowcaseItem[] = [
  {
    title: "Real-Time Team Collaboration Suite",
    description:
      "Full-stack web application with WebSocket implementation for instant messaging, JWT user authentication, role-based access control, and PostgreSQL data persistence.",
    badge: "Node.js & React",
    kind: "Production App",
    icon: "server",
    tags: ["Node.js", "Express", "PostgreSQL", "Socket.io", "Tailwind CSS"],
    meta: [
      { label: "Status", value: "Deployed" },
      { label: "API", value: "REST / JSON" },
    ],
  },
  {
    title: "Automated Inventory Management System",
    description:
      "Enterprise resource tracking tool featuring automatic stock alerts, PDF invoice generation, Stripe payment gateway integration, and analytical reporting.",
    badge: "MERN Stack",
    kind: "SaaS Platform",
    icon: "data",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    meta: [
      { label: "Status", value: "Deployed" },
      { label: "DB", value: "MongoDB" },
    ],
  },
];
