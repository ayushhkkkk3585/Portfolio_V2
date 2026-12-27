import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative z-20 min-h-[100svh] w-full overflow-x-clip bg-[#e1dcc3] text-[#211c17]">

            {/* Hero text */}
            <div
                id="home"
                className="absolute left-1/2 top-[27%] z-10 w-full -translate-x-1/2 px-4 text-center md:top-[25%] motion-safe:animate-[hero-fade-up_0.75s_cubic-bezier(0.22,1,0.36,1)_both]"
            >
                <p className="mb-2 text-md font-medium text-[#211c17]/70 md:text-[18px]">
                    Hi, I'm
                </p>

                <div className="group inline-flex items-center justify-center gap-3 md:gap-5">
                    <span
                        aria-hidden="true"
                        className="font-serif text-2xl transition-transform duration-300 ease-out group-hover:-translate-x-1.5 md:text-4xl motion-reduce:transition-none"
                    >
                        &lt;
                    </span>

                    <h1 className="font-serif text-[50px] italic leading-tight tracking-[-0.02em] underline decoration-[1px] underline-offset-[5px] md:text-[length:clamp(52px,6vw,92px)] md:underline-offset-8">
                        Ayush Khalate
                    </h1>

                    <span
                        aria-hidden="true"
                        className="font-serif text-2xl transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:text-4xl motion-reduce:transition-none"
                    >
                        &gt;
                    </span>
                </div>

                <p className="mt-5 font-sans text-[15px] font-medium tracking-[0.02em] text-[#211c17]/75 md:mt-4 md:text-[15px] leading-relaxed">
                    <span className="hidden md:inline">
                        Current : Associate Engineer @ Indus Valley Partners (IVP)
                    </span>

                    <span className="md:hidden">
                        Current : Associate Engineer
                        <br />
                        @ Indus Valley Partners (IVP)
                    </span>
                </p>
            </div>

            {/* Left hand */}
            <div className="absolute left-[-5%] top-[50%] z-20 w-[48%] md:left-[-3%] md:top-[30%] md:w-[min(32vw,48svh)] motion-safe:animate-[hero-hand-left_1s_cubic-bezier(0.22,1,0.36,1)_both]">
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
            <div className="absolute right-[-5%] top-[50%] z-20 w-[48%] md:right-[-3%] md:top-[30%] md:w-[min(32vw,48svh)] motion-safe:animate-[hero-hand-right_1s_cubic-bezier(0.22,1,0.36,1)_both]">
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