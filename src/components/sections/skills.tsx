import { PlatformTools, SkillList } from "@/components/skill-list";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-28 border-t border-line py-20 md:py-24 lg:py-28"
    >
      <div className="edge">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Reveal>
              <SectionLabel>Skills &amp; toolkit</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="skills-heading"
                className="display mt-5 text-[clamp(2.1rem,4.4vw,3.2rem)] leading-[1.02] text-ink"
              >
                What I build <span className="italic">with.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="md:pb-1.5">
            <p className="max-w-[38ch] text-[13.5px] leading-[1.7] text-muted md:ml-auto">
              Eight groups, one rule: if it earns a place here, it has an
              icon you&apos;d recognise. Platforms and everyday tools sit
              below the fold of the grid, in their own clusters.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 md:mt-14">
          <SkillList />
        </Reveal>

        <Reveal delay={0.16} className="mt-14 border-t border-line pt-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-muted">Platforms &amp; tools</p>
              <h3 className="display mt-3 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight text-ink">
                Around the <span className="italic">work.</span>
              </h3>
            </div>
            <p className="max-w-[34ch] text-[12px] leading-[1.7] text-muted/85">
              Auth, email, AI platforms, design, and automation — the
              services good products lean on.
            </p>
          </div>
          <PlatformTools />
        </Reveal>
      </div>
    </section>
  );
}
