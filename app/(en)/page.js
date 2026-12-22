import HomePage from "@/components/home/HomePage";
import { pageMetadata, SITE } from "@/lib/site";

const TITLE = "Freelance Full-Stack Developer, Next.js & Stripe";

export const metadata = {
  ...pageMetadata({
    title: TITLE,
    description:
      "xKotelek is a freelance frontend and backend developer building websites for businesses, web apps, online stores and Stripe payments with Next.js.",
    path: "/",
  }),
  title: { absolute: `${TITLE} · ${SITE.author}` },
};

export default function Home() {
  return <HomePage lang="en" />;
}
