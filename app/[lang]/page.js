import HomePage from "@/components/home/HomePage";
import { pageMetadata, SITE } from "@/lib/site";

function homeMetadata(options) {
  return { ...pageMetadata(options), title: { absolute: `${options.title} · ${SITE.author}` } };
}

const META = {
  en: homeMetadata({
    title: "Freelance Frontend & Backend Developer, Next.js & Stripe",
    description:
      "xKotelek is a freelance frontend and backend developer building websites for businesses, web apps, online stores and Stripe payments with Next.js.",
    path: "/",
  }),
  pl: homeMetadata({
    title: "Programista frontend i backend, strony i aplikacje webowe",
    description:
      "xKotelek, programista freelancer. Tworzę strony internetowe dla firm, aplikacje webowe, sklepy internetowe i płatności Stripe w Next.js i React.",
    path: "/pl",
    lang: "pl",
  }),
};

export async function generateMetadata({ params }) {
  return META[(await params).lang];
}

export default async function Home({ params }) {
  return <HomePage lang={(await params).lang} />;
}
