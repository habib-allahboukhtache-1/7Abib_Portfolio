import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { kolag, recognition, site } from "@content/site";
import { RecognitionPhoto } from "@/components/recognition-photo";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "KOLAG — Ideathon Winner",
  description:
    "KOLAG: a first-place team concept from the December 2026 ideathon — a proposed answer to a university-related problem, now exploring the ENSIA incubator.",
  alternates: { canonical: "/kolag" },
  openGraph: {
    title: `KOLAG — ${site.name}`,
    description:
      "First-place team winner at the December 2026 ideathon. A proposed campus solution, presented and pitched — now exploring the ENSIA incubator.",
    type: "article",
  },
};

export default function KolagPage() {
  return (
    <article className="pt-10 md:pt-14">
      <div className="edge">
        <Reveal>
          <Link
            href="/#recognition"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
            Recognition
          </Link>
        </Reveal>

        {/* Introduction */}
        <header className="mt-10 grid gap-10 border-b border-line pb-12 md:mt-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Reveal delay={0.04}>
              <SectionLabel>{kolag.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display mt-6 text-[clamp(3.4rem,9vw,7rem)] leading-[0.92] tracking-[0.01em] text-ink">
                {kolag.name}
              </h1>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-[44ch] font-serif text-[clamp(1.2rem,2vw,1.5rem)] italic leading-[1.45] tracking-[-0.01em] text-ink/85">
                {kolag.tagline}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:border-t-0 lg:pt-0">
              {kolag.facts.map((fact) => (
                <div key={fact.term}>
                  <dt className="eyebrow text-[8.5px] text-bronze">
                    {fact.term}
                  </dt>
                  <dd className="mt-2 text-[13px] leading-snug text-ink-soft">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[36ch] text-[11.5px] leading-[1.7] text-muted/80">
              Organizer: {recognition.organizer}. KOLAG is a concept and a
              winning pitch at this stage — not yet an incubated company,
              and this page will keep saying so plainly.
            </p>
          </Reveal>
        </header>

        <Reveal delay={0.1} className="mt-10 md:mt-12">
          <p className="mx-auto max-w-[46rem] text-[15px] leading-[1.85] text-ink-soft/90">
            {kolag.intro}
          </p>
        </Reveal>

        {/* Photographs — aligned pair, shared baseline */}
        <div className="mx-auto mt-12 grid max-w-[62rem] items-start gap-8 md:mt-16 md:grid-cols-2 md:gap-10">
          <Reveal>
            <RecognitionPhoto
              src={recognition.photos[0].src}
              alt={recognition.photos[0].alt}
              caption="The pitch — December 2026"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <RecognitionPhoto
              src={recognition.photos[1].src}
              alt={recognition.photos[1].alt}
              caption="The team — ideathon winners"
            />
          </Reveal>
        </div>
        <p className="mx-auto mt-4 max-w-[62rem] text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
          Drop event photographs at public/images/kolag-pitch.jpg &amp;
          kolag-team.jpg
        </p>

        {/* Concept visuals from the pitch materials */}
        <Reveal delay={0.08} className="mx-auto mt-16 max-w-[62rem] md:mt-20">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 bg-bronze/70" />
            <span className="eyebrow text-muted">
              From the pitch — concept visuals
            </span>
          </div>
          <p className="mt-5 max-w-[52ch] text-[13.5px] leading-[1.75] text-muted">
            These screens were prepared for the presentation: a dashboard
            that gathers campus life in one place, verified housing near
            ENSIA, campus mapping, and student startup support. They are
            design concepts for the proposal — not screenshots of a
            launched product.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {[
              {
                src: "/images/kolag/cover_dashboard.png",
                alt: "KOLAG concept dashboard — quick access to housing, learning, jobs, and clubs",
                label: "Dashboard",
              },
              {
                src: "/images/kolag/01_housing.png",
                alt: "KOLAG concept screen for verified student housing near ENSIA",
                label: "Smart housing",
              },
              {
                src: "/images/kolag/04_map.png",
                alt: "KOLAG concept campus map screen",
                label: "Campus map",
              },
              {
                src: "/images/kolag/11_startup.png",
                alt: "KOLAG concept screen supporting student startups",
                label: "Student startups",
              },
            ].map((visual, visualIndex) => (
              <figure
                key={visual.src}
                className={visualIndex % 2 === 1 ? "lg:mt-10" : undefined}
              >
                <div className="group relative aspect-[27/57] w-full overflow-hidden rounded-[10px] border border-line bg-surface">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    sizes="(min-width: 1024px) 240px, 46vw"
                    className="object-cover object-top transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
                  {visual.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        {/* Story sections */}
        <div className="mx-auto mt-16 max-w-[46rem] pb-4 md:mt-20">
          {kolag.sections.map((section, sectionIndex) => (
            <Reveal
              key={section.title}
              delay={0.04}
              className="border-t border-line py-10 first:border-t-0 first:pt-2 md:py-12"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-[10px] tabular-nums tracking-[0.1em] text-bronze">
                  0{sectionIndex + 1}
                </span>
                <h2 className="display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-ink">
                  {section.title}
                </h2>
              </div>
              <p className="mt-5 pl-0 text-[14.5px] leading-[1.85] text-muted sm:pl-10">
                {section.body}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.08}>
            <blockquote className="border-l border-bronze py-1 pl-6 font-serif text-[clamp(1.3rem,2.2vw,1.6rem)] italic leading-[1.5] text-ink/85 sm:ml-10">
              A university problem, a team, a pitch — and first place in
              December 2026. The rest is still being written.
            </blockquote>
          </Reveal>
        </div>

        <div className="border-t border-line">
          <div className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between md:py-12">
            <p className="max-w-[38ch] text-[12.5px] leading-[1.7] text-muted">
              Back to the work this team member builds week to week.
            </p>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2.5 text-[13px] font-medium text-ink transition-colors hover:text-bronze"
            >
              <span className="link-line">See selected work</span>
              <ArrowRight className="size-[14px] text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-bronze" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
