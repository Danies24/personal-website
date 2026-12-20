export const links = {
  email: "mailto:daniesm.work@gmail.com",
  github: "https://github.com/Danies24",
  linkedin: "https://www.linkedin.com/in/danies-sdm/",
  whatsapp: "https://wa.me/918248365737",
  resume: "/Resume.pdf",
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
  title: string;
  /** What the customer would say when they get in touch. */
  problem: string;
  solution: string;
  price: string;
}

export interface ServiceBranch {
  name: string;
  summary: string;
  tone: "lime" | "marigold" | "paper";
  /** Ordered from the biggest job to the smallest. */
  services: Service[];
}

export const serviceTree: ServiceBranch[] = [
  {
    name: "Apps",
    summary: "Android & iOS, one codebase",
    tone: "lime",
    services: [
      {
        title: "Full app development",
        problem: "I have an idea, but no app and no tech team.",
        solution: "I take it from first sketch to the Play Store and App Store.",
        price: "from $900 · ₹75k",
      },
      {
        title: "App front end",
        problem: "My backend is ready. I need the app on top of it.",
        solution: "I build the screens, connect your APIs and test on real phones.",
        price: "from $450 · ₹35k",
      },
      {
        title: "One app module",
        problem: "My app works, but it's missing a feature.",
        solution: "I add just that part: login, payments, notifications or NFC.",
        price: "from $150 · ₹12k",
      },
      {
        title: "App support",
        problem: "My app is built. Nobody is looking after it.",
        solution: "I handle the fixes, updates and store releases each month.",
        price: "from $80/mo · ₹6k/mo",
      },
    ],
  },
  {
    name: "Websites",
    summary: "Business sites & online stores",
    tone: "marigold",
    services: [
      {
        title: "Online store, start to finish",
        problem: "I sell on calls and chats. I want customers to order online.",
        solution: "I build the catalogue, cart, checkout and order tracking.",
        price: "from $450 · ₹35k",
      },
      {
        title: "Full business website",
        problem: "People search for my business and find nothing.",
        solution: "I design, build and launch a fast site on your own domain.",
        price: "from $200 · ₹15k",
      },
      {
        title: "One website module",
        problem: "My site is fine. I only need one more thing on it.",
        solution: "I add it without a rebuild: booking, payments or an admin page.",
        price: "from $100 · ₹8k",
      },
      {
        title: "Website support",
        problem: "My website is already developed. I only want support.",
        solution: "I keep it updated, backed up and working each month.",
        price: "from $40/mo · ₹3k/mo",
      },
    ],
  },
  {
    name: "Quick help",
    summary: "Small jobs, no big project",
    tone: "paper",
    services: [
      {
        title: "5 hours of work",
        problem: "I have a short list of things that never get done.",
        solution: "You pick the priorities, I work through them in order.",
        price: "$70 · ₹5k",
      },
      {
        title: "UI → code",
        problem: "I have a Figma design. I need it as a real page.",
        solution: "I turn it into clean, responsive React or React Native.",
        price: "from $50/page · ₹4k",
      },
      {
        title: "One bug fix",
        problem: "Something broke and I can't find out why.",
        solution: "I find the cause, fix it and tell you what happened.",
        price: "from $25 · ₹1.5k",
      },
    ],
  },
];

export const whatsappAbout = (service: string) =>
  `${links.whatsapp}?text=${encodeURIComponent(`Hi Danies, I need help with: ${service}`)}`;

export const steps = [
  { title: "Tell me the problem", text: "In your own words. No technical brief needed." },
  { title: "Get the right-size fix", text: "I suggest the smallest job that solves it, with a price." },
  { title: "See it working", text: "You check it as I build, and we launch when you're happy." },
];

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
