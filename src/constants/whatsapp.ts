export const WHATSAPP_NUMBER = "628XXXXXXXXXX";
export const PHONE_DISPLAY = "0812-3456-7890";

export function buildWhatsAppUrl(nama: string, layanan: string, pesan: string): string {
    const message = `Halo, saya ${nama} ingin konsultasi mengenai ${layanan}. ${pesan}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
