import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import DrawLine from "@/components/motion/DrawLine";
import Magnetic from "@/components/motion/Magnetic";
import MaskText from "@/components/motion/MaskText";
import { SITE } from "@/lib/site";

export default function ContactCTA() {
  return (
    <section className="page-container pb-24 pt-8 sm:pb-32">
      <Reveal className="panel relative isolate overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_120%,rgb(139_77_255/0.22),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />
        <p className="eyebrow justify-center">
          <DrawLine delay={0.19} />
          Contact
        </p>
        <MaskText
          as="h2"
          text="Have a project in mind?"
          delay={0.12}
          className="text-heading mx-auto mt-5 max-w-2xl pb-1"
          wordClassName="text-gradient"
        />
        <p className="text-lead mx-auto mt-4 max-w-lg">
          Tell me what you&apos;re building, and I&apos;ll get back to you by email.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start a conversation
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${SITE.email}`} className="btn btn-secondary btn-lg">
              {SITE.email}
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
