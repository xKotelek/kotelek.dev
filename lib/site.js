export const SITE = {
  url: "https://www.kotelek.dev",
  name: "kotelek.dev",
  author: "xKotelek",
  role: "Frontend & Backend Developer",
  description:
    "xKotelek is a frontend and backend developer building web products like quickshop and quickpay, and websites for clients.",
  email: "contact@kotelek.dev",
  status: "https://status.kotelek.dev",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/xKotelek", icon: "github" },
  { label: "Discord", href: "https://discord.com/users/803159847641284640", icon: "discord" },
  { label: "YouTube", href: "https://youtube.com/@xKotelek", icon: "youtube" },
];

export function pageMetadata({ title, description, path }) {
  const fullTitle = title ? `${title} · ${SITE.author}` : `${SITE.author} · ${SITE.role}`;
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
