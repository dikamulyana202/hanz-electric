import { PageLayout } from "@/components/templates/PageLayout";
import PageHeader from "@/components/templates/PageLayout";
import ServicesSection from "@/components/organisms/ServicesSection";
import CTABanner from "@/components/organisms/CTABanner";
import TestimonialsSection from "@/components/organisms/TestimonialsSection";

export default function PortfolioPage() {
    return (
        <PageLayout>
            <PageHeader
                title="Layanan & Portfolio"
                subtitle="Eksplorasi layanan instalasi listrik kami dan lihat hasil kerja nyata dari berbagai proyek yang telah berhasil kami selesaikan."
            />
            <ServicesSection />
            <TestimonialsSection />
            <CTABanner />
        </PageLayout>
    );
}
