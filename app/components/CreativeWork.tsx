import VisualMasonry from "./VisualMasonry";
import Footer from "./Footer";

export default function CreativeWork() {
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
                02 · Work / Visuals
              </span>
            </div>

            <h1 className="font-sans text-[48px] font-medium leading-[1.0] tracking-[-0.035em] text-[#211c17] sm:text-[64px] lg:text-[76px]">
              Creative &amp;{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em] underline decoration-[#570b0b]/60 decoration-[1.5px] underline-offset-[8px]">
                Visuals
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-[#211c17]/70 sm:text-base">
              Visual explorations, art direction, interfaces, and creative experiments. Click any piece to view it in full.
            </p>
          </header>

          {/* Masonry gallery */}
          <section aria-label="Visual work gallery" className="mt-12 md:mt-16">
            <VisualMasonry />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
