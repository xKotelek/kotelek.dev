import TechChip from "@/components/TechChip";
import LoopGate from "@/components/motion/LoopGate";
import { techId } from "@/lib/tech";

const ITEMS = [
  "nextjs",
  "react",
  "javascript",
  "tailwind",
  "threejs",
  "nodejs",
  "postgresql",
  "prisma",
  "stripe",
  "vercel",
  "cloudflare",
  "docker",
  "swift",
  "swiftui",
  "ios",
  "kotlin",
  "android",
  "discordjs",
  "html",
  "css",
  "php",
  "python",
  "java",
];

const COPY = {
  en: { label: "Technologies I work with" },
  pl: { label: "Technologie, z których korzystam" },
};

export default function TechMarquee({ lang = "en" }) {
  const t = COPY[lang] ?? COPY.en;
  const items = ITEMS.filter((id) => techId(id));

  const group = (copy) => (
    <ul className="marquee-group" aria-hidden={copy || undefined} aria-label={copy ? undefined : t.label}>
      {items.map((id) => (
        <li key={id}>
          <TechChip id={id} interactive />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={t.label} className="enter relative pb-6 pt-2 sm:pb-10" style={{ "--d": "420ms" }}>
      <LoopGate />
      <div className="marquee" style={{ "--marquee-duration": `${items.length * 3.2}s` }}>
        <div className="marquee-track">
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  );
}
