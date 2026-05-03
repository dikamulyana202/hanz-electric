import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export default function AboutSection() {
    return (
        <section className="py-10 sm:py-16 bg-white border-t border-gray-100" id="tentang">
            <div className="container mx-auto px-4 md:px-8">
                {/* Top Heading */}
                <div className="text-center mb-10 sm:mb-14">
                    <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs sm:text-sm font-bold text-navy uppercase tracking-wider mb-4 sm:mb-6">
                        TENTANG KAMI
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-navy leading-tight mx-auto max-w-4xl">
                        BERDEDIKASI UNTUK PEKERJAAN LISTRIK YANG AMAN, ANDAL, DAN BERKUALITAS
                    </h2>
                </div>

                {/* Content Columns */}
                <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-20 items-center">
                    {/* Left: Image */}
                    <div className="lg:w-1/2 w-full">
                        <Image
                            src="/images/about.png"
                            alt="Teknisi PT Hanz Elektrik Sinergi Bekerja"
                            width={600}
                            height={450}
                            className="w-full rounded-2xl shadow-lg object-cover h-[300px] sm:h-[450px]"
                        />
                    </div>

                    {/* Right: Content */}
                    <div className="lg:w-1/2 flex flex-col justify-center">
                        <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                            PT Hanz Elektrik Sinergi adalah mitra terpercaya Anda untuk semua
                            kebutuhan kelistrikan. Dari gambar single line hingga serah terima,
                            kami memastikan setiap detail diperhatikan dengan seksama.
                        </p>
                        <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-10 leading-relaxed">
                            Layanan kami mencakup instalasi rumah tinggal yang aman dan
                            estetis, sistem kelistrikan kantor yang komprehensif, hingga
                            solusi tenaga mesin untuk skala pabrik.
                        </p>

                        {/* Rating */}
                        <div className="flex items-center gap-4 mb-6 sm:mb-8">
                            <div className="flex -space-x-4">
                                <Image
                                    src="/images/avatar.png"
                                    alt="Klien 1"
                                    width={48}
                                    height={48}
                                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white object-cover shadow-sm"
                                />
                                <Image
                                    src="/images/avatar.png"
                                    alt="Klien 2"
                                    width={48}
                                    height={48}
                                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white object-cover shadow-sm"
                                />
                                <Image
                                    src="/images/avatar.png"
                                    alt="Klien 3"
                                    width={48}
                                    height={48}
                                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white object-cover shadow-sm"
                                />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-lg sm:text-xl font-black text-navy">5.0</span>
                                    <div className="flex text-yellow-accent text-sm gap-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-yellow-accent text-yellow-accent" />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 font-medium">10K+ Klien Puas</p>
                            </div>
                        </div>

                        <div>
                            <Link
                                href="#tentang"
                                className="inline-block bg-yellow-accent hover:bg-yellow-400 text-navy font-bold py-2.5 px-6 rounded-md transition duration-300 shadow-md"
                            >
                                Pelajari Lebih Lanjut
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
