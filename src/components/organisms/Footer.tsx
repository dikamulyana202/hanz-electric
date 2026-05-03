import Link from "next/link";
import { Zap, Phone, MapPin, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { footerQuickLinks } from "@/data/navigation";
import { PHONE_DISPLAY } from "@/constants/whatsapp";

export default function Footer() {
    return (
        <footer className="bg-gray-50 pt-12 sm:pt-20 pb-8 border-t border-gray-200 relative overflow-hidden">
            {/* Huge background text */}
            <div className="absolute bottom-0 left-0 w-full text-center text-[15vw] font-black text-gray-200/50 leading-none select-none z-0 pointer-events-none -mb-10">
                HANZ
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
                    {/* Brand Col */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Zap className="w-8 h-8 text-blue-primary" />
                            <span className="text-xl font-bold text-gray-800">
                                PT Hanz Elektrik
                            </span>
                        </Link>
                        <p className="text-gray-500 mb-6 text-sm">
                            Solusi instalasi listrik profesional untuk rumah, kantor, dan
                            pabrik. Dari gambar single line hingga serah terima, kami pastikan
                            listrik Anda andal dan aman.
                        </p>
                        <div className="flex items-center gap-4 text-gray-400">
                            <Link
                                href="#"
                                className="w-10 h-10 rounded-full bg-yellow-accent text-navy flex items-center justify-center hover:bg-yellow-400 transition"
                                aria-label="Facebook"
                            >
                                <FacebookIcon className="w-4 h-4" />
                            </Link>
                            <Link
                                href="#"
                                className="w-10 h-10 rounded-full border border-gray-300 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition"
                                aria-label="Instagram"
                            >
                                <InstagramIcon className="w-4 h-4" />
                            </Link>
                            <Link
                                href="#"
                                className="w-10 h-10 rounded-full border border-gray-300 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition"
                                aria-label="LinkedIn"
                            >
                                <LinkedinIcon className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links Col */}
                    <div>
                        <h4 className="text-navy font-bold mb-6 text-lg">TAUTAN CEPAT</h4>
                        <ul className="space-y-3 text-sm text-gray-500 font-medium">
                            {footerQuickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="hover:text-blue-primary transition"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h4 className="text-navy font-bold mb-6 text-lg">KONTAK KAMI</h4>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 mt-1 text-gray-400 shrink-0" />
                                <span>{PHONE_DISPLAY}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-1 text-gray-400 shrink-0" />
                                <span>
                                    Jl. Industri No. 45,
                                    <br />
                                    Jakarta Pusat 10110
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 mt-1 text-gray-400 shrink-0" />
                                <span>info@hanzelektrik.co.id</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
