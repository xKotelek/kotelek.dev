import { projectUi } from "@/components/projects/ui";

const STORES = [
  { key: "appStore", name: "App Store", platform: "iOS", icon: "/icons/apple.svg" },
  { key: "googlePlay", name: "Google Play", platform: "Android", icon: "/icons/googleplay.svg" },
];

export default function StoreButtons({ project, lang = "en", size = "md", className = "", itemClassName = "" }) {
  const t = projectUi(lang);
  const stores = STORES.filter((s) => project.stores?.[s.key]);
  if (!stores.length) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {stores.map((store) => (
        <a
          key={store.key}
          href={project.stores[store.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.store(project.name, store.name)}
          className={`store-btn ${size === "sm" ? "store-btn-sm" : ""} ${itemClassName}`}
        >
          <span aria-hidden="true" className="store-glyph" style={{ "--icon": `url(${store.icon})` }} />
          <span className="store-text">
            {size !== "sm" && <span className="store-kicker">{store.platform}</span>}
            <span className="store-name">{store.name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
