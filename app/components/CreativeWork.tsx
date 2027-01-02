import VisualMasonry from "./VisualMasonry";
import Footer from "./Footer";
import RevealLine from "./motion/RevealLine";

export default function CreativeWork() {
  return (
    <>
      <main className="w-full bg-[#e1dcc3] px-5 pt-24 pb-10 text-[#211c17] md:px-12 md:pt-32 md:pb-12">
        <div className="mx-auto w-full max-w-7xl">
          {/* Header */}
          <header>
            <p className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55">
              Work / Visuals
            </p>

            <h1 className="font-sans text-[46px] font-medium leading-[1.0] tracking-[-0.03em] text-[#211c17] sm:text-[62px] lg:text-[72px]">
              <RevealLine immediate delay={0.04} className="pb-2 -mb-2">
                Creative &amp;{" "}
                <span className="font-serif italic font-normal tracking-[-0.015em]">
                  Visuals
                </span>
              </RevealLine>
            </h1>

            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-[#211c17]/68 sm:text-[15px]">
              Posters, art direction, interfaces, and visual studies. Select any piece to view it full size.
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
