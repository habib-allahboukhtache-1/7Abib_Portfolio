import { journey } from "@content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

/** Compact education & milestones timeline. */
export function Journey() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="border-t border-line py-16 md:py-20 lg:py-24"
    >
      <div className="edge">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Reveal>
              <SectionLabel>Education &amp; journey</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="journey-heading"
                className="display mt-5 text-[clamp(1.9rem,3.8vw,2.8rem)] leading-[1.02] text-ink"
              >
                The road <span className="italic">so far.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <span className="eyebrow text-[9px] text-muted/60">
              ENSIA — Algeria
            </span>
          </Reveal>
        </div>

        <RevealGroup
          className="relative mt-11 grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          stagger={0.1}
        >
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block"
          />
          {journey.map((milestone) => (
            <RevealItem key={`${milestone.period}-${milestone.title}`}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 size-[9px] rounded-full border border-bronze bg-canvas"
                />
                <p className="pl-5 font-mono text-[10px] uppercase tracking-[0.18em] text-bronze lg:pl-0 lg:pt-5">
                  {milestone.period}
                </p>
                <h3 className="mt-2.5 font-serif text-[1.3rem] leading-tight tracking-[-0.01em] text-ink lg:mt-3">
                  {milestone.title}
                </h3>
                <p className="mt-2 max-w-[30ch] text-[12.5px] leading-[1.7] text-muted">
                  {milestone.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
