"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Phone, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/navigation";
import { serviceCategories } from "@/data/services";
import { PHONE_DISPLAY } from "@/constants/whatsapp";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    return (
        <header className="bg-white py-4 shadow-sm relative z-50">
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2" aria-label="PT Hanz Elektrik Sinergi - Beranda">
                    <Zap className="w-8 h-8 text-blue-primary" />
                    <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
                        PT Hanz Elektrik Sinergi
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-gray-600" aria-label="Navigasi utama">
                    {navLinks.map((link) => (
                        <div
                            key={link.label}
                            className="relative group"
                            onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                href={link.href}
                                className={`hover:text-gray-900 flex items-center gap-1 transition py-2 ${link.label === "Layanan" ? "text-gray-900" : ""
                                    }`}
                            >
                                {link.label}
                                {link.hasDropdown && <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", activeDropdown === link.label ? "rotate-180" : "")} />}
                            </Link>

                            {link.hasDropdown && activeDropdown === link.label && (
                                <div className="absolute top-full left-0 w-64 bg-white border border-gray-100 shadow-xl rounded-lg py-3 translate-y-0 opacity-100 transition-all duration-300">
                                    {serviceCategories.map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/layanan/${service.id}`}
                                            className="block px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-primary transition"
                                        >
                                            {service.title}
                                        </Link>
                                    ))}
                                    <div className="border-t border-gray-100 mt-2 pt-2">
                                        <Link
                                            href="/layanan"
                                            className="block px-4 py-2 text-sm font-bold text-blue-primary hover:bg-blue-50 transition"
                                        >
                                            Lihat Semua Layanan
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* CTA Desktop */}
                <div className="hidden lg:flex items-center gap-4">
                    <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center gap-3">
                        <div className="bg-yellow-accent p-2 rounded-full text-navy">
                            <Phone className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">Hubungi Kami</p>
                            <p className="font-bold text-gray-900">{PHONE_DISPLAY}</p>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 top-full z-50">
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-4" aria-label="Navigasi mobile">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-gray-600 hover:text-gray-900 font-medium py-2 transition"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                            <div className="bg-yellow-accent p-2 rounded-full text-navy">
                                <Phone className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium">Hubungi Kami</p>
                                <p className="font-bold text-gray-900">{PHONE_DISPLAY}</p>
                            </div>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
