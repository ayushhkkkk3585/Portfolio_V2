"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import RevealLine from "./motion/RevealLine";
import {
  EASE_EDITORIAL,
  EASE_LINE,
  EASE_MICRO,
  VIEWPORT_ONCE,
} from "./motion/tokens";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period?: string;
  location?: string;
  current?: boolean;
  logo: string;
  logoAlt: string;
  logoClassName?: string;
  points: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "indus-valley-partners",
    company: "Indus Valley Partners",
    role: "Associate Engineer",
    period: "July 2026 – Present",
    location: "Mumbai, India",
    current: true,
    logo: "/logos/ivp.png",
    logoAlt: "Indus Valley Partners logo",
    logoClassName: "mix-blend-multiply scale-[1.35]",
    points: [
      "Built frontend features for the Vantage Trading Desk using React.js and modern component practices.",
      "Engineered backend workflows and application logic in C# .NET backed by SQL.",
      "Currently focused on backend implementation and SQL-driven data operations.",
    ],
  },
  {
    id: "cogverge",
    company: "CogVerge",
    role: "Frontend Developer",
    period: "Dec 2025 – April 2025",
    logo: "/logos/cogverge.png",
    logoAlt: "CogVerge logo",
    logoClassName: "mix-blend-multiply p-1.5",
    points: [
      "Delivered 10+ design-accurate pages while preserving a consistent UI system across the application.",
      "Improved frontend load performance and ensured responsive behavior across screen sizes.",
      "Worked closely with the backend team to integrate APIs into production views.",
    ],
  },
  {
    id: "tax-o-smart",
    company: "Tax-O-Smart",
    role: "Frontend Developer",
    period: "Dec 2024 – Jan 2025",
    location: "Onsite",
    logo: "/logos/taxosmart.png",
    logoAlt: "Tax-O-Smart logo",
    logoClassName: "mix-blend-multiply p-1",
    points: [
      "Interned on TDS software interfaces, building 10+ pages with React.js, Next.js, and Bootstrap.",
      "Collaborated across teams to ship taxosmart.com with purposeful animations and smoother interaction.",
      "Integrated backend APIs to streamline data flow and core application functionality.",
    ],
  },
  {
    id: "the-good-game-theory",
    company: "TheGoodGameTheory",
    role: "UI/UX Designer",
    period: "Sept 2024 – Dec 2024",
    location: "Remote",
    logo: "/logos/goodgametheory.png",
    logoAlt: "TheGoodGameTheory logo",
    logoClassName: "scale-[1.04]",
    points: [
      "Maintained a unified design language across the product to strengthen brand identity and usability.",
      "Built reusable, maintainable UI components that accelerated feature delivery.",
      "Defined shared design patterns adopted by fellow developers and trainees across the team.",
    ],
  },
];

function formatYearRange(period?: string, current?: boolean): string {
  if (!period) return "";
  const years = period.match(/\d{4}/g);
  if (!years || years.length === 0) return period;
  if (current) return `${years[0]} / Now`;
  if (years.length === 1) return years[0];
  return `${years[0]} / ${years[1]}`;
}

interface ExperienceProps {
  items?: ExperienceItem[];
}

export default function Experience({ items = EXPERIENCES }: ExperienceProps) {
  const [expanded, setExpanded] = useState<string[]>([]);

  const toggleExperience = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full bg-[#e1dcc3] px-5 py-20 text-[#211c17] md:px-12 md:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-12 md:grid-cols-12 md:items-start md:gap-10 lg:gap-16">
        {/* Left Column — Editorial Display Heading */}
        <header className="md:sticky md:top-28 md:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55"
          >
            Experience
          </motion.p>

          <h2
            id="experience-heading"
            className="font-sans text-[42px] font-medium leading-[1.0] tracking-[-0.03em] text-[#211c17] sm:text-[54px] lg:text-[64px]"
          >
            <RevealLine delay={0.04} className="pb-1 -mb-1">
              Where
            </RevealLine>
            <RevealLine delay={0.12} className="pb-1.5 -mb-1.5">
              I&apos;ve{" "}
              <span className="font-serif font-normal italic tracking-[-0.015em]">
                worked
              </span>
            </RevealLine>
          </h2>
        </header>

        {/* Right Column — Minimal Chronological Experience List */}
        <div className="md:col-span-7">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: EASE_LINE }}
            style={{ originX: 0 }}
            className="h-px w-full bg-[#211c17]/15"
          />

          <ol>
            {items.map((item, idx) => {
              const isExpanded = expanded.includes(item.id);
              const detailsId = `experience-details-${item.id}`;
              const yearRange = formatYearRange(item.period, item.current);
              const metaLine = [item.period, item.location]
                .filter(Boolean)
                .join(" · ");

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className="relative min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleExperience(item.id)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#570b0b] sm:grid-cols-[108px_1fr_auto] sm:items-baseline sm:gap-x-6 sm:py-6 md:grid-cols-[96px_1fr_auto] lg:grid-cols-[112px_1fr_auto]"
                  >
                    {/* Year Range */}
                    <span className="col-span-2 font-sans text-[12px] font-medium tabular-nums tracking-[0.02em] text-[#211c17]/50 transition-colors duration-200 group-hover:text-[#570b0b]/85 sm:col-span-1 sm:text-[13px]">
                      {yearRange}
                    </span>

                    {/* Role & Company */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-sans text-[17px] font-medium leading-[1.25] tracking-[-0.015em] text-[#211c17] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] group-hover:text-[#570b0b] motion-reduce:transition-none sm:text-[19px]">
                          {item.role}
                        </h3>
                        {item.current && (
                          <span className="font-serif text-[14px] italic text-[#570b0b]">
                            current
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 font-serif text-[16px] italic leading-snug text-[#211c17]/65 sm:text-[17px]">
                        {item.company}
                      </p>
                    </div>

                    {/* Minimal Expand Toggle Icon */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center transition-colors sm:self-center ${
                        isExpanded
                          ? "text-[#570b0b]"
                          : "text-[#211c17]/50 group-hover:text-[#570b0b]"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </motion.span>
                  </button>

                  {/* Expandable Details Drawer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={detailsId}
                        key="drawer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 sm:pl-[132px] md:pl-[120px] lg:pl-[136px]">
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: 0.06,
                              ease: EASE_MICRO,
                            }}
                            className="flex items-center gap-3 pb-4"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[#211c17]/20 bg-[#f0eadd] p-1">
                              <Image
                                src={item.logo}
                                alt={item.logoAlt}
                                width={80}
                                height={80}
                                sizes="40px"
                                className={`h-full w-full select-none object-contain ${
                                  item.logoClassName ?? ""
                                }`}
                              />
                            </div>
                            {metaLine && (
                              <p className="font-sans text-[12px] font-medium tracking-[0.01em] text-[#211c17]/55 tabular-nums">
                                {metaLine}
                              </p>
                            )}
                          </motion.div>

                          <ul className="space-y-2.5">
                            {item.points.map((point, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{
                                  duration: 0.28,
                                  delay: 0.1 + index * 0.045,
                                  ease: EASE_EDITORIAL,
                                }}
                                className="flex items-start gap-3"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[10px] h-px w-3 shrink-0 bg-[#570b0b]/70"
                                />
                                <p className="font-sans text-[13.5px] font-normal leading-[1.7] text-[#211c17]/75">
                                  {point}
                                </p>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Hairline divider draws left to right */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.72,
                      delay: 0.06 + idx * 0.06,
                      ease: EASE_LINE,
                    }}
                    style={{ originX: 0 }}
                    className="h-px w-full bg-[#211c17]/15"
                  />
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
