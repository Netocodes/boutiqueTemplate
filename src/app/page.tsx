"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Play, Shield } from "lucide-react";
import { usePathname } from "next/navigation";
import Hero from "./components/herosection";
import ProjectOverView from "./components/projectOverView";
import SectionWithCurves from "./components/sectionwithcurves";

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
      {/* <SectionWithCurves
        className="bg-black text-white py-20"
        curveColor="#000" // or currentColor
        height={90} // adjust curve height
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-6">
            STREETWEAR, ADRENALINE, GEAR
          </h1>

          <p className="text-gray-300 leading-relaxed mb-10">
            Born from the energy of the streets, VOLT creates streetwear inspired by extreme riders...
          </p>

          <div className="text-xl font-bold tracking-wide">
            VOLT
          </div>
        </div>
      </SectionWithCurves> */}
    </>
  );
};

export default BoutiqueLanding;
