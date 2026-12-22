import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ServiceFaq({ items }) {
  return (
    <Reveal className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium leading-snug transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <Plus
              className="mt-0.5 size-5 shrink-0 text-subtle transition-transform duration-300 ease-in-out group-open:rotate-45 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-6 pr-8 text-[15px] leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </Reveal>
  );
}
