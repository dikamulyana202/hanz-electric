import { ServiceCategory } from "@/types";

export const serviceCategories: ServiceCategory[] = [
    {
        id: "rumah-tinggal",
        number: "01",
        title: "RUMAH TINGGAL",
        description:
            "Instalasi aman, estetis, lengkap dengan sistem grounding yang baik dan pengaman kebocoran arus (ELCB) untuk melindungi keluarga Anda dari bahaya listrik.",
        icon: "Home",
        image: "/images/with.jpeg",
        features: [
            "Pemasangan listrik baru",
            "Perubahan daya listrik",
            "Penanganan revisi atau kendala",
        ],
    },
    {
        id: "kantor-komersial",
        number: "02",
        title: "KANTOR & KOMERSIAL",
        description:
            "Sistem kelistrikan kantor yang komprehensif dengan panel distribusi, instalasi tata cahaya, dan dukungan genset otomatis.",
        icon: "Building2",
        image: "/images/service-kantor.jpg",
        features: [
            "Panel distribusi kantor",
            "Instalasi tata cahaya",
            "Dukungan genset otomatis",
        ],
    },
    {
        id: "pabrik-industri",
        number: "03",
        title: "PABRIK & INDUSTRI",
        description:
            "Solusi tenaga mesin untuk skala pabrik dengan pemasangan panel MCC, kabel tray berstandar industri, dan sistem kelistrikan berat.",
        icon: "Factory",
        image: "/images/service-pabrik.jpg",
        features: [
            "Pemasangan panel MCC",
            "Kabel tray berstandar industri",
            "Sistem kelistrikan berat",
        ],
    },
    {
        id: "panel-listrik",
        number: "04",
        title: "PEMASANGAN & PERAKITAN PANEL",
        description:
            "Pengadaan, pemasangan, dan perakitan panel listrik termasuk panel MCC, panel distribusi, dan panel kontrol sesuai kebutuhan.",
        icon: "CircuitBoard",
        image: "/images/service-panel.jpg",
        features: [
            "Pengadaan panel listrik",
            "Perakitan panel MCC",
            "Panel kontrol custom",
        ],
    },
    {
        id: "jaringan-pemeliharaan",
        number: "05",
        title: "JARINGAN & PEMELIHARAAN",
        description:
            "Peremajaan jaringan kabel (JTR), galian kabel bawah tanah, dan pemeliharaan rutin untuk menjaga efisiensi sistem kelistrikan Anda.",
        icon: "Cable",
        image: "/images/service-jaringan.jpg",
        features: [
            "Peremajaan jaringan kabel (JTR)",
            "Galian kabel bawah tanah",
            "Pemeliharaan rutin",
        ],
    },
];

export const serviceOptions = [
    "Instalasi Rumah",
    "Instalasi Kantor",
    "Instalasi Pabrik",
    "Pemasangan Panel Listrik",
    "Lainnya",
];
