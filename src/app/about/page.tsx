import type { Metadata } from "next";
import Link from "next/link";
import { about, principles, site } from "@content/site";
import { Portrait } from "@/components/portrait";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PlatformTools, SkillList } from "@/components/skill-list";
import { Contact } from "@/components/sections/contact";
import { ArrowLeft, Sparkle } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-10 md:pt-14">
      <section className="edge pb-14 md:pb-20">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
            Home
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
          <div>
            <Reveal delay={0.04}>
              <SectionLabel>About</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.75rem,6.2vw,5rem)] leading-[0.98] text-ink">
                An ENSIA student with a passion for{" "}
                <span className="italic">AI</span> and software engineering.
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:pb-3">
            <p className="max-w-[34ch] text-[14px] leading-[1.7] text-muted">
              {about.lead} I like building software, exploring how AI systems
              work, and learning the craft of interfaces that feel considered
              rather than assembled.
            </p>
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-4">
              {[
                ["School", "ENSIA"],
                ["Year", "Second"],
                ["Based in", "Algeria"],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt className="eyebrow text-[8.5px] text-muted/60">
                    {term}
                  </dt>
                  <dd className="mt-2 text-[12px] text-ink-soft">{detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="edge pb-20 md:pb-28" aria-label="Biography">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative w-full max-w-[22rem]">
              {/* Replace public/images/portrait.jpg with your photograph */}
              <Portrait sizes="(min-width: 1024px) 340px, 80vw" />
              <Sparkle
                aria-hidden="true"
                className="absolute right-5 top-6 size-5 text-bronze"
              />
            </div>
            <div className="mt-5 flex w-full max-w-[22rem] items-center justify-between">
              <span className="eyebrow text-[9px] text-muted/70">
                Habib Allah Boukhtache
              </span>
              <span className="eyebrow text-[9px] text-muted/70">
                ENSIA — Algeria
              </span>
            </div>
          </Reveal>

          <div className="max-w-[38rem] lg:pt-4">
            <Reveal>
              <p className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.35] tracking-[-0.01em] text-ink">
                Most of what I know comes from building — small tools,
                full-stack products, and experiments that teach me something
                new.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="mt-8 space-y-5 border-t border-line pt-8 text-[13.5px] leading-[1.8] text-muted">
                <p>{about.longBody[0]}</p>
                <p>{about.longBody[1]}</p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 border-l border-bronze pl-6 font-serif text-[1.35rem] italic leading-[1.45] text-ink/85">
                The goal is not to add more. It is to make what remains feel
                inevitable.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className="border-t border-line py-20 md:py-24"
        aria-labelledby="principles-heading"
      >
        <div className="edge">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <SectionLabel>How I work</SectionLabel>
                <h2
                  id="principles-heading"
                  className="display mt-5 text-[clamp(2rem,3.6vw,2.9rem)] text-ink"
                >
                  Three <span className="italic">principles.</span>
                </h2>
              </div>
              <span className="eyebrow hidden text-[9px] text-muted/50 md:block">
                01 — 03
              </span>
            </div>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[2px] border border-line bg-line md:grid-cols-3">
            {principles.map((principle) => (
              <RevealItem
                key={principle.index}
                className="bg-canvas p-7 md:p-8"
              >
                <span className="font-mono text-[9px] tracking-[0.14em] text-bronze">
                  {principle.index}
                </span>
                <h3 className="mt-6 font-serif text-[1.5rem] leading-tight tracking-[-0.01em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[12.5px] leading-[1.75] text-muted">
                  {principle.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section
        className="border-t border-line py-20 md:py-24"
        aria-labelledby="toolkit-heading"
      >
        <div className="edge">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
            <Reveal>
              <SectionLabel>Skills &amp; toolkit</SectionLabel>
              <h2
                id="toolkit-heading"
                className="display mt-5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05] text-ink"
              >
                Tools I <span className="italic">reach for.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="md:pb-1.5">
              <p className="max-w-[36ch] text-[12.5px] leading-[1.7] text-muted md:ml-auto">
                Grouped by where they sit in the work — the languages,
                runtimes, and systems I use to build. Toolkit entries are
                day-to-day tools, not proficiency claims.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-12">
            <SkillList />
          </Reveal>
          <Reveal delay={0.16} className="mt-12 border-t border-line pt-10">
            <p className="eyebrow mb-7 text-muted">Platforms &amp; tools</p>
            <PlatformTools />
          </Reveal>
        </div>
      </section>

      <Contact />
    </div>
  );
}
