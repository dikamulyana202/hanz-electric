"use client"
import { ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";

const carouselItems = [
    {
        id: "01",
        title: "Pencarian Gangguan Listrik",
        image: "/images/with.jpeg",
    },
    {
        id: "02",
        title: "Keamanan Listrik & Sertifikasi",
        image: "/images/without2.jpeg",
    },
    {
        id: "03",
        title: "Peningkatan & Pembaruan Sistem",
        image: "/images/without3.jpeg",
    },
    {
        id: "04",
        title: "Instalasi Panel Industri",
        image: "/images/with.jpeg",
    },
];

export default function ServiceCarousel() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
            setScrollProgress(progress);
        }
    };

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { clientWidth } = scrollRef.current;
            const scrollAmount = direction === "left" ? -clientWidth / 2 : clientWidth / 2;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const currentRef = scrollRef.current;
        if (currentRef) {
            currentRef.addEventListener("scroll", handleScroll);
        }
        return () => {
            if (currentRef) {
                currentRef.removeEventListener("scroll", handleScroll);
            }
        };
    }, []);

    return (
        <div className="w-full mt-12 overflow-hidden">
            <div
                ref={scrollRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar pb-8 snap-x snap-mandatory"
            >
                {carouselItems.map((item, index) => (
                    <div
                        key={item.id}
                        className={`shrink-0 relative rounded-2xl overflow-hidden group snap-start transition-all duration-500 h-[320px] sm:h-[390px] md:h-[500px] ${index === 0
                            ? "w-[280px] sm:w-[450px] md:w-[600px]"
                            : "w-[180px] sm:w-[240px] md:w-[280px]"
                            }`}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                        {/* Number Indicator */}
                        <div className="absolute top-6 left-6 bg-black/20 backdrop-blur-md border border-white/20 rounded-full w-10 h-10 flex items-center justify-center text-white text-xs font-bold">
                            {item.id}
                        </div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                            <h3 className={`text-white font-bold mb-0 leading-tight ${index === 0 ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                                }`}>
                                {item.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation & Progress */}
            <div className="flex items-center justify-between mt-4">
                <div className="flex-1 h-0.5 bg-gray-200 relative mr-8 overflow-hidden">
                    <div
                        className="absolute top-0 left-0 h-full bg-navy transition-all duration-300"
                        style={{ width: `${scrollProgress}%` }}
                    />
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => scroll("left")}
                        className="w-10 h-10 sm:w-12 sm:h-12 border border-gray-300 rounded-full flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all duration-300"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-accent rounded-full flex items-center justify-center text-navy hover:bg-yellow-400 shadow-md transition-all duration-300"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
