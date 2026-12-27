import { Code2 } from "lucide-react";

export default function TechWork() {
  return (
    <main className="min-h-screen w-full bg-[#e1dcc3] px-5 pt-24 pb-14 text-[#211c17] md:px-12 md:pt-32 md:pb-20">
      <div className="mx-auto w-full max-w-5xl">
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
            Engineering projects, full-stack applications, and technical experiments built with care.
          </p>
        </header>

        {/* Content placeholder matching archival card aesthetic */}
        <section className="mt-14 border border-[#211c17]/15 bg-[#f0eadd] p-8 md:mt-16 md:p-12">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#570b0b]/30 text-[#570b0b]">
              <Code2 className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h2 className="font-serif text-2xl text-[#211c17] md:text-3xl">
              Selected engineering projects coming soon.
            </h2>
            <p className="max-w-lg font-sans text-sm leading-relaxed text-[#211c17]/65">
              This archive will house technical case studies, architecture notes, and live deployments.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
