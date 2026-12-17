import Link from "next/link";
import { nav, site } from "@content/site";
import { SocialIcon } from "@/components/tech-icon";
import { ArrowUp, Mail } from "@/components/ui/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#191916] text-[#f5f2eb]">
      <div className="edge">
        <div className="grid gap-10 py-14 md:grid-cols-[1.25fr_1fr_auto] md:items-start md:py-16">
          <div>
            <Link
              href="/"
              aria-label="Habib — home"
              className="inline-flex items-baseline font-serif text-[1.85rem] leading-none tracking-[-0.035em] transition-opacity hover:opacity-80"
            >
              HABIB<span className="text-[#c0a780]">.</span>
            </Link>
            <p className="mt-4 max-w-[32ch] text-[12.5px] leading-[1.7] text-white/60">
              Software engineering, artificial intelligence, and the details in
              between.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-[9px] tracking-[0.2em] text-white/50">
              Index
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[12px] text-white/55 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:text-right">
            <p className="eyebrow text-[9px] tracking-[0.2em] text-white/50">
              Elsewhere
            </p>
            <div className="mt-4 flex items-center gap-2 md:justify-end">
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="grid size-9 place-items-center rounded-full border border-white/12 text-white/55 transition-colors duration-300 hover:border-transparent hover:bg-[#f5f2eb] hover:text-[#191916]"
              >
                <SocialIcon name="github" className="size-[15px]" />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-full border border-white/12 text-white/55 transition-colors duration-300 hover:border-transparent hover:bg-[#f5f2eb] hover:text-[#191916]"
              >
                <SocialIcon name="linkedin" className="size-[15px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label={`Email ${site.name}`}
                className="grid size-9 place-items-center rounded-full border border-white/12 text-white/55 transition-colors duration-300 hover:border-transparent hover:bg-[#f5f2eb] hover:text-[#191916]"
              >
                <Mail className="size-[15px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9.5px] leading-relaxed tracking-[0.04em] text-white/50">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="eyebrow text-[8.5px] tracking-[0.18em] text-white/50">
              Algeria
            </span>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="size-3 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
