"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_EDITORIAL, EASE_MICRO } from "./motion/tokens";

const RESUME_URL =
  "https://drive.google.com/file/d/14QWTem8aG3YyVGqmm1v-3c7wbvkAclAM/view?usp=sharing";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle, non-hijacking scroll parallax for depth as the user leaves the hero
  const textY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.85, 0.25]);
  const leftHandX = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const rightHandX = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const handsY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const crowdY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 min-h-[100svh] w-full overflow-x-clip bg-[#e1dcc3] text-[#211c17]"
    >
      {/* Hero text */}
      <motion.div
        id="home"
        style={{ y: textY, opacity: textOpacity }}
        className="absolute left-1/2 top-[24%] z-30 w-full -translate-x-1/2 px-4 text-center md:top-[23%] will-change-transform"
      >
        {/* Eyebrow greeting */}
        <span className="mb-2 block overflow-hidden">
          <motion.p
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.62, delay: 0.06, ease: EASE_EDITORIAL }}
            className="text-[15px] font-medium text-[#211c17]/65 md:text-[17px]"
          >
            Hi, I&apos;m
          </motion.p>
        </span>

        {/* Display name lockup */}
        <div className="group inline-flex items-center justify-center gap-3 md:gap-5">
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE_EDITORIAL }}
            className="inline-block"
          >
            <span className="inline-block font-serif text-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1.5 md:text-4xl motion-reduce:transition-none">
              &lt;
            </span>
          </motion.span>

          <span className="block overflow-hidden px-1 pb-2 -mb-2">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_EDITORIAL }}
              className="font-serif text-[48px] italic leading-tight tracking-[-0.02em] underline decoration-[1px] underline-offset-[5px] md:text-[length:clamp(52px,6vw,92px)] md:underline-offset-8 will-change-transform"
            >
              Ayush Khalate
            </motion.h1>
          </span>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE_EDITORIAL }}
            className="inline-block"
          >
            <span className="inline-block font-serif text-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 md:text-4xl motion-reduce:transition-none">
              &gt;
            </span>
          </motion.span>
        </div>

        {/* Supporting role line */}
        <span className="mt-4 block overflow-hidden">
          <motion.p
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.68, delay: 0.42, ease: EASE_EDITORIAL }}
            className="font-sans text-[14px] font-medium leading-relaxed tracking-[0.015em] text-[#211c17]/75 md:text-[15px]"
          >
            <span className="hidden md:inline">
              Current: Associate Engineer @ Indus Valley Partners (IVP)
            </span>

            <span className="md:hidden">
              Current: Associate Engineer
              <br />
              @ Indus Valley Partners (IVP)
            </span>
          </motion.p>
        </span>

        {/* Resume link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.58, ease: EASE_EDITORIAL }}
          className="mt-3 md:mt-3.5"
        >
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.14, ease: EASE_MICRO }}
            className="group relative inline-flex items-center gap-1 py-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#570b0b] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e1dcc3]"
          >
            <span className="relative">
              Resume
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left bg-[#570b0b]/50 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:bg-[#570b0b] motion-reduce:transition-none"
              />
            </span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Left hand */}
      <motion.div
        initial={{ x: -44, opacity: 0.4 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.08, delay: 0.08, ease: EASE_EDITORIAL }}
        style={{ x: leftHandX, y: handsY }}
        className="pointer-events-none absolute left-[-5%] top-[50%] z-20 w-[48%] md:left-[-3%] md:top-[30%] md:w-[min(32vw,48svh)] will-change-transform"
      >
        <Image
          src="/left.png"
          alt="Reaching hand from the left"
          width={504}
          height={259}
          priority
          className="h-auto w-full object-contain"
        />
      </motion.div>

      {/* Right hand */}
      <motion.div
        initial={{ x: 44, opacity: 0.4 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.08, delay: 0.08, ease: EASE_EDITORIAL }}
        style={{ x: rightHandX, y: handsY }}
        className="pointer-events-none absolute right-[-5%] top-[50%] z-20 w-[48%] md:right-[-3%] md:top-[30%] md:w-[min(32vw,48svh)] will-change-transform"
      >
        <Image
          src="/right.png"
          alt="Reaching hand from the right"
          width={528}
          height={259}
          priority
          className="h-auto w-full object-contain"
        />
      </motion.div>

      {/* Last Supper Crowd */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ duration: 1.1, delay: 0.24, ease: EASE_EDITORIAL }}
        style={{ y: crowdY }}
        className="pointer-events-none absolute bottom-7 left-1/2 z-20 w-[200%] max-w-none -translate-x-1/2 md:bottom-14 md:w-full will-change-transform"
      >
        <Image
          src="/final1.png"
          alt="The Last Supper"
          width={1920}
          height={600}
          priority
          sizes="(min-width: 768px) 100vw, 200vw"
          className="h-auto w-full translate-y-[22%] md:translate-y-[24%]"
        />
      </motion.div>
    </section>
  );
}
