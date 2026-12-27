"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

export default function Credo() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const frame = frameRef.current;
    if (!frame) return;
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduced) return;

    const rect = frame.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    frame.style.transform = `perspective(900px) rotateY(${(nx * 3.2).toFixed(2)}deg) rotateX(${(-ny * 3.2).toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.transform =
      "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <section
      id="credo"
      ref={sectionRef}
      aria-labelledby="credo-heading"
      className="relative w-full border-[#211c17]/15 bg-[#e1dcc3] px-5 pt-28 pb-20 text-[#211c17] md:px-12 md:pt-36 md:pb-28"
    >
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-14">
        {/* Left Column — Clean 4-line Statement matching the mockup */}
        <div
          className={`md:col-span-6 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[#570b0b]"
              aria-hidden="true"
            />
            <span className="font-sans text-[11px] font-medium uppercase  tracking-[0.1em] text-[#211c17]/60">
              One Liner About me
            </span>
          </div>

          <h2
            id="credo-heading"
            className="font-sans text-[42px] font-medium leading-[1.04] tracking-[-0.035em] text-[#211c17] sm:text-[52px] lg:text-[62px]"
          >
            The one
            <br />
            quote that
            <br />
            I always{" "}
            <span className="font-serif italic font-normal tracking-[-0.015em]">
              live by
            </span>
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <span className="h-px w-5 bg-[#570b0b]/60" aria-hidden="true" />
            <span className="font-serif text-[19px] italic tracking-[-0.01em] text-[#211c17]/70">
              “We are born to create stuff.”
            </span>
          </div>
        </div>

        {/* Right Column — Archival Photograph Print */}
        <div
          className={`flex justify-center md:col-span-6 md:justify-end transition-all delay-100 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <figure className="w-full max-w-[390px]">
            <div
              ref={frameRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative overflow-hidden border border-[#211c17]/20 bg-[#d8d2b8] p-2.5 shadow-[0_24px_54px_-24px_rgba(33,28,23,0.34)] transition-transform duration-300 ease-out will-change-transform sm:p-3"
            >
              {/* Subtle archival corner ticks on mat */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1 top-1 h-1.5 w-1.5 border-l border-t border-[#211c17]/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1 h-1.5 w-1.5 border-r border-t border-[#211c17]/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 h-1.5 w-1.5 border-b border-l border-[#211c17]/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 h-1.5 w-1.5 border-b border-r border-[#211c17]/30"
              />

              <div className="relative overflow-hidden border border-[#211c17]/12">
                <Image
                  src="/Frame1.png"
                  alt="Childhood photograph overlaid with the quote: we are born to create stuff"
                  width={694}
                  height={881}
                  sizes="(max-width: 640px) 92vw, 390px"
                  className="block h-auto w-full select-none object-cover"
                />
              </div>
            </div>

            <figcaption className="mt-3 flex items-center justify-between font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55">
              <span>Fig. 01 · Early Frame</span>
              <span className="font-serif text-[13px] italic normal-case tracking-normal text-[#211c17]/70">
                Ayush
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
