"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  amount?: number;
};

/** Fades and lifts content into view once it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type GroupProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
};

/** Container that staggers its <RevealItem> children. */
export function RevealGroup({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  once = true,
}: GroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: EASE },
    },
  };

  return (
    <motion.div data-reveal="" className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

/** Masked, staggered reveal for display headlines. */
export function LineReveal({
  lines,
  className,
  delay = 0.2,
  stagger = 0.11,
  start = true,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
  start?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={cn("block", className)}>
      {lines.map((line, index) => (
        <span
          key={index}
          className="block overflow-hidden pb-[0.09em] -mb-[0.09em]"
        >
          <motion.span
            data-reveal=""
            className="block will-change-transform"
            initial={
              reduce ? undefined : { y: "112%", opacity: start ? 0 : 1 }
            }
            animate={reduce ? undefined : { y: 0, opacity: 1 }}
            transition={{
              duration: 1.15,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
