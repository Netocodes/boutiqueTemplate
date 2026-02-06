"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, ShoppingCart } from "lucide-react";

const navLinks = [
    { label: "Store", href: "/store" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

const MainNavbar: React.FC = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === "/" ? pathname === href : pathname.startsWith(href);

    return (
        <header className="sticky top-0 z-40  backdrop-blur-xl">
            <div className="mx-auto w-full  md:max-w-10/12 px-4 pt-4 pb-3 md:px-6 lg:px-8">
                {/* Floating glass nav */}
                <nav className="relative flex items-center justify-between gap-4 rounded-full border border-white/10 bg-background/75 px-3 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                    {/* Left: Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2"
                        aria-label="Boutique home"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-rose-400 to-purple-500 shadow-lg shadow-amber-500/40">
                            <span className="text-[11px] font-semibold tracking-[0.22em] text-slate-950">
                                LB
                            </span>
                        </div>
                        <div className="hidden flex-col leading-tight sm:flex">
                            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-gray-dim">
                                Luxe Boutique
                            </span>
                            <span className="text-[11px] text-slate-400">
                                Online store · Live dashboard
                            </span>
                        </div>
                    </Link>

                    {/* Center: nav links (desktop) */}
                    <div className="hidden flex-1 items-center justify-center md:flex">
                        <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/70 px-2 py-1 text-[13px] font-medium text-slate-200 shadow-inner shadow-black/40">
                            {navLinks.map((link) => {
                                const active = isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`relative rounded-full px-3 py-1 transition-all ${active
                                            ? "bg-white text-slate-950 shadow-sm"
                                            : "text-slate-300 hover:text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {link.label}
                                        {active && (
                                            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-slate-900/10" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: actions (desktop) */}
                    <div className="hidden items-center gap-2 md:flex">
                        {/* Admin entry */}
                        <Link
                            href="/admin"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/70 px-3 py-1.5 text-[11px] font-medium text-slate-200 shadow-sm hover:border-amber-300/70 hover:text-amber-100"
                        >
                            <ShoppingCart className="h-3.5 w-3.5" />

                        </Link>

                        {/* Customer sign in */}
                        <Link
                            href="/auth/signin"
                            className="inline-flex items-center justify-center gap-x-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-950 shadow-md shadow-white/30 hover:bg-amber-200"
                        >
                            <Shield className="h-3.5 w-3.5" />
                            <span>Admin</span>
                        </Link>
                    </div>

                    {/* Mobile: menu button */}
                    <button
                        type="button"
                        onClick={() => setOpen((prev) => !prev)}
                        className="inline-flex items-center justify-center rounded-full border border-white/20 bg-slate-900/80 p-2 text-slate-100 shadow-sm hover:bg-slate-800 md:hidden"
                        aria-label="Toggle navigation"
                    >
                        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    </button>
                </nav>

                {/* Mobile menu */}
                {open && (
                    <div className="mt-2 rounded-3xl border border-white/10 bg-secondary-foreground p-3 text-sm text-slate-100 shadow-2xl shadow-black/60 md:hidden">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => {
                                const active = isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className={`flex items-center justify-between rounded-2xl px-3 py-2 transition ${active
                                            ? "bg-white text-slate-950"
                                            : "hover:bg-white/5 text-slate-100"
                                            }`}
                                    >
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-3 border-t border-white/10 pt-3 flex flex-col gap-2">
                            <Link
                                href="/auth/signin"
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-center rounded-full bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-950 hover:bg-amber-200"
                            >
                                Customer sign in
                            </Link>
                            <Link
                                href="/admin"
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-slate-900 px-3 py-2 text-[11px] font-medium text-slate-100 hover:border-amber-300/70 hover:text-amber-100"
                            >
                                <Shield className="h-3.5 w-3.5" />
                                <span>Admin dashboard</span>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default MainNavbar;
