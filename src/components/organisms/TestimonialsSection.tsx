// TestimonialsSection.tsx
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "@/components/molecules/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === "left" ? -370 : 370,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="py-10 sm:py-16 bg-white" id="testimoni">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-10 items-start">
                    {/* Left: Heading & CTA */}
                    <div className="lg:w-1/3 lg:pt-4">
                        <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-sm font-bold text-navy uppercase tracking-wider mb-6">
                            TESTIMONI
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-navy leading-tight mb-8">
                            APA KATA KLIEN
                            <br />
                            TENTANG KAMI
                        </h2>
                        <Link
                            href="#testimoni"
                            className="inline-block bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 px-6 rounded-md transition duration-300 shadow-md"
                        >
                            Baca Lebih Banyak Ulasan
                        </Link>
                    </div>

                    {/* Right: Cards + Nav */}
                    <div className="lg:w-2/3 w-full flex flex-col gap-6">
                        <div
                            ref={scrollRef}
                            className="flex gap-4 sm:gap-6 overflow-x-auto pb-2 hide-scrollbar"
                        >
                            {testimonials.map((testimonial) => (
                                <TestimonialCard
                                    key={testimonial.id}
                                    testimonial={testimonial}
                                />
                            ))}
                        </div>

                        {/* Navigation - kiri */}
                        <div className="flex items-center gap-3">
                            <button
                                className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition"
                                onClick={() => scroll("left")}
                                aria-label="Testimoni sebelumnya"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                className="w-10 h-10 rounded-full bg-yellow-accent text-navy flex items-center justify-center hover:bg-yellow-400 transition shadow-md"
                                onClick={() => scroll("right")}
                                aria-label="Testimoni selanjutnya"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}