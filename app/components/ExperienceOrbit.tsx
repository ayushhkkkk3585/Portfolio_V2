
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const experiences = [
    {
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
        alt: "Portrait photography",
    },
    {
        src: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800",
        alt: "Fashion portrait",
    },
    {
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
        alt: "Creative portrait",
    },
    {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
        alt: "Editorial portrait",
    },
    {
        src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800",
        alt: "Lifestyle photography",
    },
    {
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
        alt: "Portrait",
    },
    {
        src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
        alt: "Fashion editorial",
    },
    {
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
        alt: "Portrait photography",
    },
    {
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
        alt: "Portrait",
    },
    {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
        alt: "Lifestyle",
    },
];

export default function ExperienceOrbit() {
    const stageRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const stage = stageRef.current;

        const cards = cardsRef.current.filter(
            (card): card is HTMLDivElement => card !== null
        );

        if (!stage || !cards.length) return;

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 769px)",
                mobile: "(max-width: 768px)",
                reducedMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const conditions = context.conditions as {
                    desktop: boolean;
                    mobile: boolean;
                    reducedMotion: boolean;
                };

                const isMobile = conditions.mobile;

                // Responsive configuration
                const config = {
                    cardWidth: isMobile ? 125 : 320,
                    cardHeight: isMobile ? 175 : 420,
                    gap: isMobile ? 5 : 28,

                    // How much the cards curve towards the edges
                    perspectiveDepth: isMobile ? 180 : 260,

                    // Rotation of side cards
                    sideRotation: isMobile ? 65 : 58,

                    // Animation duration
                    duration: 32,
                };

                const spacing = config.cardWidth + config.gap;
                const totalWidth = cards.length * spacing;

                const progress = { x: 0 };

                const stageWidth = stage.clientWidth;

                // Draw the curved image belt
                const render = () => {
                    const width = stage.clientWidth;

                    cards.forEach((card, index) => {
                        // Continuous horizontal position
                        let x =
                            index * spacing -
                            totalWidth / 2 +
                            spacing / 2 -
                            progress.x;

                        // Seamless wrapping
                        x =
                            ((((x + totalWidth / 2) % totalWidth) +
                                totalWidth) %
                                totalWidth) -
                            totalWidth / 2;

                        // Normalized distance from centre
                        const normalized = Math.max(
                            -1,
                            Math.min(1, x / (width * 0.65))
                        );

                        const distance = Math.abs(normalized);

                        // Cards become larger towards edges
                        const scale = 0.72 + distance * 0.50;

                        // Side cards turn away from viewer
                        const rotateY =
                            normalized * config.sideRotation;

                        // 3D depth
                        const z =
                            -config.perspectiveDepth / 2 +
                            distance * config.perspectiveDepth;

                        // Slight vertical curve
                        const y =
                            distance * distance *
                            (isMobile ? 3 : 12);

                        // Depth hierarchy
                        const opacity = 1 - distance * 0.12;

                        gsap.set(card, {
                            x,
                            y,
                            z,
                            scale,
                            rotationY: rotateY,
                            rotationX: normalized * 2,
                            opacity,
                            zIndex: Math.round(
                                100 - distance * 40
                            ),
                            force3D: true,
                        });
                    });
                };

                // Initial positioning
                render();

                // Continuous rotation
                let tween: gsap.core.Tween | null = null;

                if (!conditions.reducedMotion) {
                    tween = gsap.to(progress, {
                        x: totalWidth,
                        duration: config.duration,
                        ease: "none",
                        repeat: -1,
                        onUpdate: render,
                    });
                }

                // Responsive resizing
                const resizeObserver = new ResizeObserver(() => {
                    render();
                });

                resizeObserver.observe(stage);

                return () => {
                    tween?.kill();
                    resizeObserver.disconnect();
                };
            }
        );

        return () => mm.revert();
    }, []);

    return (
        <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white">

            {/* 3D Carousel Stage */}
            <div
                ref={stageRef}
                className="relative h-[100svh] w-full overflow-hidden"
                style={{
                    perspective: "900px",
                    perspectiveOrigin: "50% 50%",
                    transformStyle: "preserve-3d",
                }}
            >

                {/* Individual Carousel Cards */}
                {experiences.map((item, index) => (
                    <div
                        key={`${item.src}-${index}`}
                        ref={(el) => {
                            cardsRef.current[index] = el;
                        }}
                        className="absolute left-1/2 top-1/2 h-[175px] w-[125px] md:h-[420px] md:w-[320px]"
                        style={{
                            transformStyle: "preserve-3d",
                            transformOrigin: "center center",
                            backfaceVisibility: "visible",
                            willChange: "transform",
                        }}
                    >
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            priority={index < 4}
                            sizes="(max-width: 768px) 125px, 320px"
                            draggable={false}
                            className="select-none object-cover"
                        />
                    </div>
                ))}

            </div>
        </section>
    );
}
