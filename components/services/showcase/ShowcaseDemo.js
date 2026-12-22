"use client";
import dynamic from "next/dynamic";

const DEMOS = {
  websites: dynamic(() => import("@/components/services/showcase/WebsitesShowcase")),
  "web-applications": dynamic(() => import("@/components/services/showcase/WebAppShowcase")),
  "stripe-payments": dynamic(() => import("@/components/services/showcase/FlowShowcase")),
  ecommerce: dynamic(() => import("@/components/services/showcase/StoreShowcase")),
  "frontend-backend": dynamic(() => import("@/components/services/showcase/FlowShowcase")),
  "mobile-apps": dynamic(() => import("@/components/services/showcase/MobileShowcase")),
  "discord-bots": dynamic(() => import("@/components/services/showcase/DiscordShowcase")),
};

export default function ShowcaseDemo({ slug, copy, ui }) {
  const Demo = DEMOS[slug];
  return Demo ? <Demo copy={copy} ui={ui} /> : null;
}
