import { platformGroups, skillGroups } from "@content/site";
import { TechIcon } from "@/components/tech-icon";
import { cn } from "@/lib/utils";

/**
 * Skills organised by where they sit in the work. Every row shares
 * one fixed icon tile, so category labels, icons, and names align
 * on a single baseline grid regardless of each glyph's natural
 * weight. Only technologies with a recognisable icon are listed.
 */
export function SkillList({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-11 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-8",
        className,
      )}
    >
      {skillGroups.map((group, groupIndex) => (
        <div key={group.label}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="eyebrow text-muted">{group.label}</h3>
            <span className="font-mono text-[9px] tabular-nums tracking-[0.1em] text-bronze">
              0{groupIndex + 1}
            </span>
          </div>

          <ul className="mt-5 border-t border-line">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="group/skill flex items-center gap-3.5 border-b border-line/70 py-3"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-line bg-canvas-raised text-ink/65 transition-[border-color,color,transform] duration-300 ease-out-expo group-hover/skill:-translate-y-px group-hover/skill:border-bronze/50 group-hover/skill:text-bronze"
                >
                  <TechIcon name={item.icon} className="size-[17px]" />
                </span>
                <span className="text-[13px] tracking-[-0.005em] text-ink-soft">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Platforms & everyday tools as labelled icon-chip clusters.
 * Presented separately from the core skills so the hierarchy stays
 * clear: skills above, tools used around the work below.
 */
export function PlatformTools({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3", className)}>
      {platformGroups.map((group) => (
        <div key={group.label}>
          <h4 className="eyebrow text-[9px] text-muted/75">{group.label}</h4>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="group/chip inline-flex items-center gap-2.5 rounded-full border border-line bg-canvas-raised py-1.5 pl-2 pr-3.5 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-px hover:border-bronze/50"
              >
                <span
                  aria-hidden="true"
                  className="grid size-6 place-items-center rounded-full bg-surface text-ink/70 transition-colors duration-300 group-hover/chip:text-bronze"
                >
                  <TechIcon name={item.icon} className="size-[13px]" />
                </span>
                <span className="text-[11.5px] tracking-[-0.005em] text-ink-soft">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
