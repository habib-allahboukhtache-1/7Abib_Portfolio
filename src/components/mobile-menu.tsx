"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { nav, site } from "@content/site";
import { SocialIcon } from "@/components/tech-icon";
import { ArrowUpRight, Mail } from "@/components/ui/icons";
import { EASE } from "@/components/ui/reveal";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => firstLinkRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    const desktop = window.matchMedia("(min-width: 1024px)");
    function onViewportChange(event: MediaQueryListEvent) {
      if (event.matches) onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewportChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-canvas px-6 pb-9 pt-7 md:top-20 lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <nav aria-label="Mobile">
            <ul>
              {nav.map((item, index) => (
                <motion.li
                  key={item.href}
                  className="border-b border-line last:border-b-0"
                  initial={reduce ? undefined : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.06 + index * 0.055,
                    ease: EASE,
                  }}
                >
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between gap-4 py-[0.85rem]"
                  >
                    <span className="display text-[2.55rem] leading-none transition-colors group-hover:text-bronze">
                      {item.label}
                    </span>
                    <span className="eyebrow text-[10px] text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="mt-10"
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE }}
          >
            <div className="hairline mb-6" />
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-[15px] text-ink-soft transition-colors hover:text-bronze"
            >
              <Mail className="size-4 text-muted" />
              {site.email}
            </a>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-5 text-ink/70">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="transition-colors hover:text-bronze"
                >
                  <SocialIcon name="github" className="size-5" />
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-bronze"
                >
                  <SocialIcon name="linkedin" className="size-5" />
                </a>
              </div>
              <span className="eyebrow text-[10px] text-muted">
                ENSIA / Algeria
              </span>
            </div>
            <Link
              href="/#contact"
              onClick={onClose}
              className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[5px] bg-ink text-[13px] font-medium text-canvas"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-4" />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
