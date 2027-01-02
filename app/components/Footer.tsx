"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import RevealLine from "./motion/RevealLine";
import { EASE_EDITORIAL, EASE_MICRO, VIEWPORT_ONCE } from "./motion/tokens";

const subscribeNoop = () => () => {};

export interface EmailContact {
  id: string;
  label: string;
  address: string;
}

export interface SocialLink {
  id: string;
  index: string;
  name: string;
  handle: string;
  href: string;
}

const DEFAULT_EMAILS: EmailContact[] = [
  {
    id: "personal",
    label: "Personal",
    address: "ayushkhalate04@gmail.com",
  },
  {
    id: "work",
    label: "Engineering/Design",
    address: "ayushkcreates21@gmail.com",
  },
];

const DEFAULT_SOCIALS: SocialLink[] = [
  {
    id: "github",
    index: "01",
    name: "GitHub",
    handle: "@ayushhkkkk3585",
    href: "https://github.com/ayushhkkkk3585",
  },
  {
    id: "linkedin",
    index: "02",
    name: "LinkedIn",
    handle: "in/ayushkhalate",
    href: "https://linkedin.com/in/ayushkhalate",
  },
  {
    id: "x",
    index: "03",
    name: "X / Twitter",
    handle: "@Ayuzh__",
    href: "https://x.com/Ayuzh__",
  },
  {
    id: "instagram",
    index: "04",
    name: "Instagram",
    handle: "@ayushk_creates",
    href: "https://www.instagram.com/ayushk_creates/",
  },
];

interface FooterProps {
  emails?: EmailContact[];
  socials?: SocialLink[];
}

export default function Footer({
  emails = DEFAULT_EMAILS,
  socials = DEFAULT_SOCIALS,
}: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const currentYear = useSyncExternalStore(
    subscribeNoop,
    () => new Date().getFullYear(),
    () => null
  );

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const cloudY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const handleCopy = async (item: EmailContact) => {
    try {
      await navigator.clipboard.writeText(item.address);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable; fallback handled silently
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-labelledby="footer-heading"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#e1dcc3] via-[#e1dcc3] to-[#dcd4b4] text-[#211c17]"
    >
      {/* Main Correspondence Content — sits cleanly in the open sky above the clouds */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-24 pb-56 sm:pb-72 md:px-12 md:pt-32 md:pb-84 lg:pb-[360px]">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:items-start md:gap-12">
          {/* Left Column — Headline + Email Directory */}
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55"
            >
              Bruh contact me ASAP
            </motion.p>

            <h2
              id="footer-heading"
              className="font-sans text-[42px] font-medium leading-[1.02] tracking-[-0.03em] text-[#211c17] sm:text-[54px] lg:text-[64px]"
            >
              <RevealLine delay={0.05} className="pb-2 -mb-2">
                Get in{" "}
                <span className="font-serif italic font-normal tracking-[-0.015em] underline decoration-[#570b0b]/55 decoration-[1.5px] underline-offset-[6px]">
                  touch.
                </span>
              </RevealLine>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-md font-sans text-sm font-normal leading-relaxed text-[#211c17]/70 sm:text-[15px]"
            >
              I like to create — that&apos;s why I do what I do. Have a project in mind, or just want to talk? Drop a note.
            </motion.p>

            {/* Email Addresses */}
            <div className="mt-10 space-y-3">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/50">
                Email
              </p>

              <ul className="divide-y divide-[#211c17]/15 border-y border-[#211c17]/15">
                {emails.map((item, idx) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.5,
                        delay: 0.12 + idx * 0.06,
                        ease: EASE_EDITORIAL,
                      }}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#570b0b]/85">
                          {item.label}
                        </span>
                        <a
                          href={`mailto:${item.address}`}
                          className="group inline-flex items-center gap-2 font-serif text-xl tracking-[-0.01em] text-[#211c17] transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] sm:text-2xl"
                        >
                          <Mail
                            className="h-4 w-4 shrink-0 text-[#211c17]/40 transition-colors group-hover:text-[#570b0b]"
                            aria-hidden="true"
                          />
                          <span className="truncate underline decoration-[#211c17]/20 decoration-1 underline-offset-4 transition-colors group-hover:decoration-[#570b0b]">
                            {item.address}
                          </span>
                        </a>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.12, ease: EASE_MICRO }}
                        onClick={() => handleCopy(item)}
                        aria-label={`Copy ${item.label} email address`}
                        className="relative inline-flex h-8 w-16 shrink-0 items-center justify-end overflow-hidden font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#211c17]/65 transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isCopied ? (
                            <motion.span
                              key="copied"
                              initial={{ y: 8, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -8, opacity: 0 }}
                              transition={{ duration: 0.18, ease: EASE_MICRO }}
                              className="inline-flex items-center gap-1.5 text-[#570b0b]"
                            >
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ y: 8, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -8, opacity: 0 }}
                              transition={{ duration: 0.18, ease: EASE_MICRO }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column — Open Hairline Social Links */}
          <div className="md:col-span-5 md:pt-12">
            <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#211c17]/50">
              Elsewhere
            </p>

            <ul className="divide-y divide-[#211c17]/15 border-y border-[#211c17]/15">
              {socials.map((social, idx) => (
                <motion.li
                  key={social.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.055,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                  >
                    <div className="min-w-0">
                      <span className="block font-serif text-[22px] leading-none text-[#211c17] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] group-hover:text-[#570b0b] motion-reduce:transition-none">
                        {social.name}
                      </span>
                      <span className="mt-1 block truncate font-sans text-[11px] text-[#211c17]/55">
                        {social.handle}
                      </span>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#211c17]/45 transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#570b0b] motion-reduce:transition-none" />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cloud Horizon Artwork */}
      <motion.div
        aria-hidden="true"
        style={{ y: cloudY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none will-change-transform"
      >
        <Image
          src="/cloud.png"
          alt=""
          width={1448}
          height={724}
          sizes="100vw"
          className="h-[300px] w-full object-cover object-bottom sm:h-[420px] md:h-auto"
        />
      </motion.div>

      {/* Subtle Bottom Scrim for Colophon Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-[#211c17]/80 via-[#211c17]/35 to-transparent"
      />

      {/* Colophon Bar */}
      <div className="relative z-10 border-t border-[#f5efe0]/15 px-5 py-5 text-[#f5efe0] md:px-12">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#f5efe0]/85 tabular-nums">
            <span>
              {currentYear ? `© ${currentYear} Ayush Khalate` : "© Ayush Khalate"}
            </span>
            <span aria-hidden="true" className="text-[#f5efe0]/40">
              ·
            </span>
            <span>Mumbai, India</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 sm:justify-end">
            <nav
              aria-label="Footer navigation"
              className="flex items-center gap-5 font-serif text-[15px] text-[#f5efe0]/90"
            >
              <Link href="/" className="transition-opacity hover:opacity-60">
                Home
              </Link>
              <Link
                href="/#credo"
                className="transition-opacity hover:opacity-60"
              >
                Credo
              </Link>
              <Link
                href="/#experience"
                className="transition-opacity hover:opacity-60"
              >
                Experience
              </Link>
            </nav>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.14, ease: EASE_MICRO }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5efe0]/85 transition-opacity duration-200 hover:opacity-65 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe0]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
