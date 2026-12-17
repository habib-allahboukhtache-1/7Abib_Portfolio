"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "@content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Close, Menu } from "@/components/ui/icons";
import { motion } from "motion/react";

const SECTION_IDS = [
  "home",
  "work",
  "recognition",
  "about",
  "skills",
  "contact",
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the route changes (adjust during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const closeMenu = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 6);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;

    function measure() {
      frame = 0;
      let current = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 170) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) current = "contact";
      setActive(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const routeActive =
    pathname === "/projects" || pathname.startsWith("/projects/")
      ? "work"
      : pathname === "/about"
        ? "about"
        : pathname === "/kolag"
          ? "recognition"
          : null;

  const currentSection = pathname === "/" ? active : routeActive;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-line transition-[background-color,box-shadow] duration-500",
          scrolled
            ? "bg-canvas/85 shadow-[0_1px_0_0_var(--line)] backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/70"
            : "bg-canvas",
        )}
      >
        <div className="edge flex h-16 items-center justify-between gap-4 md:h-20 md:gap-6">
          <div className="flex flex-1 items-center gap-5 md:gap-6">
            <Link
              href="/"
              aria-label="Habib — home"
              className="group relative inline-flex items-baseline font-serif text-[1.55rem] leading-none tracking-[-0.035em] md:text-[1.7rem]"
            >
              <span>HABIB</span>
              <span className="text-bronze transition-transform duration-500 ease-out-expo group-hover:translate-y-[-1px]">
                .
              </span>
            </Link>
            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-bronze/60 md:block"
            />
          </div>

          <nav
            aria-label="Primary"
            className="hidden h-20 items-stretch gap-7 lg:flex xl:gap-9"
          >
            {nav.map((item) => {
              const isActive = currentSection === item.section;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex items-center px-0.5 text-[13.5px] tracking-[-0.005em] transition-colors duration-300",
                    isActive
                      ? "text-ink"
                      : "text-ink/70 hover:text-ink",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[1.05rem] h-px origin-left scale-x-0 bg-ink/25 transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                  />
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-px bg-bronze"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-1 items-center justify-end gap-1.5 md:gap-3">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="group relative hidden h-10 items-center gap-2 overflow-hidden rounded-[5px] bg-ink px-4 text-[12.5px] font-medium tracking-[-0.005em] text-canvas transition-colors duration-300 hover:bg-ink-soft sm:inline-flex md:px-5"
            >
              <span className="relative z-10">Let&apos;s talk</span>
              <ArrowUpRight className="relative z-10 size-[13px] transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (open ? closeMenu() : setOpen(true))}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface/60 lg:hidden"
            >
              {open ? (
                <Close className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={closeMenu} />
    </>
  );
}
