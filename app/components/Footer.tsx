"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";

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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const currentYear = useSyncExternalStore(
    subscribeNoop,
    () => new Date().getFullYear(),
    () => null
  );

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

  // border-t border-[#211c17]/15
  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#e1dcc3] via-[#e1dcc3] to-[#dcd4b4] text-[#211c17]"
    >
      {/* Main Correspondence Content — sits cleanly in the open sky above the clouds */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-24 pb-56 sm:pb-72 md:px-12 md:pt-32 md:pb-84 lg:pb-[360px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start md:gap-12">
          {/* Left Column — Headline + Email Directory */}
          <div className="md:col-span-7">
            <div className="mb-6 flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full bg-[#570b0b]"
                aria-hidden="true"
              />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#211c17]/60">
                Bruh contact me ASAP
              </span>
            </div>

            <h2
              id="footer-heading"
              className="font-sans text-[42px] font-medium leading-[1.02] tracking-[-0.035em] text-[#211c17] sm:text-[54px] lg:text-[64px]"
            >
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em] underline decoration-[#570b0b]/60 decoration-[1.5px] underline-offset-[6px]">
                enduring.
              </span>
            </h2>

            <p className="mt-5 max-w-md font-sans text-sm font-normal leading-relaxed text-[#211c17]/70 sm:text-[15px]">
              I like to create that&apos;s why I do what I do. If you have a project, an idea, or just want to say hi, feel free to reach out. I&apos;m always open to new opportunities and collaborations.
            </p>

            {/* Email Addresses */}
            <div className="mt-9 space-y-3">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#211c17]/50">
                Electronic Mail
              </p>

              <ul className="divide-y divide-[#211c17]/15 border-y border-[#211c17]/15">
                {emails.map((item) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#570b0b]/85">
                          {item.label}
                        </span>
                        <a
                          href={`mailto:${item.address}`}
                          className="group inline-flex items-center gap-2 font-serif text-xl tracking-[-0.01em] text-[#211c17] transition-colors hover:text-[#570b0b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] sm:text-2xl"
                        >
                          <Mail
                            className="h-4 w-4 shrink-0 text-[#211c17]/45 transition-colors group-hover:text-[#570b0b]"
                            aria-hidden="true"
                          />
                          <span className="truncate underline decoration-[#211c17]/25 decoration-1 underline-offset-4 transition-colors group-hover:decoration-[#570b0b]">
                            {item.address}
                          </span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        aria-label={`Copy ${item.label} email address`}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#211c17]/20 bg-[#e1dcc3]/80 px-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#211c17]/75 backdrop-blur-xs transition-all duration-150 hover:border-[#211c17]/50 hover:text-[#211c17] active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                      >
                        {isCopied ? (
                          <span className="inline-flex items-center gap-1.5 animate-in zoom-in-90 fade-in duration-150 motion-reduce:animate-none">
                            <Check className="h-3 w-3 text-[#570b0b]" />
                            <span className="text-[#570b0b]">Copied</span>
                          </span>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column — Social Channels Ledger */}
          <div className="md:col-span-5 md:pt-10">
            <div className="border border-[#211c17]/15 bg-[#e1dcc3]/65 p-5 backdrop-blur-[2px] sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#211c17]/15 pb-3">
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#211c17]/55">
                  Channels · Elsewhere
                </span>
                <span className="font-serif text-sm italic text-[#211c17]/60">
                  Index
                </span>
              </div>

              <ul className="divide-y divide-[#211c17]/12">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="font-sans text-[11px] font-medium tabular-nums text-[#211c17]/40 transition-colors group-hover:text-[#570b0b]">
                          {social.index}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-serif text-[22px] leading-none text-[#211c17] transition-colors group-hover:text-[#570b0b]">
                            {social.name}
                          </span>
                          <span className="mt-1 block truncate font-sans text-[11px] text-[#211c17]/55">
                            {social.handle}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#211c17]/15 text-[#211c17]/70 transition-all duration-200 group-hover:border-[#570b0b]/50 group-hover:bg-[#570b0b] group-hover:text-[#e1dcc3]">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Horizon Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none"
      >
        <Image
          src="/cloud.png"
          alt=""
          width={1448}
          height={724}
          sizes="100vw"
          className="h-[300px] w-full object-cover object-bottom sm:h-[420px] md:h-auto"
        />
      </div>

      {/* Subtle Bottom Scrim for Colophon Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-[#211c17]/80 via-[#211c17]/35 to-transparent"
      />

      {/* Colophon Bar */}
      <div className="relative z-10 border-t border-[#f5efe0]/15 px-5 py-5 text-[#f5efe0] md:px-12">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#f5efe0]/85 tabular-nums">
            <span>{currentYear ? `© ${currentYear} Ayush Khalate` : "© Ayush Khalate"}</span>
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
              <Link
                href="/"
                className="transition-opacity hover:opacity-60"
              >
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

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#f5efe0]/30 bg-[#211c17]/30 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5efe0] backdrop-blur-xs transition-all duration-200 hover:border-[#f5efe0]/70 hover:bg-[#211c17]/55 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5efe0]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
