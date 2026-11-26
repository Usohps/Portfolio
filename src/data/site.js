import resumeUrl from "../assets/my Resume.pdf";
import { projects } from "./projects";

// Everything personal lives here so copy can be edited in one place.
export const profile = {
  brand: "COZYDEV",
  firstName: "Princewill",
  lastName: "Samuel",
  role: "Software Developer",
  location: "Abuja, Nigeria",
  email: "usohps@gmail.com",
  resumeUrl,
  resumeFileName: "Princewill-Samuel-Resume.pdf",
  availability: "Open to full-time roles and contract work",
  pitch:
    "I build the interfaces people use to move money, manage their health and run their business.",
  intro:
    "Software developer with 5+ years shipping production web and mobile frontends in React, Vue and Tailwind CSS, including fintech products like Myaza, VistaPay and Verifrica.",
};

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/Usohps" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/princewill-usoh-526912211/",
  },
  { name: "Medium", icon: "medium", url: "https://medium.com/@usohps" },
  { name: "Email", icon: "mail", url: "mailto:usohps@gmail.com" },
];

// "What I bring" — each one points at the projects that prove it.
export const services = [
  {
    title: "Fintech and payments frontends",
    text: "Wallets, transfers, cards, bill payments and bank connectivity: flows where every state, error and edge case has to be right.",
    proof: ["myaza", "vistapay-web", "verifrica"],
  },
  {
    title: "Dashboards and data-heavy UI",
    text: "Charts, tables and account views that make dense data quick to read and easy to act on.",
    proof: ["healthbook-web", "verifrica"],
  },
  {
    title: "Responsive product and marketing sites",
    text: "Fast, accessible sites that hold up on a small phone, a wide desktop and everything between.",
    proof: ["turbomedics", "children-ngo", "healthbook-mobile"],
  },
  {
    title: "Full-stack when it's needed",
    text: "When a product needs a backend too, I build it with Node.js, Express and MongoDB and ship the whole thing.",
    proof: ["ourhaven"],
  },
];

export const stack = [
  {
    group: "Frontend",
    items: ["React", "Vue.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    group: "Workflow",
    items: ["Git & GitHub", "Vercel", "Responsive design", "Performance"],
  },
];

export const articles = [
  {
    title: "The Importance of Proper File Structure in Development",
    topic: "Architecture",
    url: "https://medium.com/@usohps/the-importance-of-proper-file-structure-in-programming-421de3af2794",
  },
  {
    title: "Developing a Programmer's Mindset",
    topic: "Mindset",
    url: "https://medium.com/@usohps/developing-a-programmers-mindset-how-to-think-like-a-programmer-d8a3befc56ef",
  },
  {
    title: "Troubleshooting Routing Challenge with ReactJS Hosted on Vercel",
    topic: "Debugging",
    url: "https://medium.com/@usohps/troubleshooting-routing-challenge-at-production-environment-which-prompts-a-404-error-page-on-37d856b2cf75",
  },
  {
    title: "How to Achieve Scalability and Efficiency in Websites",
    topic: "Performance",
    url: "https://medium.com/@usohps/how-to-achieve-a-scalable-and-efficient-website-fb7933508a30",
  },
  {
    title: "The Benefits of Responsive Design to Company Growth",
    topic: "Responsive design",
    url: "https://medium.com/@usohps/responsive-design-its-importance-and-contribution-to-company-s-growth-9a9fae992c28",
  },
];

export const mediumUrl = "https://medium.com/@usohps";

// Derived from real data so the numbers never drift from the content.
const liveProducts = (list) => new Set(list.map((p) => p.url)).size;

/** 510000 → "510k+", 10000 → "10k+" */
const compact = (n) =>
  n >= 1_000_000
    ? `${+(n / 1_000_000).toFixed(1)}M+`
    : n >= 1000
      ? `${Math.floor(n / 1000)}k+`
      : `${n}+`;

export const totalUsers = projects.reduce((sum, p) => sum + (p.users || 0), 0);

export const stats = [
  ...(totalUsers > 0
    ? [{ value: compact(totalUsers), label: "Users on products I've worked on", highlight: true }]
    : []),
  { value: "5+", label: "Years shipping production UI" },
  { value: String(liveProducts(projects)), label: "Products shipped" },
  {
    value: String(liveProducts(projects.filter((p) => p.domain === "fintech"))),
    label: "Fintech platforms",
  },
];
