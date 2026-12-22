import Image from "next/image";

export default function BrowserFrame({
  shots,
  index = 0,
  domain,
  sizes,
  priority = false,
  decorative = false,
  fill = false,
  className = "",
}) {
  return (
    <div className={`browser-frame ${fill ? "flex h-full flex-col" : ""} ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-url">{domain}</span>
        <span className="w-[38px]" />
      </div>
      <div className={`relative overflow-hidden bg-surface-2 ${fill ? "min-h-0 flex-1" : "aspect-[16/10]"}`}>
        {shots.map((shot, i) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={decorative ? "" : shot.alt}
            fill
            unoptimized
            sizes={sizes}
            priority={priority && i === 0}
            draggable={false}
            aria-hidden={i !== index || undefined}
            className={`browser-shot object-cover object-top ${
              i === index ? "opacity-100" : "scale-[1.03] opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
