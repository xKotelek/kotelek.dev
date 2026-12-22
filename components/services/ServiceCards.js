import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SERVICE_ICONS } from "@/components/services/icons";
import TechChip from "@/components/TechChip";
import { SERVICE_UI } from "@/lib/services";
import { resolveTech } from "@/lib/tech";

function spanClass(i, count) {
  const wide = i >= 3 ? "lg:col-span-3" : "lg:col-span-2";
  const lastOdd = i === count - 1 && count % 2 === 1 ? "sm:col-span-2" : "";
  return `${lastOdd} ${wide}`;
}

export default function ServiceCards({ services, lang, compact = false }) {
  const ui = SERVICE_UI[lang];

  if (compact) {
    return (
      <Stagger as="ul" stagger={0.04} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = SERVICE_ICONS[service.slug];
          const copy = service[lang];
          return (
            <StaggerItem as="li" key={service.slug}>
              <Link
                href={copy.path}
                className="group panel flex items-center gap-4 px-5 py-4 transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(164_107_255/0.4)]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-accent-soft ring-1 ring-white/10">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex-1 text-[15px] font-medium">{copy.title}</span>
                <ArrowRight className="btn-arrow size-4 text-subtle" aria-hidden="true" />
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    );
  }

  return (
    <Stagger as="ul" stagger={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {services.map((service, i) => {
        const Icon = SERVICE_ICONS[service.slug];
        const copy = service[lang];
        return (
          <StaggerItem as="li" key={service.slug} className={spanClass(i, services.length)}>
            <Link
              href={copy.path}
              className="group panel flex h-full flex-col p-6 transition-shadow hover:shadow-[inset_0_0_0_1px_rgb(164_107_255/0.4)] sm:p-7"
            >
              <span className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-white/[0.04] text-accent-soft ring-1 ring-white/10">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3 className="mt-6 text-[20px] font-semibold tracking-tight">{copy.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.summary}</p>
              <span className="mt-5 flex flex-wrap gap-1.5" aria-hidden="true">
                {service.tech
                  .filter((id) => resolveTech(id))
                  .slice(0, 4)
                  .map((id) => (
                    <TechChip key={id} id={id} size="sm" />
                  ))}
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-accent-soft">
                {ui.learnMore}
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
