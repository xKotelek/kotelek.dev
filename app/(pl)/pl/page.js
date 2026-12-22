import HomePage from "@/components/home/HomePage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Programista freelancer, strony i aplikacje webowe",
  description:
    "xKotelek, programista freelancer. Tworzę strony internetowe dla firm, aplikacje webowe, sklepy internetowe i płatności Stripe w Next.js i React.",
  path: "/pl",
  lang: "pl",
});

export default function HomePl() {
  return <HomePage lang="pl" />;
}
