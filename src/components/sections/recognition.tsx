import Link from "next/link";
import { recognition } from "@content/site";
import { RecognitionPhoto } from "@/components/recognition-photo";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight } from "@/components/ui/icons";

/**
 * Recognition & achievements — an editorial feature for the KOLAG
 * ideathon win, placed directly after Selected Work.
 */
export function Recognition() {
  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="scroll-mt-28 border-t border-line py-20 md:py-24 lg:py-28"
    >
      <div className="edge">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
          {/* Editorial copy */}
          <div className="min-w-0">
            <Reveal>
              <SectionLabel>{recognition.label}</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2
                id="recognition-heading"
                className="display mt-6 text-[clamp(2.4rem,5vw,4rem)] leading-[0.98] text-ink"
              >
                {recognition.headingTop}{" "}
                <span className="italic">{recognition.headingAccent}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 font-serif text-[clamp(1.25rem,2vw,1.55rem)] italic leading-[1.4] tracking-[-0.01em] text-ink/90">
                {recognition.title}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Project", recognition.project],
                  ["When", recognition.date],
                  ["Result", "First place"],
                  ["Organizer", recognition.organizer],
                ].map(([term, detail]) => (
                  <div key={term}>
                    <dt className="eyebrow text-[8.5px] text-bronze">
                      {term}
                    </dt>
                    <dd className="mt-2 text-[12.5px] leading-snug text-ink-soft">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 max-w-[52ch] space-y-4 text-[13.5px] leading-[1.8] text-muted">
                {recognition.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                href={recognition.link.href}
                className="group mt-8 inline-flex items-center gap-2.5 text-[13px] font-medium text-ink transition-colors hover:text-bronze"
              >
                <span className="link-line">{recognition.link.label}</span>
                <ArrowRight className="size-[14px] text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-bronze" />
              </Link>
            </Reveal>
          </div>

          {/* Photograph frames — offset print composition in flow:
              main frame right-aligned, team frame pulled up over its
              bottom-left corner with a percentage overlap, so the
              alignment holds at every width. */}
          <div className="relative min-w-0 lg:pt-6">
            {/* Offset outline exactly behind the main frame */}
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 aspect-[4/3] w-[86%] translate-x-3 translate-y-3 rounded-[4px] border border-bronze/35 lg:top-6 lg:translate-x-4 lg:translate-y-4"
            />
            <Reveal delay={0.1} className="relative ml-auto w-[86%]">
              <RecognitionPhoto
                src={recognition.photos[0].src}
                alt={recognition.photos[0].alt}
                caption="The pitch — December 2026"
                bare
                className="shadow-[0_28px_60px_-32px_rgba(37,37,34,0.45)]"
              />
            </Reveal>

            <Reveal delay={0.18} className="relative z-10 -mt-[16%] w-[54%]">
              <div className="rounded-[4px] border border-line bg-canvas-raised p-1.5 shadow-[0_32px_64px_-28px_rgba(37,37,34,0.5)]">
                <RecognitionPhoto
                  src={recognition.photos[1].src}
                  alt={recognition.photos[1].alt}
                  caption="The team — ideathon winners"
                  bare
                  sizes="(min-width: 1024px) 300px, 54vw"
                />
              </div>
            </Reveal>

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
              The pitch — Dec 2026 · The team — ideathon winners
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
