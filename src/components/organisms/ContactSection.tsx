"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
    MapPin,
    Phone,
    Clock,
    Mail,
    MessageCircle,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import ContactInfoCard from "@/components/molecules/ContactInfoCard";
import { serviceOptions } from "@/data/services";
import { buildWhatsAppUrl } from "@/constants/whatsapp";

export default function ContactSection() {
    const [formData, setFormData] = useState({
        nama: "",
        email: "",
        telepon: "",
        layanan: serviceOptions[0],
        pesan: "",
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const url = buildWhatsAppUrl(formData.nama, formData.layanan, formData.pesan);
        window.open(url, "_blank");
    };

    return (
        <section className="py-10 sm:py-16 bg-gray-50 border-t border-gray-100" id="kontak">
            <div className="container mx-auto px-4 md:px-8">
                {/* Heading */}
                <div className="text-center mb-10 sm:mb-14">
                    <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-sm font-bold text-navy uppercase tracking-wider bg-white mb-6">
                        KONTAK KAMI
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-navy leading-tight">
                        HUBUNGI TIM AHLI KAMI
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 sm:gap-10">
                    {/* Left: Form */}
                    <div className="lg:w-1/2 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
                        <h3 className="text-lg sm:text-xl font-bold text-navy mb-4 sm:mb-6">KIRIM PESAN</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-bold text-navy mb-2">
                                        Nama Lengkap*
                                    </label>
                                    <Input
                                        className="bg-gray-50 border-none rounded-md px-4 py-3 text-sm"
                                        placeholder="Andi Pratama"
                                        type="text"
                                        required
                                        value={formData.nama}
                                        onChange={(e) =>
                                            setFormData({ ...formData, nama: e.target.value })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-navy mb-2">
                                        Alamat Email*
                                    </label>
                                    <Input
                                        className="bg-gray-50 border-none rounded-md px-4 py-3 text-sm"
                                        placeholder="andi@contoh.com"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-navy mb-2">
                                        Nomor Telepon*
                                    </label>
                                    <Input
                                        className="bg-gray-50 border-none rounded-md px-4 py-3 text-sm"
                                        placeholder="0812-xxxx-xxxx"
                                        type="tel"
                                        required
                                        value={formData.telepon}
                                        onChange={(e) =>
                                            setFormData({ ...formData, telepon: e.target.value })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-navy mb-2">
                                        Pilih Layanan*
                                    </label>
                                    <select
                                        className="w-full bg-gray-50 border-none rounded-md px-4 py-3 text-sm focus:ring-2 focus:ring-blue-primary outline-none text-gray-500 appearance-none"
                                        value={formData.layanan}
                                        onChange={(e) =>
                                            setFormData({ ...formData, layanan: e.target.value })
                                        }
                                        required
                                    >
                                        {serviceOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mb-6 sm:mb-8">
                                <label className="block text-sm font-bold text-navy mb-2">
                                    Pesan*
                                </label>
                                <Textarea
                                    className="bg-gray-50 border-none rounded-md px-4 py-3 text-sm"
                                    placeholder="Jelaskan kebutuhan proyek Anda"
                                    rows={4}
                                    required
                                    value={formData.pesan}
                                    onChange={(e) =>
                                        setFormData({ ...formData, pesan: e.target.value })
                                    }
                                />
                            </div>
                            <Button
                                type="submit"
                                className="bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 px-6 rounded-md transition duration-300 shadow-md h-auto"
                            >
                                Kirim Pesan Sekarang
                            </Button>
                        </form>
                    </div>

                    {/* Right: Contact Info */}
                    <div className="lg:w-1/2 flex flex-col justify-center">
                        <h3 className="text-lg sm:text-xl font-bold text-navy mb-3">
                            INFORMASI KONTAK
                        </h3>
                        <p className="text-gray-500 mb-6 sm:mb-8 leading-relaxed text-sm">
                            Punya pertanyaan atau butuh estimasi biaya gratis? Tim ramah kami
                            siap membantu. Baik itu untuk pemasangan baru, perubahan daya,
                            atau kendala listrik lainnya, kami hanya berjarak satu panggilan
                            atau pesan. Hubungi hari ini dan biarkan kami membuat properti
                            Anda lebih aman dan fungsional.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            <ContactInfoCard
                                icon={MapPin}
                                title="ALAMAT"
                                value="Jl. Industri No. 45, Jakarta"
                            />
                            <ContactInfoCard
                                icon={Phone}
                                title="TELEPON"
                                value="0812-3456-7890"
                                iconWrapperClassName="bg-yellow-accent/20 text-yellow-accent"
                            />
                            <ContactInfoCard
                                icon={Clock}
                                title="JAM KERJA"
                                value="Senin - Sabtu: 08:00 - 17:00"
                            />
                            <ContactInfoCard
                                icon={Mail}
                                title="EMAIL"
                                value="info@hanzelektrik.co.id"
                            />
                        </div>

                        {/* Social Media */}
                        <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                            <span className="font-bold text-navy text-sm uppercase">
                                SOSIAL MEDIA:
                            </span>
                            <div className="flex items-center gap-3">
                                <Link
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-yellow-accent text-navy flex items-center justify-center hover:bg-yellow-400 transition text-sm"
                                    aria-label="Facebook"
                                >
                                    <FacebookIcon className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition text-sm"
                                    aria-label="Instagram"
                                >
                                    <InstagramIcon className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition text-sm"
                                    aria-label="LinkedIn"
                                >
                                    <LinkedinIcon className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition text-sm"
                                    aria-label="WhatsApp"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
