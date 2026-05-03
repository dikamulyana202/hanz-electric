"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Home, Building2, Factory, CircuitBoard, Cable } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
    Home,
    Building2,
    Factory,
    CircuitBoard,
    Cable,
};

export default function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeService = serviceCategories[activeIndex];
    const ActiveIcon = iconMap[activeService.icon] || Home;

    return (
        <section className="py-12 sm:py-16 bg-navy" id="layanan">
            <div className="container mx-auto px-4 md:px-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row gap-8 mb-10 sm:mb-14 items-start lg:items-center">
                    <div className="lg:w-1/4">
                        <span className="border border-white/30 rounded-md px-4 py-1 text-sm font-bold text-white uppercase tracking-wider">
                            LAYANAN KAMI
                        </span>
                    </div>
                    <div className="lg:w-3/4">
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-white leading-tight">
                            LAYANAN KELISTRIKAN KOMPREHENSIF
                            <br className="hidden sm:block" />
                            UNTUK RUMAH, KANTOR &amp; PABRIK
                        </h2>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 h-auto">
                    {/* Left: Menu */}
                    <div className="lg:w-1/3 flex flex-col bg-white/5 border border-white/10 overflow-y-auto hide-scrollbar rounded">
                        {serviceCategories.map((service, index) => (
                            <button
                                key={service.id}
                                className={cn(
                                    "font-bold py-4 sm:py-5 px-5 sm:px-6 flex items-center gap-4 transition text-left border-b border-white/5 last:border-b-0",
                                    index === activeIndex
                                        ? "bg-blue-primary text-white"
                                        : "hover:bg-white/5 text-gray-300"
                                )}
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Pilih layanan ${service.title}`}
                            >
                                <span
                                    className={cn(
                                        "text-xs font-normal opacity-60",
                                        index === activeIndex ? "text-blue-300" : "text-gray-500"
                                    )}
                                >
                                    [{service.number}]
                                </span>
                                <span className="text-xs sm:text-sm uppercase tracking-wide">{service.title}</span>
                            </button>
                        ))}
                    </div>

                    {/* Right: Content Card */}
                    <div className="lg:w-2/3 bg-white/5 border border-white/10 rounded p-5 flex flex-col md:flex-row gap-10 relative overflow-hidden">
                        <div className="md:w-1/2 flex flex-col gap-10 relative z-10">
                            <div className="w-14 h-14 bg-yellow-accent rounded-full shadow-lg shadow-yellow-accent/20" />
                            <div className="flex flex-col gap-6">
                                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                    {activeService.description}
                                </p>
                                <div>
                                    <Link
                                        href={`/layanan/${activeService.id}`}
                                        className="inline-block bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 px-10 rounded transition duration-300 shadow-xl shadow-yellow-accent/10"
                                    >
                                        Lebih Lanjut
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex items-center justify-end">
                            <div className="relative aspect-4/3 h-65 overflow-hidden shadow-2xl">
                                <Image
                                    src={activeService.image}
                                    alt={activeService.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
