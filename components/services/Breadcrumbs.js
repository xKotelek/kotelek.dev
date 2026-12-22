import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items, label }) {
  return (
    <nav aria-label={label} className="enter" style={{ "--d": "0ms" }}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-subtle">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="size-3 opacity-60" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className="text-muted">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="link-underline transition-colors hover:text-fg">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
