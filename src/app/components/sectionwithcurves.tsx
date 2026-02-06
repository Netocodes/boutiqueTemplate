"use client";

import React from "react";
import clsx from "clsx";

interface Props {
    children: React.ReactNode;
    className?: string;   // extra classes for the section
    curveColor?: string;  // color of the waves (should match PAGE background, not section bg)
    height?: number;      // height of the wave SVG
}

const SectionWithCurves = ({
    children,
    className,
    curveColor = "#ffffff", // white waves against black section (like your image)
    height = 70,
}: Props) => {
    return (
        <section
            className={clsx(
                "relative w-full bg-black text-white py-16 md:py-20",
                className
            )}
        >
            {/* TOP WAVE (white cutting into black) */}
            <div
                className="pointer-events-none absolute -top-1.5 left-0 w-full overflow-hidden leading-0 bg-white"
                style={{ height }}
            >
                <svg
                    className="block w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="
              M0,40 
              L120,50 
              C240,60 360,55 480,45 
              C600,35 720,25 840,30 
              C960,35 1080,55 1200,60 
              L1320,65 
              L1440,55 
              L1440,0 
              L0,0 
              Z
            "
                        fill={curveColor}
                    />
                </svg>
            </div>

            {/* CONTENT */}
            <div className="relative z-10">{children}</div>

            {/* BOTTOM WAVE (same shape, flipped) */}
            <div
                className="pointer-events-none absolute -bottom-[1px] left-0 w-full overflow-hidden leading-[0] rotate-180"
                style={{ height }}
            >
                <svg
                    className="block w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="
              M0,40 
              L120,50 
              C240,60 360,55 480,45 
              C600,35 720,25 840,30 
              C960,35 1080,55 1200,60 
              L1320,65 
              L1440,55 
              L1440,0 
              L0,0 
              Z
            "
                        fill={curveColor}
                    />
                </svg>
            </div>
        </section>
    );
};

export default SectionWithCurves;
