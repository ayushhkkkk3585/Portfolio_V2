import { ArrowUpRight } from "lucide-react";
import Footer from "./Footer";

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

/* ── Minimal bespoke UI illustrations matching site parchment palette ── */

function TaskscribeVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-5"
    >
      <div className="relative w-full max-w-[235px] rounded-lg border border-[#211c17]/10 bg-[#f7f3e8] p-3.5 shadow-[0_6px_20px_-10px_rgba(33,28,23,0.18)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e8e3cf] px-2 py-0.5 font-sans text-[9px] font-medium text-[#211c17]/65">
            <span className="h-1.5 w-1.5 rounded-full bg-[#570b0b]" />
            Transcript
          </span>
          <span className="h-1 w-8 rounded-full bg-[#211c17]/10" />
        </div>

        <div className="space-y-1.5">
          <div className="h-1.5 w-3/4 rounded-full bg-[#211c17]/12" />
          <div className="rounded-[3px] bg-[#570b0b]/12 px-1.5 py-1">
            <div className="h-1.5 w-full rounded-full bg-[#570b0b]/50" />
          </div>
          <div className="h-1.5 w-5/6 rounded-full bg-[#211c17]/10" />
          <div className="h-1.5 w-2/3 rounded-full bg-[#211c17]/10" />
        </div>

        {/* Floating mini action bar */}
        <div className="absolute -bottom-3 left-3 inline-flex items-center gap-2 rounded-md bg-[#211c17] px-2.5 py-1.5 font-sans text-[9px] font-medium text-[#f5efe0] shadow-md">
          <span className="text-[#e1dcc3]">✓</span>
          <span>Assign</span>
          <span className="h-2.5 w-px bg-[#f5efe0]/20" />
          <span className="text-[#e1dcc3]/75">Due Fri</span>
        </div>
      </div>
    </div>
  );
}

function PsymoatVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-5"
    >
      {/* Soft concentric cloud-like halo */}
      <div className="relative flex items-center justify-center">
        <div className="absolute h-28 w-48 rounded-full bg-[#f7f3e8]/80 blur-[1px]" />
        <div className="absolute -top-6 left-6 h-20 w-24 rounded-full bg-[#f7f3e8]/80" />
        <div className="absolute -top-4 right-8 h-16 w-20 rounded-full bg-[#f7f3e8]/80" />

        <div className="relative flex items-center gap-3">
          {/* Left tile — chart */}
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#211c17]/10 bg-[#f7f3e8] shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
            <div className="flex items-end gap-1">
              <span className="h-2.5 w-1.5 rounded-[1px] bg-[#211c17]/30" />
              <span className="h-4.5 w-1.5 rounded-[1px] bg-[#570b0b]" />
              <span className="h-3.5 w-1.5 rounded-[1px] bg-[#211c17]/45" />
            </div>
          </div>

          {/* Center tile — highlighted */}
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#570b0b]/25 bg-[#570b0b] text-[#f5efe0] shadow-[0_10px_22px_-8px_rgba(87,11,11,0.45)] transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none">
            <span className="font-serif text-xl italic leading-none">Ψ</span>
          </div>

          {/* Right tile — check */}
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#211c17]/10 bg-[#f7f3e8] shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
            <span className="font-sans text-[11px] font-semibold tabular-nums text-[#211c17]/75">
              500+
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImpromptuVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-5"
    >
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(33,28,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(33,28,23,0.06) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Quiet tile mosaic + single burgundy accent tile */}
      <div className="relative grid grid-cols-3 gap-2">
        <div className="flex h-10 w-16 items-center justify-center rounded-md border border-[#211c17]/10 bg-[#f7f3e8]/90 font-sans text-[9px] text-[#211c17]/45">
          #code
        </div>
        <div className="flex h-10 w-16 items-center justify-center rounded-md border border-[#211c17]/10 bg-[#f7f3e8]/90 font-sans text-[9px] text-[#211c17]/45">
          #write
        </div>
        <div className="h-10 w-16 rounded-md border border-[#211c17]/8 bg-[#f7f3e8]/60" />

        <div className="h-10 w-16 rounded-md border border-[#211c17]/8 bg-[#f7f3e8]/60" />
        <div className="flex h-10 w-16 -rotate-6 items-center justify-center rounded-md bg-[#570b0b] font-sans text-[9px] font-medium tracking-[0.04em] text-[#f5efe0] shadow-[0_8px_18px_-6px_rgba(87,11,11,0.5)] transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105 motion-reduce:transition-none">
          #prompt
        </div>
        <div className="flex h-10 w-16 items-center justify-center rounded-md border border-[#211c17]/10 bg-[#f7f3e8]/90 font-sans text-[9px] text-[#211c17]/45">
          #design
        </div>
      </div>
    </div>
  );
}

function SpecForgeVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
    >
      {/* Faint concentric rings */}
      <div className="absolute h-44 w-44 rounded-full border border-[#211c17]/8 bg-[#f7f3e8]/30" />
      <div className="absolute h-64 w-64 rounded-full border border-[#211c17]/6 bg-[#f7f3e8]/20" />

      {/* Document card */}
      <div className="relative h-36 w-48 rounded-lg border border-[#211c17]/10 bg-[#f7f3e8] p-4 shadow-[0_10px_28px_-14px_rgba(33,28,23,0.22)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-[#211c17]/45">
            SRS · Draft
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#570b0b]/70" />
        </div>
        <div className="space-y-2">
          <div className="h-1.5 w-full rounded-full bg-[#211c17]/14" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#211c17]/10" />
          <div className="h-1.5 w-11/12 rounded-full bg-[#211c17]/10" />
          <div className="h-1.5 w-3/5 rounded-full bg-[#570b0b]/25" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#211c17]/10" />
          <div className="h-1.5 w-2/3 rounded-full bg-[#211c17]/10" />
        </div>

        {/* Magnifying glass */}
        <svg
          viewBox="0 0 64 64"
          className="absolute -bottom-3 -left-5 h-16 w-16 drop-shadow-[0_6px_12px_rgba(33,28,23,0.18)] transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
          fill="none"
        >
          <circle
            cx="36"
            cy="24"
            r="14"
            fill="#e1dcc3"
            fillOpacity="0.45"
            stroke="#570b0b"
            strokeWidth="3"
          />
          <circle cx="36" cy="24" r="10.5" stroke="#211c17" strokeOpacity="0.18" strokeWidth="1" />
          <path
            d="M25.5 34.5L13 47"
            stroke="#211c17"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

function ArtheaVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
    >
      <div className="relative h-32 w-56 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
        {/* Letter peeking out */}
        <div className="absolute inset-x-4 -top-4 h-24 rounded-md border border-[#211c17]/10 bg-[#f7f3e8] p-3.5 shadow-sm">
          <div className="space-y-1.5">
            <div className="h-1.5 w-1/3 rounded-full bg-[#211c17]/18" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#211c17]/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#211c17]/10" />
          </div>
        </div>

        {/* Envelope body */}
        <div className="absolute inset-x-0 bottom-0 h-24 overflow-hidden rounded-lg border border-[#211c17]/12 bg-[#efeadd] shadow-[0_10px_24px_-14px_rgba(33,28,23,0.22)]">
          <svg
            viewBox="0 0 224 96"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0 L112 56 L224 0 L224 96 L0 96 Z"
              fill="#f5f0e2"
              stroke="rgba(33,28,23,0.09)"
              strokeWidth="1"
            />
            <path
              d="M0 96 L112 42 L224 96"
              fill="none"
              stroke="rgba(33,28,23,0.06)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Wax seal */}
        <div className="absolute left-1/2 top-[34%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#570b0b] shadow-[0_4px_12px_-2px_rgba(87,11,11,0.55),inset_0_1px_2px_rgba(245,239,224,0.28)] ring-2 ring-[#570b0b]/20">
          <span className="font-serif text-sm italic leading-none text-[#f5efe0]">
            A
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Card wrapper ── */

interface ProjectCardProps {
  title: string;
  description: string;
  stack: string;
  github?: string;
  live?: string;
  visual: React.ReactNode;
  className?: string;
  visualHeight?: string;
}

function ProjectCard({
  title,
  description,
  stack,
  github,
  live,
  visual,
  className = "",
  visualHeight = "h-48 sm:h-52",
}: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col rounded-xl border border-[#211c17]/12 bg-[#efeadd] p-3.5 transition-colors duration-200 hover:border-[#211c17]/25 sm:p-4 ${className}`}
    >
      {/* Visual preview area */}
      <div
        className={`w-full overflow-hidden rounded-lg border border-[#211c17]/8 bg-[#e5e0cb]/75 ${visualHeight}`}
      >
        {visual}
      </div>

      {/* Text content */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-[26px] leading-tight tracking-[-0.01em] text-[#211c17]">
              {title}
            </h2>

            <div className="flex shrink-0 items-center gap-3">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} GitHub repository`}
                  className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#211c17]/55 transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Code</span>
                </a>
              )}
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${title} live site`}
                  className="inline-flex items-center gap-0.5 font-sans text-[11px] font-medium text-[#211c17]/65 transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#211c17]/68">
            {description}
          </p>
        </div>

        <p className="mt-3.5 font-sans text-[11px] font-medium tracking-[0.04em] text-[#211c17]/45">
          {stack}
        </p>
      </div>
    </article>
  );
}

export default function TechWork() {
  return (
    <>
      <main className="w-full bg-[#e1dcc3] px-5 pt-24 pb-10 text-[#211c17] md:px-12 md:pt-32 md:pb-12">
        <div className="mx-auto w-full max-w-7xl">
          {/* Header */}
          <header>
            <div className="mb-5 flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full bg-[#570b0b]"
                aria-hidden="true"
              />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#211c17]/60 tabular-nums">
                01 · Work / Tech
              </span>
            </div>

            <h1 className="font-sans text-[48px] font-medium leading-[1.0] tracking-[-0.035em] text-[#211c17] sm:text-[64px] lg:text-[76px]">
              Tech{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em] underline decoration-[#570b0b]/60 decoration-[1.5px] underline-offset-[8px]">
                Work
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-[#211c17]/70 sm:text-base">
              Selected web apps and tools I&apos;ve built.
            </p>
          </header>

          {/* 3 + 2 Bento Grid */}
          <section
            aria-label="Engineering projects"
            className="mt-12 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-6"
          >
            <ProjectCard
              title="Taskscribe"
              description="Turns meeting transcripts into assigned tasks with 90%+ accuracy, role-based dashboards, and deadline alerts."
              stack="Next.js · TailwindCSS · MongoDB · Gemini API"
              github="https://github.com/ayushhkkkk3585/Taskscribe"
              live="https://taskscriber.vercel.app/"
              visual={<TaskscribeVisual />}
              className="lg:col-span-2"
            />

            <ProjectCard
              title="Psymoat"
              description="Practice platform for psychology students with 500+ sessions, ShadCN charts for 120+ users."
              stack="Next.js · TailwindCSS · Flask · DynamoDB"
              live="https://www.psymoat.in/"
              visual={<PsymoatVisual />}
              className="lg:col-span-2"
            />

            <ProjectCard
              title="Impromptu"
              description="Prompt manager with NextAuth sign-in and tag-based collections for saving and organizing AI prompts."
              stack="Next.js · TailwindCSS · NextAuth · MongoDB"
              github="https://github.com/ayushhkkkk3585/Prompter"
              visual={<ImpromptuVisual />}
              className="lg:col-span-2"
            />

            <ProjectCard
              title="SpecForge"
              description="Smart elicitation bot that turns a brainstorming chat or structured form into a complete Software Requirements Specification (SRS)."
              stack="AI Chatbot · Structured Forms · SRS Generation"
              github="https://github.com/ayushhkkkk3585/SpecForge---Smart-Elicitation-Bot"
              visual={<SpecForgeVisual />}
              visualHeight="h-52 sm:h-56"
              className="lg:col-span-3"
            />

            <ProjectCard
              title="Arthea"
              description="Therapy that meets you where you are — a guided art therapy space built for self-work, awareness, and reconnection."
              stack="Art Therapy · Guided Practice"
              live="https://arthea-woad.vercel.app/"
              visual={<ArtheaVisual />}
              visualHeight="h-52 sm:h-56"
              className="md:col-span-2 lg:col-span-3"
            />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
