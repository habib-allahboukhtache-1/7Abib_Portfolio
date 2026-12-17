import Link from "next/link";
import { about } from "@content/site";
import { Portrait } from "@/components/portrait";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight, Sparkle } from "@/components/ui/icons";

/**
 * About — portrait arch beside a concise, honest biography.
 * Skills live in their own section below (see sections/skills.tsx).
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-28 border-t border-line py-20 md:py-24 lg:py-28"
    >
      <div className="edge">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 xl:gap-20">
          {/* Portrait — replace public/images/portrait.jpg */}
          <Reveal className="relative">
            <div className="relative mx-auto w-full max-w-[19rem] lg:mx-0 lg:max-w-[21rem]">
              <Portrait sizes="(min-width: 1024px) 320px, 72vw" />

              <span
                aria-hidden="true"
                className="absolute -right-1 top-6 text-bronze"
              >
                <Sparkle className="size-5" />
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 80 40"
                fill="none"
                className="absolute -right-8 top-8 hidden w-16 text-bronze/50 sm:block"
              >
                <path
                  d="M1 1c14 2 34 8 44 18 6 6 12 12 20 14"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="mx-auto mt-5 flex max-w-[19rem] items-center justify-between lg:mx-0 lg:max-w-[21rem]">
              <span className="eyebrow text-[9px] text-muted/70">
                Habib Allah Boukhtache
              </span>
              <span className="eyebrow text-[9px] text-muted/70">
                ENSIA — 2nd year
              </span>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="max-w-[36rem]">
            <Reveal>
              <SectionLabel>{about.label}</SectionLabel>
            </Reveal>

            <Reveal delay={0.05}>
              <h2
                id="about-heading"
                className="display mt-6 text-[clamp(2.1rem,3.7vw,2.9rem)] leading-[1.05] text-ink"
              >
                {about.headingTop}
                <br />
                {about.headingMiddle}{" "}
                <span className="italic text-ink">{about.headingAccent}</span>
                <br />
                {about.headingBottom}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 text-[14.5px] leading-[1.72] text-ink-soft/95">
                {about.lead} I&apos;m interested in software engineering,
                artificial intelligence, and building useful digital
                products — in that order, and all at once.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-4 space-y-4 text-[13.5px] leading-[1.78] text-muted">
                {about.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-5">
                {[
                  ["School", "ENSIA"],
                  ["Studying", "AI Engineering"],
                  ["Based in", "Algeria"],
                ].map(([term, detail]) => (
                  <div key={term}>
                    <dt className="eyebrow text-[8.5px] text-muted/60">
                      {term}
                    </dt>
                    <dd className="mt-2 text-[12.5px] text-ink-soft">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                href={about.link.href}
                className="group mt-8 inline-flex items-center gap-2.5 text-[13px] font-medium text-ink transition-colors hover:text-bronze"
              >
                <span className="link-line">{about.link.label}</span>
                <ArrowRight className="size-[14px] text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-bronze" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
