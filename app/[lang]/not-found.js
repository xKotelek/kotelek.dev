import NotFoundView from "@/app/_components/NotFoundView";

export const NOT_FOUND_META = {
  en: {
    title: "Page not found",
    description:
      "This page does not exist or has moved. Go back to the home page, browse the projects or get in touch.",
  },
  pl: {
    title: "Nie znaleziono strony",
    description:
      "Ta strona nie istnieje albo zmieniła adres. Wróć na stronę główną, zobacz projekty albo napisz do mnie.",
  },
};

export async function generateMetadata({ params }) {
  const lang = (await params)?.lang === "pl" ? "pl" : "en";
  return {
    ...NOT_FOUND_META[lang],
    alternates: { canonical: null },
    openGraph: null,
    twitter: null,
  };
}

export default function NotFound() {
  return <NotFoundView />;
}
