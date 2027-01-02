"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Code2, Frame } from "lucide-react";
import Folder from "@/components/Folder";
import RevealLine from "./motion/RevealLine";
import { EASE_EDITORIAL, EASE_MICRO, VIEWPORT_ONCE } from "./motion/tokens";

interface WorkPageItem {
  id: "tech" | "visuals";
  index: string;
  title: string;
  subtitle: string;
  href: string;
  icon: "tech" | "visuals";
}

const WORK_PAGES: WorkPageItem[] = [
  {
    id: "tech",
    index: "01",
    title: "Tech",
    subtitle: "Engineering, web apps & systems",
    href: "/work/tech",
    icon: "tech",
  },
  {
    id: "visuals",
    index: "02",
    title: "Creative / Visuals",
    subtitle: "Design, direction & visual craft",
    href: "/work/visuals",
    icon: "visuals",
  },
];

// Atlas artwork metrics (1024 x 682, transparent background, rounded plinth).
// Left palm spans x: 29.9%–35.1%, right palm spans x: 65.2%–69.8%,
// fingertips reach y: ~1%–1.8%, palms cup inward around y: 8%–11.5%,
// head starts at y: 17.3%, stone plinth runs y: ~86.1%–98.5%.
const ATLAS_ASPECT_RATIO = 682 / 1024;
const ATLAS_HANDS_CENTER_X = 0.501; // 50.1% midpoint between palms
const ATLAS_FOLDER_WIDTH_RATIO = 0.345; // folder spans 34.5% of Atlas width
const ATLAS_PALM_REST_Y_RATIO = 0.115; // bottom of folder rests at 11.5% down
const ATLAS_LOWER_OVERFLOW_RATIO = 0.11; // rounded stone plinth flows into lower section

function FolderPageCard({ item }: { item: WorkPageItem }) {
  const Icon = item.icon === "tech" ? Code2 : Frame;

  return (
    <div
      className="box-border flex h-full w-full flex-col justify-between bg-[#f0eadd] text-[#211c17]"
      style={{
        padding:
          "calc(12px * var(--folder-scale)) calc(11px * var(--folder-scale))",
      }}
    >
      <div
        className="flex items-start justify-between"
        style={{ gap: "calc(6px * var(--folder-scale))" }}
      >
        <span
          className="font-sans font-medium uppercase text-[#570b0b]/85 tabular-nums"
          style={{
            fontSize: "calc(8px * var(--folder-scale))",
            letterSpacing: "0.14em",
          }}
        >
          {item.index}
        </span>
        <span
          className="inline-flex items-center justify-center rounded-full border border-[#211c17]/20 text-[#570b0b]"
          style={{
            width: "calc(18px * var(--folder-scale))",
            height: "calc(18px * var(--folder-scale))",
          }}
        >
          <Icon
            style={{
              width: "calc(9.5px * var(--folder-scale))",
              height: "calc(9.5px * var(--folder-scale))",
            }}
            aria-hidden="true"
          />
        </span>
      </div>

      <div
        className="flex flex-col"
        style={{ gap: "calc(5px * var(--folder-scale))" }}
      >
        <span
          className="block w-full bg-[#211c17]/15"
          style={{ height: "1px" }}
          aria-hidden="true"
        />
        <span
          className="font-serif italic leading-[1.08] text-[#211c17]"
          style={{
            fontSize: "calc(13.5px * var(--folder-scale))",
          }}
        >
          {item.title}
        </span>
        <span
          className="font-sans leading-[1.35] text-[#211c17]/65"
          style={{
            fontSize: "calc(8px * var(--folder-scale))",
          }}
        >
          {item.subtitle}
        </span>
      </div>

      <div
        className="flex items-center justify-between border-t border-[#211c17]/15"
        style={{ paddingTop: "calc(6px * var(--folder-scale))" }}
      >
        <span
          className="font-sans font-medium uppercase text-[#211c17]/55"
          style={{
            fontSize: "calc(7px * var(--folder-scale))",
            letterSpacing: "0.14em",
          }}
        >
          Open
        </span>
        <ArrowUpRight
          className="text-[#570b0b]"
          style={{
            width: "calc(10px * var(--folder-scale))",
            height: "calc(10px * var(--folder-scale))",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function ProjectSection() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const [folderSize, setFolderSize] = useState(0.9);
  const [isOpen, setIsOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [16, -12]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateSize = () => {
      setFolderSize(mediaQuery.matches ? 1.5 : 0.9);
    };

    updateSize();
    mediaQuery.addEventListener("change", updateSize);
    return () => mediaQuery.removeEventListener("change", updateSize);
  }, []);

  const handleItemClick = (_item: unknown, index: number) => {
    const target = WORK_PAGES[index];
    if (target) {
      router.push(target.href);
    }
  };

  // Derive Atlas stage geometry directly from folderSize so his palms always
  // cradle the folder accurately at every viewport size.
  const folderWidth = 224 * folderSize;
  const folderTotalHeight = (20 + 176) * folderSize;
  const atlasWidth = folderWidth / ATLAS_FOLDER_WIDTH_RATIO;
  const atlasHeight = atlasWidth * ATLAS_ASPECT_RATIO;
  const palmRestY = atlasHeight * ATLAS_PALM_REST_Y_RATIO;
  const folderTopOffset = palmRestY - folderTotalHeight;
  const openHeadroom = Math.round(folderSize * 62);
  const stageTopSpace = Math.max(0, Math.round(-folderTopOffset + openHeadroom));
  const lowerOverflow = Math.round(atlasHeight * ATLAS_LOWER_OVERFLOW_RATIO);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-20 w-full bg-[#e1dcc3] pt-20 pb-0 text-[#211c17] md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 md:px-12">
        {/* Section Heading */}
        <header className="w-full text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55"
          >
            Work
          </motion.p>

          <h2
            id="work-heading"
            className="font-sans text-[42px] font-medium leading-[1.02] tracking-[-0.03em] text-[#211c17] sm:text-[52px] lg:text-[62px]"
          >
            <RevealLine delay={0.06} className="pb-1.5 -mb-1.5">
              Selected{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em]">
                Work
              </span>
            </RevealLine>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
            className="mx-auto mt-4 max-w-md font-sans text-sm font-normal leading-relaxed text-[#211c17]/65 sm:text-[15px]"
          >
            {isOpen
              ? "Pick a sheet inside to browse."
              : "Click the folder to browse engineering and visual work."}
          </motion.p>

          {/* Accessible direct links */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#211c17]/65"
          >
            {WORK_PAGES.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.14, ease: EASE_MICRO }}
                onClick={() => router.push(item.href)}
                className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
              >
                <span className="text-[#570b0b]/70">{item.index}</span>
                <span className="underline decoration-[#211c17]/25 underline-offset-4 transition-colors group-hover:decoration-[#570b0b]">
                  {item.title}
                </span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
              </motion.button>
            ))}
          </motion.div>
        </header>
      </div>

      {/* Atlas + Folder Stage — centered and mathematically locked to palm coordinates.
          Negative bottom margin lets the rounded stone plinth flow cleanly into the section below. */}
      <motion.div
        ref={stageRef}
        style={{
          y: stageY,
          paddingTop: `${stageTopSpace}px`,
          marginBottom: `-${lowerOverflow}px`,
        }}
        className="relative flex w-full justify-center will-change-transform"
      >
        <div
          className="relative shrink-0"
          style={{
            width: `${atlasWidth}px`,
            height: `${atlasHeight}px`,
          }}
        >
          {/* Base Atlas statue holding the dossier */}
          <Image
            src="/atlas-plinth.png"
            alt="Kneeling classical figure raising both hands to hold the work archive folder"
            width={1024}
            height={682}
            sizes="(max-width: 767px) 584px, 974px"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-contain opacity-90"
            priority={false}
          />

          {/* Interactive Folder positioned precisely inside Atlas's upturned palms */}
          <div
            className="absolute z-10 -translate-x-1/2"
            style={{
              left: `${ATLAS_HANDS_CENTER_X * 100}%`,
              top: `${folderTopOffset}px`,
            }}
          >
            <Folder
              label="Work"
              color="#570b0b"
              paperColor="#f0eadd"
              theme="light"
              variant="solid"
              mode="flap"
              layout="spread"
              tabPosition="right"
              size={folderSize}
              open={isOpen}
              onOpenChange={setIsOpen}
              onItemClick={handleItemClick}
              zoomOnClick={false}
              draggable={true}
              peek={true}
              intro={true}
            >
              {WORK_PAGES.map((item) => (
                <FolderPageCard key={item.id} item={item} />
              ))}
            </Folder>
          </div>

          {/* Foreground fingertips overlay so his hands naturally grip the closed folder.
              Top 13.5% contains only his raised palms/fingers (head begins at 17.3%).
              Fades out when open so the swung-down flap and pages remain unobstructed. */}
          <Image
            src="/atlas-plinth.png"
            alt=""
            aria-hidden="true"
            width={1024}
            height={682}
            sizes="(max-width: 767px) 584px, 974px"
            className={`pointer-events-none absolute inset-0 z-20 h-full w-full select-none object-contain transition-opacity duration-300 ease-out ${
              isOpen ? "opacity-0" : "opacity-90"
            }`}
            style={{
              clipPath: "inset(0 0 86.5% 0)",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
