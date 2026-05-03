// TestimonialCard.tsx
import Image from "next/image";
import { Star } from "lucide-react";
import { Testimonial } from "@/types";

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <div className="w-[280px] sm:w-[320px] md:w-[400px] bg-gray-50 rounded-xl p-6 sm:p-8 border border-gray-100 shrink-0 flex flex-col justify-between gap-6">
            {/* Top: Company */}
            <div className="flex items-center gap-2">
                {testimonial.companyLogo && (
                    <Image
                        src={testimonial.companyLogo}
                        alt={testimonial.company ?? ""}
                        width={24}
                        height={24}
                        className="object-contain"
                    />
                )}
                <span className="font-semibold text-gray-700 text-sm">
                    {testimonial.company}
                </span>
            </div>

            {/* Middle: Stars + Quote */}
            <div className="flex flex-col gap-3">
                <div className="flex text-yellow-accent gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-accent text-yellow-accent" />
                    ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                    "{testimonial.quote}"
                </p>
            </div>

            {/* Bottom: Avatar */}
            <div className="flex items-center gap-3">
                <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                />
                <div>
                    <h4 className="font-bold text-navy text-sm uppercase">
                        {testimonial.name}
                    </h4>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
            </div>
        </div>
    );
}