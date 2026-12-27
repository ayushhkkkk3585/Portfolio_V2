"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";

export interface ExperienceItem {
  id: string;
  index: string;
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
    index: "01",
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
    index: "02",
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
    index: "03",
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
    index: "04",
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
          <div className="mb-5 flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[#570b0b]"
              aria-hidden="true"
            />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#211c17]/60">
              Career · Ledger
            </span>
          </div>

          <h2
            id="experience-heading"
            className="font-sans text-[48px] font-bold leading-[0.95] tracking-[-0.045em] text-[#211c17] sm:text-[60px] md:text-[56px] lg:text-[72px]"
          >
            Where
            <br />
            I&apos;ve{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em]">
              worked
            </span>
            <span className="text-[#570b0b]">.</span>
          </h2>

          <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-[#211c17]/60">
            Select a role to view responsibilities, dates, and highlights.
          </p>
        </header>

        {/* Right Column — Minimal Chronological Experience List */}
        <ol className="divide-y divide-[#211c17]/15 border-y border-[#211c17]/15 md:col-span-7">
          {items.map((item) => {
            const isExpanded = expanded.includes(item.id);
            const detailsId = `experience-details-${item.id}`;
            const yearRange = formatYearRange(item.period, item.current);
            const metaLine = [item.period, item.location]
              .filter(Boolean)
              .join(" · ");

            return (
              <li key={item.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => toggleExperience(item.id)}
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#570b0b] sm:grid-cols-[108px_1fr_auto] sm:items-baseline sm:gap-x-6 sm:py-6 md:grid-cols-[96px_1fr_auto] lg:grid-cols-[112px_1fr_auto]"
                >
                  {/* Year Range */}
                  <span className="col-span-2 font-sans text-[12px] font-medium tabular-nums tracking-[0.02em] text-[#211c17]/50 transition-colors group-hover:text-[#570b0b]/80 sm:col-span-1 sm:text-[13px]">
                    {yearRange}
                  </span>

                  {/* Role & Company */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="font-sans text-[17px] font-bold leading-[1.2] tracking-[-0.02em] text-[#211c17] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#570b0b] motion-reduce:transition-none sm:text-[19px]">
                        {item.role}
                      </h3>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#570b0b]">
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-[#570b0b] motion-safe:animate-[status-pulse_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#570b0b]" />
                          </span>
                          Present
                        </span>
                      )}
                    </div>

                    <p className="mt-0.5 font-serif text-[16px] italic leading-snug text-[#211c17]/65 sm:text-[17px]">
                      {item.company}
                    </p>
                  </div>

                  {/* Minimal Expand Toggle Icon */}
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#211c17]/15 text-[#211c17]/60 transition-all duration-300 ease-out group-hover:border-[#570b0b]/50 group-hover:text-[#570b0b] sm:self-center ${
                      isExpanded
                        ? "rotate-45 border-[#570b0b]/50 bg-[#570b0b] text-[#f5efe0] group-hover:text-[#f5efe0]"
                        : "rotate-0"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                </button>

                {/* Expandable Details Drawer */}
                <div
                  id={detailsId}
                  aria-hidden={!isExpanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-6 sm:pl-[132px] md:pl-[120px] lg:pl-[136px]">
                      <div className="flex items-center gap-3 pb-4">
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
                      </div>

                      <ul className="space-y-2.5">
                        {item.points.map((point, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-px w-3 shrink-0 bg-[#570b0b]/70"
                            />
                            <p className="font-sans text-[13.5px] font-normal leading-[1.7] text-[#211c17]/75">
                              {point}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
