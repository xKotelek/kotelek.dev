import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import FeaturedWork from "@/components/home/FeaturedWork";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import ContactCTA from "@/components/ContactCTA";

export default function HomePage({ lang = "en" }) {
  return (
    <>
      <Hero lang={lang} />
      <TechMarquee lang={lang} />
      <FeaturedWork lang={lang} />
      <Services lang={lang} />
      <About lang={lang} />
      <ContactCTA lang={lang} />
    </>
  );
}
