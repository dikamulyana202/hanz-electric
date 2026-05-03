import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PT Hanz Elektrik Sinergi - Solusi Instalasi Listrik Profesional",
  description:
    "PT Hanz Elektrik Sinergi menyediakan layanan instalasi listrik profesional untuk rumah, kantor, dan pabrik. Dari gambar single line hingga serah terima, kami pastikan listrik Anda andal dan aman.",
  keywords: [
    "instalasi listrik",
    "kontraktor listrik",
    "panel listrik",
    "PT Hanz Elektrik Sinergi",
    "jasa kelistrikan",
    "Jakarta",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans bg-gray-50 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
