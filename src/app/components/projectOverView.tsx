"use client";

import Image from "next/image";
import Autoplay from "embla-carousel-autoplay"

// import { Button } from "./ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

const categories = [
    {
        key: "clothes",
        title: "CLOTHES",
        description:
            "Clothing for every occasion and style. Build outfits that feel effortless and refined.",
        image: "/clothes.jpg",
        link: "#clothes",
    },
    {
        key: "shoes",
        title: "SHOES",
        description:
            "Explore our range to find the perfect fit that complements your style and movement.",
        image: "/shoes.jpg",
        link: "#shoe",
    },
    {
        key: "accessories",
        title: "ACCESSORIES",
        description:
            "Carefully curated pieces designed to finish your look with a subtle, luxurious touch.",
        image: "/accessories.jpg",
        link: "#accessories",
    },
    {
        key: "slides",
        title: "ACCESSORIES",
        description:
            "Carefully curated pieces designed to finish your look with a subtle, luxurious touch.",
        image: "/accessories.jpg",
        link: "#accessories",
    },
    {
        key: "senators",
        title: "ACCESSORIES",
        description:
            "Carefully curated pieces designed to finish your look with a subtle, luxurious touch.",
        image: "/accessories.jpg",
        link: "#accessories",
    },
];

const ProjectOverView = () => {

    return (
        <section className="bg-background py-14 md:py-18">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                {/* Heading + vertical line */}
                <div className="flex flex-col items-center mb-10 md:mb-14">
                    <div className="hidden md:block h-8 w-px bg-neutral-300 mb-3" />
                    <span className="text-[11px] tracking-[0.28em] uppercase text-neutral-500">
                        Categories
                    </span>
                    <div className="hidden md:block h-8 w-px bg-neutral-300 mt-3" />
                </div>

                {/* Carousel wrapper */}
                <div className="flex justify-center">
                    <Carousel
                        opts={{
                            align: "start",
                        }}
                        plugins={[
                            Autoplay({
                                delay: 2000,
                            }),
                        ]}
                        className="w-full max-w-10/12 sm:max-w-md md:max-w-10/12"
                    >
                        <CarouselContent>
                            {categories.map((cat) => (
                                <CarouselItem
                                    key={cat.key}
                                    className="basis-full sm:basis-1/2 md:basis-1/3"
                                >
                                    <div className="flex flex-col items-center text-center px-2 sm:px-6 pb-6">
                                        {/* Image block */}
                                        <div className="relative w-full max-w-xs md:max-w-none aspect-[3/4] overflow-hidden rounded-sm">
                                            <Image
                                                src={cat.image}
                                                alt={cat.title}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 90vw, 33vw"
                                            />
                                        </div>

                                        {/* Title */}
                                        <h3 className="mt-6 text-[20px] tracking-[0.32em] uppercase text-neutral-800">
                                            {cat.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="mt-3 text-[13px] leading-relaxed text-neutral-500 max-w-xs">
                                            {cat.description}
                                        </p>

                                        {/* Optional button */}

                                        <Button className="my-4 bg-transparent backdrop-blur-xl border-2 p-4 border-primary text-xl text-gray-soft">
                                            Shop Now
                                        </Button>

                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
            </div>
        </section>
    );
};

export default ProjectOverView;
