import { Zap } from "lucide-react";

interface TrustBarProps {
    variant?: "yellow" | "blue";
}

export default function TrustBar({ variant = "yellow" }: TrustBarProps) {
    const items = [
        "PELAYANAN CEPAT & ANDAL",
        "HARGA TRANSPARAN",
        "RUMAH TINGGAL, KANTOR & PABRIK",
        "DUKUNGAN 24/7",
    ];

    const isBlue = variant === "blue";

    return (
        <div
            className={`py-4 overflow-hidden whitespace-nowrap ${isBlue ? "bg-blue-primary" : "bg-yellow-accent border-y-2 border-yellow-400"
                }`}
        >
            <div
                className={`flex items-center gap-8 animate-marquee font-bold tracking-wide ${isBlue
                        ? "text-white text-xs md:text-sm uppercase tracking-widest"
                        : "text-navy text-sm md:text-base"
                    }`}
            >
                {/* Duplicate items for seamless marquee loop */}
                {[...items, ...items].map((item, index) => (
                    <span key={index} className="flex items-center gap-8">
                        <span>{item}</span>
                        {isBlue ? (
                            <Zap className="w-3 h-3 fill-current" />
                        ) : (
                            <Zap className="w-4 h-4 text-navy" />
                        )}
                    </span>
                ))}
            </div>
        </div>
    );
}
