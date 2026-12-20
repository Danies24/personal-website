export interface ProjectScreen {
  src: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  /** "client" projects lead the page; "office" ones are full-time job work. */
  kind: "client" | "office";
  /** The customer problem the project solves, shown on client projects. */
  problem?: string;
  description: string;
  tech: string[];
  demo?: string;
  demoLabel?: string;
  image: string;
  screens: ProjectScreen[];
}

const screens = (folder: string, labels: string[]): ProjectScreen[] =>
  labels.map((label, i) => ({
    src: `/projects/${folder}/${String(i + 1).padStart(2, "0")}.webp`,
    label,
  }));

export const projects: Project[] = [
  {
    id: "herb-aurora",
    title: "Herb Aurora",
    kind: "client",
    problem: "A herbal skincare brand needed its own store to sell directly to customers.",
    description:
      "D2C e-commerce platform for natural Tamil herbal skincare, built and deployed end to end: catalogue, cart, OTP authentication, Razorpay payments and order tracking, plus domain, SSL and Vercel CI/CD.",
    tech: ["Next.js", "TypeScript", "Firebase", "MongoDB", "Razorpay"],
    demo: "https://www.herbaurora.in/",
    image: "/projects/herb-aurora/cover.webp",
    screens: screens("herb-aurora", [
      "Home",
      "Category",
      "Product list",
      "Product detail",
      "Cart",
      "Order summary",
      "Our story",
      "Track order",
    ]),
  },
  {
    id: "kolagalam",
    title: "Kolagalam",
    kind: "client",
    problem: "Cracker shops in Sivakasi needed one place where customers can browse and enquire.",
    description:
      "Online storefront for Sivakasi crackers that brings several shops into one catalogue. Customers browse by shop or category, build a cart and send an order enquiry, with light and dark themes and an admin panel for products and orders.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    demo: "https://kolagalam.vercel.app",
    image: "/projects/kolagalam/cover.webp",
    screens: screens("kolagalam", [
      "Home",
      "Categories",
      "Product list",
      "Product detail",
      "Cart",
      "Checkout",
      "Order success",
      "Home (dark)",
      "Product list (dark)",
      "Product detail (dark)",
      "Cart (dark)",
      "Order success (dark)",
    ]),
  },
  {
    id: "piab-connect",
    title: "Piab Connect",
    kind: "office",
    description:
      "Companion app for Piab's NFC-enabled industrial sensors, live on iOS and Android. Technicians hold the phone to a sensor to read its status, change its settings and open its manuals, with offline support and multiple languages. Led end-to-end delivery as the sole forward-deployed engineer, from client requirements to store releases.",
    tech: ["React Native", "Expo", "TypeScript", "NFC", "SQLite", "Azure Blob Storage"],
    demo: "https://play.google.com/store/apps/details?id=com.piab.piConnect",
    demoLabel: "Google Play",
    image: "/projects/piab-connect/cover.webp",
    screens: screens("piab-connect", ["Splash", "Scan a sensor", "Settings", "Languages"]),
  },
  {
    id: "abfrl-super-app",
    title: "ABFRL Super App",
    kind: "office",
    description:
      "Architected and scaled a multi-brand e-commerce Super App powering 8 apps and 1M+ users from a unified codebase, including Allen Solly, Louis Philippe, Van Heusen, Peter England, American Eagle and Reebok. Led the React Native upgrade from v68 to v78 and delivered CodePush OTA hot-fixes.",
    tech: ["React Native", "TypeScript", "Redux Toolkit", "Native Modules", "CodePush"],
    demo: "https://allensolly.abfrl.in/",
    image: "/projects/abfrl-super-app/cover.webp",
    screens: screens("abfrl-super-app", [
      "Allen Solly home",
      "Louis Philippe home",
      "Van Heusen home",
      "Peter England home",
      "American Eagle home",
      "Reebok home",
      "Category menu",
      "Product list",
      "Product detail",
      "Shopping bag",
      "Checkout login",
    ]),
  },
  {
    id: "abfrl-brand-apps",
    title: "ABFRL Brand Apps",
    kind: "office",
    description:
      "Maintained the Louis Philippe, Van Heusen and Peter England shopping apps, with 1M+ downloads. Delivered 12+ releases with zero store rejections and resolved 100+ production issues.",
    tech: ["React Native", "Redux", "Firebase", "Analytics SDKs", "CI/CD"],
    image: "/projects/abfrl-brand-apps/cover.webp",
    screens: screens("abfrl-brand-apps", [
      "Louis Philippe",
      "Louis Philippe looks",
      "Van Heusen",
      "Van Heusen categories",
      "Peter England",
      "Peter England product list",
    ]),
  },
];
