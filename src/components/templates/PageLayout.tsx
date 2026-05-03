import Navbar from "@/components/organisms/Navbar";
import Footer from "@/components/organisms/Footer";
import WhatsAppFloat from "@/components/organisms/WhatsAppFloat";

interface PageHeaderProps {
    title: string;
    subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
    return (
        <div className="bg-navy pt-32 pb-16 px-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-primary/20 clip-hero -z-10" />
            <div className="container mx-auto text-center relative z-10">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 uppercase">{title}</h1>
                <p className="text-blue-200 mt-2 max-w-2xl mx-auto">{subtitle}</p>
            </div>
        </div>
    );
}

// Layout wrapper for subpages to reuse Navbar/Footer
export function PageLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="flex-1 bg-white">
                {children}
            </main>
            <Footer />
            <WhatsAppFloat />
        </>
    );
}
