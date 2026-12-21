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
  threejs: { label: "Three.js" },
  ios: { label: "iOS" },
  android: { label: "Android" },
};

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
