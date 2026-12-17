"use client";

import { useEffect, useRef, useState } from "react";
import { contact, site } from "@content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight, Check, Mail } from "@/components/ui/icons";
import { SocialIcon } from "@/components/tech-icon";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = site.email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line py-20 md:py-28"
    >
      <div className="edge">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel>{contact.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="contact-heading"
                className="display mt-6 text-[clamp(2.8rem,6.6vw,5.3rem)] leading-[0.99] text-ink"
              >
                {contact.headingTop}
                <br />
                {contact.headingAccent}
                <br />
                <span className="italic">{contact.headingBottom}</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:pb-2">
            <Reveal delay={0.1}>
              <p className="max-w-[34ch] text-[14px] leading-[1.7] text-muted">
                {contact.body}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-[5px] bg-ink px-5 text-[12.5px] font-medium tracking-[-0.005em] text-canvas transition-colors duration-300 hover:bg-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-bronze/15 transition-transform duration-700 ease-out-expo group-hover:translate-x-0"
                  />
                  <Mail className="relative z-10 size-[15px]" />
                  <span className="relative z-10">Start a conversation</span>
                  <ArrowUpRight className="relative z-10 size-[13px] transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="group inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-ink"
                  aria-live="polite"
                >
                  <span className="link-line">
                    {copied ? "Email copied" : site.email}
                  </span>
                  <span className="grid size-4 place-items-center text-bronze">
                    {copied ? (
                      <Check className="size-3.5" />
                    ) : (
                      <span className="relative block size-3">
                        <span className="absolute inset-x-0 top-[5px] h-px bg-current" />
                        <span className="absolute inset-x-0 bottom-[3px] h-px bg-current" />
                      </span>
                    )}
                  </span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-7 flex items-center gap-5 text-ink/75">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[11.5px] transition-colors hover:text-bronze"
                >
                  <SocialIcon name="github" className="size-4" />
                  GitHub
                </a>
                <span aria-hidden="true" className="h-3 w-px bg-line" />
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[11.5px] transition-colors hover:text-bronze"
                >
                  <SocialIcon name="linkedin" className="size-4" />
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
