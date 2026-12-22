import TechChip from "@/components/TechChip";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { resolveTech } from "@/lib/tech";

export default function TechList({ items, label, delay = 0, className = "" }) {
  return (
    <Stagger as="ul" delay={delay} className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((id) => (
        <StaggerItem as="li" key={id}>
          {resolveTech(id) ? (
            <TechChip id={id} interactive />
          ) : (
            <span className="tech-chip">
              <span className="tech-chip-dot" aria-hidden="true" />
              <span>{id}</span>
            </span>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
