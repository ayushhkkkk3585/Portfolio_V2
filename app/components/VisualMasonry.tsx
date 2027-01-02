"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EASE_EDITORIAL, EASE_LINE, EASE_MICRO } from "./motion/tokens";

export interface VisualItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
}

// Distributed across 4 height-balanced columns (~7.7–8.1 col-width units each)
// so both desktop (4-col) and mobile (2-col) grids align cleanly with no gaps.
const VISUAL_COLUMNS: VisualItem[][] = [
  [
    {
      id: "goa",
      src: "/visuals/goa.png",
      alt: "Goa visual artwork",
      title: "Goa",
      width: 3438,
      height: 2048,
    },
    {
      id: "14",
      src: "/visuals/14.png",
      alt: "Design study 14",
      title: "14",
      width: 1080,
      height: 1350,
    },
    {
      id: "loki",
      src: "/visuals/Loki.png",
      alt: "Loki visual composition",
      title: "Loki",
      width: 1080,
      height: 1350,
    },
    {
      id: "adidas",
      src: "/visuals/adidas.png",
      alt: "Adidas poster study",
      title: "Adidas",
      width: 1080,
      height: 1350,
    },
    {
      id: "rockstar",
      src: "/visuals/rockstar.png",
      alt: "Rockstar visual artwork",
      title: "Rockstar",
      width: 2700,
      height: 1512,
    },
    {
      id: "dosti-yaari",
      src: "/visuals/dosti-yaari.png",
      alt: "Dosti Yaari graphic design",
      title: "Dosti Yaari",
      width: 1080,
      height: 1350,
    },
    {
      id: "udaan",
      src: "/visuals/udaan.png",
      alt: "Udaan banner artwork",
      title: "Udaan",
      width: 1877,
      height: 756,
    },
    {
      id: "andheri",
      src: "/visuals/Andheri.png",
      alt: "Andheri visual poster",
      title: "Andheri",
      width: 1080,
      height: 1350,
    },
  ],
  [
    {
      id: "post",
      src: "/visuals/post.png",
      alt: "Editorial social post design",
      title: "Post Study",
      width: 1080,
      height: 1380,
    },
    {
      id: "beach",
      src: "/visuals/beach.png",
      alt: "Beach landscape visual",
      title: "Beach",
      width: 3438,
      height: 2048,
    },
    {
      id: "epf-rule",
      src: "/visuals/epf-rule.png",
      alt: "EPF Rule infographic post",
      title: "EPF Rule",
      width: 1080,
      height: 1350,
    },
    {
      id: "mumbai-vogue",
      src: "/visuals/Mumbai_Vogue.png",
      alt: "Mumbai Vogue editorial poster",
      title: "Mumbai Vogue",
      width: 1080,
      height: 1350,
    },
    {
      id: "nike",
      src: "/visuals/nike.png",
      alt: "Nike poster study",
      title: "Nike",
      width: 1080,
      height: 1350,
    },
    {
      id: "hairfall",
      src: "/visuals/hairfall.png",
      alt: "Hairfall awareness social graphic",
      title: "Hairfall",
      width: 1080,
      height: 1350,
    },
    {
      id: "17",
      src: "/visuals/17.png",
      alt: "Design study 17",
      title: "Inversion",
      width: 1080,
      height: 1350,
    },
  ],
  [
    {
      id: "ratnagiri-landingpage",
      src: "/visuals/ratnagiri-landingpage.png",
      alt: "Ratnagiri landing page concept",
      title: "Ratnagiri Landing Page",
      width: 3438,
      height: 2048,
    },
    {
      id: "fal",
      src: "/visuals/fal.png",
      alt: "Fal square artwork",
      title: "Fal",
      width: 896,
      height: 900,
    },
    {
      id: "larper",
      src: "/visuals/larper.png",
      alt: "Larper poster design",
      title: "Larper",
      width: 1080,
      height: 1350,
    },
    {
      id: "delimit",
      src: "/visuals/delimit.png",
      alt: "Delimit visual artwork",
      title: "Delimit",
      width: 1500,
      height: 831,
    },
    {
      id: "heartbreak",
      src: "/visuals/heartbreak.png",
      alt: "Heartbreak graphic artwork",
      title: "Heartbreak",
      width: 1080,
      height: 1350,
    },
    {
      id: "passive-smoking",
      src: "/visuals/passive-smoking.png",
      alt: "Passive Smoking awareness visual",
      title: "Passive Smoking",
      width: 1600,
      height: 900,
    },
    {
      id: "diwali-2",
      src: "/visuals/diwali-2.png",
      alt: "Diwali festive post design",
      title: "Diwali",
      width: 1080,
      height: 1350,
    },
    {
      id: "15",
      src: "/visuals/15.png",
      alt: "Design study 15",
      title: "Mirror-inversion",
      width: 1080,
      height: 1350,
    },
  ],
  [
    {
      id: "final-test",
      src: "/visuals/final-test.png",
      alt: "Visual composition study",
      title: "Final Test",
      width: 1080,
      height: 1350,
    },
    {
      id: "intersection",
      src: "/visuals/intersection.jpg",
      alt: "Intersection photograph",
      title: "Intersection",
      width: 4096,
      height: 2304,
    },
    {
      id: "puma",
      src: "/visuals/puma.png",
      alt: "Puma poster study",
      title: "Puma",
      width: 1080,
      height: 1350,
    },
    {
      id: "soar",
      src: "/visuals/soar.png",
      alt: "Soar wide visual artwork",
      title: "Soar",
      width: 1600,
      height: 900,
    },
    {
      id: "what-if",
      src: "/visuals/what-if.png",
      alt: "What If social graphic",
      title: "What If",
      width: 1080,
      height: 1350,
    },
    {
      id: "thinker",
      src: "/visuals/thinker.png",
      alt: "The Thinker visual artwork",
      title: "Thinker",
      width: 1600,
      height: 900,
    },
    {
      id: "witty-post",
      src: "/visuals/witty-post.png",
      alt: "Witty social post design",
      title: "Witty Post",
      width: 1080,
      height: 1350,
    },
    {
      id: "16",
      src: "/visuals/16.png",
      alt: "Design study 16",
      title: "Fountain-inversion",
      width: 1080,
      height: 1350,
    },
  ],
];

const FLAT_VISUALS: VisualItem[] = VISUAL_COLUMNS.flat();
const INDEX_BY_ID = new Map(FLAT_VISUALS.map((item, i) => [item.id, i]));

export default function VisualMasonry() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const selectedItem =
    selectedIndex !== null ? FLAT_VISUALS[selectedIndex] : null;

  const openAt = useCallback((index: number) => {
    lastTriggerRef.current = index;
    setDirection(0);
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    const prev = lastTriggerRef.current;
    if (prev !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[prev]?.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + FLAT_VISUALS.length) % FLAT_VISUALS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % FLAT_VISUALS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/50">
          Archive
        </span>
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/50 tabular-nums">
          {String(FLAT_VISUALS.length).padStart(2, "0")} Works
        </span>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, delay: 0.08, ease: EASE_LINE }}
        style={{ originX: 0 }}
        className="mb-6 h-px w-full bg-[#211c17]/20"
      />

      {/* Responsive masonry grid: 2 columns on mobile, 4 on desktop */}
      <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 md:grid-cols-4">
        {VISUAL_COLUMNS.map((column, colIdx) => (
          <div key={colIdx} className="grid gap-3 sm:gap-4">
            {column.map((item, rowIdx) => {
              const index = INDEX_BY_ID.get(item.id) ?? 0;
              return (
                <motion.button
                  key={item.id}
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  whileTap={{ scale: 0.985 }}
                  transition={{
                    duration: 0.62,
                    delay: Math.min((colIdx * 0.04) + (rowIdx < 2 ? rowIdx * 0.05 : 0), 0.18),
                    ease: EASE_EDITORIAL,
                  }}
                  onClick={() => openAt(index)}
                  aria-label={`View ${item.title} fullscreen`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#d8d2b8] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#570b0b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e1dcc3]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 767px) 50vw, (max-width: 1280px) 25vw, 310px"
                    className="h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#211c17]/75 via-[#211c17]/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4"
                  >
                    <span className="truncate font-serif text-lg leading-tight text-[#f5efe0] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 sm:text-xl motion-reduce:transition-none">
                      {item.title}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_MICRO }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#181410]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Close button */}
            <motion.button
              ref={closeButtonRef}
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.14, ease: EASE_MICRO }}
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center text-[#f5efe0]/75 transition-colors hover:text-[#f5efe0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe0] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            {/* Previous button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.14, ease: EASE_MICRO }}
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[#f5efe0]/70 transition-colors hover:text-[#f5efe0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe0] sm:left-6 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </motion.button>

            {/* Next button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.14, ease: EASE_MICRO }}
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[#f5efe0]/70 transition-colors hover:text-[#f5efe0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe0] sm:right-6 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </motion.button>

            {/* Active artwork container with directional transition */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={selectedItem.id}
                custom={direction}
                initial={{
                  opacity: 0,
                  x: direction === 0 ? 0 : direction > 0 ? 28 : -28,
                  scale: direction === 0 ? 0.97 : 1,
                }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  x: direction === 0 ? 0 : direction > 0 ? -28 : 28,
                  scale: direction === 0 ? 0.97 : 1,
                }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[90svh] max-w-[90vw] flex-col items-center gap-3"
              >
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  width={selectedItem.width}
                  height={selectedItem.height}
                  sizes="90vw"
                  priority
                  className="max-h-[78svh] w-auto max-w-full object-contain shadow-2xl"
                />
                <figcaption className="flex items-center gap-3 text-center text-[#f5efe0]">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#f5efe0]/55 tabular-nums">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(FLAT_VISUALS.length).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg tracking-[-0.01em] sm:text-xl">
                    {selectedItem.title}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
