import { PageLayout } from "@/components/templates/PageLayout";
import PageHeader from "@/components/templates/PageLayout";
import BlogSection from "@/components/organisms/BlogSection";
import FAQSection from "@/components/organisms/FAQSection";

export default function ArtikelPage() {
    return (
        <PageLayout>
            <PageHeader
                title="Artikel & Wawasan"
                subtitle="Kumpulan tips, berita terbaru, dan panduan komprehensif mengenai instalasi, keamanan, dan efisiensi listrik."
            />
            <BlogSection />
            <FAQSection />
        </PageLayout>
    );
}
