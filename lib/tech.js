export const TECH = {
  html: { label: "HTML", icon: "/icons/html.svg" },
  css: { label: "CSS", icon: "/icons/css.svg" },
  javascript: { label: "JavaScript", icon: "/icons/js.svg" },
  tailwind: { label: "Tailwind CSS", icon: "/icons/tailwind.svg" },
  nextjs: { label: "Next.js", icon: "/icons/nextjs.svg" },
  php: { label: "PHP", icon: "/icons/php.svg" },
  python: { label: "Python", icon: "/icons/python.svg" },
  java: { label: "Java", icon: "/icons/java.svg" },
  postgresql: { label: "PostgreSQL", icon: "/icons/postgresql.svg", scale: 1.3 },
  prisma: { label: "Prisma", icon: "/icons/prisma.svg", scale: 1.3 },
  stripe: { label: "Stripe", icon: "/icons/stripe.svg", scale: 1.3 },
  swift: { label: "Swift", icon: "/icons/swift.svg" },
  kotlin: { label: "Kotlin", icon: "/icons/kotlin.svg", scale: 0.9 },
  threejs: { label: "Three.js", icon: "/icons/threejs.svg" },
  ios: { label: "iOS", icon: "/icons/apple.svg" },
  android: { label: "Android", icon: "/icons/android.svg" },
  react: { label: "React", icon: "/icons/react.svg" },
  nodejs: { label: "Node.js", icon: "/icons/nodejs.svg" },
  swiftui: { label: "SwiftUI", icon: "/icons/swiftui.svg" },
  discordjs: { label: "discord.js", icon: "/icons/discord.svg" },
  vercel: { label: "Vercel", icon: "/icons/vercel.svg" },
  cloudflare: { label: "Cloudflare R2", icon: "/icons/cloudflare.svg" },
  docker: { label: "Docker", icon: "/icons/docker.svg" },
  stripeConnect: { label: "Stripe Connect", icon: "/icons/stripe.svg", scale: 1.3 },
  stripeBilling: { label: "Stripe Billing", icon: "/icons/stripe.svg", scale: 1.3 },
};

const ALIASES = {
  React: "react",
  "Node.js": "nodejs",
  SwiftUI: "swiftui",
  "discord.js": "discordjs",
  Vercel: "vercel",
  "Cloudflare R2": "cloudflare",
  Docker: "docker",
  "Stripe Connect": "stripeConnect",
  "Stripe Billing": "stripeBilling",
  "Three.js": "threejs",
  Kotlin: "kotlin",
  Swift: "swift",
};

export const techId = (key) => (TECH[key] ? key : ALIASES[key]);

export const resolveTech = (key) => TECH[techId(key)];

export const STACK_GROUPS = [
  {
    title: "Frontend",
    note: "Interfaces and the web platform",
    items: ["html", "css", "javascript", "tailwind", "nextjs"],
  },
  {
    title: "Backend & data",
    note: "APIs, databases and payments",
    items: ["php", "python", "java", "postgresql", "prisma", "stripe"],
  },
  {
    title: "Mobile",
    note: "Apple and Android platforms",
    items: ["swift", "kotlin"],
  },
];
