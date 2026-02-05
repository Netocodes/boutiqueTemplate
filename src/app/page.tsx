"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Play, Shield } from "lucide-react";
import { usePathname } from "next/navigation";
import Hero from "./components/herosection";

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
    <Hero />
  );
};

export default BoutiqueLanding;
