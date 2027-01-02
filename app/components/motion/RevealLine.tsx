"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { ReactNode } from "react";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "./tokens";

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
  y?: string;
}

export default function RevealLine({
  children,
  delay = 0,
  duration = 0.72,
  className = "",
  immediate = false,
  y = "108%",
}: RevealLineProps) {
  // Observe the un-clipped outer wrapper so the shifted inner span
  // (initially translated outside overflow-hidden) always triggers reliably.
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapperRef, VIEWPORT_ONCE);
  const shouldShow = immediate || inView;

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y, opacity: 0.001 }}
        animate={shouldShow ? { y: "0%", opacity: 1 } : { y, opacity: 0.001 }}
        transition={{
          duration,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
