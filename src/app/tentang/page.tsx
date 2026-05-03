import { PageLayout } from "@/components/templates/PageLayout";
import PageHeader from "@/components/templates/PageLayout";
import AboutSection from "@/components/organisms/AboutSection";
import TrustBar from "@/components/organisms/TrustBar";
import WhyUsSection from "@/components/organisms/WhyUsSection";

export default function TentangPage() {
    return (
        <PageLayout>
            <PageHeader
                title="Tentang Kami"
                subtitle="Mengenal lebih dekat visi, misi, dan tim profesional di balik layanan kelistrikan PT Hanz Elektrik Sinergi."
            />
            <AboutSection />
            <TrustBar variant="yellow" />
            <WhyUsSection />
        </PageLayout>
    );
}
