"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Hero: React.FC = () => {
    return (
        <section className="relative w-full overflow-x-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/heroBackground.png"
                    alt="Luxury boutique interior"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />

                {/* Soft Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* HERO CONTENT */}
            <div className="relative mx-auto max-w-6xl px-4 md:px-8 py-14 md:py-20">
                <div
                    className="
                        flex flex-col md:flex-row 
                        justify-between 
                        items-start md:items-center 
                        gap-10 md:gap-12 
                        md:min-h-[70vh]
                    "
                >
                    {/* LEFT SIDE */}
                    <div className="flex flex-col justify-center flex-1">
                        {/* HEADLINE */}
                        <h1
                            className="max-w-xl text-4xl sm:text-5xl md:text-6xl font-light tracking-wide leading-[1.1] text-white/95"
                            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                        >
                            THE <br />
                            <span className="text-white/95">FLAWLESS</span> <br />
                            <span className="bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent">
                                BOUTIQUE.
                            </span>
                        </h1>

                        {/* SUBTEXT */}
                        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
                            Elevate your online presence in a curated, premium space tailored for modern boutiques.
                        </p>

                        {/* CTA BUTTONS */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <Link
                                href="/store"
                                className="rounded-full bg-white/90 px-7 py-3 text-sm font-medium text-slate-900 shadow-md shadow-black/30 backdrop-blur-sm hover:bg-white"
                            >
                                Explore Collection
                            </Link>

                            <Link
                                href="/dashboard/preview"
                                className="rounded-full border border-white/40 px-7 py-3 text-sm font-medium text-white/90 backdrop-blur-sm hover:border-white hover:text-white"
                            >
                                View Dashboard
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT GLASS CARD — Visible on both mobile & desktop */}
                    <div
                        className="
                            w-full md:w-[380px] max-w-sm
                            mt-8 md:mt-0 
                            rounded-[28px] 
                            bg-white/10 backdrop-blur-2xl 
                            border border-white/20 
                            shadow-[0_8px_40px_rgba(0,0,0,0.35)] 
                            p-5 sm:p-6 
                        "
                    >
                        {/* TAGS */}
                        <div className="flex items-center gap-2 mb-4">
                            {["Interior", "Demo", "Video"].map((tag, i) => (
                                <span
                                    key={i}
                                    className={`
                                        px-3 py-1 rounded-full text-xs 
                                        ${tag === "Video"
                                            ? "bg-white text-slate-900 font-medium"
                                            : "bg-white/10 text-white/70 border border-white/20"
                                        }
                                    `}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* TITLE */}
                        <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
                            Boutique walkthrough
                        </h3>

                        {/* DESCRIPTION */}
                        <p className="text-sm text-white/70 leading-relaxed mb-4">
                            A short preview showing the premium boutique experience designed for your brand.
                        </p>

                        {/* VIDEO THUMBNAIL */}
                        <div className="relative w-full h-[140px] sm:h-[160px] rounded-xl overflow-hidden mb-4">
                            <Image
                                src="/heroBackground.png"
                                alt="Boutique preview"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 380px"
                            />

                            {/* Play button */}
                            <button className="absolute inset-0 flex items-center justify-center">
                                <span
                                    className="
                                        flex h-12 w-12 items-center justify-center rounded-full 
                                        bg-white/90 text-slate-900 shadow-lg shadow-black/40
                                    "
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="h-5 w-5 ml-1"
                                    >
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </span>
                            </button>
                        </div>

                        {/* SOCIAL PROOF */}
                        <div className="flex items-center gap-3">
                            <div
                                className="
                                    h-11 w-11 
                                    rounded-2xl bg-white/15 border border-white/20 
                                    flex items-center justify-center 
                                    text-lg font-semibold text-white
                                "
                            >
                                4+
                            </div>

                            <div className="flex flex-col">
                                <p className="text-sm text-white font-medium">Boutique concepts launched</p>
                                <p className="text-xs text-white/60">Tailored demos for your brand</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
