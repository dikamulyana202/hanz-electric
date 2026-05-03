import dynamic from "next/dynamic";
import Navbar from "@/components/organisms/Navbar";
import HeroSection from "@/components/organisms/HeroSection";
import TrustBar from "@/components/organisms/TrustBar";
import WhyUsSection from "@/components/organisms/WhyUsSection";
import AboutSection from "@/components/organisms/AboutSection";

// Dynamic imports for heavy sections below the fold
const ServicesSection = dynamic(
    () => import("@/components/organisms/ServicesSection")
);
const TestimonialsSection = dynamic(
    () => import("@/components/organisms/TestimonialsSection")
);
const ContactSection = dynamic(
    () => import("@/components/organisms/ContactSection")
);
const FAQSection = dynamic(
    () => import("@/components/organisms/FAQSection")
);
const BlogSection = dynamic(
    () => import("@/components/organisms/BlogSection")
);
const CTABanner = dynamic(
    () => import("@/components/organisms/CTABanner")
);
const Footer = dynamic(
    () => import("@/components/organisms/Footer")
);
const WhatsAppFloat = dynamic(
    () => import("@/components/organisms/WhatsAppFloat")
);

export default function HomeTemplate() {
    return (
        <>
            <Navbar />
            <main>
                <HeroSection />
                <TrustBar variant="yellow" />
                <WhyUsSection />
                <AboutSection />
                <ServicesSection />
                <TestimonialsSection />
                <ContactSection />
                <FAQSection />
                <TrustBar variant="blue" />
                <BlogSection />
                <CTABanner />
            </main>
            <Footer />
            <WhatsAppFloat />
        </>
    );
}
