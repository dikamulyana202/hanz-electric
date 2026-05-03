import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY } from "@/constants/whatsapp";

export default function CTABanner() {
    return (
        <section className="relative py-12 sm:py-16 px-4 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/cta-background.jpg"
                    alt="Teknisi Bekerja"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-navy/80" />
            </div>

            <div className="container mx-auto relative z-10 text-center max-w-4xl">
                <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-white mb-4 uppercase tracking-tight">
                    PERCAYAKAN PADA AHLINYA UNTUK SEMUA KEBUTUHAN LISTRIK ANDA
                </h2>
                <p className="text-white/80 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                    Kami berkomitmen memberikan layanan andal, harga transparan, dan hasil
                    yang memuaskan. Hubungi kami hari ini dan rasakan perbedaan bekerja
                    dengan profesional bersertifikat.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="#kontak"
                        className="bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 w-full sm:w-auto text-center"
                    >
                        Hubungi Tim Kami
                    </Link>
                    <Link
                        href="tel:081234567890"
                        className="bg-blue-primary hover:bg-blue-700 text-white font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 border border-white/20 w-full sm:w-auto"
                    >
                        <Phone className="w-4 h-4" />
                        {PHONE_DISPLAY}
                    </Link>
                </div>
            </div>
        </section>
    );
}
