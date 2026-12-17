import { approach } from "@content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

/**
 * Engineering approach as an editorial sequence — numbered rows with
 * generous leading, not dashboard cards.
 */
export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-line py-20 md:py-24 lg:py-28"
    >
      <div className="edge">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Reveal>
              <SectionLabel>Engineering approach</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="approach-heading"
                className="display mt-5 text-[clamp(2.1rem,4.4vw,3.2rem)] leading-[1.02] text-ink"
              >
                How I <span className="italic">build.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="md:pb-1.5">
            <p className="max-w-[36ch] text-[13.5px] leading-[1.7] text-muted md:ml-auto">
              Four moves, in order, on every project worth doing — from a
              local AI tool to a judge that runs other people&apos;s code.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 border-t border-line md:mt-16">
          {approach.map((step) => (
            <RevealItem key={step.index}>
              <div className="group grid gap-3 border-b border-line py-7 transition-colors duration-500 hover:bg-canvas-raised/60 md:grid-cols-[5rem_13rem_1fr] md:items-baseline md:gap-8 md:px-4 md:py-8">
                <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-bronze">
                  {step.index}
                </span>
                <h3 className="display text-[clamp(1.55rem,2.6vw,2.1rem)] leading-none tracking-[0.01em] text-ink uppercase">
                  {step.title}
                </h3>
                <p className="max-w-[52ch] text-[13.5px] leading-[1.75] text-muted">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
