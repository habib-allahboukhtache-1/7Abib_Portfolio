"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "@content/site";
import { LineReveal, EASE } from "@/components/ui/reveal";
import { ArrowDown, ArrowRight } from "@/components/ui/icons";
import { HeroShowcase } from "@/components/sections/hero-showcase";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex flex-col overflow-hidden bg-canvas xl:block"
    >
      {/* Software product showcase */}
      <div className="relative order-2 w-full border-t border-line bg-[#141411] xl:absolute xl:inset-y-0 xl:right-0 xl:order-none xl:h-full xl:w-[53.5%] xl:border-l xl:border-t-0 2xl:w-[55%]">
        <HeroShowcase />

        {/* Vertical edition mark */}
        <div
          aria-hidden="true"
          className="absolute inset-y-10 right-5 z-20 hidden w-px bg-white/15 xl:block"
        >
          <span className="absolute left-0 top-0 h-24 w-px bg-bronze/60" />
          <span className="eyebrow absolute left-1/2 top-32 -translate-x-1/2 whitespace-nowrap text-[9.5px] tracking-[0.24em] text-[#f5f2eb]/45 [writing-mode:vertical-rl]">
            {hero.copyright}
          </span>
        </div>
      </div>

      {/* Decorative arc */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        fill="none"
        className="pointer-events-none absolute -top-[38%] left-[30%] hidden h-[125%] w-[74%] xl:block"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
      >
        <motion.circle
          cx="450"
          cy="450"
          r="448"
          stroke="currentColor"
          strokeOpacity="0.13"
          className="text-ink"
          initial={reduce ? undefined : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, delay: 0.7, ease: "easeInOut" }}
        />
      </motion.svg>

      {/* Content */}
      <div className="edge relative z-10 order-1 xl:flex xl:min-h-[calc(100svh-5rem)] xl:items-center">
        <div className="w-full pb-14 pt-11 sm:pt-14 xl:max-w-[min(39rem,43vw)] xl:py-16 xl:pr-8">
          <motion.div
            data-reveal=""
            className="flex items-center gap-4"
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            <span aria-hidden="true" className="h-px w-9 bg-bronze/80" />
            <p className="eyebrow text-[10px] text-muted sm:text-[10.5px]">
              {hero.meta.join(" / ")}
            </p>
          </motion.div>

          <h1 className="display mt-6 text-[clamp(2.95rem,8.3vw,5.4rem)] text-ink sm:mt-7 xl:text-[clamp(3.6rem,5.2vw,6.1rem)]">
            <LineReveal
              lines={[
                <span key="top">{hero.headlineTop}</span>,
                <span key="bottom" className="italic">
                  {hero.headlineBottom}
                </span>,
              ]}
              delay={0.24}
              stagger={0.12}
            />
          </h1>

          <motion.p
            data-reveal=""
            className="mt-7 text-[13px] font-medium tracking-[0.01em] text-ink sm:text-[13.5px] xl:mt-8"
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.66, ease: EASE }}
          >
            {hero.identity.split(". ").map((part, partIndex, parts) => (
              <span key={part}>
                {partIndex > 0 && (
                  <span aria-hidden="true" className="mx-1 text-bronze">
                    ·
                  </span>
                )}
                {part.replace(/\.$/, "")}
                {partIndex === parts.length - 1 && "."}
              </span>
            ))}
          </motion.p>

          <motion.p
            data-reveal=""
            className="mt-4 max-w-[32ch] text-[15px] leading-[1.62] tracking-[-0.005em] text-muted sm:max-w-[34ch] sm:text-[16.5px]"
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.78, ease: EASE }}
          >
            {hero.intro}
          </motion.p>

          <motion.div
            data-reveal=""
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 xl:mt-10"
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.84, ease: EASE }}
          >
            <Link
              href={hero.primaryCta.href}
              className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-[5px] bg-ink px-6 text-[13px] font-medium tracking-[-0.005em] text-canvas transition-colors duration-300 hover:bg-ink-soft"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-bronze/15 transition-transform duration-700 ease-out-expo group-hover:translate-x-0"
              />
              <span className="relative z-10">{hero.primaryCta.label}</span>
              <ArrowRight className="relative z-10 size-[15px] transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-2.5 text-[13.5px] text-ink/85 transition-colors hover:text-bronze"
            >
              <span className="link-line">{hero.secondaryCta.label}</span>
              <ArrowDown className="size-[14px] text-muted transition-transform duration-500 ease-out-expo group-hover:translate-y-1 group-hover:text-bronze" />
            </Link>
          </motion.div>

          <motion.div
            data-reveal=""
            className="mt-11 hidden xl:flex"
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.15 }}
          >
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-3.5 text-muted transition-colors duration-300 hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="relative block h-12 w-px overflow-hidden bg-line-strong/60"
              >
                {!reduce && (
                  <motion.span
                    className="absolute inset-x-0 top-0 block h-3.5 bg-bronze"
                    animate={{ y: [-14, 48] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      repeatDelay: 0.3,
                    }}
                  />
                )}
              </span>
              <span className="eyebrow text-[9.5px] leading-[1.7]">
                Scroll
                <br />
                to explore
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
