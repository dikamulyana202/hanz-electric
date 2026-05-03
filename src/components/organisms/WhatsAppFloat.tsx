"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/constants/whatsapp";

export default function WhatsAppFloat() {
    const handleClick = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Halo, saya ingin konsultasi mengenai layanan kelistrikan."
        )}`;
        window.open(url, "_blank");
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            aria-label="Hubungi via WhatsApp"
        >
            <MessageCircle className="w-7 h-7" />
        </button>
    );
}
