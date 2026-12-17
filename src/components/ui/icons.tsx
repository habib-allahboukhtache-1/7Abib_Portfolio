import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function ArrowRight({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="M2.5 8h11M9.25 3.75 13.5 8l-4.25 4.25" />
    </svg>
  );
}

export function ArrowLeft({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="M13.5 8h-11M6.75 3.75 2.5 8l4.25 4.25" />
    </svg>
  );
}

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="M4.25 11.75 11.75 4.25M5.25 4.25h6.5v6.5" />
    </svg>
  );
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="M8 2.5v11M3.75 9.25 8 13.5l4.25-4.25" />
    </svg>
  );
}

export function ArrowUp({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="M8 13.5v-11M3.75 6.75 8 2.5l4.25 4.25" />
    </svg>
  );
}

