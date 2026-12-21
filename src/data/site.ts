export const links = {
  email: "mailto:daniesm.work@gmail.com",
  github: "https://github.com/Danies24",
  linkedin: "https://www.linkedin.com/in/danies-sdm/",
  instagram: "https://www.instagram.com/danies_sdm/",
  whatsapp: "https://wa.me/918248365737",
  phone: "tel:+918248365737",
  resume: "/Resume.pdf",
};

/** Photo shown in the About section. */
export const photo = {
  src: "/danies-sdm-web-app-developer-chennai.webp",
  alt: "Danies SDM, web and mobile app developer in Chennai, at his desk",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const marquee = [
  "React Native",
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind",
  "Firebase",
  "Node.js",
  "Play Store",
  "App Store",
];

export interface Service {
  name: string;
  summary: string;
  /** Starting price, shown large. */
  fromInr: string;
  fromUsd: string;
  /** Top of the range, shown small. */
  upToInr: string;
  upToUsd: string;
  /** Finishes the WhatsApp message "Hi Danies, I need ...". */
  ask: string;
  tone: "lime" | "marigold" | "paper";
}

export const services: Service[] = [
  {
    name: "Apps",
    summary: "Android & iOS apps",
    fromInr: "₹35K",
    fromUsd: "$450",
    upToInr: "₹2L",
    upToUsd: "$2,500",
    ask: "an app",
    tone: "lime",
  },
  {
    name: "Websites",
    summary: "Business sites & online stores",
    fromInr: "₹15K",
    fromUsd: "$200",
    upToInr: "₹80K",
    upToUsd: "$1,000",
    ask: "a website",
    tone: "marigold",
  },
  {
    name: "Quick help",
    summary: "Bug fixes, UI → code & small features",
    fromInr: "₹1.5K",
    fromUsd: "$25",
    upToInr: "₹12K",
    upToUsd: "$150",
    ask: "quick help with something",
    tone: "paper",
  },
];

export const whatsappAbout = (ask: string) =>
  `${links.whatsapp}?text=${encodeURIComponent(`Hi Danies, I need ${ask}.`)}`;

export const skills: Record<string, string[]> = {
  "Mobile development": [
    "React Native",
    "iOS Development",
    "Android Development",
    "Mobile Application Development",
  ],
  Frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "SCSS",
    "Tailwind",
    "Redux Toolkit",
    "Zustand",
  ],
  "Backend & APIs": ["Node.js", "Express.js", "MongoDB", "Firebase", "API Integration"],
  Analytics: ["CleverTap", "Adobe", "Google Analytics", "AppsFlyer", "Adjust"],
  "Tools & others": [
    "Git",
    "GitHub",
    "GitLab",
    "Jest",
    "Vite",
    "VS Code",
    "Cursor",
    "Vercel",
    "Jira",
    "Agile Development",
  ],
};
