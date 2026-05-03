import StatItem from "@/components/molecules/StatItem";
import { stats } from "@/data/stats";
import ServiceCarousel from "@/components/molecules/ServiceCarousel";

export default function WhyUsSection() {
    return (
        <section className="py-10 sm:py-16 bg-white" id="mengapa-kami">
            <div className="container mx-auto px-4 md:px-8">
                {/* ... existing header and stats ... */}
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-10 mb-10 sm:mb-14">
                    <div className="lg:w-1/3">
                        <span className="border border-gray-300 rounded-full px-4 py-1 text-sm font-bold text-navy uppercase tracking-wider">
                            MENGAPA MEMILIH KAMI
                        </span>
                    </div>
                    <div className="lg:w-2/3">
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy leading-tight mb-4 text-balance">
                            MEMILIH TEKNISI YANG TEPAT BERARTI MEMILIH KEAMANAN, KUALITAS, &amp;
                            KEANDALAN.
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-base max-w-3xl">
                            Kami percaya pekerjaan kelistrikan harus bebas dari rasa khawatir,
                            transparan, dan dapat diandalkan. Karena itulah kami memberikan
                            teknisi ahli dan layanan luar biasa — memastikan sistem listrik
                            Anda berjalan lancar dan aman tanpa biaya tersembunyi atau
                            penundaan.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14 border-t border-b border-gray-200 py-4 sm:py-6">
                    {stats.map((stat, index) => (
                        <StatItem key={index} stat={stat} />
                    ))}
                </div>

                {/* Service Carousel Replacement for Video */}
                <ServiceCarousel />
            </div>
        </section>
    );
}
