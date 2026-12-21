import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SkillsOrbit from "@/components/SkillsOrbit";
import SocialIcon from "@/components/SocialIcon";
import Magnetic from "@/components/motion/Magnetic";
import Parallax from "@/components/motion/Parallax";
import { SOCIALS } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-24 sm:pb-24 sm:pt-40 lg:pt-44">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />

      <div className="page-container grid items-center gap-2 sm:gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <Parallax distance={70} fade className="flex flex-col items-start">
          <Link href="/contact" className="status-pill enter group" style={{ "--d": "50ms" }}>
            <span className="status-dot" aria-hidden="true" />
            Open to new projects
            <ArrowRight className="btn-arrow size-3.5" aria-hidden="true" />
          </Link>

          <h1 className="mt-7">
            <span className="line-mask pb-2">
              <span className="text-display text-gradient" style={{ "--d": "90ms" }}>
                <span className="text-accent-gradient">x</span>Kotelek
              </span>
            </span>
            <span className="line-mask mt-2">
              <span
                className="text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium leading-tight tracking-[-0.035em] text-muted"
                style={{ "--d": "160ms" }}
              >
                Frontend &amp; Backend Developer
              </span>
            </span>
          </h1>

          <p className="text-lead enter mt-6 max-w-[34rem]" style={{ "--d": "225ms" }}>
            I design and build web products end to end: interfaces that feel fast and considered,
            and the APIs, databases and payments that keep them running.
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "290ms" }}>
            <Magnetic>
              <Link href="/projects" className="btn btn-primary btn-lg">
                View projects
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/contact" className="btn btn-secondary btn-lg">
                Get in touch
              </Link>
            </Magnetic>
          </div>

          <ul className="enter mt-10 flex items-center gap-2" style={{ "--d": "350ms" }} aria-label="Social links">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="icon-btn"
                >
                  <SocialIcon name={social.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </Parallax>

        <Parallax distance={30} className="order-first flex justify-center lg:order-none lg:justify-end">
          <div className="enter" style={{ "--d": "190ms" }}>
            <SkillsOrbit />
          </div>
        </Parallax>
      </div>
    </section>
  );
}
