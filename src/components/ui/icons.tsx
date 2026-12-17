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

export function Sun({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.35 5.35l1.5 1.5M17.15 17.15l1.5 1.5M18.65 5.35l-1.5 1.5M6.85 17.15l-1.5 1.5" />
    </svg>
  );
}

export function Moon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M20.1 14.6A8.4 8.4 0 0 1 9.4 3.9 8.5 8.5 0 1 0 20.1 14.6Z" />
    </svg>
  );
}

export function Menu({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M3.5 8.5h17M9.5 15.5h11" />
    </svg>
  );
}

export function Close({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Sparkle({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M12 2.5c.55 5.1 4.4 8.95 9.5 9.5-5.1.55-8.95 4.4-9.5 9.5-.55-5.1-4.4-8.95-9.5-9.5 5.1-.55 8.95-4.4 9.5-9.5Z" />
    </svg>
  );
}

export function Check({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base} {...props}>
      <path d="m3 8.5 3.1 3.1L13 4.7" />
    </svg>
  );
}

export function Mail({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <rect x="2.8" y="5.2" width="18.4" height="13.6" rx="1.6" />
      <path d="m4 7 8 5.8L20 7" />
    </svg>
  );
}

export function Database({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <ellipse cx="12" cy="5.2" rx="7.4" ry="2.7" />
      <path d="M4.6 5.2v13.6c0 1.5 3.3 2.7 7.4 2.7s7.4-1.2 7.4-2.7V5.2" />
      <path d="M4.6 12c0 1.5 3.3 2.7 7.4 2.7s7.4-1.2 7.4-2.7" />
    </svg>
  );
}

export function Code({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="m8.2 7.4-4.8 4.6 4.8 4.6M15.8 7.4l4.8 4.6-4.8 4.6" />
    </svg>
  );
}

export function Layers({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="m12 3.4 8.4 4.4L12 12.2 3.6 7.8 12 3.4Z" />
      <path d="m4.4 12.4 7.6 4 7.6-4M4.4 16.6l7.6 4 7.6-4" />
    </svg>
  );
}

export function Globe({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.2 12h17.6M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" />
    </svg>
  );
}
