"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import RevealLine from "./motion/RevealLine";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "./motion/tokens";

export default function Credo() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLElement>(null);
  const frameInView = useInView(frameRef, VIEWPORT_ONCE);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle vertical drift on the framed print relative to the copy
  const printY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      id="credo"
      ref={sectionRef}
      aria-labelledby="credo-heading"
      className="relative w-full bg-[#e1dcc3] px-5 pt-28 pb-20 text-[#211c17] md:px-12 md:pt-36 md:pb-28"
    >
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-16">
        {/* Left Column */}
        <div className="md:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55"
          >
            About
          </motion.p>

          <h2
            id="credo-heading"
            className="font-sans text-[40px] font-medium leading-[1.04] tracking-[-0.03em] text-[#211c17] sm:text-[50px] lg:text-[60px]"
          >
            <RevealLine delay={0.04} className="pb-1 -mb-1">
              The one
            </RevealLine>
            <RevealLine delay={0.11} className="pb-1 -mb-1">
              quote that
            </RevealLine>
            <RevealLine delay={0.18} className="pb-1.5 -mb-1.5">
              I always{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em]">
                live by
              </span>
            </RevealLine>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE_EDITORIAL }}
            className="mt-7 font-serif text-[21px] italic tracking-[-0.01em] text-[#570b0b]"
          >
            &ldquo;We are born to create stuff.&rdquo;
          </motion.p>
        </div>

        {/* Right Column — Paper Print with curtain reveal & light scroll drift */}
        <motion.div
          style={{ y: printY }}
          className="flex justify-center md:col-span-6 md:justify-end will-change-transform"
        >
          <figure ref={frameRef} className="w-full max-w-[340px] sm:max-w-[360px]">
            <motion.div
              initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0, rotate: 3.2 }}
              animate={
                frameInView
                  ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, rotate: 1.8 }
                  : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0, rotate: 3.2 }
              }
              whileHover={{
                rotate: 0,
                y: -3,
                transition: { duration: 0.4, ease: EASE_EDITORIAL },
              }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
              className="group relative bg-[#f6f2e9] p-3 pb-14 shadow-[0_2px_6px_rgba(33,28,23,0.08),0_22px_44px_-22px_rgba(33,28,23,0.42)] ring-1 ring-[#211c17]/10 sm:p-3.5 sm:pb-16"
            >
              <div className="overflow-hidden bg-[#d9d2bc] ring-1 ring-[#211c17]/12">
                <motion.div
                  initial={{ scale: 1.05 }}
                  animate={frameInView ? { scale: 1 } : { scale: 1.05 }}
                  transition={{ duration: 1.05, delay: 0.1, ease: EASE_EDITORIAL }}
                >
                  <Image
                    src="/Frame1.png"
                    alt="Childhood photograph overlaid with the quote: we are born to create stuff"
                    width={694}
                    height={881}
                    sizes="(max-width: 640px) 88vw, 360px"
                    className="block h-auto w-full select-none object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </motion.div>
              </div>

              <motion.figcaption
                initial={{ opacity: 0 }}
                animate={frameInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute inset-x-3 bottom-0 flex h-14 items-center justify-between sm:inset-x-3.5 sm:h-16"
              >
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#211c17]/45">
                  Early frame
                </span>
                <span className="font-serif text-[19px] italic tracking-[-0.01em] text-[#211c17]/75">
                  Ayush
                </span>
              </motion.figcaption>
            </motion.div>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
