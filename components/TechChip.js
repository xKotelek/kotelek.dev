import Image from "next/image";
import { resolveTech } from "@/lib/tech";

export default function TechChip({ id, size = "md", interactive = false, as: Tag = "span" }) {
  const tech = resolveTech(id);
  if (!tech) return null;
  const px = size === "sm" ? 14 : 20;

  return (
    <Tag
      className={`tech-chip ${size === "sm" ? "tech-chip-sm" : ""} ${
        interactive ? "tech-chip-interactive" : ""
      }`}
    >
      {tech.icon ? (
        <Image
          src={tech.icon}
          alt=""
          width={px}
          height={px}
          className="tech-chip-icon"
          style={tech.scale ? { scale: tech.scale } : undefined}
        />
      ) : (
        <span className="tech-chip-dot" aria-hidden="true" />
      )}
      <span>{tech.label}</span>
    </Tag>
  );
}
