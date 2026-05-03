import Image from "next/image";
import Link from "next/link";
import { Zap, Wrench, Plug, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { PHONE_DISPLAY } from "@/constants/whatsapp";

export default function HeroSection() {
    return (
        <section className="relative bg-white pt-6 sm:pt-12 pb-12 sm:pb-24 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center relative z-10">
                {/* Hero Content */}
                <div className="lg:w-1/2 lg:pr-8 mb-8 lg:mb-0">
                    <div className="inline-block border border-gray-200 rounded-full px-3 sm:px-4 py-1 mb-6 text-xs sm:text-sm font-semibold text-gray-600 bg-gray-50 uppercase tracking-wider">
                        SOLUSI INSTALASI LISTRIK PROFESIONAL UNTUK RUMAH, KANTOR, &amp; PABRIK
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight mb-6">
                        DARI GAMBAR SINGLE LINE HINGGA SERAH TERIMA
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-lg">
                        Kami pastikan listrik Anda andal dan aman. PT Hanz Elektrik Sinergi
                        menyediakan layanan kelistrikan berstandar industri dengan tim
                        teknisi ahli dan bersertifikat.
                    </p>
                    <div className="mb-8">
                        <Link
                            href="#kontak"
                            className="bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 px-6 rounded-md transition duration-300 text-center"
                        >
                            Jadwalkan Layanan
                        </Link>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
                        <div className="flex items-center gap-2 font-bold text-gray-800">
                            <Phone className="w-4 h-4 text-gray-400" />
                            {PHONE_DISPLAY}
                        </div>
                        <div className="flex items-center gap-4 text-gray-400">
                            <Link href="#" className="hover:text-gray-800 transition" aria-label="Facebook">
                                <FacebookIcon className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-gray-800 transition" aria-label="Instagram">
                                <InstagramIcon className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="hover:text-gray-800 transition" aria-label="LinkedIn">
                                <LinkedinIcon className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="lg:w-1/2 relative w-full">
                    <div className="relative w-full aspect-4/5 md:aspect-square bg-gray-100 rounded-tl-[60px] sm:rounded-tl-[100px] rounded-br-[60px] sm:rounded-br-[100px] overflow-hidden">
                        <Image
                            src="/images/hero.jpeg"
                            alt="Teknisi Listrik PT Hanz Elektrik Sinergi"
                            fill
                            className="object-cover object-center"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {/* Floating Badges */}
                        <div className="absolute top-6 sm:top-10 left-2 sm:left-[-20px] bg-white rounded-lg shadow-lg p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
                            <div className="text-navy text-lg sm:text-2xl">
                                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <span className="font-bold text-xs sm:text-sm text-navy">TEKNISI AHLI</span>
                        </div>
                        <div className="absolute bottom-16 sm:bottom-20 left-4 sm:left-10 bg-white rounded-lg shadow-lg p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
                            <div className="text-navy text-lg sm:text-2xl">
                                <Wrench className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <span className="font-bold text-xs sm:text-sm text-navy">INSTALASI AMAN</span>
                        </div>
                        <div className="absolute top-24 sm:top-32 right-2 sm:right-[-20px] bg-white rounded-lg shadow-lg p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
                            <div className="text-navy text-lg sm:text-2xl">
                                <Plug className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <span className="font-bold text-xs sm:text-sm text-navy">PANEL LISTRIK</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background shape */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 clip-hero -z-10" />
        </section>
    );
}
