"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Play, Shield, CheckLine } from "lucide-react";
import { usePathname } from "next/navigation";
import Hero from "./components/herosection";
import ProjectOverView from "./components/projectOverView";
import SectionWithCurves from "./components/sectionwithcurves";
import WavvyBgContent from "./components/sectionwithcurves";
import DomeGallery from "./components/netoBits/DomeGallery";

const navLinks = [
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const BoutiqueLanding: React.FC = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      <Hero />
      <ProjectOverView />
      <WavvyBgContent className="h-screen md:h-[70vh]">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-6">
          STREETWEAR, ADRENALINE, GEAR
        </h1>

        <p className="text-gray-200 text-lg font-semibold font-sans leading-relaxed tracking-wider mb-10">
          El Regos na the real plug for premium fashion — quality clothes wey fine die,
          correct boutique vibes, and service wey go make you feel like royalty. If you love better style, clean fit, and luxury wey dey speak class, na here you suppose dey shop.
        </p>
        <div className="flex flex-col items-center md:flex-row gap-8 md:gap-16">

          <ul className="space-y-3 text-sm md:text-base">
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> We offer fast and reliable home deliveries
            </li>
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> Secure in-app payments — no stories, no wahala
            </li>
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> Customer support that actually listens
            </li>
          </ul>

          <ul className="space-y-3 text-sm md:text-base">
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> Blog page launching soon for fashion trends
            </li>
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> Exclusive updates on new collections & drops
            </li>
            <li className="flex items-center text-start gap-2">
              <span><CheckLine className="size-4 text-primary" /></span> Designed with premium UX standards in mind
            </li>
          </ul>

        </div>


      </WavvyBgContent>
      <div className="" style={{ width: '100%', height: '70vh' }}>
        <DomeGallery
          fit={0.8}
          minRadius={600}
          maxVerticalRotationDeg={0}
          segments={34}
          dragDampening={2}
          grayscale
        />
      </div>

    </>
  );
};

export default BoutiqueLanding;
