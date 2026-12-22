import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export default function ProcessSteps({ steps }) {
  return (
    <Stagger as="ol" stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, i) => (
        <StaggerItem
          as="li"
          key={step.title}
          className={`panel flex flex-col p-6 ${i === steps.length - 1 && steps.length % 2 === 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
        >
          <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-[17px] font-semibold tracking-tight">{step.title}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
