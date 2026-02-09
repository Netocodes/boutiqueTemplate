"use client";

import React from "react";
import clsx from "clsx";
import Image from "next/image";

interface Props {
    children: React.ReactNode;
    className?: string;
}

const WavvyBgContent = ({ children, className }: Props) => {
    return (
        <section
            className={clsx(
                "relative w-full overflow-hidden text-white",
                className
            )}
        >
            {/* Background image */}
            <Image
                src="/wavydarkbg.png"
                alt="Volt background"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />

            {/* Centered content */}
            <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
                <div className="max-w-3xl mx-auto text-center">
                    {children}
                </div>
            </div>
        </section>
    );
};

export default WavvyBgContent;
