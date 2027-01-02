"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_EDITORIAL, EASE_LINE, EASE_MICRO } from "./motion/tokens";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export interface ProjectItem {
  index: string;
  title: string;
  description: string;
  stack?: string;
  github?: string;
  live?: string;
}

export default function TechProjectList({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <section aria-label="Engineering projects" className="mt-14 md:mt-16">
      <div className="mb-1 flex items-center justify-between pb-3 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/50">
        <span>Project Index</span>
        <span className="tabular-nums">
          {String(projects.length).padStart(2, "0")} Selected
        </span>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, delay: 0.12, ease: EASE_LINE }}
        style={{ originX: 0 }}
        className="h-px w-full bg-[#211c17]/20"
      />

      <ol onMouseLeave={() => setHoveredTitle(null)}>
        {projects.map((project, idx) => {
          const isHovered = hoveredTitle === project.title;
          const isDimmed = hoveredTitle !== null && !isHovered;

          return (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.18 + idx * 0.065,
                ease: EASE_EDITORIAL,
              }}
              onMouseEnter={() => setHoveredTitle(project.title)}
              onFocus={() => setHoveredTitle(project.title)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHoveredTitle(null);
                }
              }}
              className="group relative grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
            >
              {/* Content fades gently when sibling row is inspected */}
              <motion.div
                animate={{ opacity: isDimmed ? 0.4 : 1 }}
                transition={{ duration: 0.28, ease: EASE_MICRO }}
                className="flex items-baseline gap-4 md:col-span-5"
              >
                <span className="font-sans text-[11px] font-medium tabular-nums text-[#211c17]/40 transition-colors duration-200 group-hover:text-[#570b0b]">
                  {project.index}
                </span>
                <h2 className="font-serif text-[32px] leading-[1.05] tracking-[-0.015em] text-[#211c17] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#570b0b] sm:text-[38px] motion-reduce:transition-none">
                  {project.title}
                </h2>
              </motion.div>

              {/* Description + Stack */}
              <motion.div
                animate={{ opacity: isDimmed ? 0.4 : 1 }}
                transition={{ duration: 0.28, ease: EASE_MICRO }}
                className="pl-8 md:col-span-5 md:pl-0"
              >
                <p className="font-sans text-[14px] leading-[1.65] text-[#211c17]/75">
                  {project.description}
                </p>
                {project.stack && (
                  <p className="mt-3 font-sans text-[11px] font-medium tracking-[0.03em] text-[#211c17]/45">
                    {project.stack}
                  </p>
                )}
              </motion.div>

              {/* Links */}
              <motion.div
                animate={{ opacity: isDimmed ? 0.4 : 1 }}
                transition={{ duration: 0.28, ease: EASE_MICRO }}
                className="flex items-center gap-5 pl-8 md:col-span-2 md:justify-end md:pl-0"
              >
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.14, ease: EASE_MICRO }}
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#211c17]/60 transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Code</span>
                  </motion.a>
                )}
                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.14, ease: EASE_MICRO }}
                    aria-label={`Visit ${project.title} live site`}
                    className="group/link inline-flex items-center gap-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#570b0b] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                  >
                    <span className="underline decoration-[#570b0b]/45 underline-offset-4 transition-colors group-hover/link:decoration-[#570b0b]">
                      Live
                    </span>
                    <ArrowUpRight
                      className="h-3 w-3 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </motion.a>
                )}
              </motion.div>

              {/* Base hairline */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.18 + idx * 0.065,
                  ease: EASE_LINE,
                }}
                style={{ originX: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#211c17]/15"
              />

              {/* Active oxblood hairline sweep on hover */}
              <motion.div
                aria-hidden="true"
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                style={{ originX: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#570b0b]/70"
              />
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
