import { NavLink } from "@/types";

export const navLinks: NavLink[] = [
    { label: "Layanan", href: "/layanan", hasDropdown: true },
    { label: "Tentang", href: "/tentang" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Artikel", href: "/artikel" },
    { label: "Kontak", href: "#kontak" },
];

export const footerQuickLinks: NavLink[] = [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/tentang" },
    { label: "Layanan & Portfolio", href: "/portfolio" },
    { label: "Artikel Terbaru", href: "/artikel" },
    { label: "Hubungi Kami", href: "#kontak" },
    { label: "FAQ", href: "#faq" },
];
