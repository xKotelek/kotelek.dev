import Reveal from "@/components/Reveal";
import DrawLine from "@/components/motion/DrawLine";
import MaskText from "@/components/motion/MaskText";

export default function SectionHeader({ index, eyebrow, title, description, action, id }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <Reveal>
          <p className="eyebrow">
            {index && <span className="eyebrow-index">{index}</span>}
            <DrawLine />
            {eyebrow}
          </p>
        </Reveal>
        <MaskText as="h2" id={id} text={title} className="text-heading mt-4 pb-1" wordClassName="text-gradient" />
        {description && (
          <Reveal delay={0.11}>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">{description}</p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.15} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
