import SectionHeader from "@/components/SectionHeader";
import ShowcaseDemo from "@/components/services/showcase/ShowcaseDemo";
import { SERVICE_UI } from "@/lib/services";

export default function Showcase({ service, lang, index }) {
  const copy = service[lang].showcase;
  if (!copy) return null;
  const ui = SERVICE_UI[lang].demo;

  return (
    <section id="demo" aria-labelledby="showcase-title" className="page-container scroll-mt-24 py-14 sm:py-20">
      <SectionHeader id="showcase-title" index={index} eyebrow={ui.eyebrow} title={copy.title} description={copy.description} />
      <div className="mt-10">
        <ShowcaseDemo slug={service.slug} copy={copy} ui={ui} />
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-subtle">{copy.note}</p>
    </section>
  );
}
