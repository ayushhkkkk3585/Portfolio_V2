"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <section className="relative z-20 min-h-[100svh] w-full overflow-x-clip bg-[#e1dcc3] text-[#211c17]">

            {/* Navigation */}
            <nav className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-5 py-5 md:px-12 md:py-7">

                <a href="#" className="flex items-center gap-2.5">
                    <span className="h-7 w-7 rounded-full bg-[#570b0b] md:h-[30px] md:w-[30px]" />
                    <span className="font-sans text-sm font-medium tracking-[-0.015em] md:text-[15px]">
                        U good bruh?
                    </span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-9 font-sans text-[13px] font-medium tracking-[0.14em] md:flex">
                    <a href="#home" className="transition-opacity hover:opacity-50">
                        Home
                    </a>
                    <a href="#about" className="transition-opacity hover:opacity-50">
                        About
                    </a>
                    <a href="#contact" className="transition-opacity hover:opacity-50">
                        Contact
                    </a>
                </div>

                {/* Mobile menu */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    className="text-xl md:hidden"
                >
                    {menuOpen ? "×" : "≡"}
                </button>

                {menuOpen && (
                    <div className="absolute right-5 top-16 flex min-w-32 flex-col gap-4 rounded-sm bg-[#e1dcc3] p-5 font-sans text-xs font-medium uppercase tracking-[0.14em] shadow-md md:hidden">
                        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                    </div>
                )}
            </nav>

            {/* Hero text */}
            <div
                id="home"
                className="absolute left-1/2 top-[27%]   z-10 w-full -translate-x-1/2 px-4 text-center md:top-[25%]"
            >
                <p className="mb-2 text-sm font-medium text-[#211c17]/70 md:text-[18px]">
                    Hi, I'm
                </p>

                <div className="flex items-center justify-center gap-3 md:gap-5">
                    <span className="font-serif text-2xl md:text-4xl">&lt;</span>

                    <h1 className="font-serif text-[38px] italic leading-tight tracking-[-0.02em] underline decoration-[1px] underline-offset-[5px] md:text-[length:clamp(52px,6vw,92px)] md:underline-offset-8">
                        Ayush Khalate
                    </h1>

                    <span className="font-serif text-2xl md:text-4xl">&gt;</span>
                </div>

                <p className="mt-5 font-sans text-[12px] font-medium tracking-[0.02em] text-[#211c17]/75 md:mt-4 md:text-[15px] leading-relaxed">
                    <span className="hidden md:inline">
                        Labour : Associate Engineer @ Indus Valley Partners (IVP)
                    </span>

                    <span className="md:hidden">
                        Labour : Associate Engineer
                        <br />
                        @ Indus Valley Partners (IVP)
                    </span>
                </p>
            </div>

            {/* Left hand */}
            <div className="absolute left-[-5%] top-[50%] z-20 w-[48%] md:left-[-3%] md:top-[30%] md:w-[min(32vw,48svh)]">
                <Image
                    src="/left.png"
                    alt="Reaching hand from the left"
                    width={504}
                    height={259}
                    priority
                    className="h-auto w-full object-contain"
                />
            </div>

            {/* Right hand */}
            <div className="absolute right-[-5%] top-[50%] z-20 w-[48%] md:right-[-3%] md:top-[30%] md:w-[min(32vw,48svh)]">
                <Image
                    src="/right.png"
                    alt="Reaching hand from the right"
                    width={528}
                    height={259}
                    priority
                    className="h-auto w-full object-contain"
                />
            </div>

            {/* <Image
                src="/crowd.png"
                alt="The Last Supper"
                fill
                priority
                sizes="100vw"
                className="object-cover md:w-4/5 mx-auto object-top md:object-bottom"
            /> */}

            {/* Last Supper Crowd */}
            <Image
                src="/final1.png"
                alt="The Last Supper"
                width={1920}
                height={600}
                priority
                sizes="(min-width: 768px) 100vw, 200vw"
                className="pointer-events-none absolute bottom-7 md:bottom-14 left-1/2 z-20 h-auto w-[200%] max-w-none -translate-x-1/2 translate-y-[22%] opacity-60 md:w-full md:translate-y-[24%]"
            />


            {/* Last Supper Crowd */}
            {/* <div className="absolute  bottom-0 left-0 z-10 w-full">
                <Image
                    src="/crowd.png"
                    alt="The Last Supper"
                    width={1920}
                    height={600}
                    priority
                    sizes="100vw"
                    className="h-auto md:mt-6 mx-auto md:w-4/5 object-contain object-bottom"
                />
            </div> */}

        </section>
    );
}